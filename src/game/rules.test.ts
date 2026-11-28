import test from 'node:test';
import assert from 'node:assert/strict';
import { CUSTOMER_PROFILES, FAULT_SCENARIOS, SPARE_PARTS } from './database';
import {
  applyPersuasionMove,
  buildDailyReport,
  buyShopUpgrade,
  buyWholesalePart,
  calculateQuoteOptions,
  clampReputation,
  consumePartsForRepair,
  createInitialSaveState,
  evaluateHotspotInspection,
  evaluatePriceOffer,
  generateDailyCustomers,
  getCustomerCountForDay,
  getCustomerReaction,
  getUstaRank,
} from './rules';

test('CUSTOMER_PROFILES include complete Turkish sanayi dialogue templates', () => {
  for (const profile of Object.values(CUSTOMER_PROFILES)) {
    assert.ok(profile.dialogueTemplates.greetings.length >= 2);
    assert.ok(profile.dialogueTemplates.wrongCheckReactions.length >= 2);
    assert.ok(profile.dialogueTemplates.faultFoundReactions.length >= 2);
    assert.ok(profile.dialogueTemplates.repairDoneFarewells.length >= 2);
  }
  const customer = generateDailyCustomers(1, createInitialSaveState().upgrades, () => 0.05)[0];
  assert.ok(customer.greetingLine.length > 0);
  assert.ok(getCustomerReaction(customer.profileId, 'faultFoundReactions', 0).length > 0);
});

test('embedded fault database has at least 15 realistic scenarios', () => {
  assert.ok(FAULT_SCENARIOS.length >= 15, `Expected >= 15 scenarios, got ${FAULT_SCENARIOS.length}`);
});

test('daily customer count scales with tabela_isiklandirma upgrade', () => {
  const baseUpgrades = createInitialSaveState().upgrades;
  assert.equal(getCustomerCountForDay(baseUpgrades), 3);

  const upgraded = { ...baseUpgrades, tabela_isiklandirma: true };
  assert.equal(getCustomerCountForDay(upgraded), 5);
});

test('250cc naked bikes only spawn when hidrolik_lift is owned', () => {
  const baseUpgrades = createInitialSaveState().upgrades;
  for (let d = 1; d <= 10; d++) {
    const customers = generateDailyCustomers(d, baseUpgrades, () => 0.99);
    assert.equal(
      customers.some((c) => c.bikeId === 'naked_250'),
      false,
      'naked_250 should not spawn without hidrolik_lift'
    );
  }
});

test('hotspot inspection detects fault or deducts patience on wrong spot', () => {
  const upgrades = createInitialSaveState().upgrades;
  const customer = generateDailyCustomers(1, upgrades, () => 0.1)[0];
  const scenario = FAULT_SCENARIOS.find((s) => s.id === customer.scenarioId)!;

  const wrongHotspot = scenario.hotspot === 'buji' ? 'egzoz' : 'buji';
  const wrongRes = evaluateHotspotInspection(customer, wrongHotspot, scenario);
  assert.equal(wrongRes.isFault, false);
  assert.equal(wrongRes.patienceLost, 1);
  assert.equal(wrongRes.nextCustomer.patience, customer.patience - 1);

  const rightRes = evaluateHotspotInspection(
    wrongRes.nextCustomer,
    scenario.hotspot,
    scenario
  );
  assert.equal(rightRes.isFault, true);
  assert.equal(rightRes.nextCustomer.faultFound, true);
  assert.ok(rightRes.repDelta > 0);
});

test('esnaf quote is always accepted and sanayi quote can trigger objection', () => {
  const state = createInitialSaveState();
  const customer = generateDailyCustomers(1, state.upgrades, () => 0.2)[0];
  const scenario = FAULT_SCENARIOS.find((s) => s.id === customer.scenarioId)!;
  const quotes = calculateQuoteOptions(scenario, customer, state.reputation, state.upgrades);

  const esnafQuote = quotes.find((q) => q.strategy === 'esnaf')!;
  const sanayiQuote = quotes.find((q) => q.strategy === 'sanayi')!;
  assert.ok(esnafQuote.totalPrice < sanayiQuote.totalPrice);

  const esnafEval = evaluatePriceOffer(customer, esnafQuote, () => 0.99);
  assert.equal(esnafEval.status, 'accepted');

  const sanayiEval = evaluatePriceOffer(customer, sanayiQuote, () => 0.99);
  assert.equal(sanayiEval.status, 'objected');
  assert.equal(sanayiEval.nextCustomer.negotiationAttempted, true);
});

test('tea persuasion respects cay_ocagi discount and moves customer to repairing', () => {
  const state = createInitialSaveState();
  const customer = {
    ...generateDailyCustomers(1, state.upgrades, () => 0.2)[0],
    objectedStrategy: 'piyasa' as const,
    negotiationAttempted: true,
  };

  const teaResult = applyPersuasionMove(customer, 'tea', state.upgrades, state.teaEnergy, () => 0.1);
  assert.equal(teaResult.success, true);
  assert.equal(teaResult.teaCost, 25);
  assert.equal(teaResult.nextCustomer.stage, 'repairing');

  const discountedUpgrades = { ...state.upgrades, cay_ocagi: true };
  const teaResultDiscounted = applyPersuasionMove(
    customer,
    'tea',
    discountedUpgrades,
    state.teaEnergy,
    () => 0.1
  );
  assert.equal(teaResultDiscounted.teaCost, 12);
});

test('wholesaler and upgrade purchases update cash, inventory, and upgrades', () => {
  const state = createInitialSaveState();
  const buyPart = buyWholesalePart(state, 'buji', 2);
  assert.equal(buyPart.success, true);
  assert.equal(buyPart.nextState.cash, state.cash - SPARE_PARTS.buji.wholesalePrice * 2);
  assert.equal(buyPart.nextState.inventory.buji, state.inventory.buji + 2);

  const buyUpgrade = buyShopUpgrade(buyPart.nextState, 'cay_ocagi');
  assert.equal(buyUpgrade.success, true);
  assert.equal(buyUpgrade.nextState.upgrades.cay_ocagi, true);

  const cantAfford = buyShopUpgrade(buyUpgrade.nextState, 'hidrolik_lift');
  assert.equal(cantAfford.success, false);
});

test('consumePartsForRepair uses stock when available or emergency courier when empty', () => {
  const inv = { ...createInitialSaveState().inventory, aku: 0 };
  const emergency = consumePartsForRepair(inv, 'aku', 1);
  assert.equal(emergency.usedFromStock, false);
  assert.ok(emergency.emergencyOrderCost > SPARE_PARTS.aku.wholesalePrice);

  const stocked = consumePartsForRepair({ ...inv, aku: 2 }, 'aku', 1);
  assert.equal(stocked.usedFromStock, true);
  assert.equal(stocked.emergencyOrderCost, 0);
  assert.equal(stocked.nextInventory.aku, 1);
});

test('end of day report calculates net profit and rank clamps properly', () => {
  const report = buildDailyReport({
    day: 1,
    customersServed: 3,
    customersWalked: 0,
    revenue: 1500,
    partExpenses: 400,
    reputationDelta: 0.45,
  });
  assert.equal(report.shopRentAndElectric, 180);
  assert.equal(report.netProfit, 920);

  assert.equal(clampReputation(7.2), 5.0);
  assert.equal(clampReputation(0.2), 1.0);
  assert.equal(getUstaRank(4.6, 40), 'Sanayinin Efsanesi');
});
