/**
 * WordStrike - Immersive Effects System
 * Enhanced visual and audio feedback for arcade-style gameplay
 * 
 * Features:
 * - Screen shake effects
 * - Dynamic background animations
 * - Enhanced particle effects
 * - Damage numbers
 * - Hit markers
 * - Typing indicators
 * - Camera effects (zoom, vignette)
 * - Combo multiplier display
 * - Boss encounter effects
 * 
 * @version 2.0.0
 */

'use strict';

// ===== SCREEN SHAKE EFFECT =====
class ScreenShake {
    constructor() {
        this.intensity = 0;
        this.duration = 0;
        this.startTime = 0;
        this.gameArea = document.getElementById('gameArea');
    }

    shake(intensity = 10, duration = 300) {
        this.intensity = intensity;
        this.duration = duration;
        this.startTime = Date.now();
        this.animate();
    }

    animate() {
        const elapsed = Date.now() - this.startTime;
        if (elapsed >= this.duration) {
            this.reset();
            return;
        }

        const progress = elapsed / this.duration;
        const currentIntensity = this.intensity * (1 - progress);
        
        const x = (Math.random() - 0.5) * currentIntensity;
        const y = (Math.random() - 0.5) * currentIntensity;
        
        if (this.gameArea) {
            this.gameArea.style.transform = `translate(${x}px, ${y}px)`;
        }

        requestAnimationFrame(() => this.animate());
    }

    reset() {
        if (this.gameArea) {
            this.gameArea.style.transform = '';
        }
    }
}

// ===== DAMAGE NUMBERS =====
class DamageNumbers {
    constructor() {
        this.container = document.getElementById('gameArea');
    }

    show(x, y, value, type = 'damage') {
        const damageEl = document.createElement('div');
        damageEl.className = `damage-number damage-${type}`;
        damageEl.textContent = type === 'damage' ? `-${value}` : `+${value}`;
        damageEl.style.left = `${x}px`;
        damageEl.style.top = `${y}px`;
        
        this.container.appendChild(damageEl);

        // Animate and remove
        setTimeout(() => {
            damageEl.style.opacity = '0';
            damageEl.style.transform = 'translateY(-50px) scale(1.5)';
        }, 50);

        setTimeout(() => {
            damageEl.remove();
        }, 1000);
    }

    showScore(x, y, score) {
        this.show(x, y, score, 'score');
    }

    showCombo(x, y, combo) {
        const comboEl = document.createElement('div');
        comboEl.className = 'combo-popup';
        comboEl.innerHTML = `<span class="combo-text">${combo}x COMBO!</span>`;
        comboEl.style.left = `${x}px`;
        comboEl.style.top = `${y}px`;
        
        this.container.appendChild(comboEl);

        setTimeout(() => {
            comboEl.style.opacity = '0';
            comboEl.style.transform = 'translateY(-30px) scale(1.2)';
        }, 50);

        setTimeout(() => {
            comboEl.remove();
        }, 1500);
    }
}

// ===== HIT MARKERS =====
class HitMarkers {
    constructor() {
        this.container = document.getElementById('gameArea');
    }

    show(x, y, critical = false) {
        const marker = document.createElement('div');
        marker.className = critical ? 'hit-marker critical' : 'hit-marker';
        marker.innerHTML = '✕';
        marker.style.left = `${x}px`;
        marker.style.top = `${y}px`;
        
        this.container.appendChild(marker);

        setTimeout(() => {
            marker.style.opacity = '0';
            marker.style.transform = 'scale(2)';
        }, 50);

        setTimeout(() => {
            marker.remove();
        }, 500);
    }
}

// ===== TYPING INDICATOR =====
class TypingIndicator {
    constructor() {
        this.indicators = new Map();
    }

    show(enemyId, x, y, progress) {
        let indicator = this.indicators.get(enemyId);
        
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.className = 'typing-indicator';
            indicator.innerHTML = `
                <div class="typing-progress-bar">
                    <div class="typing-progress-fill"></div>
                </div>
            `;
            document.getElementById('gameArea').appendChild(indicator);
            this.indicators.set(enemyId, indicator);
        }

        indicator.style.left = `${x}px`;
        indicator.style.top = `${y - 30}px`;
        
        const fill = indicator.querySelector('.typing-progress-fill');
        if (fill) {
            fill.style.width = `${progress * 100}%`;
        }
    }

    hide(enemyId) {
        const indicator = this.indicators.get(enemyId);
        if (indicator) {
            indicator.remove();
            this.indicators.delete(enemyId);
        }
    }

    clear() {
        this.indicators.forEach(indicator => indicator.remove());
        this.indicators.clear();
    }
}

// ===== DYNAMIC BACKGROUND =====
class DynamicBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'dynamicBackground';
        this.canvas.className = 'dynamic-background';
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.intensity = 0;
        
        document.body.insertBefore(this.canvas, document.body.firstChild);
        this.resize();
        this.initStars();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initStars() {
        for (let i = 0; i < 100; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random()
            });
        }
    }

    update(intensity = 0) {
        this.intensity = intensity;
        
        this.stars.forEach(star => {
            star.y += star.speed * (1 + intensity);
            
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = Math.random() * this.canvas.width;
            }
        });
    }

    render() {
        this.ctx.fillStyle = 'rgba(12, 12, 12, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.stars.forEach(star => {
            this.ctx.save();
            this.ctx.globalAlpha = star.opacity;
            this.ctx.fillStyle = '#ffffff';
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }
}

// ===== CAMERA EFFECTS =====
class CameraEffects {
    constructor() {
        this.gameContainer = document.getElementById('gameContainer');
        this.vignette = this.createVignette();
    }

    createVignette() {
        const vignette = document.createElement('div');
        vignette.className = 'vignette-effect';
        vignette.style.opacity = '0';
        document.body.appendChild(vignette);
        return vignette;
    }

    zoom(scale = 1.1, duration = 300) {
        if (!this.gameContainer) return;
        
        this.gameContainer.style.transition = `transform ${duration}ms ease-out`;
        this.gameContainer.style.transform = `scale(${scale})`;
        
        setTimeout(() => {
            this.gameContainer.style.transform = 'scale(1)';
        }, duration);
    }

    showVignette(intensity = 0.5, duration = 1000) {
        if (!this.vignette) return;
        
        this.vignette.style.opacity = intensity.toString();
        
        setTimeout(() => {
            this.vignette.style.opacity = '0';
        }, duration);
    }

    flash(color = 'rgba(255, 255, 255, 0.3)', duration = 100) {
        const flash = document.createElement('div');
        flash.className = 'screen-flash';
        flash.style.backgroundColor = color;
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.style.opacity = '0';
        }, 50);
        
        setTimeout(() => {
            flash.remove();
        }, duration);
    }
}

// Export for use in main game
if (typeof window !== 'undefined') {
    window.ScreenShake = ScreenShake;
    window.DamageNumbers = DamageNumbers;
    window.HitMarkers = HitMarkers;
    window.TypingIndicator = TypingIndicator;
    window.DynamicBackground = DynamicBackground;
    window.CameraEffects = CameraEffects;
}

