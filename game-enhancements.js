/**
 * WordStrike - Game Enhancements Module
 * Additional enemy types, power-ups, and gameplay mechanics
 * 
 * @version 2.0.0
 */

'use strict';

// ===== ENHANCED ENEMY CLASSES =====

class FastEnemy extends Enemy {
    constructor(word, x, y) {
        super(word, x, y, 'fast');
        this.movementPattern = 'zigzag';
        this.zigzagAmplitude = 30;
        this.zigzagFrequency = 0.05;
        this.movementOffset = 0;
    }

    update() {
        super.update();
        
        // Zigzag movement pattern
        this.movementOffset += this.zigzagFrequency;
        const zigzagOffset = Math.sin(this.movementOffset) * this.zigzagAmplitude;
        this.element.style.left = `${this.x + zigzagOffset}px`;
    }
}

class TankEnemy extends Enemy {
    constructor(word, x, y) {
        super(word, x, y, 'tank');
        this.currentHP = CONFIG.ENEMY_TYPES.tank.hp;
        this.maxHP = CONFIG.ENEMY_TYPES.tank.hp;
        this.createHealthBar();
    }

    createHealthBar() {
        const healthBar = document.createElement('div');
        healthBar.className = 'enemy-health-bar';
        healthBar.innerHTML = `
            <div class="enemy-health-fill" style="width: 100%"></div>
        `;
        this.element.appendChild(healthBar);
        this.healthBar = healthBar.querySelector('.enemy-health-fill');
    }

    takeDamage() {
        this.currentHP--;
        const hpPercent = (this.currentHP / this.maxHP) * 100;
        if (this.healthBar) {
            this.healthBar.style.width = `${hpPercent}%`;
        }
        
        // Visual feedback
        this.element.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.element.style.transform = 'scale(1)';
        }, 100);
        
        return this.currentHP <= 0;
    }
}

class SplitterEnemy extends Enemy {
    constructor(word, x, y) {
        super(word, x, y, 'splitter');
        this.hasSplit = false;
    }

    onDestroy(gameEngine) {
        if (!this.hasSplit && gameEngine) {
            this.hasSplit = true;
            const config = CONFIG.ENEMY_TYPES.splitter;
            
            // Spawn smaller enemies
            for (let i = 0; i < config.splitCount; i++) {
                const offsetX = (i - config.splitCount / 2) * 80;
                const newX = Math.max(0, Math.min(this.x + offsetX, gameEngine.gameArea.clientWidth - 70));
                const word = gameEngine.wordManager.getRandomWord(config.splitType, gameEngine.player.level);
                const splitEnemy = new Enemy(word, newX, this.y, config.splitType);
                gameEngine.enemies.push(splitEnemy);
                gameEngine.gameArea.appendChild(splitEnemy.element);
            }
        }
    }
}

class BossEnemy extends Enemy {
    constructor(word, x, y) {
        super(word, x, y, 'boss');
        this.currentHP = CONFIG.ENEMY_TYPES.boss.hp;
        this.maxHP = CONFIG.ENEMY_TYPES.boss.hp;
        this.currentPhase = 0;
        this.lastProjectile = 0;
        this.createBossHealthBar();
        this.element.classList.add('boss-enemy');
    }

    createBossHealthBar() {
        // Create boss health bar at top of screen
        const healthBarContainer = document.createElement('div');
        healthBarContainer.className = 'boss-health-bar';
        healthBarContainer.innerHTML = `
            <div class="boss-name">BOSS: ${this.word.toUpperCase()}</div>
            <div class="boss-health-container">
                <div class="boss-health-fill"></div>
                <div class="boss-health-text">${this.currentHP}/${this.maxHP}</div>
            </div>
        `;
        document.body.appendChild(healthBarContainer);
        this.bossHealthBar = healthBarContainer;
        this.bossHealthFill = healthBarContainer.querySelector('.boss-health-fill');
        this.bossHealthText = healthBarContainer.querySelector('.boss-health-text');
    }

    update() {
        super.update();
        
        // Check phase transitions
        const hpPercent = this.currentHP / this.maxHP;
        const phases = CONFIG.ENEMY_TYPES.boss.phases;
        
        for (let i = 0; i < phases.length; i++) {
            if (hpPercent <= phases[i].hpThreshold && this.currentPhase === i) {
                this.currentPhase = i + 1;
                this.onPhaseChange(phases[i]);
            }
        }
        
        // Boss projectile attack
        const now = performance.now();
        const projectileInterval = this.getProjectileInterval();
        if (now - this.lastProjectile > projectileInterval) {
            this.fireProjectile();
            this.lastProjectile = now;
        }
    }

    getProjectileInterval() {
        const phases = CONFIG.ENEMY_TYPES.boss.phases;
        if (this.currentPhase > 0 && phases[this.currentPhase - 1].projectileInterval) {
            return phases[this.currentPhase - 1].projectileInterval;
        }
        return CONFIG.ENEMY_TYPES.boss.projectileInterval;
    }

    onPhaseChange(phase) {
        // Visual effect for phase change
        this.element.style.animation = 'bossPhaseChange 0.5s ease-out';
        setTimeout(() => {
            this.element.style.animation = '';
        }, 500);
        
        // Speed increase
        if (phase.speedMultiplier) {
            this.speed *= phase.speedMultiplier;
        }
    }

    takeDamage() {
        this.currentHP--;
        const hpPercent = (this.currentHP / this.maxHP) * 100;
        
        if (this.bossHealthFill) {
            this.bossHealthFill.style.width = `${hpPercent}%`;
        }
        if (this.bossHealthText) {
            this.bossHealthText.textContent = `${this.currentHP}/${this.maxHP}`;
        }
        
        // Screen shake on boss damage
        if (window.screenShake) {
            window.screenShake.shake(5, 200);
        }
        
        return this.currentHP <= 0;
    }

    fireProjectile() {
        // Boss fires projectiles - implementation depends on game engine
        const event = new CustomEvent('bossProjectile', {
            detail: {
                x: this.x + this.width / 2,
                y: this.y + this.height,
                damage: CONFIG.ENEMY_TYPES.boss.projectileDamage,
                speed: CONFIG.ENEMY_TYPES.boss.projectileSpeed
            }
        });
        document.dispatchEvent(event);
    }

    destroy() {
        super.destroy();
        if (this.bossHealthBar) {
            this.bossHealthBar.remove();
        }
    }
}

// ===== ENHANCED POWER-UP MANAGER =====

class EnhancedPowerUpManager extends PowerUpManager {
    constructor(gameEngine) {
        super(gameEngine);
        this.activePowerUps = new Map();
    }

    activatePowerUp(powerUpConfig) {
        super.activatePowerUp(powerUpConfig);
        
        const { type, duration } = powerUpConfig;
        
        // Handle new power-up types
        switch (type) {
            case 'rapidFire':
                this.activateRapidFire(duration);
                break;
            case 'doublePoints':
                this.activateDoublePoints(duration);
                break;
            case 'invincibility':
                this.activateInvincibility(duration);
                break;
        }
    }

    activateRapidFire(duration) {
        this.activePowerUps.set('rapidFire', true);
        this.gameEngine.player.rapidFire = true;
        
        setTimeout(() => {
            this.activePowerUps.delete('rapidFire');
            this.gameEngine.player.rapidFire = false;
        }, duration);
    }

    activateDoublePoints(duration) {
        this.activePowerUps.set('doublePoints', true);
        this.gameEngine.player.pointsMultiplier = 2;
        
        setTimeout(() => {
            this.activePowerUps.delete('doublePoints');
            this.gameEngine.player.pointsMultiplier = 1;
        }, duration);
    }

    activateInvincibility(duration) {
        this.activePowerUps.set('invincibility', true);
        this.gameEngine.player.invincible = true;
        
        // Visual effect
        const gameArea = this.gameEngine.gameArea;
        gameArea.classList.add('invincible-mode');
        
        setTimeout(() => {
            this.activePowerUps.delete('invincibility');
            this.gameEngine.player.invincible = false;
            gameArea.classList.remove('invincible-mode');
        }, duration);
    }

    isPowerUpActive(type) {
        return this.activePowerUps.has(type);
    }
}

// ===== MOVEMENT PATTERNS =====

const MovementPatterns = {
    zigzag: (enemy, time) => {
        const offset = Math.sin(time * 0.05) * 30;
        return { x: enemy.x + offset, y: enemy.y };
    },
    
    circular: (enemy, time) => {
        const radius = 40;
        const offsetX = Math.cos(time * 0.03) * radius;
        const offsetY = Math.sin(time * 0.03) * radius;
        return { x: enemy.x + offsetX, y: enemy.y + offsetY };
    },
    
    wave: (enemy, time) => {
        const offset = Math.sin(time * 0.08) * 50;
        return { x: enemy.x + offset, y: enemy.y };
    },
    
    random: (enemy, time) => {
        if (time % 60 === 0) {
            enemy.randomOffsetX = (Math.random() - 0.5) * 60;
        }
        return { x: enemy.x + (enemy.randomOffsetX || 0), y: enemy.y };
    }
};

// ===== EXPORT FOR GLOBAL USE =====
if (typeof window !== 'undefined') {
    window.FastEnemy = FastEnemy;
    window.TankEnemy = TankEnemy;
    window.SplitterEnemy = SplitterEnemy;
    window.BossEnemy = BossEnemy;
    window.EnhancedPowerUpManager = EnhancedPowerUpManager;
    window.MovementPatterns = MovementPatterns;
}

