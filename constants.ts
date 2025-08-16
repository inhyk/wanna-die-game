import { Difficulty, type Skin, type Quest, SkillType, type Ending, AttackPattern, EnemyType, type UpgradeDefinition, type PlayerUpgrades } from './types';

// Game Area
export const GAME_WIDTH = 600;
export const GAME_HEIGHT = 800;

// Player
export const PLAYER_WIDTH = 50;
export const PLAYER_HEIGHT = 30;
export const PLAYER_SPEED = 4;
export const PLAYER_CONTROLS = {
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    fire: ['Space'],
    skill: ['ShiftLeft', 'ShiftRight']
};

// Bullets
export const BULLET_WIDTH = 6;
export const BULLET_HEIGHT = 18;
export const BULLET_SPEED = 10;
export const BULLET_BASE_DAMAGE = 10;

// Enemies
export const ENEMY_WIDTH = 40;
export const ENEMY_HEIGHT = 40;
export const ENEMY_SCORE = 100;
export const ENEMY_CREDIT_VALUE = 10;
export const SINE_WAVE_AMPLITUDE = 60;
export const SINE_WAVE_FREQUENCY = 800;
export const SHOOTER_FIRE_RATE = 2500; // ms

// Boss & Boss Bullets
export const BOSS_BULLET_WIDTH = 12;
export const BOSS_BULLET_HEIGHT = 12;
export const BOSS_BULLET_SPEED = 4;


// Credit Pickups
export const CREDIT_PICKUP_SIZE = 20;
export const CREDIT_PICKUP_SPEED = 2;
export const CREDIT_PICKUP_LIFESPAN = 8000; // 8 seconds
export const CREDIT_PICKUP_VALUE = 25;

// Drone
export const DRONE_SIZE = 20;
export const DRONE_OFFSET_X = 40;
export const DRONE_OFFSET_Y = 0;
export const DRONE_FIRE_RATE = 1000;
export const DRONE_BULLET_SPEED = 7;


// Effects
export const EXPLOSION_SIZE = 60;
export const EXPLOSION_DURATION = 400; // milliseconds

// New Skill Constants
export const GRAVITY_WELL_RADIUS = 150;
export const GRAVITY_WELL_DURATION = 5000; // 5s
export const GRAVITY_PULL_STRENGTH = 0.5;
export const TURRET_MODE_DURATION = 5000; // 5s
export const TURRET_MODE_FIRE_RATE_MULTIPLIER = 3;
export const CHAIN_LIGHTNING_CHANCE = 0.25; // 25%
export const CHAIN_LIGHTNING_RANGE = 120;
export const CHAIN_LIGHTNING_DURATION = 200; // ms
export const SHIELD_REGEN_DELAY = 10000; // 10s
export const SHIELD_EXPLOSION_RADIUS = 150;
export const PHANTOM_DURATION = 8000; // 8s
export const PHANTOM_OFFSET_X = 60;


// Difficulty Settings
export const DIFFICULTY_SETTINGS = {
    [Difficulty.PEACEFUL]: { ENEMY_SPEED: 0.8, ENEMY_SPAWN_RATE: 2500, BULLET_COOLDOWN: 150 },
    [Difficulty.NOVICE]: { ENEMY_SPEED: 1.2, ENEMY_SPAWN_RATE: 1800, BULLET_COOLDOWN: 160 },
    [Difficulty.EASY]: { ENEMY_SPEED: 1.5, ENEMY_SPAWN_RATE: 1200, BULLET_COOLDOWN: 180 },
    [Difficulty.NORMAL]: { ENEMY_SPEED: 2, ENEMY_SPAWN_RATE: 1000, BULLET_COOLDOWN: 200 },
    [Difficulty.HARD]: { ENEMY_SPEED: 3, ENEMY_SPAWN_RATE: 700, BULLET_COOLDOWN: 220 },
    [Difficulty.NIGHTMARE]: { ENEMY_SPEED: 3.5, ENEMY_SPAWN_RATE: 600, BULLET_COOLDOWN: 230 },
    [Difficulty.INSANE]: { ENEMY_SPEED: 4, ENEMY_SPAWN_RATE: 500, BULLET_COOLDOWN: 240 },
    [Difficulty.IMPOSSIBLE]: { ENEMY_SPEED: 5, ENEMY_SPAWN_RATE: 350, BULLET_COOLDOWN: 250 },
    [Difficulty.HELL]: { ENEMY_SPEED: 6, ENEMY_SPAWN_RATE: 300, BULLET_COOLDOWN: 260 },
    [Difficulty.APOCALYPSE]: { ENEMY_SPEED: 7, ENEMY_SPAWN_RATE: 250, BULLET_COOLDOWN: 270 },
    [Difficulty.ETERNAL_SUFFERING]: { ENEMY_SPEED: 8, ENEMY_SPAWN_RATE: 220, BULLET_COOLDOWN: 280 },
    [Difficulty.THE_VOID]: { ENEMY_SPEED: 9, ENEMY_SPAWN_RATE: 200, BULLET_COOLDOWN: 290 },
};

export const COURSES: Record<Difficulty, EnemyType[]> = {
    [Difficulty.PEACEFUL]: [EnemyType.GRUNT],
    [Difficulty.NOVICE]: [EnemyType.GRUNT, EnemyType.GRUNT, EnemyType.SINE_WAVE],
    [Difficulty.EASY]: [EnemyType.GRUNT, EnemyType.SINE_WAVE],
    [Difficulty.NORMAL]: [EnemyType.GRUNT, EnemyType.SINE_WAVE, EnemyType.SINE_WAVE],
    [Difficulty.HARD]: [EnemyType.GRUNT, EnemyType.SINE_WAVE, EnemyType.SHOOTER],
    [Difficulty.NIGHTMARE]: [EnemyType.SINE_WAVE, EnemyType.SHOOTER],
    [Difficulty.INSANE]: [EnemyType.SINE_WAVE, EnemyType.SHOOTER, EnemyType.SHOOTER],
    [Difficulty.IMPOSSIBLE]: [EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SINE_WAVE],
    [Difficulty.HELL]: [EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SINE_WAVE, EnemyType.SHOOTER],
    [Difficulty.APOCALYPSE]: [EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER],
    [Difficulty.ETERNAL_SUFFERING]: [EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER],
    [Difficulty.THE_VOID]: [EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER, EnemyType.SHOOTER],
};

type BossStat = { name: string; hp: number; width: number; height: number; attackPatterns: AttackPattern[]; attackCooldown: number; score: number; creditReward: number; movementPattern: 'sine' | 'linear'; };

export const BOSS_STATS: Record<Difficulty, BossStat> = {
    [Difficulty.PEACEFUL]: { name: "감시자", hp: 2000, width: 120, height: 80, attackPatterns: [AttackPattern.STRAIGHT], attackCooldown: 2000, score: 5000, creditReward: 500, movementPattern: 'linear' },
    [Difficulty.NOVICE]: { name: "파수꾼", hp: 3500, width: 130, height: 90, attackPatterns: [AttackPattern.STRAIGHT], attackCooldown: 1700, score: 7500, creditReward: 750, movementPattern: 'linear' },
    [Difficulty.EASY]: { name: "선봉장", hp: 5000, width: 140, height: 100, attackPatterns: [AttackPattern.STRAIGHT, AttackPattern.SPREAD], attackCooldown: 1500, score: 10000, creditReward: 1000, movementPattern: 'sine' },
    [Difficulty.NORMAL]: { name: "저거넛", hp: 8000, width: 150, height: 110, attackPatterns: [AttackPattern.SPREAD], attackCooldown: 1300, score: 15000, creditReward: 1500, movementPattern: 'sine' },
    [Difficulty.HARD]: { name: "파괴자", hp: 12000, width: 160, height: 120, attackPatterns: [AttackPattern.BURST], attackCooldown: 1100, score: 20000, creditReward: 2000, movementPattern: 'sine' },
    [Difficulty.NIGHTMARE]: { name: "섬멸자", hp: 18000, width: 170, height: 130, attackPatterns: [AttackPattern.SPREAD, AttackPattern.BURST], attackCooldown: 900, score: 30000, creditReward: 3000, movementPattern: 'sine' },
    [Difficulty.INSANE]: { name: "공허약탈자", hp: 25000, width: 180, height: 140, attackPatterns: [AttackPattern.WAVE, AttackPattern.RANDOM_SPRAY], attackCooldown: 700, score: 50000, creditReward: 5000, movementPattern: 'sine' },
    [Difficulty.IMPOSSIBLE]: { name: "종언", hp: 40000, width: 200, height: 150, attackPatterns: [AttackPattern.COMBO], attackCooldown: 500, score: 100000, creditReward: 10000, movementPattern: 'sine' },
    [Difficulty.HELL]: { name: "아바돈", hp: 60000, width: 210, height: 160, attackPatterns: [AttackPattern.COMBO, AttackPattern.WAVE], attackCooldown: 400, score: 150000, creditReward: 15000, movementPattern: 'sine' },
    [Difficulty.APOCALYPSE]: { name: "아자토스", hp: 99999, width: 220, height: 170, attackPatterns: [AttackPattern.COMBO, AttackPattern.COMBO], attackCooldown: 300, score: 250000, creditReward: 25000, movementPattern: 'sine' },
    [Difficulty.ETERNAL_SUFFERING]: { name: "네메시스", hp: 120000, width: 230, height: 180, attackPatterns: [AttackPattern.COMBO, AttackPattern.RANDOM_SPRAY], attackCooldown: 250, score: 300000, creditReward: 30000, movementPattern: 'sine' },
    [Difficulty.THE_VOID]: { name: "공허 군주", hp: 150000, width: 240, height: 190, attackPatterns: [AttackPattern.COMBO, AttackPattern.COMBO, AttackPattern.RANDOM_SPRAY], attackCooldown: 200, score: 500000, creditReward: 50000, movementPattern: 'sine' },
};

export const QUEST_LIST: Quest[] = [
    { id: 'rookie_hunter', type: 'destroyEnemies', title: '신입 사냥꾼', description: '적 10기 격파', goal: 10, reward: 500, creditReward: 50 },
    { id: 'skilled_pilot', type: 'destroyEnemies', title: '숙련된 조종사', description: '적 25기 격파', goal: 25, reward: 1500, creditReward: 150 },
    { id: 'indomitable_guardian', type: 'destroyEnemies', title: '불굴의 수호자', description: '적 40기 격파', goal: 40, reward: 2500, creditReward: 250 },
    { id: 'ace_destroyer', type: 'destroyEnemies', title: '에이스 파일럿', description: '적 50기 격파', goal: 50, reward: 3500, creditReward: 350 },
    { id: 'veteran_warrior', type: 'destroyEnemies', title: '베테랑 용사', description: '적 75기 격파', goal: 75, reward: 5500, creditReward: 550 },
    { id: 'galactic_threat', type: 'destroyEnemies', title: '은하계의 위협', description: '적 100기 격파', goal: 100, reward: 8000, creditReward: 800 },
    { id: 'elite_commando', type: 'destroyEnemies', title: '엘리트 특공대', description: '적 125기 격파', goal: 125, reward: 10000, creditReward: 1000 },
    { id: 'legendary_hunter', type: 'destroyEnemies', title: '전설적인 사냥꾼', description: '적 150기 격파', goal: 150, reward: 12000, creditReward: 1200 },
    { id: 'one_man_army', type: 'destroyEnemies', title: '일인 군단', description: '적 175기 격파', goal: 175, reward: 16000, creditReward: 1600 },
    { id: 'galaxy_savior', type: 'destroyEnemies', title: '은하계의 구원자', description: '적 200기 격파', goal: 200, reward: 20000, creditReward: 2000 },
    { id: 'deity_of_war', type: 'destroyEnemies', title: '전쟁의 화신', description: '적 250기 격파', goal: 250, reward: 25000, creditReward: 2500 },
    { id: 'adept_destroyer', type: 'destroyEnemies', title: '숙련된 파괴자', description: '적 300기 격파', goal: 300, reward: 30000, creditReward: 3000 },
    { id: 'galactic_champion', type: 'destroyEnemies', title: '은하계의 챔피언', description: '적 350기 격파', goal: 350, reward: 35000, creditReward: 3500 },
    { id: 'cosmic_scourge', type: 'destroyEnemies', title: '우주의 재앙', description: '적 400기 격파', goal: 400, reward: 40000, creditReward: 4000 }
];

export const WINNING_QUEST_ID = 'cosmic_scourge';

export const SKIN_LIST: Skin[] = [
    { id: 'default', name: '기본형', price: 0, primaryColor: '#06b6d4', shadowColor: '#0891b2', cockpitColor: '#facc15', skill: { type: SkillType.PASSIVE_SCORE_BOOST, name: '점수 부스트', description: '패시브: 적 격파 시 1.2배의 추가 점수를 획득합니다.' } },
    { id: 'viper', name: '바이퍼 스트라이크', price: 1500, primaryColor: '#22c55e', shadowColor: '#16a34a', cockpitColor: '#fef08a', skill: { type: SkillType.PASSIVE_PIERCING, name: '관통탄', description: '패시브: 총알이 적 한 기를 관통합니다.' } },
    { id: 'phoenix', name: '피닉스 파이어', price: 3000, primaryColor: '#f97316', shadowColor: '#ef4444', cockpitColor: '#fefce8', skill: { type: SkillType.ACTIVE_BOMB, name: '불사조의 불꽃', description: '액티브 (Shift): 화면의 모든 적을 파괴하는 폭탄을 발사합니다.', cooldown: 30 } },
    { id: 'ghost', name: '고스트 프로토콜', price: 4000, primaryColor: '#e5e7eb', shadowColor: '#9ca3af', cockpitColor: '#374151', skill: { type: SkillType.ACTIVE_INVINCIBILITY, name: '유령 프로토콜', description: '액티브 (Shift): 3초간 무적 상태가 됩니다.', cooldown: 20, duration: 3 } },
    { id: 'chrono_walker', name: '템포럴 워커', price: 6000, primaryColor: '#6366f1', shadowColor: '#4f46e5', cockpitColor: '#a5b4fc', skill: { type: SkillType.ACTIVE_TIME_SLOW, name: '크로노 브레이크', description: '액티브 (Shift): 5초간 적의 이동 속도와 생성 속도를 늦춥니다.', cooldown: 25, duration: 5 } },
    { id: 'chrono_lancer', name: '크로노 랜서', price: 7500, primaryColor: '#ec4899', shadowColor: '#db2777', cockpitColor: '#fbcfe8', skill: { type: SkillType.PASSIVE_HASTE, name: '가속', description: '패시브: 총알의 속도와 연사력이 증가합니다.' } },
    { id: 'aegis_guardian', name: '이지스 가디언', price: 10000, primaryColor: '#f5f5f5', shadowColor: '#e5e5e5', cockpitColor: '#0ea5e9', skill: { type: SkillType.PASSIVE_SHIELD, name: '보호막', description: '패시브: 게임 시작 시 한 번의 피격을 막아주는 보호막을 가집니다.' } },
    { id: 'void_ripper', name: '보이드 리퍼', price: 12000, primaryColor: '#171717', shadowColor: '#404040', cockpitColor: '#f43f5e', skill: { type: SkillType.PASSIVE_VAMPIRISM, name: '흡혈', description: '패시브: 적을 격파할 때마다 액티브 스킬의 재사용 대기시간이 0.5초 감소합니다.' } },
    { id: 'pulsar_disruptor', name: '펄서 디스럽터', price: 8500, primaryColor: '#d946ef', shadowColor: '#c026d3', cockpitColor: '#a78bfa', skill: { type: SkillType.ACTIVE_PULSE_WAVE, name: '펄스 웨이브', description: '액티브 (Shift): 전방으로 충격파를 발사하여 적을 쓸어버립니다.', cooldown: 15 } },
    { id: 'phase_shifter', name: '위상 전환기', price: 9000, primaryColor: '#fde047', shadowColor: '#eab308', cockpitColor: '#84cc16', skill: { type: SkillType.ACTIVE_TELEPORT, name: '위상 도약', description: '액티브 (Shift): 맵 안의 무작위 가로 위치로 순간이동합니다.', cooldown: 8 } },
    { id: 'midas_touch', name: '미다스의 손길', price: 15000, primaryColor: '#ca8a04', shadowColor: '#a16207', cockpitColor: '#fef9c3', skill: { type: SkillType.PASSIVE_CREDIT_DROPS, name: '황금의 손길', description: '패시브: 적 격파 시 추가 크레딧을 드랍합니다.' } },
    { id: 'drone_commander', name: '드론 사령관', price: 18000, primaryColor: '#6b7280', shadowColor: '#4b5563', cockpitColor: '#10b981', skill: { type: SkillType.PASSIVE_DRONE_SUPPORT, name: '지원 드론', description: '패시브: 플레이어를 따라다니며 자동 공격하는 드론을 소환합니다.' } },
    { id: 'glass_cannon', name: '글래스 캐논', price: 20000, primaryColor: '#fca5a5', shadowColor: '#ef4444', cockpitColor: '#fef2f2', skill: { type: SkillType.ACTIVE_GLASS_CANNON, name: '오버로드', description: '액티브 (Shift): 10초간 총알이 2줄로 발사되지만 피격 판정이 커집니다.', cooldown: 20, duration: 10 } },
    { id: 'time_rewinder', name: '시간 역행자', price: 25000, primaryColor: '#818cf8', shadowColor: '#6366f1', cockpitColor: '#e0e7ff', skill: { type: SkillType.ACTIVE_RECALL, name: '시간 도약', description: '액티브 (Shift): 5초 전의 위치로 되돌아갑니다.', cooldown: 18 } },
    { id: 'black_hole_generator', name: '블랙홀 생성기', price: 30000, primaryColor: '#1e293b', shadowColor: '#0f172a', cockpitColor: '#a78bfa', skill: { type: SkillType.ACTIVE_GRAVITY_WELL, name: '중력장', description: '액티브 (Shift): 5초간 주변의 적과 아이템을 끌어당기는 중력장을 생성합니다.', cooldown: 25, duration: 5 } },
    { id: 'berserker', name: '버서커', price: 28000, primaryColor: '#dc2626', shadowColor: '#991b1b', cockpitColor: '#fee2e2', skill: { type: SkillType.ACTIVE_TURRET_MODE, name: '포탑 모드', description: '액티브 (Shift): 5초간 이동 불가 상태가 되는 대신, 연사력이 3배 증가합니다.', cooldown: 20, duration: 5 } },
    { id: 'stormcaller', name: '뇌신', price: 35000, primaryColor: '#f59e0b', shadowColor: '#d97706', cockpitColor: '#f0f9ff', skill: { type: SkillType.PASSIVE_CHAIN_LIGHTNING, name: '연쇄 번개', description: '패시브: 총알 명중 시 25% 확률로 주변 적에게 번개가 뻗어나갑니다.' } },
    { id: 'nano_repair_bot', name: '나노 수리봇', price: 40000, primaryColor: '#f0f9ff', shadowColor: '#e0f2fe', cockpitColor: '#0ea5e9', skill: { type: SkillType.PASSIVE_SHIELD_REGEN, name: '나노 재생', description: '패시브: 10초 동안 피해를 입지 않으면 보호막이 재생됩니다.' } },
    { id: 'thorn_armor', name: '가시 갑옷', price: 45000, primaryColor: '#44403c', shadowColor: '#292524', cockpitColor: '#dc2626', skill: { type: SkillType.PASSIVE_SHIELD_EXPLOSION, name: '반격', description: '패시브: 보호막이 파괴될 때 폭발하여 주변의 적과 총알을 제거합니다.' } },
    { id: 'legion_commander', name: '군단 지휘관', price: 50000, primaryColor: '#581c87', shadowColor: '#3b0764', cockpitColor: '#facc15', skill: { type: SkillType.ACTIVE_SUMMON_PHANTOMS, name: '유령 소환', description: '액티브 (Shift): 8초간 플레이어의 사격을 따라하는 유령 전투기 2기를 소환합니다.', cooldown: 30, duration: 8 } },
];

export const ENDING_STORIES: Record<Difficulty, Ending> = {
    [Difficulty.PEACEFUL]: { title: '고요한 순찰', story: '은하계는 평화로웠고, 당신의 임무는 위협이 아닌 안식을 가져왔습니다. 당신의 비행은 별들 사이의 평화로운 춤이었습니다.' },
    [Difficulty.NOVICE]: { title: '새로운 여정', story: '첫 임무를 무사히 마친 당신. 은하계는 넓고, 당신의 이야기는 이제 막 시작되었습니다. 미래에 대한 희망과 함께 기지로 귀환합니다.' },
    [Difficulty.EASY]: { title: '승리의 서막', story: '적의 위협을 막아낸 당신은 함대의 영웅으로 떠올랐습니다. 이것은 위대한 전설의 시작일 뿐입니다.' },
    [Difficulty.NORMAL]: { title: '은하계의 수호자', story: '당신의 활약 덕분에 은하계는 위기에서 벗어났습니다. 당신의 이름은 수호자로서 역사에 기록될 것입니다.' },
    [Difficulty.HARD]: { title: '살아있는 전설', story: '수많은 역경을 뚫고 승리한 당신. 이제 당신의 이름은 전장을 누비는 조종사들 사이에서 살아있는 신화로 통합니다.' },
    [Difficulty.NIGHTMARE]: { title: '끝없는 전쟁', story: '악몽과도 같은 전투에서 승리했지만, 우주의 어둠 속에서 새로운 위협이 꿈틀거립니다. 당신의 전쟁은 아직 끝나지 않았습니다.' },
    [Difficulty.INSANE]: { title: '우주적 공포', story: '광기의 심연을 들여다본 당신은, 이제 그 자신이 되었습니다. 당신의 존재는 은하계에 새로운 형태의 공포로 군림합니다.' },
    [Difficulty.IMPOSSIBLE]: { title: '차원을 넘어선 자', story: '불가능을 극복한 당신은 더 이상 필멸자가 아닙니다. 당신은 물리적 한계를 초월하여, 우주의 법칙 그 자체가 되었습니다.' },
    [Difficulty.HELL]: { title: '지옥의 지배자', story: '불지옥의 모든 것을 굴복시킨 당신은, 잿더미 위에 새로운 왕좌를 세웠습니다. 이제 지옥은 당신의 명령에 따라 움직입니다.' },
    [Difficulty.APOCALYPSE]: { title: '존재의 소멸', story: '종말을 이겨낸 당신의 힘은 현실의 구조 자체를 파괴했습니다. 모든 것이 사라진 백색의 공허 속에서, 당신은 최후의 존재이자 유일한 존재로 남았습니다.' },
    [Difficulty.ETERNAL_SUFFERING]: { title: '저주받은 승리', story: '모든 것을 정복했지만, 영원한 전쟁의 메아리 속에 홀로 남겨진 당신의 고독한 결말을 감상하세요.' },
    [Difficulty.THE_VOID]: { title: '마지막 침묵', story: '마침내 완전한 무(無)의 일부가 되어 사라지는, 당신의 마지막 서사를 확인하세요.' },
};

export const UPGRADE_DEFINITIONS: Record<keyof PlayerUpgrades, UpgradeDefinition> = {
    fireRate: {
        id: 'fireRate',
        name: '연사력 강화',
        description: (level) => `총알의 재사용 대기시간을 영구적으로 감소시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(100 * Math.pow(1.18, level)),
        getEffect: (level) => 0.9 * (level / 50), 
        formatEffect: (effect) => `-${(effect * 100).toFixed(1)}% 쿨다운`,
    },
    playerSpeed: {
        id: 'playerSpeed',
        name: '기동성 향상',
        description: (level) => `플레이어의 이동 속도를 영구적으로 증가시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(150 * Math.pow(1.2, level)),
        getEffect: (level) => PLAYER_SPEED * 0.5 * (level / 50),
        formatEffect: (effect) => `+${effect.toFixed(2)}`,
    },
    creditGain: {
        id: 'creditGain',
        name: '수익 증대',
        description: (level) => `모든 경로로 얻는 크레딧 획득량을 영구적으로 증가시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(500 * Math.pow(1.25, level)),
        getEffect: (level) => 1 + 9 * (level / 50),
        formatEffect: (effect) => `x${effect.toFixed(2)}`,
    },
    bulletDamage: {
        id: 'bulletDamage',
        name: '총알 공격력',
        description: (level) => `총알의 기본 공격력을 영구적으로 증가시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(250 * Math.pow(1.25, level)),
        getEffect: (level) => (BULLET_BASE_DAMAGE * 14) * (level / 50),
        formatEffect: (effect) => `+${effect.toFixed(0)}`,
    },
    skillCooldown: {
        id: 'skillCooldown',
        name: '스킬 쿨다운 감소',
        description: (level) => `모든 액티브 스킬의 재사용 대기시간을 영구적으로 감소시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(400 * Math.pow(1.22, level)),
        getEffect: (level) => 0.9 * (level / 50), 
        formatEffect: (effect) => `-${(effect * 100).toFixed(1)}% 쿨다운`,
    },
    pickupRadius: {
        id: 'pickupRadius',
        name: '아이템 획득 범위',
        description: (level) => `크레딧 아이템을 자동으로 획득하는 범위를 증가시킵니다. 현재 레벨: ${level}`,
        maxLevel: 50,
        getCost: (level) => Math.floor(80 * Math.pow(1.15, level)),
        getEffect: (level) => 300 * (level / 50), 
        formatEffect: (effect) => `+${effect.toFixed(0)}px`,
    },
};