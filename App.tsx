import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Player } from './components/Player';
import { Bullet } from './components/Bullet';
import { Enemy } from './components/Enemy';
import { Explosion } from './components/Explosion';
import { CreditPickup } from './components/ScorePickup';
import { Drone } from './components/Drone';
import { GravityWell } from './components/GravityWell';
import { ChainLightning } from './components/ChainLightning';
import { Phantom } from './components/Phantom';
import { DeviceSelectionScreen } from './components/DeviceSelectionScreen';
import { MobileControls } from './components/MobileControls';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { GameUI } from './components/GameUI';
import { QuestUI } from './components/QuestUI';
import { Notification } from './components/Notification';
import { SkinsScreen } from './components/SkinsScreen';
import { QuestsScreen } from './components/QuestsScreen';
import { UpgradesScreen } from './components/UpgradesScreen';
import { EndingScreen } from './components/EndingScreen';
import { SkillUI } from './components/SkillUI';
import { MusicToggleButton } from './components/MusicToggleButton';
import { PauseButton } from './components/PauseButton';
import { PauseScreen } from './components/PauseScreen';
import { Boss } from './components/Boss';
import { EnemyBullet } from './components/EnemyBullet';
import { BossHealthBar } from './components/BossHealthBar';
import { DevPanel } from './components/DevPanel';
import { SettingsScreen } from './components/SettingsScreen';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboardInput } from './hooks/useKeyboardInput';
import { GameState, Difficulty, SkillType, AttackPattern, EnemyType, DeviceType, type PlayerState, type BulletState, type EnemyState, type ExplosionState, type ActiveQuest, type CreditPickupState, type DroneState, type GravityWellState, type ChainLightningState, type Position, type BossState, type EnemyBulletState, type PlayerUpgrades, type PhantomState } from './types';
import * as C from './constants';

const App: React.FC = () => {
    // Game State
    const [gameState, setGameState] = useState<GameState>(GameState.DEVICE_SELECTION);
    const [deviceType, setDeviceType] = useState<DeviceType | null>(null);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState<number>(() => {
        const savedHighScore = localStorage.getItem('galactic_high_score');
        return savedHighScore ? parseInt(savedHighScore, 10) : 0;
    });
    const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.NORMAL);
    
    // Player & Skin State
    const [player, setPlayer] = useState<PlayerState | null>(null);
    const [selectedSkinId, setSelectedSkinId] = useState<string>(C.SKIN_LIST[0].id);

     // Credit, Unlock, Upgrade State
    const [credits, setCredits] = useState<number>(() => {
        const savedCredits = localStorage.getItem('galactic_credits');
        return savedCredits ? parseInt(savedCredits, 10) : 0;
    });
    const [unlockedSkinIds, setUnlockedSkinIds] = useState<Set<string>>(() => {
        const savedSkins = localStorage.getItem('galactic_unlocked_skins');
        return savedSkins ? new Set(JSON.parse(savedSkins)) : new Set([C.SKIN_LIST[0].id]);
    });
    const [upgrades, setUpgrades] = useState<PlayerUpgrades>(() => {
        const savedUpgrades = localStorage.getItem('galactic_upgrades');
        const defaultUpgrades: PlayerUpgrades = {
            fireRate: 0,
            playerSpeed: 0,
            creditGain: 0,
            bulletDamage: 0,
            skillCooldown: 0,
            pickupRadius: 0,
        };
        return savedUpgrades ? { ...defaultUpgrades, ...JSON.parse(savedUpgrades) } : defaultUpgrades;
    });
    const [sensitivity, setSensitivity] = useState<number>(() => {
        const savedSensitivity = localStorage.getItem('galactic_sensitivity');
        return savedSensitivity ? parseFloat(savedSensitivity) : 1;
    });

    // Game Objects
    const [bullets, setBullets] = useState<BulletState[]>([]);
    const [enemies, setEnemies] = useState<EnemyState[]>([]);
    const [explosions, setExplosions] = useState<ExplosionState[]>([]);
    const [creditPickups, setCreditPickups] = useState<CreditPickupState[]>([]);
    const [drones, setDrones] = useState<DroneState[]>([]);
    const [lastEnemySpawn, setLastEnemySpawn] = useState(0);

    // Boss State
    const [boss, setBoss] = useState<BossState | null>(null);
    const [enemyBullets, setEnemyBullets] = useState<EnemyBulletState[]>([]);

    // Quest & Notification State
    const [activeQuest, setActiveQuest] = useState<ActiveQuest | null>(null);
    const [notification, setNotification] = useState<string | null>(null);

    // Skill State
    const [isTimeSlowed, setIsTimeSlowed] = useState(false);
    const [gravityWells, setGravityWells] = useState<GravityWellState[]>([]);
    const [chainLightnings, setChainLightnings] = useState<ChainLightningState[]>([]);
    const [phantoms, setPhantoms] = useState<PhantomState[]>([]);
    
    // Control State
    const [isAutoFireOn, setIsAutoFireOn] = useState(false);

    // Music State
    const [isMusicOn, setIsMusicOn] = useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);
    
    // Developer Mode State
    const [isDevMode, setIsDevMode] = useState(false);
    const [devModeSequence, setDevModeSequence] = useState<string>('');
    const [devGodMode, setDevGodMode] = useState(false);
    const [devNoCooldown, setDevNoCooldown] = useState(false);
    const [devAllSkinsUnlocked, setDevAllSkinsUnlocked] = useState(false);
    const [backupUnlockedSkinIds, setBackupUnlockedSkinIds] = useState<Set<string> | null>(null);
    const [devMaxUpgrades, setDevMaxUpgrades] = useState(false);
    const [backupUpgrades, setBackupUpgrades] = useState<PlayerUpgrades | null>(null);


    // Unified Input State
    const [activeInputs, setActiveInputs] = useState<Set<string>>(new Set());

    // Save High Score
    useEffect(() => {
        if (score > highScore) {
            setHighScore(score);
        }
    }, [score, highScore]);
    
    useEffect(() => {
        localStorage.setItem('galactic_high_score', highScore.toString());
    }, [highScore]);

    const keyActionMap = useMemo(() => {
        const map: Record<string, string> = {};
        Object.entries(C.PLAYER_CONTROLS).forEach(([action, keys]) => {
            keys.forEach(key => { map[key] = action; });
        });
        return map;
    }, []);

    const handleKeyDown = useCallback((code: string) => {
        const action = keyActionMap[code];
        if (action) setActiveInputs(prev => new Set(prev).add(action));

        if ((gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT) && code === 'KeyE') {
             if (!(document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement)) {
                setIsAutoFireOn(prev => !prev);
             }
        }
    }, [keyActionMap, gameState]);

    const handleKeyUp = useCallback((code: string) => {
        const action = keyActionMap[code];
        if (action) setActiveInputs(prev => {
            const newInputs = new Set(prev);
            newInputs.delete(action);
            return newInputs;
        });
    }, [keyActionMap]);

    useKeyboardInput({ onKeyDown: handleKeyDown, onKeyUp: handleKeyUp });
    
    const handleActionStart = useCallback((action: string) => {
        setActiveInputs(prev => new Set(prev).add(action));
    }, []);

    const handleActionEnd = useCallback((action: string) => {
        setActiveInputs(prev => {
            const newInputs = new Set(prev);
            newInputs.delete(action);
            return newInputs;
        });
    }, []);

    useEffect(() => {
        audioRef.current = document.getElementById('background-music') as HTMLAudioElement;
        if (audioRef.current) {
            audioRef.current.volume = 0.5; // Set a reasonable volume
        }
    }, []);

    const toggleMusic = useCallback(() => {
        setIsMusicOn(prev => !prev);
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            if (isMusicOn && (gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT)) {
                audioRef.current.play().catch(error => {
                    console.warn("음악 자동 재생이 차단되었습니다. 사용자의 상호작용이 필요합니다.", error);
                    setIsMusicOn(false);
                });
            } else {
                audioRef.current.pause();
            }
        }
    }, [isMusicOn, gameState]);
    
    // Developer Mode Activation Listener
    useEffect(() => {
        if (gameState !== GameState.READY) {
            setDevModeSequence('');
            return;
        }
    
        const DEV_SEQUENCE_STRING = 'devmode';
        const codeMap: { [key: string]: string } = {
            'KeyD': 'd', 'KeyE': 'e', 'KeyV': 'v', 'KeyM': 'm', 'KeyO': 'o'
        };

        const handleDevKey = (e: KeyboardEvent) => {
            if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) {
                return;
            }
    
            const char = codeMap[e.code];
            if (char) {
                setDevModeSequence(prev => {
                    const newSequence = (prev + char).slice(-DEV_SEQUENCE_STRING.length);
                    
                    if (newSequence === DEV_SEQUENCE_STRING) {
                        setIsDevMode(isDev => {
                            const newDevState = !isDev;
                            setNotification(`개발자 모드 ${newDevState ? '활성화' : '비활성화'}`);
                            setTimeout(() => setNotification(null), 2000);
                            return newDevState;
                        });
                        return ''; 
                    }
                    return newSequence;
                });
            }
        };
    
        window.addEventListener('keydown', handleDevKey);
        return () => window.removeEventListener('keydown', handleDevKey);
    }, [gameState]);


    // Developer Mode Cheat Key Listener
    useEffect(() => {
        if (!isDevMode) return;

        const handleCheatKeys = (e: KeyboardEvent) => {
            switch(e.code) {
                case 'KeyG': setDevGodMode(g => !g); break;
                case 'KeyN': setDevNoCooldown(n => !n); break;
                case 'KeyC': setCredits(c => c + 100000000); break;
                case 'KeyU':
                    setDevAllSkinsUnlocked(isUnlocked => {
                        if (!isUnlocked) { // Turning ON
                            setBackupUnlockedSkinIds(unlockedSkinIds);
                            setUnlockedSkinIds(new Set(C.SKIN_LIST.map(s => s.id)));
                        } else { // Turning OFF
                            if (backupUnlockedSkinIds) {
                                setUnlockedSkinIds(backupUnlockedSkinIds);
                            }
                        }
                        return !isUnlocked;
                    });
                    break;
                case 'KeyP':
                    setDevMaxUpgrades(isMaxed => {
                        if (!isMaxed) { // Turning ON
                            setBackupUpgrades(upgrades);
                            const maxedUpgrades: PlayerUpgrades = { ...upgrades };
                            for (const key in C.UPGRADE_DEFINITIONS) {
                                const upgradeKey = key as keyof PlayerUpgrades;
                                maxedUpgrades[upgradeKey] = C.UPGRADE_DEFINITIONS[upgradeKey].maxLevel;
                            }
                            setUpgrades(maxedUpgrades);
                        } else { // Turning OFF
                            if (backupUpgrades) {
                                setUpgrades(backupUpgrades);
                            }
                        }
                        return !isMaxed;
                    });
                    break;
                case 'KeyK': 
                    if (gameState === GameState.PLAYING) {
                       setEnemies(prevEnemies => {
                           const newExplosions: ExplosionState[] = prevEnemies.map(enemy => ({
                               id: `explosion-${enemy.id}-${Date.now()}`,
                               position: { x: enemy.position.x + enemy.width / 2, y: enemy.position.y + enemy.height / 2 },
                               createdAt: Date.now(),
                               size: C.EXPLOSION_SIZE
                           }));
                           setExplosions(ex => [...ex, ...newExplosions]);
                           return [];
                       });
                    }
                    break;
                case 'KeyB':
                    if (gameState === GameState.BOSS_FIGHT && boss) {
                        setBoss(b => b ? { ...b, hp: Math.max(0, b.hp - 5000) } : null);
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleCheatKeys);
        return () => window.removeEventListener('keydown', handleCheatKeys);
    }, [isDevMode, gameState, boss, unlockedSkinIds, backupUnlockedSkinIds, upgrades, backupUpgrades]);


    const checkCollision = <T extends { position: { x: number, y: number }, width: number, height: number }, U extends { position: { x: number, y: number }, width: number, height: number }>(obj1: T, obj2: U): boolean => {
        return (
            obj1.position.x < obj2.position.x + obj2.width &&
            obj1.position.x + obj1.width > obj2.position.x &&
            obj1.position.y < obj2.position.y + obj2.height &&
            obj1.position.y + obj1.height > obj2.position.y
        );
    };

    const resetGameState = useCallback(() => {
        setScore(0);
        
        const playerSkin = C.SKIN_LIST.find(s => s.id === selectedSkinId) || C.SKIN_LIST[0];
        
        setPlayer({
            id: 'player1',
            skinId: playerSkin.id,
            position: { x: C.GAME_WIDTH / 2 - C.PLAYER_WIDTH / 2, y: C.GAME_HEIGHT - C.PLAYER_HEIGHT - 20 },
            width: C.PLAYER_WIDTH,
            height: C.PLAYER_HEIGHT,
            lastShotTime: 0,
            activeSkillLastUsed: 0,
            isInvincible: false,
            invincibleUntil: 0,
            hasShield: playerSkin.skill.type === SkillType.PASSIVE_SHIELD || playerSkin.skill.type === SkillType.PASSIVE_SHIELD_REGEN || playerSkin.skill.type === SkillType.PASSIVE_SHIELD_EXPLOSION,
            isGlassCannonActive: false,
            glassCannonUntil: 0,
            positionHistory: [],
            isTurretModeActive: false,
            turretModeUntil: 0,
            lastDamageTime: 0,
        });

        setBullets([]);
        setEnemies([]);
        setEnemyBullets([]);
        setExplosions([]);
        setCreditPickups([]);
        setDrones([]);
        setGravityWells([]);
        setChainLightnings([]);
        setPhantoms([]);
        setBoss(null);
        setLastEnemySpawn(Date.now());
        setIsTimeSlowed(false);
        setIsAutoFireOn(false);
    }, [selectedSkinId]);

    const startGame = useCallback((diff: Difficulty) => {
        setDifficulty(diff);
        resetGameState();
        setGameState(GameState.PLAYING);
        if (isMusicOn) {
            audioRef.current?.play().catch(console.error);
        }
    }, [resetGameState, isMusicOn]);

    const pauseGame = useCallback(() => {
        if (gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT) {
            setGameState(GameState.PAUSED);
            if(isMusicOn) audioRef.current?.pause();
        }
    }, [gameState, isMusicOn]);

    const resumeGame = useCallback(() => {
        if (gameState === GameState.PAUSED) {
            setGameState(boss ? GameState.BOSS_FIGHT : GameState.PLAYING);
             if(isMusicOn) audioRef.current?.play().catch(console.error);
        }
    }, [gameState, boss, isMusicOn]);

    const gameOver = useCallback(() => {
        setGameState(GameState.GAME_OVER);
        if(isMusicOn) audioRef.current?.pause();
    }, [isMusicOn]);

    const goToMenu = useCallback(() => {
        setGameState(GameState.READY);
        setActiveQuest(null);
    }, []);

    const handleSelectSkin = useCallback((skinId: string) => {
        setSelectedSkinId(skinId);
        setGameState(GameState.READY);
    }, []);

    const handleSelectQuest = useCallback((questId: string) => {
        const quest = C.QUEST_LIST.find(q => q.id === questId);
        if (quest) {
            setActiveQuest({ quest, progress: 0 });
        }
        setGameState(GameState.READY);
    }, []);
    
    // Save/Load Logic
    const saveData = useCallback(() => {
        localStorage.setItem('galactic_credits', credits.toString());
        localStorage.setItem('galactic_unlocked_skins', JSON.stringify(Array.from(unlockedSkinIds)));
        localStorage.setItem('galactic_upgrades', JSON.stringify(upgrades));
        localStorage.setItem('galactic_sensitivity', sensitivity.toString());
    }, [credits, unlockedSkinIds, upgrades, sensitivity]);

    const loadData = useCallback(() => {
         const savedCredits = localStorage.getItem('galactic_credits');
         if(savedCredits) setCredits(parseInt(savedCredits, 10));

         const savedSkins = localStorage.getItem('galactic_unlocked_skins');
         if(savedSkins) setUnlockedSkinIds(new Set(JSON.parse(savedSkins)));
         
         const savedUpgrades = localStorage.getItem('galactic_upgrades');
         if(savedUpgrades) {
            const defaultUpgrades: PlayerUpgrades = { fireRate: 0, playerSpeed: 0, creditGain: 0, bulletDamage: 0, skillCooldown: 0, pickupRadius: 0 };
            setUpgrades({ ...defaultUpgrades, ...JSON.parse(savedUpgrades) });
         }

         const savedSensitivity = localStorage.getItem('galactic_sensitivity');
         if(savedSensitivity) setSensitivity(parseFloat(savedSensitivity));

    }, []);

    const handleManualSave = useCallback(() => {
        saveData();
        setNotification("진행 상황 저장 완료!");
        setTimeout(() => setNotification(null), 2000);
    }, [saveData]);
    
    const handleManualLoad = useCallback(() => {
        loadData();
        setNotification("불러오기 완료!");
        setTimeout(() => setNotification(null), 2000);
    }, [loadData]);


    const purchaseSkin = useCallback((skinId: string) => {
        const skin = C.SKIN_LIST.find(s => s.id === skinId);
        if (skin && credits >= skin.price) {
            setCredits(c => c - skin.price);
            setUnlockedSkinIds(prev => {
                const newSet = new Set(prev).add(skinId);
                localStorage.setItem('galactic_unlocked_skins', JSON.stringify(Array.from(newSet)));
                return newSet;
            });
        }
    }, [credits]);

    const purchaseUpgrade = useCallback((upgradeId: keyof PlayerUpgrades) => {
        const def = C.UPGRADE_DEFINITIONS[upgradeId];
        const currentLevel = upgrades[upgradeId] || 0;
        if (currentLevel < def.maxLevel) {
            const cost = def.getCost(currentLevel);
            if (credits >= cost) {
                setCredits(c => c - cost);
                setUpgrades(u => {
                    const newUpgrades = { ...u, [upgradeId]: currentLevel + 1 };
                    localStorage.setItem('galactic_upgrades', JSON.stringify(newUpgrades));
                    return newUpgrades;
                });
            }
        }
    }, [credits, upgrades]);
    
    const setUpgradeLevel = useCallback((upgradeId: keyof PlayerUpgrades, level: number) => {
        const def = C.UPGRADE_DEFINITIONS[upgradeId];
        const clampedLevel = Math.max(0, Math.min(level, def.maxLevel));
        setUpgrades(u => ({ ...u, [upgradeId]: clampedLevel }));
    }, []);

    // Effect for auto-saving on change
    useEffect(() => {
        localStorage.setItem('galactic_credits', credits.toString());
    }, [credits]);

    const startBossFight = useCallback(() => {
        const bossStats = C.BOSS_STATS[difficulty];
        setBoss({
            id: `boss-${difficulty}`,
            position: { x: C.GAME_WIDTH / 2 - bossStats.width / 2, y: 50 },
            width: bossStats.width,
            height: bossStats.height,
            hp: bossStats.hp,
            maxHp: bossStats.hp,
            name: bossStats.name,
            attackPatterns: bossStats.attackPatterns,
            lastAttackTime: 0,
            attackCooldown: bossStats.attackCooldown,
            movementPattern: bossStats.movementPattern,
            movementDirection: 1,
            score: bossStats.score,
            creditReward: bossStats.creditReward,
        });
        setEnemies([]);
        setGameState(GameState.BOSS_FIGHT);
    }, [difficulty]);

    const gameLoop = useCallback(() => {
        if (!player) return;
        const now = Date.now();
        let isGameOver = false;

        // --- Prepare for next state ---
        let nextPlayer = { ...player };
        let nextBullets: BulletState[] = [];
        let nextEnemies: EnemyState[] = [];
        let nextEnemyBullets: EnemyBulletState[] = [];
        let nextExplosions: ExplosionState[] = [];
        let newPickupsThisFrame: CreditPickupState[] = [];
        let nextDrones: DroneState[] = [];
        let nextGravityWells = [...gravityWells];
        let nextChainLightnings: ChainLightningState[] = [];
        let nextPhantoms = [...phantoms];
        let nextBoss = boss ? { ...boss } : null;
        let nextTimeSlowed = isTimeSlowed;
        
        let scoreToAdd = 0;
        let creditsToAdd = 0;
        let questProgressToAdd = 0;

        // --- Helper for creating explosions ---
        const createExplosionObject = (at: Position, size: number, id: string) => ({
            id: `explosion-${id}-${now}`,
            position: { x: at.x - size / 2, y: at.y - size / 2 },
            createdAt: now,
            size
        });

        // --- Time Factor & Difficulty ---
        const timeFactor = isTimeSlowed ? 0.4 : 1;
        const { ENEMY_SPEED, ENEMY_SPAWN_RATE, BULLET_COOLDOWN } = C.DIFFICULTY_SETTINGS[difficulty];

        // --- Upgrade Effects ---
        const fireRateUpgrade = C.UPGRADE_DEFINITIONS.fireRate.getEffect(upgrades.fireRate);
        const speedUpgrade = C.UPGRADE_DEFINITIONS.playerSpeed.getEffect(upgrades.playerSpeed);
        const creditUpgrade = C.UPGRADE_DEFINITIONS.creditGain.getEffect(upgrades.creditGain);
        const damageUpgrade = C.UPGRADE_DEFINITIONS.bulletDamage.getEffect(upgrades.bulletDamage);
        const pickupRadiusUpgrade = C.UPGRADE_DEFINITIONS.pickupRadius.getEffect(upgrades.pickupRadius);
        const cooldownReduction = C.UPGRADE_DEFINITIONS.skillCooldown.getEffect(upgrades.skillCooldown);

        // --- Handle Skill Expiration ---
        if (nextPlayer.isInvincible && now > (nextPlayer.invincibleUntil ?? 0)) nextPlayer.isInvincible = false;
        if (nextPlayer.isGlassCannonActive && now > (nextPlayer.glassCannonUntil ?? 0)) nextPlayer.isGlassCannonActive = false;
        if (nextPlayer.isTurretModeActive && now > (nextPlayer.turretModeUntil ?? 0)) nextPlayer.isTurretModeActive = false;
        if (isTimeSlowed) { // This state is separate from player state
            const skin = C.SKIN_LIST.find(s => s.id === player.skinId)!;
            const skill = skin.skill;
            if (skill.type === SkillType.ACTIVE_TIME_SLOW && now - player.activeSkillLastUsed > skill.duration! * 1000) {
                nextTimeSlowed = false;
            }
        }

        // --- Player Logic (Movement, Shooting, Skills) ---
        let dx = 0;
        const finalPlayerSpeed = (C.PLAYER_SPEED + speedUpgrade) * sensitivity;
        if (!nextPlayer.isTurretModeActive) {
            if (activeInputs.has('left')) dx -= finalPlayerSpeed;
            if (activeInputs.has('right')) dx += finalPlayerSpeed;
        }
        if (dx !== 0) {
            const newX = Math.max(0, Math.min(C.GAME_WIDTH - nextPlayer.width, nextPlayer.position.x + dx));
            nextPlayer.position = { ...nextPlayer.position, x: newX };
        }
        nextPlayer.positionHistory = [...player.positionHistory, { pos: player.position, time: now }].filter(e => now - e.time < 6000);

        const playerSkin = C.SKIN_LIST.find(s => s.id === player.skinId)!;
        let fireRateMultiplier = playerSkin.skill.type === SkillType.PASSIVE_HASTE ? 0.7 : 1;
        if (nextPlayer.isTurretModeActive) fireRateMultiplier /= C.TURRET_MODE_FIRE_RATE_MULTIPLIER;
        const finalBulletCooldown = BULLET_COOLDOWN * (1 - fireRateUpgrade) * fireRateMultiplier;

        if ((activeInputs.has('fire') || isAutoFireOn) && now - player.lastShotTime > finalBulletCooldown) {
            const baseBullet = { width: C.BULLET_WIDTH, height: C.BULLET_HEIGHT, piercesLeft: playerSkin.skill.type === SkillType.PASSIVE_PIERCING ? 1 : 0, source: 'player' as const };
            nextBullets.push({ ...baseBullet, id: `bullet-${now}`, position: { x: nextPlayer.position.x + nextPlayer.width / 2 - C.BULLET_WIDTH / 2, y: nextPlayer.position.y } });
            if (nextPlayer.isGlassCannonActive) {
                nextBullets.push({ ...baseBullet, id: `bullet-${now}-l`, position: { x: nextPlayer.position.x, y: nextPlayer.position.y + 10 } });
                nextBullets.push({ ...baseBullet, id: `bullet-${now}-r`, position: { x: nextPlayer.position.x + nextPlayer.width - C.BULLET_WIDTH, y: nextPlayer.position.y + 10 } });
            }
            nextPlayer.lastShotTime = now;
        }
        
        if (activeInputs.has('skill')) {
            const { skill } = playerSkin;
            const actualCooldown = (skill.cooldown ?? 0) * 1000 * (1 - cooldownReduction);
            if (devNoCooldown || now - player.activeSkillLastUsed > actualCooldown) {
                nextPlayer.activeSkillLastUsed = now;
                switch (skill.type) {
                    case SkillType.ACTIVE_BOMB:
                        enemies.forEach(e => nextExplosions.push(createExplosionObject({ x: e.position.x + e.width / 2, y: e.position.y + e.height / 2 }, C.EXPLOSION_SIZE, e.id)));
                        nextEnemies = []; nextEnemyBullets = [];
                        break;
                    case SkillType.ACTIVE_INVINCIBILITY:
                        nextPlayer.isInvincible = true; nextPlayer.invincibleUntil = now + skill.duration! * 1000;
                        break;
                    case SkillType.ACTIVE_TIME_SLOW: nextTimeSlowed = true; break;
                    case SkillType.ACTIVE_PULSE_WAVE:
                        for(let i = 1; i <= 5; i++) {
                            setTimeout(() => {
                                setEnemies(currentEnemies => {
                                    const waveY = player.position.y - (i * 80);
                                    const waveEnemies = currentEnemies.filter(e => Math.abs(e.position.y - waveY) < 40);
                                    setExplosions(ex => [...ex, ...waveEnemies.map(e => createExplosionObject({x: e.position.x + e.width/2, y: e.position.y + e.height/2}, C.EXPLOSION_SIZE, e.id))]);
                                    return currentEnemies.filter(en => !waveEnemies.some(we => we.id === en.id));
                                });
                            }, i * 100);
                        }
                        break;
                    case SkillType.ACTIVE_TELEPORT:
                        nextPlayer.position.x = Math.random() * (C.GAME_WIDTH - player.width);
                        break;
                    case SkillType.ACTIVE_GLASS_CANNON:
                        nextPlayer.isGlassCannonActive = true; nextPlayer.glassCannonUntil = now + skill.duration! * 1000;
                        break;
                    case SkillType.ACTIVE_RECALL:
                        const targetPos = player.positionHistory.find(e => now - e.time >= 5000);
                        if (targetPos) nextPlayer.position = targetPos.pos;
                        break;
                    case SkillType.ACTIVE_GRAVITY_WELL:
                        nextGravityWells.push({ id: `well-${now}`, position: player.position, createdAt: now, duration: skill.duration! * 1000, radius: C.GRAVITY_WELL_RADIUS });
                        break;
                    case SkillType.ACTIVE_TURRET_MODE:
                        nextPlayer.isTurretModeActive = true; nextPlayer.turretModeUntil = now + skill.duration! * 1000;
                        break;
                    case SkillType.ACTIVE_SUMMON_PHANTOMS:
                        nextPhantoms.push({ id: `phantom-left-${now}`, position: {x:0, y:0}, width: C.PLAYER_WIDTH, height: C.PLAYER_HEIGHT, createdAt: now, duration: skill.duration! * 1000 });
                        nextPhantoms.push({ id: `phantom-right-${now}`, position: {x:0, y:0}, width: C.PLAYER_WIDTH, height: C.PLAYER_HEIGHT, createdAt: now, duration: skill.duration! * 1000 });
                        break;
                }
            }
        }
        
        if (playerSkin.skill.type === SkillType.PASSIVE_SHIELD_REGEN && !player.hasShield && player.lastDamageTime && now - player.lastDamageTime > C.SHIELD_REGEN_DELAY) {
            nextPlayer.hasShield = true;
            nextPlayer.lastDamageTime = 0;
        }
        
        // --- Entities & Bullets Update ---
        nextBullets.push(...bullets.map(b => ({ ...b, position: { ...b.position, y: b.position.y - (b.source === 'player' ? C.BULLET_SPEED : C.DRONE_BULLET_SPEED) } })).filter(b => b.position.y > -b.height));
        
        nextEnemyBullets.push(...enemyBullets.map(b => {
            if (b.waveAmplitude) {
                const timeAlive = (now - b.createdAt!) / 1000;
                const newY = b.initialY! + C.BOSS_BULLET_SPEED * timeAlive * 100;
                const newX = b.initialX! + b.waveAmplitude * Math.sin(timeAlive * b.waveFrequency!);
                return { ...b, position: { x: newX, y: newY } };
            }
            const angle = b.angle || Math.PI / 2;
            const dy = Math.sin(angle) * C.BOSS_BULLET_SPEED;
            const dx = Math.cos(angle) * C.BOSS_BULLET_SPEED;
            return { ...b, position: { x: b.position.x + dx, y: b.position.y + dy } };
        }).filter(b => b.position.y < C.GAME_HEIGHT && b.position.y > -b.height && b.position.x > -b.width && b.position.x < C.GAME_WIDTH));
        
        if (gameState === GameState.PLAYING && now - lastEnemySpawn > ENEMY_SPAWN_RATE / timeFactor) {
            const course = C.COURSES[difficulty];
            const enemyType = course[Math.floor(Math.random() * course.length)];
            const x = Math.random() * (C.GAME_WIDTH - C.ENEMY_WIDTH);
            nextEnemies.push({ id: `enemy-${now}`, type: enemyType, position: { x, y: -C.ENEMY_HEIGHT }, width: C.ENEMY_WIDTH, height: C.ENEMY_HEIGHT, initialX: x, createdAt: now, lastShotTime: 0 });
            setLastEnemySpawn(now);
        }

        let tempNewEnemyBullets: EnemyBulletState[] = [];
        nextEnemies.push(...enemies.map(enemy => {
            let newPos = { ...enemy.position }; let updatedEnemy = { ...enemy };
            const speed = ENEMY_SPEED * timeFactor;
            switch(enemy.type) {
                case EnemyType.SINE_WAVE: newPos.x = enemy.initialX! + C.SINE_WAVE_AMPLITUDE * Math.sin((now - enemy.createdAt!) / C.SINE_WAVE_FREQUENCY); newPos.y += speed; break;
                case EnemyType.SHOOTER:
                    newPos.y += speed;
                    if (now - (enemy.lastShotTime || 0) > C.SHOOTER_FIRE_RATE / timeFactor) {
                        const dx = (player.position.x + player.width / 2) - (enemy.position.x + enemy.width / 2); const dy = (player.position.y + player.height / 2) - (enemy.position.y + enemy.height / 2);
                        const angle = Math.atan2(dy, dx);
                        tempNewEnemyBullets.push({ id: `ebullet-${enemy.id}-${now}`, position: { x: enemy.position.x + enemy.width / 2 - C.BOSS_BULLET_WIDTH / 2, y: enemy.position.y + enemy.height }, width: C.BOSS_BULLET_WIDTH, height: C.BOSS_BULLET_HEIGHT, angle: angle });
                        updatedEnemy.lastShotTime = now;
                    }
                    break;
                default: newPos.y += speed; break;
            }
            return { ...updatedEnemy, position: newPos };
        }).filter(e => e.position.y < C.GAME_HEIGHT));
        if (tempNewEnemyBullets.length > 0) nextEnemyBullets.push(...tempNewEnemyBullets);

        // --- Collision Detection ---
        let finalBullets = [...nextBullets];
        let finalEnemies = [...nextEnemies];
        
        const scoreMultiplier = playerSkin.skill.type === SkillType.PASSIVE_SCORE_BOOST ? 1.2 : 1;
        const finalBulletDamage = C.BULLET_BASE_DAMAGE + damageUpgrade;
        
        for (let i = finalBullets.length - 1; i >= 0; i--) {
            const bullet = finalBullets[i]; let bulletRemoved = false;
            for (let j = finalEnemies.length - 1; j >= 0; j--) {
                const enemy = finalEnemies[j];
                if (checkCollision(bullet, enemy)) {
                    nextExplosions.push(createExplosionObject({ x: enemy.position.x + enemy.width / 2, y: enemy.position.y + enemy.height / 2 }, C.EXPLOSION_SIZE, enemy.id));
                    scoreToAdd += C.ENEMY_SCORE * scoreMultiplier; creditsToAdd += C.ENEMY_CREDIT_VALUE; questProgressToAdd++;
                    if (playerSkin.skill.type === SkillType.PASSIVE_CREDIT_DROPS) newPickupsThisFrame.push({ id: `credit-${enemy.id}`, position: enemy.position, width: C.CREDIT_PICKUP_SIZE, height: C.CREDIT_PICKUP_SIZE, createdAt: now });
                    if (playerSkin.skill.type === SkillType.PASSIVE_VAMPIRISM) nextPlayer.activeSkillLastUsed -= 500;
                    if (playerSkin.skill.type === SkillType.PASSIVE_CHAIN_LIGHTNING && Math.random() < C.CHAIN_LIGHTNING_CHANCE) {
                        const otherEnemies = finalEnemies.filter(e => e.id !== enemy.id).sort((a,b) => Math.hypot(a.position.x - enemy.position.x, a.position.y - enemy.position.y) - Math.hypot(b.position.x - enemy.position.x, b.position.y - enemy.position.y));
                        if(otherEnemies.length > 0) {
                            const chainedEnemy = otherEnemies[0];
                            nextChainLightnings.push({id: `lightning-${now}`, from: enemy.position, to: chainedEnemy.position, createdAt: now});
                            nextExplosions.push(createExplosionObject(chainedEnemy.position, C.EXPLOSION_SIZE, chainedEnemy.id));
                            scoreToAdd += C.ENEMY_SCORE; finalEnemies.splice(finalEnemies.findIndex(e => e.id === chainedEnemy.id), 1);
                        }
                    }
                    finalEnemies.splice(j, 1);
                    if (bullet.piercesLeft > 0) finalBullets[i] = { ...bullet, piercesLeft: bullet.piercesLeft - 1 };
                    else { finalBullets.splice(i, 1); bulletRemoved = true; }
                    if (bulletRemoved) break;
                }
            }
            if (!bulletRemoved && nextBoss && checkCollision(bullet, nextBoss)) {
                nextBoss.hp -= finalBulletDamage; finalBullets.splice(i, 1);
            }
        }
        
        nextEnemies = finalEnemies;
        nextBullets = finalBullets;

        // Player collision
        const isPlayerInvincible = nextPlayer.isInvincible || devGodMode;
        if (!isPlayerInvincible) {
            const hitbox = nextPlayer.isGlassCannonActive ? {...nextPlayer, width: nextPlayer.width * 1.5, height: nextPlayer.height * 1.5, position: {x: nextPlayer.position.x - nextPlayer.width * 0.25, y: nextPlayer.position.y - nextPlayer.height * 0.25}} : nextPlayer;
            const hitBy = nextEnemies.find(e => checkCollision(hitbox, e)) || nextEnemyBullets.find(b => checkCollision(hitbox, b)) || (nextBoss && checkCollision(hitbox, nextBoss) ? nextBoss : null);
            if (hitBy) {
                if (nextPlayer.hasShield) {
                    nextPlayer.hasShield = false; nextPlayer.lastDamageTime = now;
                    if('id' in hitBy && hitBy.id.startsWith('ebullet')) nextEnemyBullets = nextEnemyBullets.filter(b => b.id !== hitBy.id);
                    if (playerSkin.skill.type === SkillType.PASSIVE_SHIELD_EXPLOSION) {
                        const playerCenter = {x: nextPlayer.position.x + nextPlayer.width/2, y: nextPlayer.position.y + nextPlayer.height/2};
                        const enemiesToExplode = nextEnemies.filter(enemy => Math.hypot(enemy.position.x - playerCenter.x, enemy.position.y - playerCenter.y) < C.SHIELD_EXPLOSION_RADIUS);
                        enemiesToExplode.forEach(e => nextExplosions.push(createExplosionObject(e.position, C.EXPLOSION_SIZE, e.id)));
                        nextEnemies = nextEnemies.filter(en => !enemiesToExplode.some(ex => ex.id === en.id));
                        nextEnemyBullets = nextEnemyBullets.filter(b => Math.hypot(b.position.x - playerCenter.x, b.position.y - playerCenter.y) >= C.SHIELD_EXPLOSION_RADIUS);
                    }
                } else { isGameOver = true; }
            }
        }
        
        // Credit Pickups Update
        const survivingPickups = creditPickups
            .map(p => ({
                ...p,
                position: { ...p.position, y: p.position.y + C.CREDIT_PICKUP_SPEED }
            }))
            .filter(p => p.position.y < C.GAME_HEIGHT && now - p.createdAt < C.CREDIT_PICKUP_LIFESPAN);

        const finalUncollectedPickups = [];
        const pickupRadiusWithUpgrade = C.PLAYER_WIDTH / 2 + pickupRadiusUpgrade;
        const playerCenterForPickup = { x: nextPlayer.position.x + nextPlayer.width / 2, y: nextPlayer.position.y + nextPlayer.height / 2 };

        for (const pickup of survivingPickups) {
            const pickupCenter = { x: pickup.position.x + pickup.width / 2, y: pickup.position.y + pickup.height / 2 };
            if (checkCollision(nextPlayer, pickup) || Math.hypot(playerCenterForPickup.x - pickupCenter.x, playerCenterForPickup.y - pickupCenter.y) < pickupRadiusWithUpgrade) {
                creditsToAdd += C.CREDIT_PICKUP_VALUE;
            } else {
                finalUncollectedPickups.push(pickup);
            }
        }
        
        const nextCreditPickupsState = [...finalUncollectedPickups, ...newPickupsThisFrame];

        // Boss update
        if (nextBoss) {
            if (nextBoss.hp <= 0) {
                 nextExplosions.push(createExplosionObject({ x: nextBoss.position.x + nextBoss.width / 2, y: nextBoss.position.y + nextBoss.height / 2 }, nextBoss.width * 1.5, nextBoss.id));
                 scoreToAdd += nextBoss.score * scoreMultiplier;
                 creditsToAdd += nextBoss.creditReward;
                 setBoss(null); setGameState(GameState.ENDING); return;
            }
            if (now - nextBoss.lastAttackTime > nextBoss.attackCooldown) {
                nextBoss.lastAttackTime = now;
                const pattern = nextBoss.attackPatterns[Math.floor(Math.random() * nextBoss.attackPatterns.length)];
                // Boss shooting logic refactored
            }
        }
        

        // --- Final State Updates ---
        setPlayer(nextPlayer);
        setBullets(nextBullets);
        setEnemies(nextEnemies);
        setEnemyBullets(nextEnemyBullets);
        setExplosions(prev => [...prev.filter(e => now - e.createdAt < C.EXPLOSION_DURATION), ...nextExplosions]);
        setDrones(nextDrones);
        setCreditPickups(nextCreditPickupsState);
        setPhantoms(nextPhantoms);
        setGravityWells(nextGravityWells);
        setChainLightnings(prev => [...prev.filter(l => now - l.createdAt < C.CHAIN_LIGHTNING_DURATION), ...nextChainLightnings]);
        setBoss(nextBoss);
        setIsTimeSlowed(nextTimeSlowed);
        
        if (scoreToAdd > 0) setScore(s => s + Math.floor(scoreToAdd * creditUpgrade));
        if (creditsToAdd > 0) setCredits(c => c + Math.floor(creditsToAdd * creditUpgrade));
        
        if (questProgressToAdd > 0 && activeQuest) {
            const newProgress = activeQuest.progress + questProgressToAdd;
            if (newProgress >= activeQuest.quest.goal) {
                 setScore(s => s + Math.floor(activeQuest.quest.reward * creditUpgrade));
                 setCredits(c => c + Math.floor(activeQuest.quest.creditReward * creditUpgrade));
                 setNotification(`퀘스트 완료!`); setTimeout(() => setNotification(null), 2000);
                 if (activeQuest.quest.id === C.WINNING_QUEST_ID) startBossFight();
                 setActiveQuest(null);
            } else {
                 setActiveQuest(q => q ? { ...q, progress: newProgress } : null);
            }
        }

        if (isGameOver) {
            nextExplosions.push(createExplosionObject({ x: player.position.x + player.width / 2, y: player.position.y + player.height / 2 }, C.PLAYER_WIDTH * 2, player.id));
            setExplosions(prev => [...prev, ...nextExplosions]);
            setPlayer(null);
            gameOver();
        }

    }, [player, gameState, bullets, enemies, enemyBullets, boss, drones, phantoms, gravityWells, chainLightnings, creditPickups, activeQuest, isTimeSlowed, difficulty, upgrades, sensitivity, isAutoFireOn, activeInputs, devGodMode, devNoCooldown, score, credits, gameOver, startBossFight, highScore]);

    useGameLoop(gameLoop, (gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT) && player !== null);

    const renderGameContent = () => {
        switch (gameState) {
            case GameState.DEVICE_SELECTION:
                return <DeviceSelectionScreen onSelect={setDeviceType} />;
            case GameState.READY:
                return <StartScreen 
                            onStart={startGame} 
                            onSkinsClick={() => setGameState(GameState.SKIN_SELECTION)}
                            onQuestsClick={() => setGameState(GameState.QUESTS)}
                            onUpgradesClick={() => setGameState(GameState.UPGRADES)}
                            onSettingsClick={() => setGameState(GameState.SETTINGS)}
                            selectedQuestTitle={activeQuest?.quest.title || null}
                            deviceType={deviceType}
                            highScore={highScore}
                        />;
            case GameState.PLAYING:
            case GameState.BOSS_FIGHT:
            case GameState.PAUSED:
                const currentSkin = C.SKIN_LIST.find(s => s.id === player?.skinId) || C.SKIN_LIST[0];
                return (
                    <>
                        {player && <Player player={player} />}
                        {bullets.map(b => <Bullet key={b.id} bullet={b} />)}
                        {enemies.map(e => <Enemy key={e.id} enemy={e} />)}
                        {explosions.map(e => <Explosion key={e.id} explosion={e} />)}
                        {creditPickups.map(p => <CreditPickup key={p.id} pickup={p} />)}
                        {drones.map(d => <Drone key={d.id} drone={d} />)}
                        {gravityWells.map(w => <GravityWell key={w.id} well={w} />)}
                        {chainLightnings.map(l => <ChainLightning key={l.id} lightning={l} />)}
                        {phantoms.map(p => <Phantom key={p.id} phantom={p} />)}
                        {enemyBullets.map(b => <EnemyBullet key={b.id} bullet={b} />)}
                        {boss && <Boss boss={boss} />}

                        {/* UI Elements */}
                        <GameUI score={score} highScore={highScore} isAutoFireOn={isAutoFireOn} />
                        <QuestUI activeQuest={activeQuest} />
                        {player && <SkillUI skin={currentSkin} player={player} isTimeSlowed={isTimeSlowed} upgrades={upgrades} />}
                        {boss && <BossHealthBar boss={boss} />}
                        <MusicToggleButton isMusicOn={isMusicOn} onToggle={toggleMusic} />
                        {gameState !== GameState.PAUSED && <PauseButton onPause={pauseGame} />}
                        {gameState === GameState.PAUSED && <PauseScreen onResume={resumeGame} onGoToMenu={goToMenu} />}
                        {deviceType === DeviceType.MOBILE && gameState !== GameState.PAUSED && <MobileControls onActionStart={handleActionStart} onActionEnd={handleActionEnd} />}
                    </>
                );
            case GameState.GAME_OVER:
                return <GameOverScreen score={score} highScore={highScore} credits={credits} onRestart={() => startGame(difficulty)} onGoToMenu={goToMenu} />;
            case GameState.SKIN_SELECTION:
                return <SkinsScreen onSelect={handleSelectSkin} onBack={goToMenu} credits={credits} unlockedSkinIds={unlockedSkinIds} onPurchase={purchaseSkin} />;
            case GameState.QUESTS:
                return <QuestsScreen onSelect={handleSelectQuest} onBack={goToMenu} />;
            case GameState.UPGRADES:
                return <UpgradesScreen onPurchase={purchaseUpgrade} onBack={goToMenu} credits={credits} upgrades={upgrades} isDevMode={isDevMode} onSetLevel={setUpgradeLevel} />;
            case GameState.SETTINGS:
                return <SettingsScreen onBack={goToMenu} sensitivity={sensitivity} onSensitivityChange={setSensitivity} onSave={handleManualSave} onLoad={handleManualLoad}/>;
            case GameState.ENDING:
                const ending = C.ENDING_STORIES[difficulty];
                return <EndingScreen score={score} ending={ending} onGoToMenu={goToMenu} />;
            default:
                return null;
        }
    };
    
    // Auto-select device if not mobile-like
    useEffect(() => {
        if (!deviceType) {
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            if (!isMobile) {
                // setDeviceType(DeviceType.DESKTOP);
            }
        }
    }, [deviceType]);

     useEffect(() => {
        if (deviceType !== null && gameState === GameState.DEVICE_SELECTION) {
            setGameState(GameState.READY);
        }
    }, [deviceType, gameState]);

    return (
        <div className="game-container relative overflow-hidden bg-black" style={{ width: C.GAME_WIDTH, height: C.GAME_HEIGHT, boxShadow: '0 0 20px #0ff, 0 0 30px #0ff' }}>
            <div className="absolute inset-0 z-10">
                {renderGameContent()}
                <Notification message={notification} />
                {isDevMode && gameState === GameState.READY && <DevPanel godMode={devGodMode} noCooldown={devNoCooldown} allSkinsUnlocked={devAllSkinsUnlocked} maxUpgrades={devMaxUpgrades} />}
            </div>
            <Analytics />
        </div>
    );
};

export default App;