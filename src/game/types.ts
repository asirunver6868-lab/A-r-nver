export type MotorcycleTypeId = 'cup_50' | 'cg_150' | 'scooter_125' | 'naked_250';

export type HotspotId =
  | 'motor'
  | 'karburator'
  | 'buji'
  | 'aku'
  | 'zincir'
  | 'fren'
  | 'egzoz';

export type PartId =
  | 'buji'
  | 'karburator_tamir'
  | 'disli_seti_14_36'
  | 'disli_seti_14_38'
  | 'aku'
  | 'fren_balatasi'
  | 'motor_yagi'
  | 'elektrik_konjektor'
  | 'debriyaj_balatasi'
  | 'egzoz_conta';

export type CustomerProfileId =
  | 'ogrenci'
  | 'esnaf_kurye'
  | 'delikanli'
  | 'emekli_amca'
  | 'filo_sahibi';

export type MiniGameType = 'bolts' | 'carburetor' | 'wiring' | 'chain';

export type PriceStrategy = 'esnaf' | 'piyasa' | 'sanayi';

export type UpgradeId =
  | 'havali_tabanca'
  | 'hidrolik_lift'
  | 'cay_ocagi'
  | 'tabela_isiklandirma';

export type TabId = 'dukkan' | 'toptanci' | 'gelistirmeler' | 'istatistikler';

export type CustomerStage =
  | 'diagnosing'
  | 'bargaining'
  | 'repairing'
  | 'resolved';

export interface HotspotMeta {
  id: HotspotId;
  label: string;
  toolName: string;
  healthyReadings: string[];
}

export interface MotorcycleModel {
  id: MotorcycleTypeId;
  name: string;
  ccLabel: string;
  requiresLift: boolean;
  accentColor: string;
  hotspotCoords: Record<HotspotId, { x: number; y: number }>;
}

export interface CustomerDialogueTemplates {
  greetings: string[];
  wrongCheckReactions: string[];
  faultFoundReactions: string[];
  repairDoneFarewells: string[];
}

export interface CustomerProfile {
  id: CustomerProfileId;
  title: string;
  sampleNames: string[];
  avatarBg: string;
  hatOrDetail: 'cap' | 'helmet' | 'glasses' | 'flatcap' | 'suit';
  maxPatience: number;
  priceTolerance: number; // higher = more willing to accept high prices
  tipChance: number;
  dialogueTemplates: CustomerDialogueTemplates;
  bargainPhrases: {
    accept: string;
    objection: string;
    walkAway: string;
    teaConvinced: string;
    oldPartConvinced: string;
  };
}

export interface SparePart {
  id: PartId;
  name: string;
  category: string;
  wholesalePrice: number;
  retailPrice: number;
  unitNote: string;
}

export interface FaultScenario {
  id: string;
  title: string;
  allowedBikes: MotorcycleTypeId[];
  hotspot: HotspotId;
  requiredPart: PartId;
  partQty: number;
  laborFee: number;
  miniGame: MiniGameType;
  complaint: string;
  diagnosticReading: string;
  diagnosticDetail: string;
  oldPartNote: string;
  reputationReward: number;
}

export interface ShopUpgrade {
  id: UpgradeId;
  name: string;
  description: string;
  effectText: string;
  price: number;
  iconKey: UpgradeId;
}

export interface ActiveCustomer {
  instanceId: string;
  name: string;
  profileId: CustomerProfileId;
  bikeId: MotorcycleTypeId;
  scenarioId: string;
  greetingLine: string;
  patience: number;
  maxPatience: number;
  inspectedHotspots: HotspotId[];
  faultFound: boolean;
  stage: CustomerStage;
  negotiationAttempted: boolean;
  objectedStrategy: PriceStrategy | null;
  teaUsed: boolean;
  oldPartShown: boolean;
  agreedPrice: number;
  selectedStrategy: PriceStrategy | null;
  outcomeMessage: string;
  leftAngry: boolean;
}

export interface DailyReport {
  day: number;
  customersServed: number;
  customersWalked: number;
  revenue: number;
  partExpenses: number;
  shopRentAndElectric: number;
  netProfit: number;
  reputationDelta: number;
}

export interface GameStats {
  totalRepaired: number;
  totalWalked: number;
  totalRevenue: number;
  totalExpenses: number;
  wrongDiagnoses: number;
  teaServed: number;
  bikesRepairedByType: Record<MotorcycleTypeId, number>;
}

export interface GameSaveState {
  day: number;
  cash: number;
  reputation: number; // 1.0 to 5.0
  teaEnergy: number; // 0 to 100
  maxTeaEnergy: number;
  inventory: Record<PartId, number>;
  upgrades: Record<UpgradeId, boolean>;
  soundEnabled: boolean;
  stats: GameStats;
  recentReports: DailyReport[];
}
