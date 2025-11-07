/**
 * WordStrike - Audio Manager
 * Comprehensive sound design system with SFX and BGM
 * 
 * @version 2.2.0
 */

'use strict';

class AudioManager {
    constructor() {
        // Audio context for advanced features
        this.audioContext = null;
        this.initAudioContext();
        
        // Audio pools for simultaneous sounds
        this.sfxPool = {};
        this.musicPool = {};
        this.currentMusic = null;
        this.currentMusicName = null;
        
        // Volume settings (0.0 to 1.0)
        this.masterVolume = 0.7;
        this.sfxVolume = 0.8;
        this.musicVolume = 0.6;
        this.isMuted = false;
        
        // Previous volumes for mute/unmute
        this.previousMasterVolume = this.masterVolume;
        this.previousSFXVolume = this.sfxVolume;
        this.previousMusicVolume = this.musicVolume;
        
        // Audio file paths
        this.soundPaths = {
            // Typing & Combat
            keystroke: 'sounds/sfx/keystroke.mp3',
            wordComplete: 'sounds/sfx/word-complete.mp3',
            incorrectKey: 'sounds/sfx/incorrect-key.mp3',
            combo5x: 'sounds/sfx/combo-5x.mp3',
            combo10x: 'sounds/sfx/combo-10x.mp3',
            combo15x: 'sounds/sfx/combo-15x.mp3',
            combo20x: 'sounds/sfx/combo-20x.mp3',
            criticalHit: 'sounds/sfx/critical-hit.mp3',
            
            // Enemy & Combat
            enemySpawn: 'sounds/sfx/enemy-spawn.mp3',
            enemyHit: 'sounds/sfx/enemy-hit.mp3',
            enemyDestroy: 'sounds/sfx/enemy-destroy.mp3',
            bossAppear: 'sounds/sfx/boss-appear.mp3',
            bossAttack: 'sounds/sfx/boss-attack.mp3',
            bossDefeat: 'sounds/sfx/boss-defeat.mp3',
            
            // Power-Ups
            powerupSpawn: 'sounds/sfx/powerup-spawn.mp3',
            powerupCollect: 'sounds/sfx/powerup-collect.mp3',
            slowMotion: 'sounds/sfx/slow-motion.mp3',
            rapidFire: 'sounds/sfx/rapid-fire.mp3',
            shield: 'sounds/sfx/shield.mp3',
            doublePoints: 'sounds/sfx/double-points.mp3',
            
            // UI & Feedback
            stageComplete: 'sounds/sfx/stage-complete.mp3',
            levelUp: 'sounds/sfx/level-up.mp3',
            hpLoss: 'sounds/sfx/hp-loss.mp3',
            lowHPWarning: 'sounds/sfx/low-hp-warning.mp3',
            gameOver: 'sounds/sfx/game-over.mp3',
            buttonClick: 'sounds/sfx/button-click.mp3',
            pause: 'sounds/sfx/pause.mp3',
            resume: 'sounds/sfx/resume.mp3'
        };
        
        this.musicPaths = {
            menu: 'sounds/music/menu.mp3',
            gameplay: 'sounds/music/gameplay.mp3',
            boss: 'sounds/music/boss.mp3',
            gameOver: 'sounds/music/game-over.mp3',
            victory: 'sounds/music/victory.mp3'
        };
        
        // Load preferences
        this.loadPreferences();
        
        // Preload audio
        this.preloadAudio();
    }
    
    initAudioContext() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.audioContext = new AudioContext();
            }
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }
    
    preloadAudio() {
        // Preload SFX
        Object.keys(this.soundPaths).forEach(soundName => {
            const path = this.soundPaths[soundName];
            this.sfxPool[soundName] = this.createAudioPool(path, 3); // 3 instances per sound
        });
        
        // Preload Music
        Object.keys(this.musicPaths).forEach(musicName => {
            const path = this.musicPaths[musicName];
            this.musicPool[musicName] = this.createAudio(path, true);
        });
    }
    
    createAudioPool(src, poolSize) {
        const pool = [];
        for (let i = 0; i < poolSize; i++) {
            pool.push(this.createAudio(src, false));
        }
        return pool;
    }
    
    createAudio(src, isMusic = false) {
        const audio = new Audio();
        audio.src = src;
        audio.preload = 'auto';
        
        // Error handling
        audio.addEventListener('error', (e) => {
            console.warn(`Failed to load audio: ${src}`, e);
        });
        
        return audio;
    }
    
    getAvailableAudio(pool) {
        // Find an audio element that's not currently playing
        for (let audio of pool) {
            if (audio.paused || audio.ended) {
                return audio;
            }
        }
        // If all are playing, return the first one (will restart it)
        return pool[0];
    }
    
    playSound(soundName, volumeMultiplier = 1.0) {
        if (this.isMuted || !this.sfxPool[soundName]) return;
        
        const pool = this.sfxPool[soundName];
        const audio = this.getAvailableAudio(pool);
        
        if (audio) {
            audio.volume = this.masterVolume * this.sfxVolume * volumeMultiplier;
            audio.currentTime = 0;
            
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.warn('Audio playback failed:', error);
                });
            }
        }
    }
    
    playMusic(musicName, loop = true, fadeIn = false) {
        if (!this.musicPool[musicName]) return;
        
        // Stop current music
        if (this.currentMusic && this.currentMusicName !== musicName) {
            this.stopMusic(true);
        }
        
        const music = this.musicPool[musicName];
        this.currentMusic = music;
        this.currentMusicName = musicName;
        
        music.loop = loop;
        music.volume = fadeIn ? 0 : (this.masterVolume * this.musicVolume);
        music.currentTime = 0;
        
        const playPromise = music.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                if (fadeIn) {
                    this.fadeInMusic(music, 2000); // 2 second fade
                }
            }).catch(error => {
                console.warn('Music playback failed:', error);
            });
        }
    }
    
    stopMusic(fadeOut = false) {
        if (!this.currentMusic) return;
        
        if (fadeOut) {
            this.fadeOutMusic(this.currentMusic, 1000, () => {
                this.currentMusic.pause();
                this.currentMusic.currentTime = 0;
                this.currentMusic = null;
                this.currentMusicName = null;
            });
        } else {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
            this.currentMusic = null;
            this.currentMusicName = null;
        }
    }
    
    fadeInMusic(audio, duration) {
        const targetVolume = this.masterVolume * this.musicVolume;
        const steps = 50;
        const stepDuration = duration / steps;
        const volumeIncrement = targetVolume / steps;
        
        let currentStep = 0;
        const fadeInterval = setInterval(() => {
            currentStep++;
            audio.volume = Math.min(volumeIncrement * currentStep, targetVolume);
            
            if (currentStep >= steps) {
                clearInterval(fadeInterval);
            }
        }, stepDuration);
    }
    
    fadeOutMusic(audio, duration, callback) {
        const startVolume = audio.volume;
        const steps = 50;
        const stepDuration = duration / steps;
        const volumeDecrement = startVolume / steps;
        
        let currentStep = 0;
        const fadeInterval = setInterval(() => {
            currentStep++;
            audio.volume = Math.max(startVolume - (volumeDecrement * currentStep), 0);
            
            if (currentStep >= steps) {
                clearInterval(fadeInterval);
                if (callback) callback();
            }
        }, stepDuration);
    }
    
    setMasterVolume(level) {
        this.masterVolume = Math.max(0, Math.min(1, level));
        this.updateAllVolumes();
        this.savePreferences();
    }
    
    setSFXVolume(level) {
        this.sfxVolume = Math.max(0, Math.min(1, level));
        this.savePreferences();
    }
    
    setMusicVolume(level) {
        this.musicVolume = Math.max(0, Math.min(1, level));
        this.updateMusicVolume();
        this.savePreferences();
    }
    
    updateAllVolumes() {
        this.updateMusicVolume();
    }
    
    updateMusicVolume() {
        if (this.currentMusic && !this.isMuted) {
            this.currentMusic.volume = this.masterVolume * this.musicVolume;
        }
    }
    
    muteAll() {
        if (this.isMuted) return;
        
        this.isMuted = true;
        this.previousMasterVolume = this.masterVolume;
        this.previousSFXVolume = this.sfxVolume;
        this.previousMusicVolume = this.musicVolume;
        
        if (this.currentMusic) {
            this.currentMusic.volume = 0;
        }
        
        this.savePreferences();
    }
    
    unmuteAll() {
        if (!this.isMuted) return;
        
        this.isMuted = false;
        this.masterVolume = this.previousMasterVolume;
        this.sfxVolume = this.previousSFXVolume;
        this.musicVolume = this.previousMusicVolume;
        
        this.updateAllVolumes();
        this.savePreferences();
    }
    
    toggleMute() {
        if (this.isMuted) {
            this.unmuteAll();
        } else {
            this.muteAll();
        }
    }
    
    savePreferences() {
        try {
            const prefs = {
                masterVolume: this.masterVolume,
                sfxVolume: this.sfxVolume,
                musicVolume: this.musicVolume,
                isMuted: this.isMuted
            };
            localStorage.setItem('audioPreferences', JSON.stringify(prefs));
        } catch (e) {
            console.warn('Could not save audio preferences:', e);
        }
    }
    
    loadPreferences() {
        try {
            const saved = localStorage.getItem('audioPreferences');
            if (saved) {
                const prefs = JSON.parse(saved);
                this.masterVolume = prefs.masterVolume ?? 0.7;
                this.sfxVolume = prefs.sfxVolume ?? 0.8;
                this.musicVolume = prefs.musicVolume ?? 0.6;
                this.isMuted = prefs.isMuted ?? false;
            }
        } catch (e) {
            console.warn('Could not load audio preferences:', e);
        }
    }
}

// Export for global use
if (typeof window !== 'undefined') {
    window.AudioManager = AudioManager;
}

