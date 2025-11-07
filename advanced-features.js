// Advanced Features untuk ZType Clone
// File ini berisi fitur-fitur tambahan yang bisa diintegrasikan ke game utama

// ===== SOUND SYSTEM =====
class SoundManager {
    constructor() {
        this.sounds = {};
        this.musicVolume = 0.5;
        this.sfxVolume = 0.7;
        this.isMuted = false;
    }
    
    loadSound(name, src) {
        const audio = new Audio(src);
        audio.preload = 'auto';
        this.sounds[name] = audio;
    }
    
    playSound(name) {
        if (this.isMuted || !this.sounds[name]) return;
        
        const sound = this.sounds[name].cloneNode();
        sound.volume = this.sfxVolume;
        sound.play().catch(e => console.log('Sound play failed:', e));
    }
    
    playMusic(name, loop = true) {
        if (this.isMuted || !this.sounds[name]) return;
        
        const music = this.sounds[name];
        music.volume = this.musicVolume;
        music.loop = loop;
        music.play().catch(e => console.log('Music play failed:', e));
    }
    
    stopMusic(name) {
        if (this.sounds[name]) {
            this.sounds[name].pause();
            this.sounds[name].currentTime = 0;
        }
    }
    
    toggleMute() {
        this.isMuted = !this.isMuted;
        Object.values(this.sounds).forEach(sound => {
            sound.muted = this.isMuted;
        });
    }
}

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
    constructor(gameArea) {
        this.gameArea = gameArea;
        this.particles = [];
    }
    
    createExplosion(x, y, color = '#ffff00') {
        for (let i = 0; i < 15; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 1.0,
                decay: 0.02,
                color: color,
                size: Math.random() * 5 + 2
            });
        }
    }
    
    update() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.2; // gravity
            particle.life -= particle.decay;
            
            return particle.life > 0;
        });
    }
    
    render() {
        // Buat canvas untuk particles jika belum ada
        let canvas = document.getElementById('particleCanvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'particleCanvas';
            canvas.style.position = 'absolute';
            canvas.style.top = '0';
            canvas.style.left = '0';
            canvas.style.pointerEvents = 'none';
            canvas.style.zIndex = '100';
            this.gameArea.appendChild(canvas);
        }
        
        canvas.width = this.gameArea.clientWidth;
        canvas.height = this.gameArea.clientHeight;
        const ctx = canvas.getContext('2d');
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        this.particles.forEach(particle => {
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }
}

// ===== POWER-UP SYSTEM =====
class PowerUp {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.element = this.createElement();
        this.duration = this.getDuration();
    }
    
    createElement() {
        const div = document.createElement('div');
        div.className = `powerup powerup-${this.type}`;
        div.style.left = this.x + 'px';
        div.style.top = this.y + 'px';
        
        const icons = {
            'slow': '⏰',
            'multi': '💥',
            'shield': '🛡️',
            'bonus': '💎'
        };
        
        div.textContent = icons[this.type] || '?';
        return div;
    }
    
    getDuration() {
        const durations = {
            'slow': 5000,
            'multi': 3000,
            'shield': 8000,
            'bonus': 0 // instant
        };
        return durations[this.type] || 3000;
    }
    
    activate(gameState) {
        switch(this.type) {
            case 'slow':
                gameState.enemySpeed *= 0.5;
                setTimeout(() => {
                    gameState.enemySpeed *= 2;
                }, this.duration);
                break;
                
            case 'multi':
                gameState.multiShot = true;
                setTimeout(() => {
                    gameState.multiShot = false;
                }, this.duration);
                break;
                
            case 'shield':
                gameState.hasShield = true;
                setTimeout(() => {
                    gameState.hasShield = false;
                }, this.duration);
                break;
                
            case 'bonus':
                gameState.score += 100;
                break;
        }
    }
}

// ===== ENEMY TYPES =====
class EnemyType {
    static types = {
        normal: {
            speed: 1,
            health: 1,
            color: '#ff6b6b',
            points: 10
        },
        fast: {
            speed: 2,
            health: 1,
            color: '#74b9ff',
            points: 15
        },
        tank: {
            speed: 0.5,
            health: 2,
            color: '#fd79a8',
            points: 25
        },
        boss: {
            speed: 0.3,
            health: 3,
            color: '#fdcb6e',
            points: 50
        }
    };
    
    static getRandomType(level) {
        const weights = {
            normal: 60,
            fast: level > 2 ? 25 : 0,
            tank: level > 4 ? 10 : 0,
            boss: level > 6 ? 5 : 0
        };
        
        const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;
        
        for (const [type, weight] of Object.entries(weights)) {
            random -= weight;
            if (random <= 0) return type;
        }
        
        return 'normal';
    }
}

// ===== HIGH SCORE SYSTEM =====
class HighScoreManager {
    constructor() {
        this.storageKey = 'ztype-highscores';
        this.maxScores = 10;
    }
    
    getHighScores() {
        const scores = localStorage.getItem(this.storageKey);
        return scores ? JSON.parse(scores) : [];
    }
    
    addScore(score, playerName = 'Anonymous') {
        const scores = this.getHighScores();
        scores.push({
            score: score,
            name: playerName,
            date: new Date().toISOString()
        });
        
        scores.sort((a, b) => b.score - a.score);
        scores.splice(this.maxScores);
        
        localStorage.setItem(this.storageKey, JSON.stringify(scores));
        return scores;
    }
    
    isHighScore(score) {
        const scores = this.getHighScores();
        return scores.length < this.maxScores || score > scores[scores.length - 1].score;
    }
    
    displayHighScores() {
        const scores = this.getHighScores();
        let html = '<h3>High Scores</h3><ol>';
        
        scores.forEach(score => {
            const date = new Date(score.date).toLocaleDateString();
            html += `<li>${score.name}: ${score.score} (${date})</li>`;
        });
        
        html += '</ol>';
        return html;
    }
}

// ===== ACHIEVEMENT SYSTEM =====
class AchievementManager {
    constructor() {
        this.achievements = {
            firstKill: { name: 'First Blood', description: 'Destroy your first enemy', unlocked: false },
            speedTyper: { name: 'Speed Demon', description: 'Type 50 WPM', unlocked: false },
            survivor: { name: 'Survivor', description: 'Reach level 5', unlocked: false },
            perfectionist: { name: 'Perfectionist', description: 'Complete a level without losing lives', unlocked: false },
            wordMaster: { name: 'Word Master', description: 'Destroy 100 enemies', unlocked: false }
        };
        
        this.stats = {
            enemiesDestroyed: 0,
            wordsTyped: 0,
            totalPlayTime: 0,
            maxLevel: 0
        };
        
        this.loadProgress();
    }
    
    checkAchievement(type, value) {
        switch(type) {
            case 'enemyDestroyed':
                this.stats.enemiesDestroyed++;
                if (this.stats.enemiesDestroyed === 1) {
                    this.unlock('firstKill');
                }
                if (this.stats.enemiesDestroyed >= 100) {
                    this.unlock('wordMaster');
                }
                break;
                
            case 'levelReached':
                this.stats.maxLevel = Math.max(this.stats.maxLevel, value);
                if (value >= 5) {
                    this.unlock('survivor');
                }
                break;
        }
        
        this.saveProgress();
    }
    
    unlock(achievementId) {
        if (!this.achievements[achievementId].unlocked) {
            this.achievements[achievementId].unlocked = true;
            this.showAchievementNotification(this.achievements[achievementId]);
        }
    }
    
    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <h4>Achievement Unlocked!</h4>
            <p><strong>${achievement.name}</strong></p>
            <p>${achievement.description}</p>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    saveProgress() {
        localStorage.setItem('ztype-achievements', JSON.stringify({
            achievements: this.achievements,
            stats: this.stats
        }));
    }
    
    loadProgress() {
        const saved = localStorage.getItem('ztype-achievements');
        if (saved) {
            const data = JSON.parse(saved);
            this.achievements = { ...this.achievements, ...data.achievements };
            this.stats = { ...this.stats, ...data.stats };
        }
    }
}

// ===== DIFFICULTY MANAGER =====
class DifficultyManager {
    constructor() {
        this.difficulties = {
            easy: {
                spawnRate: 3000,
                enemySpeed: 0.8,
                wordLists: ['easy'],
                lives: 5
            },
            normal: {
                spawnRate: 2000,
                enemySpeed: 1,
                wordLists: ['easy', 'medium'],
                lives: 3
            },
            hard: {
                spawnRate: 1500,
                enemySpeed: 1.5,
                wordLists: ['medium', 'hard'],
                lives: 2
            },
            nightmare: {
                spawnRate: 1000,
                enemySpeed: 2,
                wordLists: ['hard'],
                lives: 1
            }
        };
    }
    
    applyDifficulty(gameState, difficulty) {
        const settings = this.difficulties[difficulty];
        if (settings) {
            gameState.spawnRate = settings.spawnRate;
            gameState.enemySpeed = settings.enemySpeed;
            gameState.lives = settings.lives;
            gameState.difficulty = difficulty;
        }
    }
}

// Export untuk digunakan di file utama
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SoundManager,
        ParticleSystem,
        PowerUp,
        EnemyType,
        HighScoreManager,
        AchievementManager,
        DifficultyManager
    };
}
