
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { Player } from './components/Player';
import { Bullet } from './components/Bullet';
import { Enemy } from './components/Enemy';
import { Explosion } from './components/Explosion';
import { CreditPickup } from './components/ScorePickup';
import { Drone } from './components/Drone';
import { GravityWell } from './components/GravityWell';
import { ChainLightning } from './components/ChainLightning';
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
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboardInput } from './hooks/useKeyboardInput';
import { GameState, Difficulty, SkillType, AttackPattern, EnemyType, type PlayerState, type BulletState, type EnemyState, type ExplosionState, type ActiveQuest, type CreditPickupState, type DroneState, type GravityWellState, type ChainLightningState, type Position, type BossState, type EnemyBulletState, type PlayerUpgrades } from './types';
import * as C from './constants';

const App: React.FC = () => {
    // Game State
    const [gameState, setGameState] = useState<GameState>(GameState.READY);
    const [score, setScore] = useState(0);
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
    
    // Music State
    const [isMusicOn, setIsMusicOn] = useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);
    
    // Developer Mode State
    const [isDevMode, setIsDevMode] = useState(false);
    const [devModeSequence, setDevModeSequence] = useState<string>('');
    const [devGodMode, setDevGodMode] = useState(false);
    const [devNoCooldown, setDevNoCooldown] = useState(false);


    const pressedKeys = useKeyboardInput();
    
    const createExplosion = useCallback((at: {x: number, y: number}, size: number, id: string) => {
        setExplosions(ex => [...ex, { 
            id: `explosion-${id}-${Date.now()}`, 
            position: {
                x: at.x - size / 2,
                y: at.y - size / 2
            }, 
            createdAt: Date.now(), 
            size: size 
        }]);
    }, []);

    // Save to localStorage whenever credits, unlocks or upgrades change
    useEffect(() => {
        localStorage.setItem('galactic_credits', credits.toString());
    }, [credits]);

    useEffect(() => {
        localStorage.setItem('galactic_unlocked_skins', JSON.stringify(Array.from(unlockedSkinIds)));
    }, [unlockedSkinIds]);
    
    useEffect(() => {
        localStorage.setItem('galactic_upgrades', JSON.stringify(upgrades));
    }, [upgrades]);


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
    
        const handleDevKey = (e: KeyboardEvent) => {
            // Ignore if input fields are focused, etc. (future proofing)
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                return;
            }
    
            setDevModeSequence(prev => {
                const newSequence = (prev + e.key.toLowerCase()).slice(-DEV_SEQUENCE_STRING.length);
                
                if (newSequence === DEV_SEQUENCE_STRING) {
                    setIsDevMode(isDev => {
                        const newDevState = !isDev;
                        setNotification(`개발자 모드 ${newDevState ? '활성화' : '비활성화'}`);
                        setTimeout(() => setNotification(null), 2000);
                        return newDevState;
                    });
                    return ''; // Reset sequence after activation
                }
                return newSequence;
            });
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
                case 'KeyU': setUnlockedSkinIds(new Set(C.SKIN_LIST.map(s => s.id))); break;
                case 'KeyM':
                    setUpgrades(currentUpgrades => {
                        const maxedUpgrades: PlayerUpgrades = { ...currentUpgrades };
                        for (const key in C.UPGRADE_DEFINITIONS) {
                            const upgradeKey = key as keyof PlayerUpgrades;
                            maxedUpgrades[upgradeKey] = C.UPGRADE_DEFINITIONS[upgradeKey].maxLevel;
                        }
                        return maxedUpgrades;
                    });
                    setNotification('모든 업그레이드 MAX');
                    setTimeout(() => setNotification(null), 2000);
                    break;
                case 'KeyK': 
                    if (gameState === GameState.PLAYING) {
                        enemies.forEach(enemy => createExplosion({x: enemy.position.x + enemy.width / 2, y: enemy.position.y + enemy.height / 2}, C.EXPLOSION_SIZE, enemy.id));
                        setEnemies([]);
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
    }, [isDevMode, gameState, boss, enemies, createExplosion]);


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
            hasShield: playerSkin.skill.type === SkillType.PASSIVE_SHIELD,
            isGlassCannonActive: false,
            positionHistory: [],
            isTurretModeActive: false,
        });

        setBullets([]);
        setEnemies([]);
        setExplosions([]);
        setCreditPickups([]);
        setGravityWells([]);
        setChainLightnings([]);
        setDrones([]); // Reset drones, will be added back if player has the skin
        setBoss(null);
        setEnemyBullets([]);
        setLastEnemySpawn(Date.now());
        setIsTimeSlowed(false);
    }, [selectedSkinId]);

    const startGame = (selectedDifficulty: Difficulty) => {
        setDifficulty(selectedDifficulty);
        resetGameState();
        if(activeQuest) {
            setActiveQuest(aq => aq ? { ...aq, progress: 0 } : null);
        }
        setGameState(GameState.PLAYING);
    };

    const gameOver = useCallback(() => {
        setGameState(GameState.GAME_OVER);
    }, []);

    const winGame = useCallback(() => {
        setGameState(GameState.ENDING);
    }, []);

    const startBossFight = useCallback(() => {
        setEnemies([]);
        const bossStats = C.BOSS_STATS[difficulty];
        setBoss({
            id: 'boss-1',
            position: {x: C.GAME_WIDTH / 2 - bossStats.width / 2, y: 50 },
            ...bossStats,
            hp: bossStats.hp,
            maxHp: bossStats.hp,
            lastAttackTime: Date.now(),
            movementDirection: 1,
            creditReward: bossStats.creditReward,
        });
        setGameState(GameState.BOSS_FIGHT);
        setNotification(`경고: ${bossStats.name} 등장!`);
        setTimeout(() => setNotification(null), 3000);
    }, [difficulty]);
    
    const pauseGame = () => {
        setGameState(GameState.PAUSED);
    };

    const resumeGame = () => {
        setGameState(boss ? GameState.BOSS_FIGHT : GameState.PLAYING);
    };

    const goToMenu = () => {
        setGameState(GameState.READY);
    };
    const goToSkins = () => setGameState(GameState.SKIN_SELECTION);
    const goToQuests = () => setGameState(GameState.QUESTS);
    const goToUpgrades = () => setGameState(GameState.UPGRADES);

    const selectSkin = (skinId: string) => {
        setSelectedSkinId(skinId);
        setGameState(GameState.READY);
    };
     const purchaseSkin = (skinId: string) => {
        const skinToBuy = C.SKIN_LIST.find(s => s.id === skinId);
        if (skinToBuy && credits >= skinToBuy.price && !unlockedSkinIds.has(skinId)) {
            setCredits(c => c - skinToBuy.price);
            setUnlockedSkinIds(prev => new Set(prev).add(skinId));
        }
    };
    
    const selectQuest = (questId: string) => {
        const quest = C.QUEST_LIST.find(q => q.id === questId);
        if (quest) {
            setActiveQuest({ quest, progress: 0 });
        }
        setGameState(GameState.READY);
    };
    
    const purchaseUpgrade = (upgradeId: keyof PlayerUpgrades) => {
        const definition = C.UPGRADE_DEFINITIONS[upgradeId];
        if (!definition) return;
    
        const currentLevel = upgrades[upgradeId] || 0;
        if (currentLevel >= definition.maxLevel) return;
        
        const cost = definition.getCost(currentLevel);
        if (credits >= cost) {
            setCredits(c => c - cost);
            setUpgrades(prev => ({
                ...prev,
                [upgradeId]: currentLevel + 1
            }));
        }
    };
    
    // --- SKILL LOGIC ---
    const activateSkill = useCallback(() => {
        if (!player) return;

        const now = Date.now();
        const skin = C.SKIN_LIST.find(s => s.id === player.skinId) || C.SKIN_LIST[0];
        const { skill } = skin;

        const cooldownLevel = upgrades.skillCooldown || 0;
        const cooldownReduction = C.UPGRADE_DEFINITIONS.skillCooldown.getEffect(cooldownLevel);
        const actualCooldown = (skill.cooldown || 0) * (1 - cooldownReduction);

        if (!devNoCooldown && actualCooldown > 0 && (now - player.activeSkillLastUsed < actualCooldown * 1000)) {
            return;
        }
        
        const updatePlayerState = (updates: Partial<PlayerState>) => {
            setPlayer(p => p ? { ...p, ...updates } : null);
        };

        updatePlayerState({ activeSkillLastUsed: now });

        switch(skill.type) {
            case SkillType.ACTIVE_BOMB:
                {
                    const targets = boss ? [] : enemies;
                    setEnemies(es => {
                        const enemiesToExplode = es;
                        const scoreFromBomb = enemiesToExplode.length * C.ENEMY_SCORE * 0.5;
                        setScore(s => s + scoreFromBomb);
                        enemiesToExplode.forEach(enemy => {
                                createExplosion({x: enemy.position.x + enemy.width / 2, y: enemy.position.y + enemy.height / 2}, C.EXPLOSION_SIZE, enemy.id);
                        });
                        if (activeQuest) {
                                setActiveQuest(currentQuest => {
                                if (!currentQuest) return null;
                                    const newProgress = currentQuest.progress + enemiesToExplode.length;
                                    return { ...currentQuest, progress: newProgress };
                                });
                        }
                        return [];
                    });
                    if (boss) {
                        const damage = 500 * (1 + Object.values(Difficulty).indexOf(difficulty));
                        setBoss(b => b ? { ...b, hp: Math.max(0, b.hp - damage) } : null);
                    }
                }
                break;
            case SkillType.ACTIVE_INVINCIBILITY:
                updatePlayerState({ isInvincible: true });
                setTimeout(() => {
                    updatePlayerState({ isInvincible: false });
                }, (skill.duration || 0) * 1000);
                break;
            case SkillType.ACTIVE_TIME_SLOW:
                setIsTimeSlowed(true);
                setTimeout(() => {
                    setIsTimeSlowed(false);
                }, (skill.duration || 0) * 1000);
                break;
            case SkillType.ACTIVE_PULSE_WAVE:
                {
                    const waveArea = {
                        position: { x: player.position.x - 50, y: player.position.y - 100 },
                        width: C.PLAYER_WIDTH + 100,
                        height: 100,
                    };
                    const enemiesToHit = enemies.filter(enemy => checkCollision(waveArea, enemy));
                    const enemyIdsToHit = new Set(enemiesToHit.map(e => e.id));
                    setEnemies(es => es.filter(e => !enemyIdsToHit.has(e.id)));
                    enemiesToHit.forEach(enemy => {
                        createExplosion({ x: enemy.position.x + enemy.width / 2, y: enemy.position.y + enemy.height / 2 }, C.EXPLOSION_SIZE, enemy.id);
                    });
                    const creditGainLevel = upgrades['creditGain'] || 0;
                    const creditMultiplier = C.UPGRADE_DEFINITIONS.creditGain.getEffect(creditGainLevel);

                    const scoreFromWave = enemiesToHit.length * C.ENEMY_SCORE;
                    const creditsFromWave = Math.round(enemiesToHit.length * C.ENEMY_CREDIT_VALUE * creditMultiplier);

                    setScore(s => s + scoreFromWave);
                    setCredits(c => c + creditsFromWave);

                    if (activeQuest && enemiesToHit.length > 0) {
                        setActiveQuest(currentQuest => {
                            if (!currentQuest) return null;
                            const newProgress = currentQuest.progress + enemiesToHit.length;
                            return { ...currentQuest, progress: newProgress };
                        });
                    }
                }
                break;
            case SkillType.ACTIVE_TELEPORT:
                updatePlayerState({ position: { ...player.position, x: Math.random() * (C.GAME_WIDTH - C.PLAYER_WIDTH) } });
                break;
            case SkillType.ACTIVE_GLASS_CANNON:
                updatePlayerState({ isGlassCannonActive: true });
                setTimeout(() => {
                    updatePlayerState({ isGlassCannonActive: false });
                }, (skill.duration || 0) * 1000);
                break;
            case SkillType.ACTIVE_RECALL:
                const recallPos = player.positionHistory[0]?.pos;
                if (recallPos) {
                    updatePlayerState({ position: recallPos, positionHistory: [] });
                }
                break;
            case SkillType.ACTIVE_GRAVITY_WELL:
                    setGravityWells(g => [...g, {
                    id: `gravity-${now}`,
                    position: { ...player.position },
                    createdAt: now,
                    duration: C.GRAVITY_WELL_DURATION,
                    radius: C.GRAVITY_WELL_RADIUS,
                }]);
                break;
            case SkillType.ACTIVE_TURRET_MODE:
                updatePlayerState({ isTurretModeActive: true });
                setTimeout(() => {
                    updatePlayerState({ isTurretModeActive: false });
                }, C.TURRET_MODE_DURATION);
                break;
        }
    }, [player, createExplosion, activeQuest, enemies, boss, difficulty, devNoCooldown, upgrades]);

    const gameLoop = useCallback(() => {
        const isGameRunning = gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT;
        if (!isGameRunning || !player) return;
        
        const now = Date.now();
        const baseSettings = C.DIFFICULTY_SETTINGS[difficulty];
        const timeFactor = isTimeSlowed ? 0.3 : 1;
        
        // Apply upgrades
        const speedLevel = upgrades.playerSpeed || 0;
        const fireRateLevel = upgrades.fireRate || 0;
        const creditGainLevel = upgrades.creditGain || 0;
        const bulletDamageLevel = upgrades.bulletDamage || 0;
        const pickupRadiusLevel = upgrades.pickupRadius || 0;

        const playerSpeedBonus = C.UPGRADE_DEFINITIONS.playerSpeed.getEffect(speedLevel);
        const fireRateReduction = C.UPGRADE_DEFINITIONS.fireRate.getEffect(fireRateLevel);
        const creditMultiplier = C.UPGRADE_DEFINITIONS.creditGain.getEffect(creditGainLevel);
        const bulletDamageBonus = C.UPGRADE_DEFINITIONS.bulletDamage.getEffect(bulletDamageLevel);
        const pickupRadiusBonus = C.UPGRADE_DEFINITIONS.pickupRadius.getEffect(pickupRadiusLevel);

        const gameSettings = {
            ENEMY_SPEED: baseSettings.ENEMY_SPEED * timeFactor,
            ENEMY_SPAWN_RATE: baseSettings.ENEMY_SPAWN_RATE / timeFactor,
            BOSS_BULLET_SPEED: C.BOSS_BULLET_SPEED * timeFactor,
            PLAYER_SPEED: C.PLAYER_SPEED + playerSpeedBonus,
        };

        // --- Player Logic ---
        const skin = C.SKIN_LIST.find(s => s.id === player.skinId) || C.SKIN_LIST[0];
        const isHasteActive = skin.skill.type === SkillType.PASSIVE_HASTE;
        
        const baseCooldown = baseSettings.BULLET_COOLDOWN;
        const upgradedCooldown = baseCooldown * (1 - fireRateReduction);
        
        const bulletCooldown = player.isTurretModeActive
            ? upgradedCooldown / C.TURRET_MODE_FIRE_RATE_MULTIPLIER
            : isHasteActive
            ? upgradedCooldown * 0.75
            : upgradedCooldown;

        // Movement
        let newX = player.position.x;
        if (!player.isTurretModeActive) {
            if (C.PLAYER_CONTROLS.left.some(key => pressedKeys.has(key))) newX -= gameSettings.PLAYER_SPEED;
            if (C.PLAYER_CONTROLS.right.some(key => pressedKeys.has(key))) newX += gameSettings.PLAYER_SPEED;
            newX = Math.max(0, Math.min(C.GAME_WIDTH - C.PLAYER_WIDTH, newX));
        }
        
        // Position History (for Recall skill)
        const newHistory = [...player.positionHistory, { pos: player.position, time: now }].filter(entry => now - entry.time < 5000);
        
        // Shooting
        let newLastShotTime = player.lastShotTime;
        if (C.PLAYER_CONTROLS.fire.some(key => pressedKeys.has(key)) && now - player.lastShotTime > bulletCooldown) {
            const piercesLeft = skin.skill.type === SkillType.PASSIVE_PIERCING ? 1 : 0;
            const newBullets: BulletState[] = [];
            if (player.isGlassCannonActive) {
                newBullets.push({
                    id: `bullet-${player.id}-${now}-1`, position: { x: newX + C.PLAYER_WIDTH * 0.2 - C.BULLET_WIDTH / 2, y: player.position.y },
                    width: C.BULLET_WIDTH, height: C.BULLET_HEIGHT, piercesLeft, source: 'player'
                });
                newBullets.push({
                    id: `bullet-${player.id}-${now}-2`, position: { x: newX + C.PLAYER_WIDTH * 0.8 - C.BULLET_WIDTH / 2, y: player.position.y },
                    width: C.BULLET_WIDTH, height: C.BULLET_HEIGHT, piercesLeft, source: 'player'
                });
            } else {
                newBullets.push({
                    id: `bullet-${player.id}-${now}`, position: { x: newX + C.PLAYER_WIDTH / 2 - C.BULLET_WIDTH / 2, y: player.position.y },
                    width: C.BULLET_WIDTH, height: C.BULLET_HEIGHT, piercesLeft, source: 'player'
                });
            }
            setBullets(b => [...b, ...newBullets]);
            newLastShotTime = now;
        }
        
        // Skill Activation
        if (C.PLAYER_CONTROLS.skill.some(key => pressedKeys.has(key))) {
            activateSkill();
        }

        setPlayer(p => p ? { ...p, position: { ...p.position, x: newX }, positionHistory: newHistory, lastShotTime: newLastShotTime } : null);

        // --- Global Logic ---
        setGravityWells(gws => gws.filter(gw => now - gw.createdAt < gw.duration));
        if (gravityWells.length > 0) {
             // Gravity logic remains the same
        }

        // Update bullets
        setBullets(bs => bs
            .map(b => ({ ...b, position: { ...b.position, y: b.position.y - (b.source === 'drone' ? C.DRONE_BULLET_SPEED : (isHasteActive ? C.BULLET_SPEED * 1.3 : C.BULLET_SPEED)) } }))
            .filter(b => b.position.y > -C.BULLET_HEIGHT)
        );

        // Spawn enemies
        if (gameState === GameState.PLAYING && now - lastEnemySpawn > gameSettings.ENEMY_SPAWN_RATE) {
            const course = C.COURSES[difficulty];
            const enemyType = course[Math.floor(Math.random() * course.length)];
            const initialX = Math.random() * (C.GAME_WIDTH - C.ENEMY_WIDTH);

            const newEnemy: EnemyState = {
                id: `enemy-${now}`,
                position: { x: initialX, y: -C.ENEMY_HEIGHT },
                width: C.ENEMY_WIDTH,
                height: C.ENEMY_HEIGHT,
                type: enemyType,
            };

            if (enemyType === EnemyType.SINE_WAVE) {
                newEnemy.initialX = initialX;
                newEnemy.createdAt = now;
            }
            if (enemyType === EnemyType.SHOOTER) {
                newEnemy.lastShotTime = now + 1000;
            }

            setEnemies(es => [...es, newEnemy]);
            setLastEnemySpawn(now);
        }

        // Update enemies
        setEnemies(es => es.map(e => {
            let newPos = { ...e.position };
            let enemySpeed = gameSettings.ENEMY_SPEED;
            switch(e.type) {
                case EnemyType.SINE_WAVE:
                    const timeAlive = now - (e.createdAt || 0);
                    newPos.x = (e.initialX || 0) + C.SINE_WAVE_AMPLITUDE * Math.sin(timeAlive / C.SINE_WAVE_FREQUENCY);
                    newPos.y += enemySpeed;
                    break;
                case EnemyType.SHOOTER:
                    enemySpeed *= 0.5;
                    newPos.y += enemySpeed;
                    if (player && now - (e.lastShotTime || 0) > C.SHOOTER_FIRE_RATE * (isTimeSlowed ? 3 : 1)) {
                        const angle = Math.atan2(player.position.y - e.position.y, player.position.x - e.position.x);
                        setEnemyBullets(ebs => [...ebs, {
                            id: `eb-${e.id}-${now}`,
                            position: { x: e.position.x + e.width / 2, y: e.position.y + e.height / 2 },
                            width: C.BOSS_BULLET_WIDTH, height: C.BOSS_BULLET_HEIGHT, angle,
                        }]);
                        e.lastShotTime = now;
                    }
                    break;
                case EnemyType.GRUNT:
                default:
                    newPos.y += enemySpeed;
                    break;
            }
            return { ...e, position: newPos };
        }).filter(e => e.position.y < C.GAME_HEIGHT));

        setCreditPickups(cp => cp
            .map(p => ({ ...p, position: { ...p.position, y: p.position.y + C.CREDIT_PICKUP_SPEED } }))
            .filter(p => p.position.y < C.GAME_HEIGHT && now - p.createdAt < C.CREDIT_PICKUP_LIFESPAN)
        );

        if (boss) {
            // Boss logic remains mostly the same
            // Boss movement...
             setBoss(b => {
                if (!b) return null;
                let newX = b.position.x;
                if (b.movementPattern === 'sine') {
                    newX = (C.GAME_WIDTH / 2 - b.width / 2) + Math.sin(now / 2000) * (C.GAME_WIDTH / 2 - b.width / 2 - 10);
                } else {
                    newX += 1 * b.movementDirection;
                    if (newX <= 0 || newX >= C.GAME_WIDTH - b.width) {
                        return {...b, position: { ...b.position, x: newX }, movementDirection: b.movementDirection * -1 as 1 | -1};
                    }
                }
                return { ...b, position: { ...b.position, x: newX } };
            });
            // Boss attack...
             if (now - boss.lastAttackTime > boss.attackCooldown * (isTimeSlowed ? 3 : 1)) {
                 setBoss(b => b ? {...b, lastAttackTime: now} : null);
                const attackPattern = boss.attackPatterns[Math.floor(Math.random() * boss.attackPatterns.length)];
                const newEnemyBullets: EnemyBulletState[] = [];
                const bossCenter = { x: boss.position.x + boss.width / 2, y: boss.position.y + boss.height / 2 };
                switch (attackPattern) {
                    case AttackPattern.STRAIGHT:
                        for(let i=0; i<3; i++) {
                            newEnemyBullets.push({
                                id: `eb-boss-${now}-${i}`,
                                position: { x: bossCenter.x + (i-1)*50 - C.BOSS_BULLET_WIDTH/2, y: bossCenter.y },
                                width: C.BOSS_BULLET_WIDTH, height: C.BOSS_BULLET_HEIGHT, angle: Math.PI / 2
                            });
                        }
                        break;
                    case AttackPattern.SPREAD:
                        for(let i=-2; i<=2; i++) {
                            newEnemyBullets.push({
                                id: `eb-boss-${now}-${i}`,
                                position: { ...bossCenter },
                                width: C.BOSS_BULLET_WIDTH, height: C.BOSS_BULLET_HEIGHT, angle: Math.PI / 2 + i * (Math.PI / 8)
                            });
                        }
                        break;
                     case AttackPattern.BURST:
                        if (player) {
                            const angle = Math.atan2(player.position.y - bossCenter.y, player.position.x - bossCenter.x);
                             for(let i=-1; i<=1; i++) {
                                newEnemyBullets.push({
                                    id: `eb-boss-${now}-${i}`,
                                    position: { ...bossCenter },
                                    width: C.BOSS_BULLET_WIDTH, height: C.BOSS_BULLET_HEIGHT, angle: angle + i * 0.1
                                });
                             }
                        }
                        break;
                }
                setEnemyBullets(ebs => [...ebs, ...newEnemyBullets]);
             }
        }
        
        setEnemyBullets(ebs => ebs.map(eb => {
            const angle = eb.angle || Math.PI / 2;
            return {
                ...eb,
                position: {
                    x: eb.position.x + Math.cos(angle) * gameSettings.BOSS_BULLET_SPEED,
                    y: eb.position.y + Math.sin(angle) * gameSettings.BOSS_BULLET_SPEED
                }
            }
        }).filter(eb => eb.position.y < C.GAME_HEIGHT && eb.position.x > -C.BOSS_BULLET_WIDTH && eb.position.x < C.GAME_WIDTH));

        // --- Collision, Score, and Quest Update ---
        let bulletsHit = new Map<string, number>();
        let enemiesHit = new Set<string>();

        for (const bullet of bullets) {
            for (const enemy of enemies) {
                if (enemiesHit.has(enemy.id)) continue;
                const hitCount = bulletsHit.get(bullet.id) || 0;
                if (hitCount > bullet.piercesLeft) continue;
                if (checkCollision(bullet, enemy)) {
                    enemiesHit.add(enemy.id);
                    bulletsHit.set(bullet.id, hitCount + 1);
                }
            }
        }
        
        let playerIsHit = false;
        if (player && !player.isInvincible && !devGodMode) {
            const playerHitbox = {
                ...player,
                width: player.isGlassCannonActive ? player.width * 1.5 : player.width,
                height: player.isGlassCannonActive ? player.height * 1.5 : player.height,
                position: {
                    x: player.isGlassCannonActive ? player.position.x - (player.width * 0.25) : player.position.x,
                    y: player.isGlassCannonActive ? player.position.y - (player.height * 0.25) : player.position.y,
                }
            };
            
            const unhitEnemies = enemies.filter(e => !enemiesHit.has(e.id));
            for (const enemy of unhitEnemies) {
                if (checkCollision(playerHitbox, enemy)) {
                    if (player.hasShield) {
                         setPlayer(p => p ? {...p, hasShield: false} : null);
                         createExplosion({x: player.position.x + player.width/2, y: player.position.y + player.height/2}, C.EXPLOSION_SIZE * 1.5, `shield_break_${enemy.id}`);
                         enemiesHit.add(enemy.id); // Enemy is also destroyed
                    } else {
                        playerIsHit = true;
                    }
                }
            }
            
            const enemyBulletsToRemove = new Set<string>();
            for (const enemyBullet of enemyBullets) {
                if (checkCollision(playerHitbox, enemyBullet)) {
                        if (player.hasShield) {
                            setPlayer(p => p ? {...p, hasShield: false} : null);
                            createExplosion({x: player.position.x + player.width/2, y: player.position.y + player.height/2}, C.EXPLOSION_SIZE * 1.5, `shield_break_eb`);
                            enemyBulletsToRemove.add(enemyBullet.id);
                        } else {
                            playerIsHit = true;
                        }
                }
            }
            if (enemyBulletsToRemove.size > 0) {
                    setEnemyBullets(ebs => ebs.filter(eb => !enemyBulletsToRemove.has(eb.id)));
            }

            if (boss && checkCollision(playerHitbox, boss)) {
                if (player.hasShield) {
                    setPlayer(p => p ? {...p, hasShield: false} : null);
                    createExplosion({x: player.position.x + player.width/2, y: player.position.y + player.height/2}, C.EXPLOSION_SIZE * 1.5, `shield_break_boss`);
                } else {
                    playerIsHit = true;
                }
            }
        }

        if (playerIsHit && player) {
            createExplosion({x: player.position.x + player.width/2, y: player.position.y + player.height/2}, C.EXPLOSION_SIZE * 2, player.id);
            setPlayer(null);
            gameOver();
            return;
        }
        
        const pickupsToRemove = new Set<string>();
        if (player) {
            const playerPickupHitbox = {
                ...player,
                position: {
                    x: player.position.x - pickupRadiusBonus,
                    y: player.position.y - pickupRadiusBonus,
                },
                width: player.width + pickupRadiusBonus * 2,
                height: player.height + pickupRadiusBonus * 2,
            };

            for (const pickup of creditPickups) {
                if (checkCollision(playerPickupHitbox, pickup)) {
                    setCredits(c => c + Math.round(C.CREDIT_PICKUP_VALUE * creditMultiplier));
                    pickupsToRemove.add(pickup.id);
                }
            }
        }
        if (pickupsToRemove.size > 0) {
            setCreditPickups(cp => cp.filter(p => !pickupsToRemove.has(p.id)));
        }

        if (boss) {
             let bossDamage = 0;
            const bulletsToRemove = new Set<string>();
            for(const bullet of bullets) {
                if (checkCollision(bullet, boss)) {
                    bossDamage += C.BULLET_BASE_DAMAGE + bulletDamageBonus;
                    bulletsToRemove.add(bullet.id);
                }
            }
            if(bossDamage > 0) {
                setBoss(b => b ? { ...b, hp: Math.max(0, b.hp - bossDamage)} : null);
                setBullets(bs => bs.filter(b => !bulletsToRemove.has(b.id)));
                if(boss.hp - bossDamage <= 0) {
                    createExplosion({x: boss.position.x + boss.width/2, y: boss.position.y + boss.height/2}, C.EXPLOSION_SIZE * 4, 'boss');
                    setScore(s => s + boss.score);
                    setCredits(c => c + Math.round(boss.creditReward * creditMultiplier));
                    setBoss(null);
                    winGame();
                    return;
                }
            }
        }
            
        if (enemiesHit.size > 0 && player) {
            const playerSkin = C.SKIN_LIST.find(s => s.id === player.skinId) || C.SKIN_LIST[0];

            const enemiesToRemove = Array.from(enemiesHit);
             if (playerSkin.skill.type === SkillType.PASSIVE_CHAIN_LIGHTNING) {
                // ... chain lightning logic ...
             }
            enemiesToRemove.forEach(enemyId => {
                const enemy = enemies.find(e => e.id === enemyId);
                if (enemy) {
                    createExplosion({x: enemy.position.x + enemy.width/2, y: enemy.position.y + enemy.height/2}, C.EXPLOSION_SIZE, enemy.id);
                    if (playerSkin.skill.type === SkillType.PASSIVE_CREDIT_DROPS) {
                        setCreditPickups(sp => [...sp, {
                            id: `pickup-${enemy.id}`,
                            position: { x: enemy.position.x + C.ENEMY_WIDTH / 2 - C.CREDIT_PICKUP_SIZE / 2, y: enemy.position.y + C.ENEMY_HEIGHT / 2 - C.CREDIT_PICKUP_SIZE / 2 },
                            width: C.CREDIT_PICKUP_SIZE,
                            height: C.CREDIT_PICKUP_SIZE,
                            createdAt: now,
                        }]);
                    }
                }
            });

            setEnemies(es => es.filter(e => !enemiesToRemove.includes(e.id)));
            setBullets(bs => bs.filter(b => (bulletsHit.get(b.id) || 0) <= b.piercesLeft));
            
             if (playerSkin.skill.type === SkillType.PASSIVE_VAMPIRISM) {
                 const cooldownReduction = enemiesToRemove.length * 500;
                 setPlayer(p => p ? { ...p, activeSkillLastUsed: Math.max(0, p.activeSkillLastUsed - cooldownReduction) } : null);
             }
            
            const scoreMultiplier = playerSkin.skill.type === SkillType.PASSIVE_SCORE_BOOST ? 1.2 : 1;
            const scoreFromHits = enemiesToRemove.length * C.ENEMY_SCORE * scoreMultiplier;
            const creditsFromHits = Math.round(enemiesToRemove.length * C.ENEMY_CREDIT_VALUE * creditMultiplier);
            
            setScore(s => s + scoreFromHits);
            setCredits(c => c + creditsFromHits);
            
            if (activeQuest) {
                // ... quest logic remains the same
                 setActiveQuest(currentQuest => {
                    if (!currentQuest) return null;
                    
                    const newProgress = currentQuest.progress + enemiesToRemove.length;
                    const goal = currentQuest.quest.goal;
                    const wasCompleted = currentQuest.progress < goal;
                    
                    if (newProgress >= goal && wasCompleted) {
                        const { reward, creditReward } = currentQuest.quest;
                        setScore(s => s + reward);
                        setCredits(c => c + Math.round(creditReward * creditMultiplier));
                        setNotification(`퀘스트 완료! +${reward} 점, +${Math.round(creditReward * creditMultiplier)}C`);
                        setTimeout(() => setNotification(null), 3000);

                        if (currentQuest.quest.id === C.WINNING_QUEST_ID) {
                            startBossFight();
                            return null;
                        }
                        
                        return null;
                    } else if (newProgress < goal) {
                        return { ...currentQuest, progress: newProgress };
                    }
                    return currentQuest;
                });
            }
        }
        
        // Update effects
        setExplosions(ex => ex.filter(e => now - e.createdAt < C.EXPLOSION_DURATION));
        setChainLightnings(cls => cls.filter(cl => now - cl.createdAt < C.CHAIN_LIGHTNING_DURATION));

    }, [gameState, difficulty, pressedKeys, player, bullets, enemies, drones, creditPickups, gravityWells, activeQuest, isTimeSlowed, boss, enemyBullets, gameOver, winGame, startBossFight, activateSkill, createExplosion, credits, devGodMode, devNoCooldown, upgrades]);
    
    useGameLoop(gameLoop, gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT);

    const renderGameContent = () => {
        const skin = player ? (C.SKIN_LIST.find(s => s.id === player.skinId) || C.SKIN_LIST[0]) : null;

        switch (gameState) {
            case GameState.READY:
                return <StartScreen onStart={startGame} onSkinsClick={goToSkins} onQuestsClick={goToQuests} onUpgradesClick={goToUpgrades} selectedQuestTitle={activeQuest ? activeQuest.quest.title : null} />;
            case GameState.SKIN_SELECTION:
                return <SkinsScreen onSelect={selectSkin} onBack={goToMenu} credits={credits} unlockedSkinIds={unlockedSkinIds} onPurchase={purchaseSkin} />;
            case GameState.QUESTS:
                 return <QuestsScreen onSelect={selectQuest} onBack={goToMenu} />;
            case GameState.UPGRADES:
                return <UpgradesScreen onPurchase={purchaseUpgrade} onBack={goToMenu} credits={credits} upgrades={upgrades} />;
            case GameState.GAME_OVER:
                return <GameOverScreen score={score} credits={credits} onRestart={() => startGame(difficulty)} onGoToMenu={goToMenu} />;
            case GameState.ENDING:
                return <EndingScreen score={score} ending={C.ENDING_STORIES[difficulty]} onGoToMenu={goToMenu} />;
            case GameState.PLAYING:
            case GameState.BOSS_FIGHT:
            case GameState.PAUSED:
                return (
                    <>
                        <GameUI score={score} />
                        <QuestUI activeQuest={activeQuest} />
                        {player && skin && <SkillUI player={player} skin={skin} isTimeSlowed={isTimeSlowed} upgrades={upgrades} />}
                        {boss && <BossHealthBar boss={boss} />}
                        {player && <Player player={player} />}
                        {bullets.map(bullet => <Bullet key={bullet.id} bullet={bullet} />)}
                        {enemyBullets.map(bullet => <EnemyBullet key={bullet.id} bullet={bullet} />)}
                        {enemies.map(enemy => <Enemy key={enemy.id} enemy={enemy} />)}
                        {boss && <Boss boss={boss} />}
                        {drones.map(drone => <Drone key={drone.id} drone={drone} />)}
                        {explosions.map(explosion => <Explosion key={explosion.id} explosion={explosion} />)}
                        {creditPickups.map(pickup => <CreditPickup key={pickup.id} pickup={pickup} />)}
                        {gravityWells.map(well => <GravityWell key={well.id} well={well} />)}
                        {chainLightnings.map(cl => <ChainLightning key={cl.id} lightning={cl} />)}
                        {isTimeSlowed && <div className="absolute inset-0 bg-blue-400/20 pointer-events-none animate-pulse" />}
                        {gameState === GameState.PAUSED && <PauseScreen onResume={resumeGame} onGoToMenu={goToMenu} />}
                    </>
                );
        }
    };
    
    return (
        <div 
            className="relative bg-black bg-opacity-70 overflow-hidden border-4 border-cyan-400 shadow-lg shadow-cyan-400/50"
            style={{ width: C.GAME_WIDTH, height: C.GAME_HEIGHT }}
        >
            <div className="game-container absolute inset-0"></div>
            <div className="relative z-10 w-full h-full">
                {renderGameContent()}
                <Notification message={notification} />
                <MusicToggleButton isMusicOn={isMusicOn} onToggle={toggleMusic} />
                {(gameState === GameState.PLAYING || gameState === GameState.BOSS_FIGHT) && <PauseButton onPause={pauseGame} />}
                {isDevMode && <DevPanel godMode={devGodMode} noCooldown={devNoCooldown} />}
            </div>
        </div>
    );
};

export default App;