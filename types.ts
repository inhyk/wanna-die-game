export interface Position {
    x: number;
    y: number;
}

export interface GameObject {
    id: string;
    position: Position;
    width: number;
    height: number;
}

export enum SkillType {
    PASSIVE_SCORE_BOOST,
    PASSIVE_PIERCING,
    ACTIVE_BOMB,
    ACTIVE_INVINCIBILITY,
    ACTIVE_TIME_SLOW,
    PASSIVE_HASTE,
    PASSIVE_SHIELD,
    PASSIVE_VAMPIRISM,
    ACTIVE_PULSE_WAVE,
    ACTIVE_TELEPORT,
    PASSIVE_CREDIT_DROPS,
    PASSIVE_DRONE_SUPPORT,
    ACTIVE_GLASS_CANNON,
    ACTIVE_RECALL,
    ACTIVE_GRAVITY_WELL,
    ACTIVE_TURRET_MODE,
    PASSIVE_CHAIN_LIGHTNING,
    PASSIVE_SHIELD_REGEN,
    PASSIVE_SHIELD_EXPLOSION,
    ACTIVE_SUMMON_PHANTOMS,
}

export interface Skill {
    type: SkillType;
    name: string;
    description: string;
    cooldown?: number; // in seconds
    duration?: number; // in seconds
}

export interface PlayerState extends GameObject {
    skinId: string;
    lastShotTime: number;
    activeSkillLastUsed: number;
    isInvincible: boolean;
    invincibleUntil?: number;
    hasShield: boolean;
    isGlassCannonActive: boolean;
    glassCannonUntil?: number;
    positionHistory: { pos: Position, time: number }[];
    isTurretModeActive: boolean;
    turretModeUntil?: number;
    lastDamageTime?: number;
}

export interface BulletState extends GameObject {
    piercesLeft: number;
    source: 'player' | 'drone';
}

export enum EnemyType {
    GRUNT,
    SINE_WAVE,
    SHOOTER,
}

export interface EnemyState extends GameObject {
    type: EnemyType;
    initialX?: number;
    createdAt?: number;
    lastShotTime?: number;
}

export interface DroneState extends GameObject {
    lastShotTime: number;
}

export interface ExplosionState {
    id: string;
    position: Position;
    createdAt: number;
    size: number;
}

export interface CreditPickupState extends GameObject {
    createdAt: number;
}

export interface GravityWellState {
    id: string;
    position: Position;
    createdAt: number;
    duration: number;
    radius: number;
}

export interface ChainLightningState {
    id:string;
    from: Position;
    to: Position;
    createdAt: number;
}

export interface PhantomState extends GameObject {
    createdAt: number;
    duration: number;
}

export enum AttackPattern {
    STRAIGHT,
    SPREAD,
    BURST,
    WAVE,
    RANDOM_SPRAY,
    COMBO,
}

export interface BossState extends GameObject {
    hp: number;
    maxHp: number;
    name: string;
    attackPatterns: AttackPattern[];
    lastAttackTime: number;

    attackCooldown: number;
    movementPattern: 'sine' | 'linear';
    movementDirection: 1 | -1;
    score: number;
    creditReward: number;
}

export interface EnemyBulletState extends GameObject {
    angle?: number;
    // For WAVE pattern
    initialX?: number;
    initialY?: number;
    createdAt?: number;
    waveAmplitude?: number;
    waveFrequency?: number;
}


export enum GameState {
    DEVICE_SELECTION,
    READY,
    PLAYING,
    BOSS_FIGHT,
    PAUSED,
    GAME_OVER,
    SKIN_SELECTION,
    QUESTS,
    UPGRADES,
    SETTINGS,
    ENDING,
}

export enum DeviceType {
    DESKTOP,
    MOBILE,
}

export enum Difficulty {
    PEACEFUL,
    NOVICE,
    EASY,
    NORMAL,
    HARD,
    NIGHTMARE,
    INSANE,
    IMPOSSIBLE,
    HELL,
    APOCALYPSE,
    ETERNAL_SUFFERING,
    THE_VOID,
}

export interface Quest {
    id: string;
    type: 'destroyEnemies';
    title: string;
    description: string;
    goal: number;
    reward: number;
    creditReward: number;
}

export interface ActiveQuest {
    quest: Quest;
    progress: number;
}

export interface Skin {
    id: string;
    name: string;
    primaryColor: string;
    shadowColor: string;
    cockpitColor: string;
    skill: Skill;
    price: number;
}

export type Ending = {
    title: string;
    story: string;
};

export interface UpgradeDefinition {
  id: keyof PlayerUpgrades;
  name: string;
  description: (level: number) => string;
  maxLevel: number;
  getCost: (level: number) => number;
  getEffect: (level: number) => number;
  formatEffect: (effect: number) => string;
}

export interface PlayerUpgrades {
  fireRate: number;
  playerSpeed: number;
  creditGain: number;
  bulletDamage: number;
  skillCooldown: number;
  pickupRadius: number;
}