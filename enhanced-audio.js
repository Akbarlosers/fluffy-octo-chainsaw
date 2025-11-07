/**
 * WordStrike - Enhanced Audio System
 * Comprehensive sound effects and background music
 * 
 * Features:
 * - Typing sound effects
 * - Hit and combo sounds
 * - Power-up sounds
 * - Boss encounter music
 * - Dynamic background music
 * - Web Audio API for better control
 * 
 * @version 2.0.0
 */

'use strict';

class EnhancedAudioManager {
    constructor() {
        this.audioContext = null;
        this.sounds = new Map();
        this.masterVolume = 0.7;
        this.sfxVolume = 0.8;
        this.musicVolume = 0.5;
        this.isMuted = false;
        this.currentMusic = null;
        
        this.initAudioContext();
        this.createSyntheticSounds();
    }

    initAudioContext() {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            console.log('Enhanced Audio System initialized');
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }

    // Create synthetic sounds using Web Audio API
    createSyntheticSounds() {
        if (!this.audioContext) return;

        // These are fallback synthetic sounds
        this.synthSounds = {
            typing: this.createTypingSound.bind(this),
            hit: this.createHitSound.bind(this),
            combo: this.createComboSound.bind(this),
            powerup: this.createPowerUpSound.bind(this),
            explosion: this.createExplosionSound.bind(this),
            warning: this.createWarningSound.bind(this)
        };
    }

    createTypingSound() {
        if (!this.audioContext || this.isMuted) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = 800 + Math.random() * 200;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1 * this.sfxVolume * this.masterVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }

    createHitSound() {
        if (!this.audioContext || this.isMuted) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = 200;
        oscillator.type = 'square';

        gainNode.gain.setValueAtTime(0.2 * this.sfxVolume * this.masterVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    createComboSound() {
        if (!this.audioContext || this.isMuted) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.2);
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3 * this.sfxVolume * this.masterVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.2);
    }

    createPowerUpSound() {
        if (!this.audioContext || this.isMuted) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1000, this.audioContext.currentTime + 0.3);
        oscillator.type = 'sawtooth';

        gainNode.gain.setValueAtTime(0.3 * this.sfxVolume * this.masterVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }

    createExplosionSound() {
        if (!this.audioContext || this.isMuted) return;

        const bufferSize = this.audioContext.sampleRate * 0.5;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
        }

        const source = this.audioContext.createBufferSource();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        filter.type = 'lowpass';
        filter.frequency.value = 1000;

        gainNode.gain.setValueAtTime(0.3 * this.sfxVolume * this.masterVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);

        source.start(this.audioContext.currentTime);
    }

    createWarningSound() {
        if (!this.audioContext || this.isMuted) return;

        for (let i = 0; i < 3; i++) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.value = 300;
            oscillator.type = 'square';

            const startTime = this.audioContext.currentTime + (i * 0.3);
            gainNode.gain.setValueAtTime(0.2 * this.sfxVolume * this.masterVolume, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.2);
        }
    }

    // Play sound effects
    playTyping() {
        if (this.synthSounds && this.synthSounds.typing) {
            this.synthSounds.typing();
        }
    }

    playHit() {
        if (this.synthSounds && this.synthSounds.hit) {
            this.synthSounds.hit();
        }
    }

    playCombo(comboLevel) {
        if (this.synthSounds && this.synthSounds.combo) {
            // Play multiple times for higher combos
            const plays = Math.min(comboLevel, 3);
            for (let i = 0; i < plays; i++) {
                setTimeout(() => this.synthSounds.combo(), i * 50);
            }
        }
    }

    playPowerUp() {
        if (this.synthSounds && this.synthSounds.powerup) {
            this.synthSounds.powerup();
        }
    }

    playExplosion() {
        if (this.synthSounds && this.synthSounds.explosion) {
            this.synthSounds.explosion();
        }
    }

    playWarning() {
        if (this.synthSounds && this.synthSounds.warning) {
            this.synthSounds.warning();
        }
    }

    // Background music control
    playBackgroundMusic(intensity = 'normal') {
        // This would play different music based on game intensity
        // For now, we'll use a simple oscillator-based ambient sound
        if (!this.audioContext || this.isMuted) return;

        this.stopBackgroundMusic();

        const oscillator1 = this.audioContext.createOscillator();
        const oscillator2 = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator1.connect(gainNode);
        oscillator2.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator1.frequency.value = 110; // A2
        oscillator2.frequency.value = 165; // E3
        oscillator1.type = 'sine';
        oscillator2.type = 'sine';

        gainNode.gain.value = 0.05 * this.musicVolume * this.masterVolume;

        oscillator1.start();
        oscillator2.start();

        this.currentMusic = { oscillator1, oscillator2, gainNode };
    }

    stopBackgroundMusic() {
        if (this.currentMusic) {
            try {
                this.currentMusic.oscillator1.stop();
                this.currentMusic.oscillator2.stop();
            } catch (e) {
                // Already stopped
            }
            this.currentMusic = null;
        }
    }

    setMasterVolume(volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
    }

    setSFXVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }

    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        if (this.currentMusic && this.currentMusic.gainNode) {
            this.currentMusic.gainNode.gain.value = 0.05 * this.musicVolume * this.masterVolume;
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.stopBackgroundMusic();
        }
        return this.isMuted;
    }

    resume() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
}

// Export for use in main game
if (typeof window !== 'undefined') {
    window.EnhancedAudioManager = EnhancedAudioManager;
}

