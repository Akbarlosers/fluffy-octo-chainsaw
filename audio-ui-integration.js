/**
 * WordStrike - Audio UI Integration
 * Connects audio system to UI controls
 * 
 * @version 2.2.0
 */

'use strict';

// Initialize audio systems when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize audio manager and generator
    window.audioManager = new AudioManager();
    window.audioGenerator = new AudioGenerator();
    
    // Setup UI controls
    setupAudioControls();
    
    // Add audio toggle icon to game
    addAudioToggleIcon();
    
    // Resume audio context on first user interaction
    setupAudioContextResume();
});

function setupAudioControls() {
    // Master Volume Slider
    const masterVolumeSlider = document.getElementById('masterVolumeSlider');
    const masterVolumeValue = document.getElementById('masterVolumeValue');
    
    if (masterVolumeSlider && masterVolumeValue) {
        // Load saved volume
        const savedMasterVolume = Math.round(window.audioManager.masterVolume * 100);
        masterVolumeSlider.value = savedMasterVolume;
        masterVolumeValue.textContent = `${savedMasterVolume}%`;
        
        masterVolumeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            masterVolumeValue.textContent = `${value}%`;
            window.audioManager.setMasterVolume(value / 100);
            
            // Visual feedback
            e.target.parentElement.classList.add('changing');
            setTimeout(() => {
                e.target.parentElement.classList.remove('changing');
            }, 300);
        });
    }
    
    // SFX Volume Slider
    const sfxVolumeSlider = document.getElementById('sfxVolumeSlider');
    const sfxVolumeValue = document.getElementById('sfxVolumeValue');
    
    if (sfxVolumeSlider && sfxVolumeValue) {
        const savedSFXVolume = Math.round(window.audioManager.sfxVolume * 100);
        sfxVolumeSlider.value = savedSFXVolume;
        sfxVolumeValue.textContent = `${savedSFXVolume}%`;
        
        sfxVolumeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            sfxVolumeValue.textContent = `${value}%`;
            window.audioManager.setSFXVolume(value / 100);
            
            e.target.parentElement.classList.add('changing');
            setTimeout(() => {
                e.target.parentElement.classList.remove('changing');
            }, 300);
        });
    }
    
    // Music Volume Slider
    const musicVolumeSlider = document.getElementById('musicVolumeSlider');
    const musicVolumeValue = document.getElementById('musicVolumeValue');

    if (musicVolumeSlider && musicVolumeValue) {
        const savedMusicVolume = Math.round(window.audioManager.musicVolume * 100);
        musicVolumeSlider.value = savedMusicVolume;
        musicVolumeValue.textContent = `${savedMusicVolume}%`;

        musicVolumeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            musicVolumeValue.textContent = `${value}%`;
            window.audioManager.setMusicVolume(value / 100);

            // Update procedural music volume
            if (window.audioHelpers) {
                window.audioHelpers.updateMusicVolume();
            }

            e.target.parentElement.classList.add('changing');
            setTimeout(() => {
                e.target.parentElement.classList.remove('changing');
            }, 300);
        });
    }
    
    // Mute Button
    const muteButton = document.getElementById('muteButton');
    if (muteButton) {
        updateMuteButton(muteButton);
        
        muteButton.addEventListener('click', () => {
            window.audioManager.toggleMute();
            updateMuteButton(muteButton);
            
            // Play feedback sound if unmuting
            if (!window.audioManager.isMuted) {
                window.audioGenerator.buttonClick();
            }
        });
    }
    
    // Test Sound Buttons
    const testButtons = document.querySelectorAll('.test-sound-btn');
    testButtons.forEach(button => {
        button.addEventListener('click', () => {
            const soundType = button.getAttribute('data-sound');
            playTestSound(soundType);
        });
    });
}

function updateMuteButton(button) {
    const icon = button.querySelector('.mute-icon');
    const text = button.querySelector('.mute-text');
    
    if (window.audioManager.isMuted) {
        button.classList.add('muted');
        icon.textContent = '🔇';
        text.textContent = 'Nyalakan Suara';
    } else {
        button.classList.remove('muted');
        icon.textContent = '🔊';
        text.textContent = 'Bisukan Semua';
    }
}

function playTestSound(soundType) {
    switch (soundType) {
        case 'keystroke':
            window.audioGenerator.keystroke();
            break;
        case 'wordComplete':
            window.audioGenerator.wordComplete();
            break;
        case 'enemyDestroy':
            window.audioGenerator.enemyDestroy();
            break;
        case 'levelUp':
            window.audioGenerator.levelUp();
            break;
        default:
            console.warn('Unknown sound type:', soundType);
    }
}

function addAudioToggleIcon() {
    // Create audio toggle icon in top-right corner
    const audioIconContainer = document.createElement('div');
    audioIconContainer.className = 'audio-icon-container';
    audioIconContainer.innerHTML = `
        <div class="audio-toggle-icon" id="audioToggleIcon" title="Toggle Audio (M)">
            <span class="audio-icon">🔊</span>
        </div>
    `;
    
    document.body.appendChild(audioIconContainer);
    
    const audioToggleIcon = document.getElementById('audioToggleIcon');
    if (audioToggleIcon) {
        updateAudioIcon(audioToggleIcon);
        
        audioToggleIcon.addEventListener('click', () => {
            window.audioManager.toggleMute();
            updateAudioIcon(audioToggleIcon);
            
            // Update mute button in settings if open
            const muteButton = document.getElementById('muteButton');
            if (muteButton) {
                updateMuteButton(muteButton);
            }
        });
    }
    
    // Keyboard shortcut (M key)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'm' || e.key === 'M') {
            // Only toggle if not typing in input field
            if (document.activeElement.tagName !== 'INPUT' && 
                document.activeElement.tagName !== 'TEXTAREA') {
                window.audioManager.toggleMute();
                updateAudioIcon(audioToggleIcon);
                
                const muteButton = document.getElementById('muteButton');
                if (muteButton) {
                    updateMuteButton(muteButton);
                }
            }
        }
    });
}

function updateAudioIcon(icon) {
    const audioIconSpan = icon.querySelector('.audio-icon');
    
    if (window.audioManager.isMuted) {
        icon.classList.add('muted');
        audioIconSpan.textContent = '🔇';
        icon.title = 'Unmute Audio (M)';
    } else {
        icon.classList.remove('muted');
        audioIconSpan.textContent = '🔊';
        icon.title = 'Mute Audio (M)';
    }
}

function setupAudioContextResume() {
    // Resume audio context on first user interaction (required for autoplay policies)
    const resumeAudio = () => {
        if (window.audioGenerator && window.audioGenerator.audioContext) {
            window.audioGenerator.resumeContext();
        }
        if (window.audioManager && window.audioManager.audioContext) {
            if (window.audioManager.audioContext.state === 'suspended') {
                window.audioManager.audioContext.resume();
            }
        }
    };
    
    // Listen for various user interactions
    document.addEventListener('click', resumeAudio, { once: true });
    document.addEventListener('keydown', resumeAudio, { once: true });
    document.addEventListener('touchstart', resumeAudio, { once: true });
}

// Export helper functions for game integration
window.audioHelpers = {
    playKeystroke: () => window.audioGenerator.keystroke(),
    playWordComplete: () => window.audioGenerator.wordComplete(),
    playIncorrectKey: () => window.audioGenerator.incorrectKey(),
    playCombo: (multiplier) => window.audioGenerator.combo(multiplier),
    playCriticalHit: () => window.audioGenerator.criticalHit(),
    playEnemySpawn: () => window.audioGenerator.enemySpawn(),
    playEnemyHit: () => window.audioGenerator.enemyHit(),
    playEnemyDestroy: () => window.audioGenerator.enemyDestroy(),
    playBossAppear: () => window.audioGenerator.bossAppear(),
    playPowerupCollect: () => window.audioGenerator.powerupCollect(),
    playLevelUp: () => window.audioGenerator.levelUp(),
    playButtonClick: () => window.audioGenerator.buttonClick(),
    playHPLoss: () => window.audioGenerator.hpLoss(),
    
    // Music controls
    playMenuMusic: () => {
        if (window.audioGenerator) {
            const volume = window.audioManager ?
                (window.audioManager.masterVolume * window.audioManager.musicVolume * 0.15) : 0.15;
            window.audioGenerator.startAmbientMusic(volume);
        }
    },
    playGameplayMusic: () => {
        if (window.audioGenerator) {
            const volume = window.audioManager ?
                (window.audioManager.masterVolume * window.audioManager.musicVolume * 0.2) : 0.2;
            window.audioGenerator.startAmbientMusic(volume);
        }
    },
    playBossMusic: () => {
        if (window.audioGenerator) {
            const volume = window.audioManager ?
                (window.audioManager.masterVolume * window.audioManager.musicVolume * 0.25) : 0.25;
            window.audioGenerator.startAmbientMusic(volume);
        }
    },
    stopMusic: () => {
        if (window.audioGenerator) {
            window.audioGenerator.stopAmbientMusic();
        }
        if (window.audioManager) {
            window.audioManager.stopMusic(true);
        }
    },
    updateMusicVolume: () => {
        if (window.audioGenerator && window.audioManager) {
            const volume = window.audioManager.masterVolume * window.audioManager.musicVolume * 0.2;
            window.audioGenerator.setMusicVolume(volume);
        }
    }
};

