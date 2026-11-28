import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CUSTOMER_PROFILES, MOTORCYCLE_MODELS } from '../game/database';
import {
  CustomerPortrait,
  DETAILED_MOTORCYCLE_LIBRARY,
  OkkasUstaPortrait,
} from './RealisticAssets';
import type { CustomerProfileId, MotorcycleTypeId } from '../game/types';

test('RealisticAssets DetailedMotorcycle renders all 4 iconic models with >= 40 <path> parts and zero simple primitives', () => {
  const bikeIds = Object.keys(MOTORCYCLE_MODELS) as MotorcycleTypeId[];
  assert.ok(bikeIds.includes('cup_50'));
  assert.ok(bikeIds.includes('cg_150'));
  assert.ok(bikeIds.includes('scooter_125'));
  assert.ok(bikeIds.includes('naked_250'));

  for (const bikeId of bikeIds) {
    const Component = DETAILED_MOTORCYCLE_LIBRARY[bikeId];
    assert.equal(typeof Component, 'function', `Expected DetailedMotorcycle layer for ${bikeId}`);

    const markup = renderToStaticMarkup(
      React.createElement(
        'svg',
        { viewBox: '0 0 360 200' },
        React.createElement(Component, { accentColor: MOTORCYCLE_MODELS[bikeId].accentColor }),
      ),
    );
    assert.equal(/<circle[\s/>]/i.test(markup), false, `${bikeId} must not use simple <circle> primitives`);
    assert.equal(/<line[\s/>]/i.test(markup), false, `${bikeId} must not use simple <line> primitives`);
    assert.ok(
      markup.includes('<linearGradient') || markup.includes('<radialGradient'),
      `${bikeId} must include shading gradients`,
    );

    const pathCount = (markup.match(/<path\b/g) ?? []).length;
    assert.ok(pathCount >= 40, `Expected >= 40 detailed <path> parts for ${bikeId}, got ${pathCount}`);
  }
});

test('RealisticAssets renders OkkasUstaPortrait and all CustomerPortrait archetypes', () => {
  const okkasMarkup = renderToStaticMarkup(
    React.createElement(OkkasUstaPortrait, { mood: 'proud' }),
  );
  assert.ok(okkasMarkup.includes('Ökkeş Usta portresi'));
  assert.ok((okkasMarkup.match(/<path\b/g) ?? []).length >= 20);

  const profileIds = Object.keys(CUSTOMER_PROFILES) as CustomerProfileId[];
  for (const profileId of profileIds) {
    const custMarkup = renderToStaticMarkup(
      React.createElement(CustomerPortrait, { profileId }),
    );
    assert.ok(custMarkup.includes('Müşteri portresi'));
    assert.ok((custMarkup.match(/<path\b/g) ?? []).length >= 12);
  }
});
