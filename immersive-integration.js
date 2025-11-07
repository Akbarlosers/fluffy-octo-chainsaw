/**
 * WordStrike - Immersive Effects Integration
 * Connects immersive effects to the main game engine
 * 
 * This file should be loaded after the main game script
 * and integrates all the immersive features seamlessly
 * 
 * @version 2.0.0
 */

'use strict';

// Wait for game engine to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize immersive systems
    const screenShake = new ScreenShake();
    const damageNumbers = new DamageNumbers();
    const hitMarkers = new HitMarkers();
    const typingIndicator = new TypingIndicator();
    const dynamicBackground = new DynamicBackground();
    const cameraEffects = new CameraEffects();

    // Initialize enhanced audio if available
    const enhancedAudio = typeof EnhancedAudioManager !== 'undefined'
        ? new EnhancedAudioManager()
        : null;

    // Store references globally for game engine access
    window.immersiveEffects = {
        screenShake,
        damageNumbers,
        hitMarkers,
        typingIndicator,
        dynamicBackground,
        cameraEffects,
        enhancedAudio
    };

    // Start background animation loop
    function animateBackground() {
        // Only update stars when game is playing, but always render
        if (window.gameEngine && window.gameEngine.gameState === 'playing') {
            const intensity = (window.gameEngine.level || 0) / 20;
            dynamicBackground.update(intensity);
        }
        // Always render to maintain visual consistency
        dynamicBackground.render();
        requestAnimationFrame(animateBackground);
    }
    animateBackground();

    // Combo multiplier display
    let lastCombo = 0;
    function checkComboDisplay() {
        if (!window.gameEngine || !window.gameEngine.gameState) return;
        
        const currentCombo = window.gameEngine.gameState.combo || 0;
        
        if (currentCombo > lastCombo && currentCombo >= 5) {
            showComboMultiplier(currentCombo);
            if (enhancedAudio) {
                enhancedAudio.playCombo(Math.floor(currentCombo / 5));
            }
        }
        
        lastCombo = currentCombo;
    }

    function showComboMultiplier(combo) {
        const display = document.createElement('div');
        display.className = 'combo-multiplier-display';
        display.textContent = `${combo}x COMBO!`;
        document.body.appendChild(display);
        
        setTimeout(() => {
            display.remove();
        }, 500);
    }

    // Monitor game events
    setInterval(checkComboDisplay, 100);

    // Boss encounter system
    let bossActive = false;
    let bossHealthBar = null;

    function createBossEncounter(level) {
        if (bossActive) return;
        
        bossActive = true;
        
        // Show warning
        const warning = document.createElement('div');
        warning.className = 'boss-warning';
        warning.textContent = 'BOSS INCOMING!';
        document.body.appendChild(warning);
        
        if (enhancedAudio) {
            enhancedAudio.playWarning();
        }
        cameraEffects.showVignette(0.7, 2000);
        screenShake.shake(20, 500);
        
        setTimeout(() => {
            warning.remove();
            createBossHealthBar();
        }, 2000);
    }

    function createBossHealthBar() {
        bossHealthBar = document.createElement('div');
        bossHealthBar.className = 'boss-health-bar';
        bossHealthBar.innerHTML = `
            <div class="boss-health-bar-container">
                <div class="boss-name">MEGA WORD BOSS</div>
                <div class="boss-hp-bar">
                    <div class="boss-hp-fill" style="width: 100%"></div>
                </div>
            </div>
        `;
        document.body.appendChild(bossHealthBar);
    }

    function updateBossHealth(percentage) {
        if (!bossHealthBar) return;
        
        const fill = bossHealthBar.querySelector('.boss-hp-fill');
        if (fill) {
            fill.style.width = `${percentage}%`;
        }
    }

    function removeBossHealthBar() {
        if (bossHealthBar) {
            bossHealthBar.remove();
            bossHealthBar = null;
            bossActive = false;
        }
    }

    // Boss spawning logic - every 5 levels
    let lastBossLevel = 0;
    function checkBossSpawn() {
        if (!window.gameEngine || !window.gameEngine.gameState) return;
        
        const level = window.gameEngine.gameState.level || 1;
        
        if (level >= 5 && level % 5 === 0 && level !== lastBossLevel) {
            lastBossLevel = level;
            createBossEncounter(level);
        }
    }

    setInterval(checkBossSpawn, 1000);

    // Power-up visual effects
    function showPowerUpEffect(type) {
        const effect = document.createElement('div');
        effect.className = `powerup-effect ${type} active`;
        document.body.appendChild(effect);
        
        const duration = type === 'shield' ? 30000 : type === 'slow-motion' ? 18000 : 5000;
        
        setTimeout(() => {
            effect.classList.remove('active');
            setTimeout(() => effect.remove(), 300);
        }, duration);
    }

    // Expose functions for game engine to call
    window.immersiveEffects.showPowerUpEffect = showPowerUpEffect;
    window.immersiveEffects.createBossEncounter = createBossEncounter;
    window.immersiveEffects.updateBossHealth = updateBossHealth;
    window.immersiveEffects.removeBossHealthBar = removeBossHealthBar;

    // Enhanced particle effects for the existing particle system
    if (window.gameEngine && window.gameEngine.particleSystem) {
        const originalCreateExplosion = window.gameEngine.particleSystem.createExplosion.bind(window.gameEngine.particleSystem);
        
        window.gameEngine.particleSystem.createExplosion = function(x, y, color, particleCount) {
            originalCreateExplosion(x, y, color, particleCount * 2); // Double particles
            screenShake.shake(5, 200);
            if (enhancedAudio) {
                enhancedAudio.playExplosion();
            }
            hitMarkers.show(x, y, Math.random() > 0.8);
        };
    }

    // Integrate with input system
    const playerInput = document.getElementById('playerInput');
    if (playerInput) {
        playerInput.addEventListener('input', (e) => {
            if (e.target.value.length > 0 && enhancedAudio) {
                enhancedAudio.playTyping();
            }
        });

        playerInput.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && enhancedAudio) {
                enhancedAudio.playHit();
            }
        });
    }

    // Monitor enemy targeting for typing indicators
    function updateTypingIndicators() {
        if (!window.gameEngine || !window.gameEngine.gameState) return;
        
        const currentTarget = window.gameEngine.gameState.currentTarget;
        
        if (currentTarget && currentTarget.element) {
            const rect = currentTarget.element.getBoundingClientRect();
            const progress = currentTarget.typedChars ? 
                currentTarget.typedChars.length / currentTarget.word.length : 0;
            
            typingIndicator.show(
                currentTarget.id,
                rect.left + rect.width / 2,
                rect.top,
                progress
            );
        }
    }

    setInterval(updateTypingIndicators, 50);

    // Enhanced score display
    const originalUpdateScore = window.updateScore;
    if (typeof originalUpdateScore === 'function') {
        window.updateScore = function(points, x, y) {
            originalUpdateScore(points);
            if (x && y) {
                damageNumbers.showScore(x, y, points);
            }
        };
    }

    // Camera zoom on level up
    let lastLevel = 1;
    function checkLevelUp() {
        if (!window.gameEngine || !window.gameEngine.gameState) return;
        
        const level = window.gameEngine.gameState.level || 1;
        
        if (level > lastLevel) {
            lastLevel = level;
            cameraEffects.zoom(1.15, 500);
            cameraEffects.flash('rgba(0, 255, 65, 0.3)', 200);
            if (enhancedAudio) {
                enhancedAudio.playPowerUp();
            }
        }
    }

    setInterval(checkLevelUp, 100);

    // Start background music when game starts
    const startButton = document.getElementById('startButton');
    if (startButton && enhancedAudio) {
        startButton.addEventListener('click', () => {
            enhancedAudio.resume();
            enhancedAudio.playBackgroundMusic('normal');
        });
    }

    // Stop music on game over
    const originalGameOver = window.gameOver;
    if (typeof originalGameOver === 'function') {
        window.gameOver = function() {
            originalGameOver();
            if (enhancedAudio) {
                enhancedAudio.stopBackgroundMusic();
            }
            typingIndicator.clear();
            removeBossHealthBar();
        };
    }

    // Mute button integration (handled by main game, not enhanced audio)
    // Enhanced audio mute is optional and only used if available

    console.log('🎨 Immersive Effects System Loaded');
    console.log('✨ Enhanced visuals, audio, and feedback active');
});

