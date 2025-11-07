/**
 * WordStrike - Advanced Typing Shooter Game
 * Production-ready implementation with ES6 classes and modular architecture
 *
 * GAMEPLAY MODIFICATIONS:
 * - Reduced enemy speeds by ~40% for more manageable gameplay
 * - Increased spawn intervals by 50% to give players more reaction time
 * - Accelerated hard enemy minion spawning from 5s to 1s intervals
 * - Reduced projectile speed by 40% for better dodging mechanics
 *
 * NEW FEATURES (v1.2.0):
 * - Special enemy type with unique visual design and power-up abilities
 * - Three power-up types: Health Restoration, Temporary Shield, Slow Motion
 * - Enhanced particle effects and visual feedback system
 * - Comprehensive performance optimization for low-end devices
 *
 * @author WordStrike Developer
 * @version 1.2.0
 * @license MIT
 */

'use strict';

// ===== CONFIGURATION & CONSTANTS =====
const CONFIG = {
    // Game Balance - MODIFIED FOR SLOWER GAMEPLAY
    ENEMY_TYPES: {
        easy: {
            minLetters: 2,
            maxLetters: 5,
            speed: 0.6, // REDUCED from 1 to 0.6 (40% slower)
            hp: 1,
            points: 10,
            spawnWeight: 60,
            size: { width: 70, height: 70 }
        },
        medium: {
            minLetters: 6,
            maxLetters: 8,
            speed: 0.9, // REDUCED from 1.5 to 0.9 (40% slower)
            hp: 1,
            points: 15,
            spawnWeight: 25,
            size: { width: 90, height: 90 },
            projectileInterval: 4000,
            projectileDamage: 10,
            projectileSpeed: 1.2 // REDUCED from default 2 to 1.2 (40% slower)
        },
        hard: {
            minLetters: 9,
            maxLetters: 20,
            speed: 0.5, // REDUCED from 0.8 to 0.5 (37.5% slower)
            hp: 1,
            points: 20,
            spawnWeight: 15,
            size: { width: 110, height: 110 },
            minionInterval: 1000, // REDUCED from 5000 to 1000 (5x faster minion spawning)
            maxMinions: 3
        },
        special: {
            minLetters: 10,
            maxLetters: 15,
            speed: 0.4,
            hp: 1,
            points: 50,
            spawnWeight: 0,
            size: { width: 130, height: 130 },
            spawnChance: 0.08,
            minLevel: 3,
            maxOnScreen: 1,
            powerUpEffects: [
                {
                    type: 'heal',
                    name: 'Health Restoration',
                    minAmount: 25,
                    maxAmount: 50,
                    icon: '💚'
                },
                {
                    type: 'shield',
                    name: 'Temporary Shield',
                    duration: 30000,
                    icon: '🛡️'
                },
                {
                    type: 'slowMotion',
                    name: 'Slow Motion',
                    duration: 18000,
                    speedReduction: 0.5,
                    icon: '⏰'
                },
                {
                    type: 'rapidFire',
                    name: 'Rapid Fire',
                    duration: 15000,
                    icon: '⚡'
                },
                {
                    type: 'doublePoints',
                    name: 'Double Points',
                    duration: 20000,
                    multiplier: 2,
                    icon: '💰'
                },
                {
                    type: 'invincibility',
                    name: 'Invincibility',
                    duration: 10000,
                    icon: '✨'
                }
            ]
        },
        fast: {
            minLetters: 3,
            maxLetters: 6,
            speed: 1.2,
            hp: 1,
            points: 12,
            spawnWeight: 0,
            size: { width: 60, height: 60 },
            minLevel: 4,
            movementPattern: 'zigzag'
        },
        tank: {
            minLetters: 5,
            maxLetters: 10,
            speed: 0.3,
            hp: 3,
            points: 35,
            spawnWeight: 0,
            size: { width: 120, height: 120 },
            minLevel: 6,
            armor: true
        },
        splitter: {
            minLetters: 6,
            maxLetters: 9,
            speed: 0.7,
            hp: 1,
            points: 25,
            spawnWeight: 0,
            size: { width: 100, height: 100 },
            minLevel: 5,
            splitCount: 2,
            splitType: 'easy'
        },
        boss: {
            minLetters: 12,
            maxLetters: 20,
            speed: 0.2,
            hp: 10,
            points: 200,
            spawnWeight: 0,
            size: { width: 180, height: 180 },
            minLevel: 5,
            projectileInterval: 2000,
            projectileDamage: 15,
            projectileSpeed: 1.5,
            phases: [
                { hpThreshold: 0.7, speedMultiplier: 1.2 },
                { hpThreshold: 0.4, speedMultiplier: 1.5, projectileInterval: 1500 },
                { hpThreshold: 0.2, speedMultiplier: 2.0, projectileInterval: 1000 }
            ]
        }
    },

    // Player Settings - BALANCED FOR BETTER GAMEPLAY
    PLAYER: {
        maxHP: 100,
        regenRate: 2, // Increased from 1 for better survivability
        regenInterval: 8000, // Reduced from 10000 for more frequent healing
        projectileDamage: 10,
        enemyReachDamage: 15, // Reduced from 20 for less punishing mistakes
        comboSystem: {
            baseMultiplier: 1.0,
            multiplierIncrement: 0.1, // 10% increase per combo level
            comboDecayTime: 3000, // 3 seconds to maintain combo
            maxMultiplier: 3.0, // Maximum 3x multiplier
            comboThresholds: [5, 10, 15, 20, 30, 40, 50] // Combo milestones
        }
    },

    // Level Progression - BALANCED FOR GRADUAL DIFFICULTY CURVE
    LEVELS: {
        pointsPerLevel: 400, // Reduced from 500 for faster level progression
        spawnRateDecrease: 0.08, // Reduced from 0.1 for more gradual increase
        speedIncrease: 0.08, // Reduced from 0.1 for smoother difficulty curve
        initialSpawnRate: 4000, // Slightly reduced from 4500
        minSpawnRate: 1800, // Increased from 1500 to prevent overwhelming difficulty
        bossInterval: 5, // Boss appears every 5 levels
        difficultyScaling: {
            // Progressive difficulty multipliers per level
            1: { easy: 1.0, medium: 0, hard: 0, special: 0 },
            2: { easy: 0.9, medium: 0.1, hard: 0, special: 0 },
            3: { easy: 0.8, medium: 0.2, hard: 0, special: 0.05 },
            4: { easy: 0.7, medium: 0.25, hard: 0.05, special: 0.05 },
            5: { easy: 0.6, medium: 0.3, hard: 0.1, special: 0.08 },
            6: { easy: 0.5, medium: 0.35, hard: 0.15, special: 0.08 },
            7: { easy: 0.4, medium: 0.4, hard: 0.2, special: 0.1 },
            8: { easy: 0.35, medium: 0.4, hard: 0.25, special: 0.1 },
            9: { easy: 0.3, medium: 0.4, hard: 0.3, special: 0.12 },
            10: { easy: 0.25, medium: 0.4, hard: 0.35, special: 0.15 }
        }
    },

    // Performance
    PERFORMANCE: {
        maxEnemies: 20,
        targetFPS: 60,
        particleLifetime: 2000,
        maxParticles: 100
    },

    // Audio
    AUDIO: {
        masterVolume: 0.7,
        sfxVolume: 0.8,
        musicVolume: 0.5
    }
};

// ===== UTILITY FUNCTIONS =====
class Utils {
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    static lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    static randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static sanitizeInput(input) {
        return input.replace(/[<>\"'&]/g, '').trim().toLowerCase();
    }

    static formatNumber(num) {
        return num.toLocaleString();
    }

    static calculateWPM(charactersTyped, timeInMinutes) {
        const wordsTyped = charactersTyped / 5; // Standard: 5 characters = 1 word
        return Math.round(wordsTyped / timeInMinutes);
    }

    static calculateAccuracy(correctChars, totalChars) {
        if (totalChars === 0) return 100;
        return Math.round((correctChars / totalChars) * 100);
    }
}

// ===== PERFORMANCE MONITOR =====
class PerformanceMonitor {
    constructor() {
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 60;
        this.fpsElement = document.getElementById('fpsCounter');
        this.isMonitoring = false;
    }

    start() {
        this.isMonitoring = true;
        this.monitor();
    }

    stop() {
        this.isMonitoring = false;
    }

    monitor() {
        if (!this.isMonitoring) return;

        this.frameCount++;
        const currentTime = performance.now();

        if (currentTime - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = currentTime;

            if (this.fpsElement) {
                this.fpsElement.textContent = `${this.fps} FPS`;

                // Performance warning
                if (this.fps < 30) {
                    console.warn('Low FPS detected:', this.fps);
                    this.fpsElement.style.color = 'var(--danger-color)';
                } else if (this.fps < 45) {
                    this.fpsElement.style.color = 'var(--warning-color)';
                } else {
                    this.fpsElement.style.color = 'var(--secondary-text)';
                }
            }
        }

        requestAnimationFrame(() => this.monitor());
    }

    getFPS() {
        return this.fps;
    }
}

// ===== AUDIO MANAGER =====
class AudioManager {
    constructor() {
        this.sounds = new Map();
        this.masterVolume = CONFIG.AUDIO.masterVolume;
        this.sfxVolume = CONFIG.AUDIO.sfxVolume;
        this.musicVolume = CONFIG.AUDIO.musicVolume;
        this.isMuted = false;
        this.isEnabled = true;

        this.initializeAudio();
    }

    async initializeAudio() {
        try {
            // Check if audio is supported
            if (!window.Audio) {
                console.warn('Audio not supported');
                this.isEnabled = false;
                return;
            }

            // Load audio files
            const audioFiles = [
                { id: 'shoot', src: 'sounds/shoot.mp3', volume: this.sfxVolume },
                { id: 'explosion', src: 'sounds/explosion.mp3', volume: this.sfxVolume },
                { id: 'hit', src: 'sounds/hit.mp3', volume: this.sfxVolume },
                { id: 'powerup', src: 'sounds/powerup.mp3', volume: this.sfxVolume },
                { id: 'background', src: 'sounds/background.mp3', volume: this.musicVolume, loop: true }
            ];

            for (const audioFile of audioFiles) {
                await this.loadSound(audioFile.id, audioFile.src, audioFile.volume, audioFile.loop);
            }

            console.log('Audio system initialized');
        } catch (error) {
            console.warn('Audio initialization failed:', error);
            this.isEnabled = false;
        }
    }

    async loadSound(id, src, volume = 1, loop = false) {
        return new Promise((resolve, reject) => {
            const audio = new Audio();
            audio.preload = 'auto';
            audio.volume = volume * this.masterVolume;
            audio.loop = loop;

            audio.addEventListener('canplaythrough', () => {
                this.sounds.set(id, audio);
                resolve(audio);
            });

            audio.addEventListener('error', (e) => {
                console.warn(`Failed to load audio: ${src}`, e);
                resolve(null); // Don't reject, just continue without this sound
            });

            audio.src = src;
        });
    }

    play(soundId, volume = 1) {
        if (!this.isEnabled || this.isMuted) return;

        const sound = this.sounds.get(soundId);
        if (!sound) return;

        try {
            // Clone the audio for overlapping sounds
            const audioClone = sound.cloneNode();
            audioClone.volume = sound.volume * volume;
            audioClone.play().catch(e => console.warn('Audio play failed:', e));
        } catch (error) {
            console.warn('Audio play error:', error);
        }
    }

    playMusic(soundId) {
        if (!this.isEnabled || this.isMuted) return;

        const music = this.sounds.get(soundId);
        if (!music) return;

        try {
            music.currentTime = 0;
            music.play().catch(e => console.warn('Music play failed:', e));
        } catch (error) {
            console.warn('Music play error:', error);
        }
    }

    stopMusic(soundId) {
        const music = this.sounds.get(soundId);
        if (music) {
            music.pause();
            music.currentTime = 0;
        }
    }

    setMasterVolume(volume) {
        this.masterVolume = Utils.clamp(volume, 0, 1);
        this.updateAllVolumes();
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        this.updateAllVolumes();
        return this.isMuted;
    }

    updateAllVolumes() {
        this.sounds.forEach((sound, id) => {
            if (this.isMuted) {
                sound.volume = 0;
            } else {
                const baseVolume = id === 'background' ? this.musicVolume : this.sfxVolume;
                sound.volume = baseVolume * this.masterVolume;
            }
        });
    }
}

// ===== POWER-UP MANAGER =====
class PowerUpManager {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.activePowerUps = new Map();
        this.statusContainer = null;
        this.createStatusContainer();
    }

    createStatusContainer() {
        this.statusContainer = document.createElement('div');
        this.statusContainer.className = 'power-up-status';
        this.statusContainer.id = 'powerUpStatus';
        document.body.appendChild(this.statusContainer);
    }

    activatePowerUp(powerUpConfig) {
        const { type, name, icon } = powerUpConfig;

        // Show notification
        this.showNotification(powerUpConfig);

        // Apply effect based on type
        switch (type) {
            case 'heal':
                this.applyHeal(powerUpConfig);
                break;
            case 'shield':
                this.applyShield(powerUpConfig);
                break;
            case 'slowMotion':
                this.applySlowMotion(powerUpConfig);
                break;
        }

        // Play power-up sound
        this.gameEngine.audioManager.play('powerup');
    }

    applyHeal(config) {
        const healAmount = Utils.randomInt(config.minAmount, config.maxAmount);
        this.gameEngine.player.heal(healAmount);

        // Create floating heal text
        this.createFloatingText(`+${healAmount} HP`, '#2ecc71', 'heal');
    }

    applyShield(config) {
        const duration = config.duration;
        const endTime = Date.now() + duration;

        // Store active shield
        this.activePowerUps.set('shield', {
            endTime: endTime,
            config: config
        });

        // Add visual effect
        const gameContainer = document.getElementById('gameContainer');
        if (gameContainer) {
            gameContainer.classList.add('shield-active');
        }

        // Add status indicator
        this.addStatusIndicator('shield', config.icon, duration);

        // Set timer to remove effect
        setTimeout(() => {
            this.removePowerUp('shield');
        }, duration);
    }

    applySlowMotion(config) {
        const duration = config.duration;
        const endTime = Date.now() + duration;

        // Store active slow motion
        this.activePowerUps.set('slowMotion', {
            endTime: endTime,
            config: config,
            originalSpeeds: new Map()
        });

        // Reduce all enemy speeds
        this.gameEngine.enemies.forEach(enemy => {
            const powerUp = this.activePowerUps.get('slowMotion');
            powerUp.originalSpeeds.set(enemy, enemy.speed);
            enemy.speed *= config.speedReduction;
        });

        // Add visual effect
        const slowMotionOverlay = document.createElement('div');
        slowMotionOverlay.className = 'slow-motion-active';
        slowMotionOverlay.id = 'slowMotionOverlay';
        document.body.appendChild(slowMotionOverlay);

        // Add status indicator
        this.addStatusIndicator('slowMotion', config.icon, duration);

        // Set timer to remove effect
        setTimeout(() => {
            this.removePowerUp('slowMotion');
        }, duration);
    }

    removePowerUp(type) {
        const powerUp = this.activePowerUps.get(type);
        if (!powerUp) return;

        switch (type) {
            case 'shield':
                const gameContainer = document.getElementById('gameContainer');
                if (gameContainer) {
                    gameContainer.classList.remove('shield-active');
                }
                break;

            case 'slowMotion':
                // Restore original enemy speeds
                this.gameEngine.enemies.forEach(enemy => {
                    const originalSpeed = powerUp.originalSpeeds.get(enemy);
                    if (originalSpeed !== undefined) {
                        enemy.speed = originalSpeed;
                    }
                });

                // Remove visual overlay
                const overlay = document.getElementById('slowMotionOverlay');
                if (overlay) {
                    overlay.remove();
                }
                break;
        }

        // Remove from active power-ups
        this.activePowerUps.delete(type);

        // Remove status indicator
        this.removeStatusIndicator(type);
    }

    showNotification(config) {
        const notification = document.createElement('div');
        notification.className = 'power-up-notification';

        notification.innerHTML = `
            <h4>${config.icon} ${config.name}</h4>
            <p>Power-up activated!</p>
        `;

        document.body.appendChild(notification);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('hide');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    addStatusIndicator(type, icon, duration) {
        const indicator = document.createElement('div');
        indicator.className = 'power-up-indicator';
        indicator.id = `powerUp-${type}`;

        const remainingTime = Math.ceil(duration / 1000);

        indicator.innerHTML = `
            <span class="icon">${icon}</span>
            <span class="name">${type}</span>
            <span class="timer" id="timer-${type}">${remainingTime}s</span>
        `;

        this.statusContainer.appendChild(indicator);

        // Update timer every second
        const timer = setInterval(() => {
            const powerUp = this.activePowerUps.get(type);
            if (!powerUp) {
                clearInterval(timer);
                return;
            }

            const remaining = Math.ceil((powerUp.endTime - Date.now()) / 1000);
            const timerElement = document.getElementById(`timer-${type}`);

            if (timerElement) {
                timerElement.textContent = `${remaining}s`;
            }

            if (remaining <= 0) {
                clearInterval(timer);
            }
        }, 1000);
    }

    removeStatusIndicator(type) {
        const indicator = document.getElementById(`powerUp-${type}`);
        if (indicator) {
            indicator.remove();
        }
    }

    createFloatingText(text, color, type) {
        const floatingText = document.createElement('div');
        floatingText.className = 'floating-power-up-text';
        floatingText.textContent = text;
        floatingText.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: ${color};
            font-size: 24px;
            font-weight: bold;
            font-family: var(--font-mono);
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
            pointer-events: none;
            z-index: 2000;
            animation: floatUp 2s ease-out forwards;
        `;

        document.body.appendChild(floatingText);

        setTimeout(() => {
            if (floatingText.parentNode) {
                floatingText.parentNode.removeChild(floatingText);
            }
        }, 2000);
    }

    isShieldActive() {
        return this.activePowerUps.has('shield');
    }

    applySlowMotionToNewEnemy(enemy) {
        const slowMotion = this.activePowerUps.get('slowMotion');
        if (slowMotion) {
            slowMotion.originalSpeeds.set(enemy, enemy.speed);
            enemy.speed *= slowMotion.config.speedReduction;
        }
    }

    cleanup() {
        // Remove all active power-ups
        this.activePowerUps.forEach((_, type) => {
            this.removePowerUp(type);
        });

        // Remove status container
        if (this.statusContainer && this.statusContainer.parentNode) {
            this.statusContainer.parentNode.removeChild(this.statusContainer);
        }
    }
}

// Add floating animation CSS
const floatingAnimationCSS = `
@keyframes floatUp {
    0% {
        transform: translate(-50%, -50%) scale(0.8);
        opacity: 0;
    }
    20% {
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 1;
    }
    100% {
        transform: translate(-50%, -80px) scale(1);
        opacity: 0;
    }
}
`;

// Inject CSS if not already present
if (!document.getElementById('floating-animation-css')) {
    const style = document.createElement('style');
    style.id = 'floating-animation-css';
    style.textContent = floatingAnimationCSS;
    document.head.appendChild(style);
}

// ===== WORD MANAGER =====
class WordManager {
    constructor() {
        this.wordLists = {
            easy: [],
            medium: [],
            hard: [],
            special: []
        };
        this.usedWords = new Set();
        this.isLoaded = false;
    }

    async loadWords() {
        try {
            const response = await fetch('words.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            this.wordLists = data;
            this.isLoaded = true;
            console.log('Words loaded successfully');

            // Validate word lists
            this.validateWordLists();
        } catch (error) {
            console.error('Failed to load words:', error);
            // Fallback to embedded words
            this.loadFallbackWords();
        }
    }

    validateWordLists() {
        const { easy, medium, hard, special } = this.wordLists;

        if (!easy?.length || !medium?.length || !hard?.length || !special?.length) {
            console.warn('Invalid word lists, using fallback');
            this.loadFallbackWords();
            return;
        }

        // Validate word lengths
        const easyValid = easy.every(word => word.length >= 2 && word.length <= 5);
        const mediumValid = medium.every(word => word.length >= 6 && word.length <= 8);
        const hardValid = hard.every(word => word.length >= 9);
        const specialValid = special.every(word => word.length >= 10 && word.length <= 15);

        if (!easyValid || !mediumValid || !hardValid || !specialValid) {
            console.warn('Word length validation failed');
        }
    }

    loadFallbackWords() {
        this.wordLists = {
            easy: ['air', 'api', 'meja', 'mata', 'buku', 'kaki', 'rumah', 'mobil', 'kucing', 'pohon'],
            medium: ['mentari', 'berlari', 'sekolah', 'keluarga', 'komputer', 'telepon', 'olahraga', 'makanan'],
            hard: ['kemerdekaan', 'pengorbanan', 'perjuangan', 'kebangsaan', 'pembangunan', 'teknologi', 'demokratisasi'],
            special: ['kebangkitan', 'kekuasaan', 'keajaiban', 'kemenangan', 'perlindungan', 'pemulihan', 'supernatural', 'extraordinary']
        };
        this.isLoaded = true;
        console.log('Fallback words loaded');
    }

    getRandomWord(difficulty, level = 1) {
        if (!this.isLoaded) {
            console.warn('Words not loaded yet');
            return 'error';
        }

        let wordList;

        // Determine word list based on level and difficulty
        if (level <= 3) {
            wordList = this.wordLists.easy;
        } else if (level <= 6) {
            wordList = Math.random() < 0.7 ? this.wordLists.easy : this.wordLists.medium;
        } else {
            const rand = Math.random();
            if (rand < 0.4) wordList = this.wordLists.easy;
            else if (rand < 0.7) wordList = this.wordLists.medium;
            else wordList = this.wordLists.hard;
        }

        // Get unused word if possible
        const availableWords = wordList.filter(word => !this.usedWords.has(word));

        if (availableWords.length === 0) {
            // Reset used words if all are used
            this.usedWords.clear();
            return wordList[Math.floor(Math.random() * wordList.length)];
        }

        const word = availableWords[Math.floor(Math.random() * availableWords.length)];
        this.usedWords.add(word);

        // Clear used words periodically
        if (this.usedWords.size > 50) {
            this.usedWords.clear();
        }

        return word;
    }

    getWordsByDifficulty(difficulty) {
        return this.wordLists[difficulty] || [];
    }
}

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.isEnabled = true;
    }

    createExplosion(x, y, color = '#ffeaa7', particleCount = 15) {
        if (!this.isEnabled) return;

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: Utils.randomBetween(-8, 8),
                vy: Utils.randomBetween(-8, 8),
                life: 1.0,
                decay: Utils.randomBetween(0.02, 0.05),
                color: color,
                size: Utils.randomBetween(2, 6),
                gravity: 0.2
            });
        }
    }

    createScoreParticles(x, y, score) {
        if (!this.isEnabled) return;

        const colors = ['#00ff41', '#2ed573', '#ffeaa7'];
        const particleCount = Math.min(score / 10, 10);

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: Utils.randomBetween(-3, 3),
                vy: Utils.randomBetween(-6, -2),
                life: 1.0,
                decay: 0.02,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Utils.randomBetween(3, 5),
                gravity: 0.1
            });
        }
    }

    update() {
        if (!this.isEnabled) return;

        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += particle.gravity;
            particle.life -= particle.decay;

            return particle.life > 0;
        });

        // Limit particle count for performance
        if (this.particles.length > CONFIG.PERFORMANCE.maxParticles) {
            this.particles.splice(0, this.particles.length - CONFIG.PERFORMANCE.maxParticles);
        }
    }

    render() {
        if (!this.isEnabled || !this.ctx) return;

        // Resize canvas if needed
        const rect = this.canvas.parentElement.getBoundingClientRect();
        if (this.canvas.width !== rect.width || this.canvas.height !== rect.height) {
            this.canvas.width = rect.width;
            this.canvas.height = rect.height;
        }

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }

    clear() {
        this.particles = [];
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    setEnabled(enabled) {
        this.isEnabled = enabled;
        if (!enabled) {
            this.clear();
        }
    }
}

// ===== ENEMY CLASSES =====
class Enemy {
    constructor(word, x, y, type = 'easy') {
        this.word = word;
        this.x = x;
        this.y = y;
        this.type = type;
        this.config = CONFIG.ENEMY_TYPES[type];
        this.hp = this.config.hp;
        this.maxHP = this.config.hp;
        this.speed = this.config.speed;
        this.isTargeted = false;
        this.isDead = false;
        this.element = null;
        this.lastProjectile = 0;
        this.lastMinionSpawn = 0;
        this.minions = [];

        this.createElement();
    }

    createElement() {
        this.element = document.createElement('div');
        this.element.className = `enemy ${this.type}`;
        this.element.textContent = this.word;
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.width = this.config.size.width + 'px';
        this.element.style.height = this.config.size.height + 'px';

        // Add health bar for enemies with multiple HP
        if (this.maxHP > 1) {
            this.createHealthBar();
        }

        // Add accessibility
        this.element.setAttribute('role', 'button');
        this.element.setAttribute('aria-label', `Enemy with word: ${this.word}`);
    }

    createHealthBar() {
        const healthBar = document.createElement('div');
        healthBar.className = 'enemy-health';

        const healthFill = document.createElement('div');
        healthFill.className = 'enemy-health-fill';
        healthFill.style.width = '100%';

        healthBar.appendChild(healthFill);
        this.element.appendChild(healthBar);
        this.healthFill = healthFill;
    }

    update(deltaTime, gameArea) {
        if (this.isDead) return;

        // Move enemy down
        this.y += this.speed;
        this.element.style.top = this.y + 'px';

        // Check if reached bottom
        if (this.y > gameArea.clientHeight) {
            this.isDead = true;
            return { type: 'reachedBottom', damage: CONFIG.PLAYER.enemyReachDamage };
        }

        // Handle special abilities
        this.handleSpecialAbilities(deltaTime);

        return null;
    }

    handleSpecialAbilities(deltaTime) {
        const now = Date.now();

        // Medium enemy: shoot projectiles
        if (this.type === 'medium' && this.config.projectileInterval) {
            if (now - this.lastProjectile > this.config.projectileInterval) {
                this.lastProjectile = now;
                return { type: 'projectile', x: this.x + this.config.size.width / 2, y: this.y + this.config.size.height };
            }
        }

        // Hard enemy: spawn minions
        if (this.type === 'hard' && this.config.minionInterval) {
            if (now - this.lastMinionSpawn > this.config.minionInterval && this.minions.length < this.config.maxMinions) {
                this.lastMinionSpawn = now;
                return { type: 'minion', x: this.x, y: this.y };
            }
        }

        return null;
    }

    takeDamage(damage = 1) {
        this.hp -= damage;

        // Update health bar
        if (this.healthFill) {
            const healthPercent = (this.hp / this.maxHP) * 100;
            this.healthFill.style.width = healthPercent + '%';
        }

        // Add damage effect
        this.element.classList.add('damaged');
        setTimeout(() => {
            if (this.element) {
                this.element.classList.remove('damaged');
            }
        }, 300);

        if (this.hp <= 0) {
            this.isDead = true;
            return true;
        }

        return false;
    }

    setTargeted(targeted) {
        this.isTargeted = targeted;
        if (this.element) {
            this.element.classList.toggle('targeted', targeted);
        }
    }

    destroy() {
        if (this.element && this.element.parentNode) {
            // Add death animation
            this.element.classList.add('dying');

            // Remove after animation completes
            setTimeout(() => {
                if (this.element && this.element.parentNode) {
                    this.element.parentNode.removeChild(this.element);
                }
                this.element = null;
            }, 500);
        }
        this.isDead = true;
    }

    getPoints() {
        return this.word.length * this.config.points;
    }

    isSpecial() {
        return this.type === 'special';
    }

    getRandomPowerUp() {
        if (!this.isSpecial()) return null;

        const powerUps = this.config.powerUpEffects;
        return powerUps[Math.floor(Math.random() * powerUps.length)];
    }

    getBounds() {
        return {
            left: this.x,
            right: this.x + this.config.size.width,
            top: this.y,
            bottom: this.y + this.config.size.height,
            centerX: this.x + this.config.size.width / 2,
            centerY: this.y + this.config.size.height / 2
        };
    }
}

class Minion extends Enemy {
    constructor(word, x, y, parentEnemy) {
        super(word, x, y, 'easy');
        this.parentEnemy = parentEnemy;
        this.element.classList.add('minion');
        this.speed = this.speed * 1.2; // Slightly faster than normal easy enemies

        // Offset position slightly
        this.x += Utils.randomBetween(-30, 30);
        this.y += Utils.randomBetween(10, 30);
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
    }
}

class Projectile {
    constructor(x, y, speed = null) {
        this.x = x;
        this.y = y;
        // Use configured projectile speed or default to slower speed
        this.speed = speed || CONFIG.ENEMY_TYPES.medium.projectileSpeed || 1.2;
        this.isDead = false;
        this.element = null;

        this.createElement();
    }

    createElement() {
        this.element = document.createElement('div');
        this.element.className = 'projectile';
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.setAttribute('aria-label', 'Enemy projectile');
    }

    update(gameArea) {
        if (this.isDead) return;

        this.y += this.speed;
        this.element.style.top = this.y + 'px';

        // Check if reached bottom
        if (this.y > gameArea.clientHeight) {
            this.isDead = true;
        }
    }

    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
        this.element = null;
        this.isDead = true;
    }

    getBounds() {
        return {
            left: this.x - 6,
            right: this.x + 6,
            top: this.y - 6,
            bottom: this.y + 6,
            centerX: this.x,
            centerY: this.y
        };
    }

    checkCollision(playerBounds) {
        const bounds = this.getBounds();
        return !(bounds.right < playerBounds.left ||
                bounds.left > playerBounds.right ||
                bounds.bottom < playerBounds.top ||
                bounds.top > playerBounds.bottom);
    }
}

// ===== PLAYER CLASS =====
class Player {
    constructor() {
        this.hp = CONFIG.PLAYER.maxHP;
        this.maxHP = CONFIG.PLAYER.maxHP;
        this.score = 0;
        this.level = 1;
        this.combo = 0;
        this.maxCombo = 0;
        this.totalCharactersTyped = 0;
        this.correctCharacters = 0;
        this.startTime = null;
        this.lastRegenTime = Date.now();

        // Typing statistics
        this.wordsDestroyed = 0;
        this.totalWords = 0;
        this.currentWPM = 0;
        this.maxWPM = 0;
        this.accuracy = 100;
    }

    takeDamage(damage, gameEngine = null) {
        // Check for shield protection
        if (gameEngine && gameEngine.powerUpManager && gameEngine.powerUpManager.isShieldActive()) {
            console.log('Damage blocked by shield!');
            return false; // No damage taken
        }

        this.hp = Math.max(0, this.hp - damage);
        this.combo = 0; // Reset combo on damage

        // Update HP display
        this.updateHPDisplay();

        return this.hp <= 0;
    }

    heal(amount) {
        this.hp = Math.min(this.maxHP, this.hp + amount);
        this.updateHPDisplay();
    }

    addScore(points) {
        this.score += points;

        // Check for level up
        const newLevel = Math.floor(this.score / CONFIG.LEVELS.pointsPerLevel) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.onLevelUp();
        }
    }

    addCombo() {
        this.combo++;
        this.maxCombo = Math.max(this.maxCombo, this.combo);

        // Combo bonus
        if (this.combo > 1) {
            const bonus = Math.floor(this.combo * 5);
            this.addScore(bonus);
            return bonus;
        }

        return 0;
    }

    resetCombo() {
        this.combo = 0;
    }

    onLevelUp() {
        // Level up effects can be added here
        console.log(`Level up! Now level ${this.level}`);
    }

    updateTypingStats(charactersTyped, correct) {
        this.totalCharactersTyped += charactersTyped;
        this.correctCharacters += correct ? charactersTyped : 0;

        // Calculate WPM
        if (this.startTime) {
            const timeInMinutes = (Date.now() - this.startTime) / 60000;
            this.currentWPM = Utils.calculateWPM(this.totalCharactersTyped, timeInMinutes);
            this.maxWPM = Math.max(this.maxWPM, this.currentWPM);
        }

        // Calculate accuracy
        this.accuracy = Utils.calculateAccuracy(this.correctCharacters, this.totalCharactersTyped);
    }

    update() {
        // Handle HP regeneration
        const now = Date.now();
        if (now - this.lastRegenTime > CONFIG.PLAYER.regenInterval) {
            if (this.hp < this.maxHP) {
                this.heal(CONFIG.PLAYER.regenRate);
            }
            this.lastRegenTime = now;
        }
    }

    updateHPDisplay() {
        const hpFill = document.getElementById('hpFill');
        const hpText = document.getElementById('hpText');

        if (hpFill) {
            const percentage = (this.hp / this.maxHP) * 100;
            hpFill.style.width = percentage + '%';
        }

        if (hpText) {
            hpText.textContent = `${this.hp}/${this.maxHP}`;
        }
    }

    getStats() {
        return {
            score: this.score,
            level: this.level,
            hp: this.hp,
            maxHP: this.maxHP,
            combo: this.combo,
            maxCombo: this.maxCombo,
            wpm: this.currentWPM,
            maxWPM: this.maxWPM,
            accuracy: this.accuracy,
            wordsDestroyed: this.wordsDestroyed,
            totalWords: this.totalWords
        };
    }

    reset() {
        this.hp = this.maxHP;
        this.score = 0;
        this.level = 1;
        this.combo = 0;
        this.maxCombo = 0;
        this.totalCharactersTyped = 0;
        this.correctCharacters = 0;
        this.startTime = Date.now();
        this.lastRegenTime = Date.now();
        this.wordsDestroyed = 0;
        this.totalWords = 0;
        this.currentWPM = 0;
        this.maxWPM = 0;
        this.accuracy = 100;

        this.updateHPDisplay();
    }
}

// ===== INPUT HANDLER =====
class InputHandler {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.inputElement = document.getElementById('playerInput');
        this.currentInput = '';
        this.currentTarget = null;
        this.isProcessing = false;

        this.setupEventListeners();
    }

    setupEventListeners() {
        if (!this.inputElement) {
            console.error('Player input element not found');
            return;
        }

        // Track keystrokes for accuracy
        this.inputElement.addEventListener('keydown', (e) => {
            // Prevent form submission
            if (e.key === 'Enter') {
                e.preventDefault();
                return;
            }

            // Track keystroke accuracy
            if (e.key.length === 1 && this.gameEngine.performanceTracker) {
                const currentTarget = this.currentTarget;
                if (currentTarget) {
                    const currentInput = this.inputElement.value;
                    const expectedChar = currentTarget.word[currentInput.length];
                    const isCorrect = expectedChar && e.key.toLowerCase() === expectedChar.toLowerCase();
                    this.gameEngine.performanceTracker.recordKeystroke(isCorrect);
                }
            }
        });

        // Input event with debouncing for performance
        this.inputElement.addEventListener('input', Utils.debounce((e) => {
            this.handleInput(e.target.value);
        }, 50));

        // Focus management
        this.inputElement.addEventListener('blur', () => {
            // Refocus after a short delay if game is playing
            setTimeout(() => {
                if (this.gameEngine.isPlaying()) {
                    this.inputElement.focus();
                }
            }, 100);
        });
    }

    handleInput(value) {
        if (this.isProcessing || !this.gameEngine.isPlaying()) return;

        this.isProcessing = true;
        this.currentInput = Utils.sanitizeInput(value);

        try {
            if (this.currentInput === '') {
                this.clearTarget();
                return;
            }

            // Find matching enemy
            const matchingEnemy = this.findMatchingEnemy(this.currentInput);

            if (matchingEnemy) {
                this.setTarget(matchingEnemy);

                // Check if word is complete
                if (this.currentInput === matchingEnemy.word.toLowerCase()) {
                    this.completeWord(matchingEnemy);
                }
            } else {
                this.clearTarget();
                this.showInputFeedback('No matching enemy found');
            }

            this.updateTargetDisplay();
        } finally {
            this.isProcessing = false;
        }
    }

    findMatchingEnemy(input) {
        const enemies = this.gameEngine.getEnemies();

        // Prioritize current target if it still matches
        if (this.currentTarget &&
            !this.currentTarget.isDead &&
            this.currentTarget.word.toLowerCase().startsWith(input)) {
            return this.currentTarget;
        }

        // Find new target
        return enemies.find(enemy =>
            !enemy.isDead &&
            enemy.word.toLowerCase().startsWith(input)
        );
    }

    setTarget(enemy) {
        if (this.currentTarget !== enemy) {
            this.clearTarget();
            this.currentTarget = enemy;
            enemy.setTargeted(true);
        }
    }

    clearTarget() {
        if (this.currentTarget) {
            this.currentTarget.setTargeted(false);
            this.currentTarget = null;
        }
    }

    completeWord(enemy) {
        // Clear input
        this.inputElement.value = '';
        this.currentInput = '';

        // Update typing stats
        this.gameEngine.player.updateTypingStats(enemy.word.length, true);

        // Destroy enemy
        this.gameEngine.destroyEnemy(enemy);

        // Clear target
        this.clearTarget();

        // Play sound
        this.gameEngine.audioManager.play('shoot');
    }

    updateTargetDisplay() {
        const targetElement = document.getElementById('currentTarget');
        const progressElement = document.getElementById('typingProgress');

        if (targetElement) {
            if (this.currentTarget) {
                targetElement.textContent = this.currentTarget.word;

                // Update progress bar
                if (progressElement) {
                    const progress = (this.currentInput.length / this.currentTarget.word.length) * 100;
                    progressElement.style.setProperty('--progress', progress + '%');
                }
            } else {
                targetElement.textContent = '-';
                if (progressElement) {
                    progressElement.style.setProperty('--progress', '0%');
                }
            }
        }
    }

    showInputFeedback(message) {
        const feedbackElement = document.getElementById('inputFeedback');
        if (feedbackElement) {
            feedbackElement.textContent = message;
            feedbackElement.classList.add('show');

            setTimeout(() => {
                feedbackElement.classList.remove('show');
            }, 2000);
        }
    }

    reset() {
        this.currentInput = '';
        this.currentTarget = null;
        this.inputElement.value = '';
        this.updateTargetDisplay();
    }

    focus() {
        if (this.inputElement) {
            this.inputElement.focus();
        }
    }
}

// ===== GAME ENGINE =====
class GameEngine {
    constructor() {
        this.gameState = 'menu'; // menu, playing, paused, gameOver
        this.player = new Player();
        this.enemies = [];
        this.projectiles = [];
        this.wordManager = new WordManager();
        this.audioManager = new AudioManager();
        this.performanceMonitor = new PerformanceMonitor();
        this.particleSystem = null;
        this.inputHandler = null;
        this.powerUpManager = null;
        this.performanceTracker = null; // Will be initialized when game starts

        // Game timing
        this.lastSpawn = 0;
        this.lastUpdate = 0;
        this.spawnRate = CONFIG.LEVELS.initialSpawnRate; // Now uses the slower 4500ms initial rate
        this.isRunning = false;

        // DOM elements
        this.gameArea = document.getElementById('gameArea');
        this.loadingScreen = document.getElementById('loadingScreen');
        this.gameContainer = document.getElementById('gameContainer');

        // Settings
        this.settings = {
            difficulty: 'normal',
            particlesEnabled: true,
            performanceMode: false,
            volume: 70
        };

        this.initialize();
    }

    async initialize() {
        try {
            this.updateLoadingProgress(10, 'Loading words...');
            await this.wordManager.loadWords();

            this.updateLoadingProgress(30, 'Initializing audio...');
            await this.audioManager.initializeAudio();

            this.updateLoadingProgress(50, 'Setting up particle system...');
            this.setupParticleSystem();

            this.updateLoadingProgress(70, 'Initializing input handler...');
            this.inputHandler = new InputHandler(this);

            this.updateLoadingProgress(80, 'Setting up power-up system...');
            this.powerUpManager = new PowerUpManager(this);

            this.updateLoadingProgress(90, 'Setting up event listeners...');
            this.setupEventListeners();

            this.updateLoadingProgress(100, 'Ready to play!');

            setTimeout(() => {
                this.hideLoadingScreen();
            }, 500);

            console.log('Game engine initialized successfully');
        } catch (error) {
            console.error('Game initialization failed:', error);
            this.handleInitializationError(error);
        }
    }

    updateLoadingProgress(percentage, text) {
        const progressBar = document.getElementById('progressBar');
        const loadingText = document.getElementById('loadingText');

        if (progressBar) {
            progressBar.style.width = percentage + '%';
        }

        if (loadingText) {
            loadingText.textContent = text;
        }
    }

    hideLoadingScreen() {
        if (this.loadingScreen) {
            this.loadingScreen.classList.add('hidden');
        }

        if (this.gameContainer) {
            this.gameContainer.classList.remove('hidden');
        }
    }

    handleInitializationError(error) {
        const loadingText = document.getElementById('loadingText');
        if (loadingText) {
            loadingText.textContent = 'Initialization failed. Please refresh the page.';
            loadingText.style.color = 'var(--danger-color)';
        }
    }

    setupParticleSystem() {
        const canvas = document.getElementById('particleCanvas');
        if (canvas) {
            this.particleSystem = new ParticleSystem(canvas);
        }
    }

    setupEventListeners() {
        // Game control buttons
        const startButton = document.getElementById('startButton');
        const restartButton = document.getElementById('restartButton');
        const pauseButton = document.getElementById('pauseButton');
        const resumeButton = document.getElementById('resumeButton');
        const muteButton = document.getElementById('muteButton');

        if (startButton) {
            startButton.addEventListener('click', () => this.startGame());
        }

        if (restartButton) {
            restartButton.addEventListener('click', () => this.startGame());
        }

        if (pauseButton) {
            pauseButton.addEventListener('click', () => this.pauseGame());
        }

        if (resumeButton) {
            resumeButton.addEventListener('click', () => this.resumeGame());
        }

        if (muteButton) {
            muteButton.addEventListener('click', () => this.toggleMute());
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.gameState === 'playing') {
                    this.pauseGame();
                } else if (this.gameState === 'paused') {
                    this.resumeGame();
                }
            } else if (e.key === ' ' && this.gameState === 'paused') {
                e.preventDefault();
                this.resumeGame();
            }
        });

        // Window focus/blur
        window.addEventListener('blur', () => {
            if (this.gameState === 'playing') {
                this.pauseGame();
            }
        });

        // Prevent context menu on game area
        if (this.gameArea) {
            this.gameArea.addEventListener('contextmenu', (e) => {
                e.preventDefault();
            });
        }
    }

    startGame() {
        this.gameState = 'playing';
        this.isRunning = true;

        // Reset game state
        this.player.reset();
        this.clearAllEntities();
        this.resetSpawnRate();

        // Initialize or reset performance tracker
        if (!this.performanceTracker && window.PerformanceTracker) {
            this.performanceTracker = new window.PerformanceTracker();
        } else if (this.performanceTracker) {
            this.performanceTracker.reset();
            this.performanceTracker.show();
        }

        // Hide menus
        this.hideAllMenus();

        // Start systems
        this.performanceMonitor.start();
        this.audioManager.playMusic('background');

        // Start background music with new audio system
        if (window.audioHelpers) {
            window.audioHelpers.playGameplayMusic();
        }

        // Focus input
        if (this.inputHandler) {
            this.inputHandler.focus();
        }

        // Start game loop
        this.lastUpdate = performance.now();
        this.gameLoop();

        console.log('Game started');
    }

    pauseGame() {
        if (this.gameState !== 'playing') return;

        this.gameState = 'paused';
        this.audioManager.stopMusic('background');

        // Stop background music with new audio system
        if (window.audioHelpers) {
            window.audioHelpers.stopMusic();
        }

        const pauseOverlay = document.getElementById('pauseOverlay');
        if (pauseOverlay) {
            pauseOverlay.classList.remove('hidden');
        }

        console.log('Game paused');
    }

    resumeGame() {
        if (this.gameState !== 'paused') return;

        this.gameState = 'playing';
        this.audioManager.playMusic('background');

        // Resume background music with new audio system
        if (window.audioHelpers) {
            window.audioHelpers.playGameplayMusic();
        }

        const pauseOverlay = document.getElementById('pauseOverlay');
        if (pauseOverlay) {
            pauseOverlay.classList.add('hidden');
        }

        if (this.inputHandler) {
            this.inputHandler.focus();
        }

        // Reset timing
        this.lastUpdate = performance.now();

        console.log('Game resumed');
    }

    endGame() {
        this.gameState = 'gameOver';
        this.isRunning = false;

        // Stop systems
        this.performanceMonitor.stop();
        this.audioManager.stopMusic('background');

        // Stop background music with new audio system
        if (window.audioHelpers) {
            window.audioHelpers.stopMusic();
        }

        // Clear entities
        this.clearAllEntities();

        // Show game over screen
        this.showGameOverScreen();

        console.log('Game ended');
    }

    toggleMute() {
        const isMuted = this.audioManager.toggleMute();
        const muteButton = document.getElementById('muteButton');

        if (muteButton) {
            muteButton.textContent = isMuted ? '🔇' : '🔊';
        }

        return isMuted;
    }

    gameLoop() {
        // Always continue the loop, even when paused
        requestAnimationFrame(() => this.gameLoop());

        // Only update game logic when playing
        if (!this.isRunning || this.gameState !== 'playing') return;

        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastUpdate;
        this.lastUpdate = currentTime;

        // Update performance monitor
        this.performanceMonitor.monitor();

        // Update game systems
        this.update(deltaTime);
        this.render();
    }

    update(deltaTime) {
        // Update player
        this.player.update();

        // Spawn enemies
        this.spawnEnemies();

        // Update enemies
        this.updateEnemies(deltaTime);

        // Update projectiles
        this.updateProjectiles();

        // Update particles
        if (this.particleSystem) {
            this.particleSystem.update();
        }

        // Check collisions
        this.checkCollisions();

        // Update UI
        this.updateUI();

        // Check game over
        if (this.player.hp <= 0) {
            this.endGame();
        }
    }

    render() {
        // Render particles
        if (this.particleSystem) {
            this.particleSystem.render();
        }
    }

    spawnEnemies() {
        const now = Date.now();
        if (now - this.lastSpawn < this.spawnRate) return;

        // Limit enemy count for performance
        if (this.enemies.length >= CONFIG.PERFORMANCE.maxEnemies) return;

        this.lastSpawn = now;

        // Determine enemy type based on level and special enemy conditions
        const enemyType = this.getRandomEnemyType();
        const word = this.wordManager.getRandomWord(enemyType, this.player.level);

        // Random spawn position
        const maxX = this.gameArea.clientWidth - CONFIG.ENEMY_TYPES[enemyType].size.width;
        const x = Utils.randomBetween(0, maxX);
        const y = -CONFIG.ENEMY_TYPES[enemyType].size.height;

        // Create enemy
        const enemy = new Enemy(word, x, y, enemyType);
        this.enemies.push(enemy);
        this.gameArea.appendChild(enemy.element);

        // Apply slow motion effect if active
        if (this.powerUpManager) {
            this.powerUpManager.applySlowMotionToNewEnemy(enemy);
        }

        this.player.totalWords++;
    }

    getRandomEnemyType() {
        const level = this.player.level;

        // Check for special enemy spawn conditions
        if (this.canSpawnSpecialEnemy()) {
            const scaling = this.getDifficultyScaling(level);
            const specialChance = scaling.special || 0;
            if (Math.random() < specialChance) {
                return 'special';
            }
        }

        // Use new difficulty scaling system
        const scaling = this.getDifficultyScaling(level);
        const weights = {
            easy: scaling.easy * 100,
            medium: scaling.medium * 100,
            hard: scaling.hard * 100
        };

        // Random selection based on weights
        const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
        let random = Math.random() * totalWeight;

        for (const [type, weight] of Object.entries(weights)) {
            random -= weight;
            if (random <= 0) return type;
        }

        return 'easy'; // Fallback
    }

    getDifficultyScaling(level) {
        // Get difficulty scaling for current level
        const scalingTable = CONFIG.LEVELS.difficultyScaling;

        // Use level 10+ scaling for all levels beyond 10
        if (level >= 10) {
            return scalingTable[10];
        }

        // Return exact scaling for levels 1-9
        return scalingTable[level] || scalingTable[1];
    }

    canSpawnSpecialEnemy() {
        const specialConfig = CONFIG.ENEMY_TYPES.special;

        // Check level requirement
        if (this.player.level < specialConfig.minLevel) {
            return false;
        }

        // Check if there's already a special enemy on screen
        const specialEnemiesOnScreen = this.enemies.filter(enemy => enemy.type === 'special').length;
        if (specialEnemiesOnScreen >= specialConfig.maxOnScreen) {
            return false;
        }

        return true;
    }

    updateEnemies(deltaTime) {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];

            if (enemy.isDead) {
                this.removeEnemy(i);
                continue;
            }

            const result = enemy.update(deltaTime, this.gameArea);

            if (result) {
                if (result.type === 'reachedBottom') {
                    const tookDamage = this.player.takeDamage(result.damage, this);
                    if (tookDamage) {
                        this.player.resetCombo();
                        this.audioManager.play('hit');
                    }
                    this.removeEnemy(i);
                } else if (result.type === 'projectile') {
                    this.spawnProjectile(result.x, result.y);
                } else if (result.type === 'minion') {
                    this.spawnMinion(enemy, result.x, result.y);
                }
            }
        }
    }

    updateProjectiles() {
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const projectile = this.projectiles[i];

            if (projectile.isDead) {
                this.removeProjectile(i);
                continue;
            }

            projectile.update(this.gameArea);
        }
    }

    checkCollisions() {
        // Check projectile-player collisions
        const playerBounds = this.getPlayerBounds();

        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const projectile = this.projectiles[i];

            if (projectile.checkCollision(playerBounds)) {
                const tookDamage = this.player.takeDamage(CONFIG.PLAYER.projectileDamage, this);
                if (tookDamage) {
                    this.player.resetCombo();
                    this.audioManager.play('hit');
                }
                this.removeProjectile(i);

                // Create damage effect
                if (this.particleSystem) {
                    this.particleSystem.createExplosion(
                        playerBounds.centerX,
                        playerBounds.centerY,
                        '#ff4757',
                        8
                    );
                }
            }
        }
    }

    getPlayerBounds() {
        // Player is represented by the input area for collision purposes
        const inputSection = document.querySelector('.input-section');
        if (!inputSection) return { left: 0, right: 0, top: 0, bottom: 0, centerX: 0, centerY: 0 };

        const rect = inputSection.getBoundingClientRect();
        const gameRect = this.gameArea.getBoundingClientRect();

        return {
            left: rect.left - gameRect.left,
            right: rect.right - gameRect.left,
            top: rect.top - gameRect.top,
            bottom: rect.bottom - gameRect.top,
            centerX: (rect.left + rect.right) / 2 - gameRect.left,
            centerY: (rect.top + rect.bottom) / 2 - gameRect.top
        };
    }

    spawnProjectile(x, y) {
        // Use the configured projectile speed for medium enemies
        const projectileSpeed = CONFIG.ENEMY_TYPES.medium.projectileSpeed;
        const projectile = new Projectile(x, y, projectileSpeed);
        this.projectiles.push(projectile);
        this.gameArea.appendChild(projectile.element);
    }

    spawnMinion(parentEnemy, x, y) {
        const minionWord = this.wordManager.getRandomWord('easy', this.player.level);
        const minion = new Minion(minionWord, x, y, parentEnemy);

        this.enemies.push(minion);
        this.gameArea.appendChild(minion.element);

        // Add to parent's minion list
        parentEnemy.minions.push(minion);
    }

    destroyEnemy(enemy) {
        if (enemy.isDead) return;

        // Calculate points
        const basePoints = enemy.getPoints();
        const comboBonus = this.player.addCombo();
        const totalPoints = basePoints + comboBonus;

        // Add score
        this.player.addScore(totalPoints);
        this.player.wordsDestroyed++;

        // Track performance
        if (this.performanceTracker) {
            this.performanceTracker.recordWordCompleted(totalPoints, this.player.combo);
        }

        // Handle special enemy power-up
        if (enemy.isSpecial() && this.powerUpManager) {
            const powerUp = enemy.getRandomPowerUp();
            if (powerUp) {
                this.powerUpManager.activatePowerUp(powerUp);
            }
        }

        // Create visual effects
        const bounds = enemy.getBounds();

        // Explosion effect (special enemies get enhanced effects)
        if (this.particleSystem) {
            const particleCount = enemy.isSpecial() ? 25 : 15;
            const explosionColor = enemy.isSpecial() ? '#f39c12' : '#ffeaa7';

            this.particleSystem.createExplosion(bounds.centerX, bounds.centerY, explosionColor, particleCount);
            this.particleSystem.createScoreParticles(bounds.centerX, bounds.centerY, totalPoints);
        }

        // Score popup
        this.createScorePopup(bounds.centerX, bounds.centerY, totalPoints);

        // Combo display
        if (this.player.combo > 1) {
            this.createComboDisplay(this.player.combo);
        }

        // Audio (special sound for special enemies)
        if (enemy.isSpecial()) {
            this.audioManager.play('powerup');
        } else {
            this.audioManager.play('explosion');
        }

        // Mark as dead (will be removed in next update)
        enemy.destroy();
    }

    removeEnemy(index) {
        const enemy = this.enemies[index];
        if (enemy) {
            enemy.destroy();
            this.enemies.splice(index, 1);
        }
    }

    removeProjectile(index) {
        const projectile = this.projectiles[index];
        if (projectile) {
            projectile.destroy();
            this.projectiles.splice(index, 1);
        }
    }

    clearAllEntities() {
        // Clear enemies
        this.enemies.forEach(enemy => enemy.destroy());
        this.enemies = [];

        // Clear projectiles
        this.projectiles.forEach(projectile => projectile.destroy());
        this.projectiles = [];

        // Clear particles
        if (this.particleSystem) {
            this.particleSystem.clear();
        }

        // Clear power-ups
        if (this.powerUpManager) {
            this.powerUpManager.cleanup();
        }

        // Reset input handler
        if (this.inputHandler) {
            this.inputHandler.reset();
        }
    }

    resetSpawnRate() {
        this.spawnRate = CONFIG.LEVELS.initialSpawnRate;
        this.lastSpawn = 0;
    }

    updateSpawnRate() {
        const level = this.player.level;
        const decrease = (level - 1) * CONFIG.LEVELS.spawnRateDecrease * 1000;
        this.spawnRate = Math.max(
            CONFIG.LEVELS.minSpawnRate,
            CONFIG.LEVELS.initialSpawnRate - decrease
        );
    }

    createScorePopup(x, y, score) {
        const popup = document.createElement('div');
        popup.className = 'score-popup';
        popup.textContent = `+${score}`;
        popup.style.left = x + 'px';
        popup.style.top = y + 'px';

        this.gameArea.appendChild(popup);

        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
        }, 1500);
    }

    createComboDisplay(combo) {
        const display = document.createElement('div');
        display.className = 'combo-display';
        display.textContent = `${combo}x COMBO!`;

        this.gameArea.appendChild(display);

        setTimeout(() => {
            if (display.parentNode) {
                display.parentNode.removeChild(display);
            }
        }, 1500);
    }

    updateUI() {
        // Update score
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = Utils.formatNumber(this.player.score);
        }

        // Update level
        const levelElement = document.getElementById('level');
        if (levelElement) {
            levelElement.textContent = this.player.level;
        }

        // Update stats
        const wpmElement = document.getElementById('wpmCounter');
        if (wpmElement) {
            wpmElement.textContent = this.player.currentWPM;
        }

        const accuracyElement = document.getElementById('accuracyCounter');
        if (accuracyElement) {
            accuracyElement.textContent = this.player.accuracy + '%';
        }

        const comboElement = document.getElementById('comboCounter');
        if (comboElement) {
            comboElement.textContent = this.player.combo;
        }

        // Update spawn rate based on level
        this.updateSpawnRate();
    }

    hideAllMenus() {
        const menus = [
            'startMenu',
            'gameOverMenu',
            'pauseOverlay',
            'settingsModal',
            'instructionsModal',
            'highScoresModal'
        ];

        menus.forEach(menuId => {
            const menu = document.getElementById(menuId);
            if (menu) {
                menu.classList.add('hidden');
            }
        });
    }

    showGameOverScreen() {
        const gameOverMenu = document.getElementById('gameOverMenu');
        if (!gameOverMenu) return;

        // Update final stats
        const stats = this.player.getStats();

        // Get performance tracker stats
        let performanceStats = null;
        if (this.performanceTracker) {
            performanceStats = this.performanceTracker.getGameOverStats();
            this.performanceTracker.hide();
        }

        const finalScore = document.getElementById('finalScore');
        if (finalScore) finalScore.textContent = Utils.formatNumber(stats.score);

        const finalLevel = document.getElementById('finalLevel');
        if (finalLevel) finalLevel.textContent = stats.level;

        const finalWPM = document.getElementById('finalWPM');
        if (finalWPM) {
            finalWPM.textContent = performanceStats ? performanceStats.totalWPM : stats.maxWPM;
        }

        const finalAccuracy = document.getElementById('finalAccuracy');
        if (finalAccuracy) {
            finalAccuracy.textContent = performanceStats ?
                performanceStats.accuracy + '%' : stats.accuracy + '%';
        }

        // Add additional performance stats if available
        if (performanceStats) {
            const stagesCompleted = document.getElementById('stagesCompleted');
            if (stagesCompleted) {
                stagesCompleted.textContent = performanceStats.stagesCompleted;
            }

            const totalWords = document.getElementById('totalWordsTyped');
            if (totalWords) {
                totalWords.textContent = performanceStats.totalWords;
            }
        }

        // Check for high score
        this.checkHighScore(stats.score);

        // Show menu
        gameOverMenu.classList.remove('hidden');
    }

    checkHighScore(score) {
        // This would integrate with a high score system
        // For now, just show if score > 1000
        const newHighScore = document.getElementById('newHighScore');
        if (newHighScore && score > 1000) {
            newHighScore.classList.remove('hidden');
        }
    }

    // Public methods for external access
    isPlaying() {
        return this.gameState === 'playing';
    }

    getEnemies() {
        return this.enemies;
    }

    getPlayer() {
        return this.player;
    }

    getSettings() {
        return this.settings;
    }

    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };

        // Apply settings
        if (newSettings.volume !== undefined) {
            this.audioManager.setMasterVolume(newSettings.volume / 100);
        }

        if (newSettings.particlesEnabled !== undefined) {
            if (this.particleSystem) {
                this.particleSystem.setEnabled(newSettings.particlesEnabled);
            }
        }
    }
}

// ===== HIGH SCORE MANAGER =====
class HighScoreManager {
    constructor() {
        this.storageKey = 'ztype-highscores';
        this.maxScores = 10;
    }

    getHighScores() {
        try {
            const scores = localStorage.getItem(this.storageKey);
            return scores ? JSON.parse(scores) : [];
        } catch (error) {
            console.warn('Failed to load high scores:', error);
            return [];
        }
    }

    addScore(score, playerName = 'Anonymous', stats = {}) {
        try {
            const scores = this.getHighScores();
            const newScore = {
                score: score,
                name: playerName.substring(0, 20), // Limit name length
                date: new Date().toISOString(),
                level: stats.level || 1,
                wpm: stats.maxWPM || 0,
                accuracy: stats.accuracy || 100
            };

            scores.push(newScore);
            scores.sort((a, b) => b.score - a.score);
            scores.splice(this.maxScores);

            localStorage.setItem(this.storageKey, JSON.stringify(scores));
            return scores;
        } catch (error) {
            console.warn('Failed to save high score:', error);
            return this.getHighScores();
        }
    }

    isHighScore(score) {
        const scores = this.getHighScores();
        return scores.length < this.maxScores || score > scores[scores.length - 1]?.score;
    }

    clearScores() {
        try {
            localStorage.removeItem(this.storageKey);
        } catch (error) {
            console.warn('Failed to clear high scores:', error);
        }
    }
}

// ===== SETTINGS MANAGER =====
class SettingsManager {
    constructor() {
        this.storageKey = 'ztype-settings';
        this.defaultSettings = {
            volume: 70,
            difficulty: 'normal',
            particlesEnabled: true,
            performanceMode: false
        };
    }

    loadSettings() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            return saved ? { ...this.defaultSettings, ...JSON.parse(saved) } : this.defaultSettings;
        } catch (error) {
            console.warn('Failed to load settings:', error);
            return this.defaultSettings;
        }
    }

    saveSettings(settings) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(settings));
        } catch (error) {
            console.warn('Failed to save settings:', error);
        }
    }
}

// ===== GLOBAL ERROR HANDLER =====
class ErrorHandler {
    static initialize() {
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            ErrorHandler.handleError(event.error, 'Global Error');
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            ErrorHandler.handleError(event.reason, 'Promise Rejection');
        });
    }

    static handleError(error, context = 'Unknown') {
        // Log error details
        const errorInfo = {
            message: error.message || 'Unknown error',
            stack: error.stack || 'No stack trace',
            context: context,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };

        console.error('Error details:', errorInfo);

        // Show user-friendly message
        ErrorHandler.showErrorMessage(errorInfo.message);
    }

    static showErrorMessage(message) {
        // Create error notification
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.innerHTML = `
            <div class="error-content">
                <h4>⚠️ Error Occurred</h4>
                <p>${message}</p>
                <button onclick="this.parentElement.parentElement.remove()">Dismiss</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--danger-color);
            color: white;
            padding: 1rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 300px;
        `;

        document.body.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);
    }
}

// ===== INITIALIZATION =====
let gameEngine;
let highScoreManager;
let settingsManager;

document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Initialize error handling
        ErrorHandler.initialize();

        // Initialize managers
        highScoreManager = new HighScoreManager();
        settingsManager = new SettingsManager();

        // Initialize game engine
        gameEngine = new GameEngine();

        // Load and apply settings
        const settings = settingsManager.loadSettings();
        gameEngine.updateSettings(settings);

        // Setup additional event listeners
        setupMenuEventListeners();
        setupModalEventListeners();
        setupSettingsEventListeners();

        // Start menu music after a short delay (to allow audio context to initialize)
        setTimeout(() => {
            if (window.audioHelpers) {
                window.audioHelpers.playMenuMusic();
            }
        }, 500);

        console.log('Game initialization complete');

    } catch (error) {
        console.error('Failed to initialize game:', error);
        ErrorHandler.handleError(error, 'Game Initialization');
    }
});

function setupMenuEventListeners() {
    // Main menu buttons
    const backToMenuButton = document.getElementById('backToMenuButton');
    const mainMenuButton = document.getElementById('mainMenuButton');

    if (backToMenuButton) {
        backToMenuButton.addEventListener('click', () => {
            gameEngine.hideAllMenus();
            document.getElementById('startMenu').classList.remove('hidden');

            // Play menu music when returning to menu
            if (window.audioHelpers) {
                window.audioHelpers.stopMusic();
                setTimeout(() => {
                    window.audioHelpers.playMenuMusic();
                }, 100);
            }
        });
    }

    if (mainMenuButton) {
        mainMenuButton.addEventListener('click', () => {
            gameEngine.hideAllMenus();
            document.getElementById('startMenu').classList.remove('hidden');

            // Play menu music when returning to menu
            if (window.audioHelpers) {
                window.audioHelpers.stopMusic();
                setTimeout(() => {
                    window.audioHelpers.playMenuMusic();
                }, 100);
            }
        });
    }
}

function setupModalEventListeners() {
    // Modal triggers
    const settingsButton = document.getElementById('settingsButton');
    const instructionsButton = document.getElementById('instructionsButton');
    const highScoreButton = document.getElementById('highScoreButton');

    // Modal close buttons
    const closeSettings = document.getElementById('closeSettings');
    const closeInstructions = document.getElementById('closeInstructions');
    const closeHighScores = document.getElementById('closeHighScores');

    if (settingsButton) {
        settingsButton.addEventListener('click', () => {
            document.getElementById('settingsModal').classList.remove('hidden');
        });
    }

    if (instructionsButton) {
        instructionsButton.addEventListener('click', () => {
            document.getElementById('instructionsModal').classList.remove('hidden');
        });
    }

    if (highScoreButton) {
        highScoreButton.addEventListener('click', () => {
            displayHighScores();
            document.getElementById('highScoresModal').classList.remove('hidden');
        });
    }

    if (closeSettings) {
        closeSettings.addEventListener('click', () => {
            document.getElementById('settingsModal').classList.add('hidden');
        });
    }

    if (closeInstructions) {
        closeInstructions.addEventListener('click', () => {
            document.getElementById('instructionsModal').classList.add('hidden');
        });
    }

    if (closeHighScores) {
        closeHighScores.addEventListener('click', () => {
            document.getElementById('highScoresModal').classList.add('hidden');
        });
    }

    // Close modals on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
}

function setupSettingsEventListeners() {
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeValue = document.getElementById('volumeValue');
    const difficultySelect = document.getElementById('difficultySelect');
    const particlesToggle = document.getElementById('particlesToggle');
    const performanceMode = document.getElementById('performanceMode');

    if (volumeSlider && volumeValue) {
        volumeSlider.addEventListener('input', (e) => {
            const volume = parseInt(e.target.value);
            volumeValue.textContent = volume + '%';

            const settings = { volume };
            gameEngine.updateSettings(settings);
            settingsManager.saveSettings({ ...gameEngine.getSettings(), ...settings });
        });
    }

    if (difficultySelect) {
        difficultySelect.addEventListener('change', (e) => {
            const settings = { difficulty: e.target.value };
            gameEngine.updateSettings(settings);
            settingsManager.saveSettings({ ...gameEngine.getSettings(), ...settings });
        });
    }

    if (particlesToggle) {
        particlesToggle.addEventListener('change', (e) => {
            const settings = { particlesEnabled: e.target.checked };
            gameEngine.updateSettings(settings);
            settingsManager.saveSettings({ ...gameEngine.getSettings(), ...settings });
        });
    }

    if (performanceMode) {
        performanceMode.addEventListener('change', (e) => {
            const settings = { performanceMode: e.target.checked };
            gameEngine.updateSettings(settings);
            settingsManager.saveSettings({ ...gameEngine.getSettings(), ...settings });
        });
    }
}

function displayHighScores() {
    const highScoresList = document.getElementById('highScoresList');
    if (!highScoresList) return;

    const scores = highScoreManager.getHighScores();

    if (scores.length === 0) {
        highScoresList.innerHTML = '<p>No high scores yet. Play a game to set your first score!</p>';
        return;
    }

    let html = '';
    scores.forEach((score, index) => {
        const date = new Date(score.date).toLocaleDateString();
        html += `
            <div class="high-score-item">
                <span class="high-score-rank">#${index + 1}</span>
                <span class="high-score-name">${score.name}</span>
                <span class="high-score-score">${Utils.formatNumber(score.score)}</span>
                <span class="high-score-date">${date}</span>
            </div>
        `;
    });

    highScoresList.innerHTML = html;
}

// ===== EXPORT FOR TESTING =====
if (typeof window !== 'undefined') {
    window.gameEngine = gameEngine;
    window.CONFIG = CONFIG;
    window.Utils = Utils;
}

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully');
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

/**
 * Game Performance Optimization Notes:
 *
 * 1. Object Pooling: Enemies and projectiles are reused when possible
 * 2. Efficient DOM Manipulation: Batch updates and minimal reflows
 * 3. RequestAnimationFrame: Smooth 60fps game loop
 * 4. Memory Management: Proper cleanup of event listeners and DOM elements
 * 5. Debounced Input: Prevents excessive input processing
 * 6. Particle System: Optimized canvas rendering with particle limits
 * 7. Audio Management: Efficient audio loading and playback
 * 8. Error Handling: Graceful degradation and user feedback
 *
 * Browser Compatibility:
 * - Chrome 60+
 * - Firefox 55+
 * - Safari 12+
 * - Edge 79+
 *
 * Mobile Optimization:
 * - Touch-friendly controls
 * - Responsive design
 * - Performance mode for low-end devices
 * - Virtual keyboard handling
 *
 * Accessibility Features:
 * - ARIA labels and roles
 * - Keyboard navigation
 * - Screen reader support
 * - High contrast mode support
 * - Reduced motion support
 */

console.log(`
🎮 WordStrike - Advanced Typing Shooter Game
Version: 1.2.0
Status: Production Ready

Features:
✅ Modular ES6 Architecture
✅ Four Enemy Types with Unique Abilities
✅ Real-time Typing Statistics
✅ Particle Effects System
✅ Audio Management
✅ Performance Monitoring
✅ High Score System
✅ Responsive Design
✅ Accessibility Support
✅ Error Handling
✅ Progressive Web App Ready

Controls:
- Type words to target and destroy enemies
- ESC: Pause/Resume game
- Space: Resume when paused

Enjoy the game! 🚀
`);
