/**
 * WordStrike - Audio Generator
 * Generates procedural audio using Web Audio API
 * This is a fallback/placeholder until real audio files are added
 * 
 * @version 2.2.0
 */

'use strict';

class AudioGenerator {
    constructor() {
        this.audioContext = null;
        this.initAudioContext();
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
    
    // Resume audio context (required for autoplay policies)
    resumeContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
    
    // Generate a simple tone
    playTone(frequency, duration, volume = 0.3, type = 'sine') {
        if (!this.audioContext) return;
        
        this.resumeContext();
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    // Keystroke sound (short click)
    keystroke(volume = 0.2) {
        this.playTone(800, 0.05, volume, 'square');
    }
    
    // Word complete sound (satisfying ding)
    wordComplete(volume = 0.3) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, now);
        oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        
        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }
    
    // Incorrect key sound (error beep)
    incorrectKey(volume = 0.2) {
        this.playTone(200, 0.1, volume, 'sawtooth');
    }
    
    // Combo sound (escalating pitch)
    combo(multiplier, volume = 0.3) {
        const baseFreq = 400;
        const freq = baseFreq + (multiplier * 50);
        this.playTone(freq, 0.15, volume, 'triangle');
    }
    
    // Critical hit sound
    criticalHit(volume = 0.4) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        
        // Create multiple oscillators for rich sound
        for (let i = 0; i < 3; i++) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            const freq = 600 + (i * 200);
            oscillator.frequency.setValueAtTime(freq, now);
            oscillator.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.2);
            oscillator.type = 'square';
            
            gainNode.gain.setValueAtTime(volume / 3, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            
            oscillator.start(now + (i * 0.05));
            oscillator.stop(now + 0.3);
        }
    }
    
    // Enemy spawn sound (whoosh)
    enemySpawn(volume = 0.2) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(100, now);
        oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.2);
        oscillator.type = 'sawtooth';
        
        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        
        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }
    
    // Enemy hit sound
    enemyHit(volume = 0.25) {
        this.playTone(300, 0.08, volume, 'square');
    }
    
    // Enemy destroy sound (explosion)
    enemyDestroy(volume = 0.3) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        const noise = this.audioContext.createBufferSource();
        const buffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * 0.3, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < data.length; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        noise.buffer = buffer;
        
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, now);
        filter.frequency.exponentialRampToValueAtTime(100, now + 0.3);
        
        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        
        noise.start(now);
        noise.stop(now + 0.3);
    }
    
    // Boss appear sound (dramatic)
    bossAppear(volume = 0.4) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        
        for (let i = 0; i < 5; i++) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            const freq = 100 - (i * 10);
            oscillator.frequency.setValueAtTime(freq, now);
            oscillator.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.5);
            oscillator.type = 'sawtooth';
            
            gainNode.gain.setValueAtTime(volume / 5, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
            
            oscillator.start(now + (i * 0.1));
            oscillator.stop(now + 0.5);
        }
    }
    
    // Power-up collect sound (sparkle)
    powerupCollect(volume = 0.3) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        const frequencies = [800, 1000, 1200, 1400];
        
        frequencies.forEach((freq, i) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = freq;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(volume / 4, now + (i * 0.05));
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + (i * 0.05) + 0.15);
            
            oscillator.start(now + (i * 0.05));
            oscillator.stop(now + (i * 0.05) + 0.15);
        });
    }
    
    // Level up sound (achievement)
    levelUp(volume = 0.35) {
        if (!this.audioContext) return;
        this.resumeContext();
        
        const now = this.audioContext.currentTime;
        const notes = [523, 659, 784, 1047]; // C, E, G, C (major chord)
        
        notes.forEach((freq, i) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = freq;
            oscillator.type = 'triangle';
            
            gainNode.gain.setValueAtTime(volume / 4, now + (i * 0.1));
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + (i * 0.1) + 0.4);
            
            oscillator.start(now + (i * 0.1));
            oscillator.stop(now + (i * 0.1) + 0.4);
        });
    }
    
    // Button click sound
    buttonClick(volume = 0.2) {
        this.playTone(600, 0.05, volume, 'square');
    }
    
    // HP loss sound (damage alert)
    hpLoss(volume = 0.3) {
        if (!this.audioContext) return;
        this.resumeContext();

        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.2);
        oscillator.type = 'sawtooth';

        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    // Simple ambient background music (looping)
    startAmbientMusic(volume = 0.15) {
        if (!this.audioContext) return;
        this.resumeContext();

        // Stop any existing music
        this.stopAmbientMusic();

        // Create a simple ambient loop with multiple oscillators
        this.musicOscillators = [];
        this.musicGainNode = this.audioContext.createGain();
        this.musicGainNode.connect(this.audioContext.destination);
        this.musicGainNode.gain.value = volume;

        // Base frequencies for ambient music (C major chord progression)
        const chords = [
            [261.63, 329.63, 392.00], // C major
            [293.66, 369.99, 440.00], // D minor
            [329.63, 392.00, 493.88], // E minor
            [349.23, 440.00, 523.25]  // F major
        ];

        let chordIndex = 0;

        // Function to play a chord
        const playChord = () => {
            // Stop previous oscillators
            this.musicOscillators.forEach(osc => {
                try {
                    osc.stop();
                } catch (e) {
                    // Ignore errors
                }
            });
            this.musicOscillators = [];

            const chord = chords[chordIndex];
            const now = this.audioContext.currentTime;

            chord.forEach((freq, i) => {
                const oscillator = this.audioContext.createOscillator();
                const oscGain = this.audioContext.createGain();

                oscillator.connect(oscGain);
                oscGain.connect(this.musicGainNode);

                oscillator.frequency.value = freq;
                oscillator.type = 'sine';

                // Fade in and out
                oscGain.gain.setValueAtTime(0, now);
                oscGain.gain.linearRampToValueAtTime(0.1 / chord.length, now + 0.5);
                oscGain.gain.setValueAtTime(0.1 / chord.length, now + 3.5);
                oscGain.gain.linearRampToValueAtTime(0, now + 4);

                oscillator.start(now);
                oscillator.stop(now + 4);

                this.musicOscillators.push(oscillator);
            });

            // Move to next chord
            chordIndex = (chordIndex + 1) % chords.length;
        };

        // Play first chord
        playChord();

        // Set up interval to play chords
        this.musicInterval = setInterval(playChord, 4000);
    }

    stopAmbientMusic() {
        if (this.musicInterval) {
            clearInterval(this.musicInterval);
            this.musicInterval = null;
        }

        if (this.musicOscillators) {
            this.musicOscillators.forEach(osc => {
                try {
                    osc.stop();
                } catch (e) {
                    // Ignore errors
                }
            });
            this.musicOscillators = [];
        }

        if (this.musicGainNode) {
            this.musicGainNode.disconnect();
            this.musicGainNode = null;
        }
    }

    setMusicVolume(volume) {
        if (this.musicGainNode) {
            this.musicGainNode.gain.value = volume;
        }
    }
}

// Export for global use
if (typeof window !== 'undefined') {
    window.AudioGenerator = AudioGenerator;
}

