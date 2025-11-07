/**
 * WordStrike - Game Audio Integration
 * Hooks audio system into game events
 * 
 * @version 2.2.0
 */

'use strict';

// Wait for game to initialize
window.addEventListener('load', () => {
    // Give the game a moment to initialize
    setTimeout(() => {
        if (window.gameEngine) {
            integrateAudioWithGame();
        } else {
            console.warn('Game engine not found, audio integration delayed');
            // Try again after a delay
            setTimeout(() => {
                if (window.gameEngine) {
                    integrateAudioWithGame();
                }
            }, 1000);
        }
    }, 500);
});

function integrateAudioWithGame() {
    const game = window.gameEngine;
    if (!game || !window.audioHelpers) {
        console.warn('Cannot integrate audio: missing game or audio helpers');
        return;
    }
    
    console.log('Integrating audio with game events...');
    
    // Hook into input handler for keystroke sounds
    if (game.inputHandler) {
        hookInputHandler(game.inputHandler);
    }
    
    // Hook into player for combo and damage sounds
    if (game.player) {
        hookPlayer(game.player);
    }
    
    // Hook into game engine for enemy and game state sounds
    hookGameEngine(game);
    
    // Hook into UI buttons
    hookUIButtons();
    
    console.log('Audio integration complete!');
}

function hookInputHandler(inputHandler) {
    const originalHandleInput = inputHandler.handleInput.bind(inputHandler);
    
    inputHandler.handleInput = function(value) {
        // Play keystroke sound for each character typed
        if (value.length > this.currentInput.length && window.audioHelpers) {
            // Check if the keystroke is correct
            const newChar = value[value.length - 1];
            const matchingEnemy = this.findMatchingEnemy(value);
            
            if (matchingEnemy) {
                const expectedChar = matchingEnemy.word[value.length - 1];
                if (expectedChar && newChar.toLowerCase() === expectedChar.toLowerCase()) {
                    window.audioHelpers.playKeystroke();
                } else {
                    window.audioHelpers.playIncorrectKey();
                }
            } else {
                window.audioHelpers.playIncorrectKey();
            }
        }
        
        // Call original method
        return originalHandleInput(value);
    };
    
    // Hook completeWord for word completion sound
    const originalCompleteWord = inputHandler.completeWord.bind(inputHandler);
    
    inputHandler.completeWord = function(enemy) {
        // Play word complete sound
        if (window.audioHelpers) {
            window.audioHelpers.playWordComplete();
        }
        
        // Call original method
        return originalCompleteWord(enemy);
    };
}

function hookPlayer(player) {
    // Hook addCombo for combo sounds
    const originalAddCombo = player.addCombo.bind(player);
    
    player.addCombo = function() {
        const result = originalAddCombo();
        
        // Play combo sound based on combo level
        if (window.audioHelpers && this.combo > 0) {
            // Play escalating combo sounds at milestones
            if (this.combo === 5 || this.combo === 10 || this.combo === 15 || this.combo === 20) {
                window.audioHelpers.playCombo(this.combo);
            }
            
            // Critical hit sound for very high combos
            if (this.combo >= 25 && this.combo % 5 === 0) {
                window.audioHelpers.playCriticalHit();
            }
        }
        
        return result;
    };
    
    // Hook takeDamage for HP loss sound
    const originalTakeDamage = player.takeDamage.bind(player);
    
    player.takeDamage = function(damage, gameEngine) {
        const result = originalTakeDamage(damage, gameEngine);
        
        // Play HP loss sound
        if (result && window.audioHelpers) {
            window.audioHelpers.playHPLoss();
        }
        
        return result;
    };
}

function hookGameEngine(game) {
    // Hook destroyEnemy for enemy destruction sound
    const originalDestroyEnemy = game.destroyEnemy.bind(game);
    
    game.destroyEnemy = function(enemy) {
        // Play enemy destroy sound
        if (window.audioHelpers) {
            window.audioHelpers.playEnemyDestroy();
        }
        
        // Call original method
        return originalDestroyEnemy(enemy);
    };
    
    // Hook spawnEnemy for enemy spawn sound
    const originalSpawnEnemy = game.spawnEnemy.bind(game);
    
    game.spawnEnemy = function() {
        const result = originalSpawnEnemy();
        
        // Play enemy spawn sound (quieter to avoid spam)
        if (window.audioHelpers && result) {
            // Only play spawn sound occasionally to avoid audio spam
            if (Math.random() < 0.3) {
                window.audioHelpers.playEnemySpawn();
            }
        }
        
        return result;
    };
    
    // Hook level up
    const originalUpdateLevel = game.updateLevel ? game.updateLevel.bind(game) : null;
    
    if (originalUpdateLevel) {
        game.updateLevel = function() {
            const previousLevel = this.player.level;
            const result = originalUpdateLevel();
            
            // Play level up sound if level increased
            if (this.player.level > previousLevel && window.audioHelpers) {
                window.audioHelpers.playLevelUp();
            }
            
            return result;
        };
    }
    
    // Hook boss appearance
    const originalSpawnBoss = game.spawnBoss ? game.spawnBoss.bind(game) : null;
    
    if (originalSpawnBoss) {
        game.spawnBoss = function() {
            // Play boss appear sound
            if (window.audioHelpers) {
                window.audioHelpers.playBossAppear();
            }
            
            // Call original method
            return originalSpawnBoss();
        };
    }
    
    // Hook power-up collection
    if (game.powerUpManager) {
        const originalActivatePowerUp = game.powerUpManager.activatePowerUp.bind(game.powerUpManager);
        
        game.powerUpManager.activatePowerUp = function(type) {
            // Play power-up collect sound
            if (window.audioHelpers) {
                window.audioHelpers.playPowerupCollect();
            }
            
            // Call original method
            return originalActivatePowerUp(type);
        };
    }
}

function hookUIButtons() {
    // Add click sounds to all buttons
    const buttons = document.querySelectorAll('button, .btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            if (window.audioHelpers && !window.audioManager.isMuted) {
                window.audioHelpers.playButtonClick();
            }
        }, { capture: true }); // Use capture to play before other handlers
    });
    
    // Hook pause/resume
    const pauseButton = document.getElementById('pauseButton');
    if (pauseButton) {
        pauseButton.addEventListener('click', () => {
            if (window.audioHelpers) {
                if (window.gameEngine && window.gameEngine.gameState === 'playing') {
                    // About to pause
                    window.audioHelpers.playButtonClick();
                } else {
                    // About to resume
                    window.audioHelpers.playButtonClick();
                }
            }
        });
    }
}

// Export for debugging
window.gameAudioIntegration = {
    reintegrate: integrateAudioWithGame
};

