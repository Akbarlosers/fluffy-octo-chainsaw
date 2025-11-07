/**
 * WordStrike - Performance Tracking Module
 * Tracks WPM, Accuracy, and Stage Progress
 * 
 * @version 2.1.0
 */

'use strict';

class PerformanceTracker {
    constructor() {
        this.reset();
        this.createUI();
        this.setupEventListeners();
        this.loadPreferences();

        // Auto-fade timer
        this.fadeTimer = null;
        this.lastInteractionTime = Date.now();

        // Debounce/throttle timers
        this.wpmUpdateTimer = null;
        this.accuracyUpdateTimer = null;
    }

    reset() {
        // WPM Tracking
        this.wordsTyped = 0;
        this.startTime = null;
        this.currentWPM = 0;

        // Accuracy Tracking
        this.correctKeystrokes = 0;
        this.totalKeystrokes = 0;
        this.currentAccuracy = 100;

        // Stage Tracking
        this.currentStage = 1;
        this.wordsInCurrentStage = 0;
        this.wordsRequiredForStage = this.getWordsRequiredForStage(1);
        this.stageStartTime = null;
        this.stageScore = 0;
        this.stageMaxCombo = 0;

        // Session Stats
        this.totalWordsTyped = 0;
        this.totalScore = 0;
        this.highestCombo = 0;

        // UI State
        this.uiMode = 'expanded'; // 'expanded', 'collapsed', 'hidden'
        this.isVisible = true;
    }

    loadPreferences() {
        try {
            const savedMode = localStorage.getItem('performanceUIMode');
            if (savedMode) {
                this.uiMode = savedMode;
                this.applyUIMode();
            }
        } catch (e) {
            console.warn('Could not load performance UI preferences:', e);
        }
    }

    savePreferences() {
        try {
            localStorage.setItem('performanceUIMode', this.uiMode);
        } catch (e) {
            console.warn('Could not save performance UI preferences:', e);
        }
    }

    getWordsRequiredForStage(stage) {
        // Stage 1: 10 words, Stage 2: 15 words, Stage 3: 20 words, etc.
        // Formula: 10 + (stage - 1) * 5
        return 10 + (stage - 1) * 5;
    }

    createUI() {
        // Create toggle button
        const toggleBtn = document.createElement('div');
        toggleBtn.className = 'performance-toggle-btn';
        toggleBtn.innerHTML = '<span class="performance-toggle-icon">📊</span>';
        toggleBtn.title = 'Toggle Performance Stats (T)';

        // Create performance stats container
        const statsContainer = document.createElement('div');
        statsContainer.className = 'performance-stats-container';
        statsContainer.innerHTML = `
            <div class="stat-item wpm-stat" data-tooltip="WPM: Words Per Minute - Kecepatan mengetik Anda">
                <div class="stat-label">WPM</div>
                <div class="stat-value" id="wpm-value">0</div>
            </div>
            <div class="stat-item accuracy-stat" data-tooltip="Akurasi: Persentase ketepatan ketikan">
                <div class="stat-label">Akurasi</div>
                <div class="stat-value" id="accuracy-value">100%</div>
            </div>
            <div class="stat-item stage-stat" data-tooltip="Tahap: Level permainan saat ini">
                <div class="stat-label">Tahap</div>
                <div class="stat-value" id="stage-value">1</div>
            </div>
        `;

        // Create stage progress bar
        const progressContainer = document.createElement('div');
        progressContainer.className = 'stage-progress-container';
        progressContainer.innerHTML = `
            <div class="stage-progress-label">
                <span id="stage-progress-text">Tahap 1: 0/10 kata</span>
            </div>
            <div class="stage-progress-bar">
                <div class="stage-progress-fill" id="stage-progress-fill"></div>
            </div>
        `;

        // Add to document
        document.body.appendChild(toggleBtn);
        document.body.appendChild(statsContainer);
        document.body.appendChild(progressContainer);

        // Store references
        this.toggleBtn = toggleBtn;
        this.statsContainer = statsContainer;
        this.progressContainer = progressContainer;
        this.wpmElement = document.getElementById('wpm-value');
        this.accuracyElement = document.getElementById('accuracy-value');
        this.stageElement = document.getElementById('stage-value');
        this.progressText = document.getElementById('stage-progress-text');
        this.progressFill = document.getElementById('stage-progress-fill');
    }

    setupEventListeners() {
        // Toggle button click
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleUIMode());
        }

        // Keyboard shortcut (T key)
        document.addEventListener('keydown', (e) => {
            if (e.key === 't' || e.key === 'T') {
                // Only toggle if not typing in input field
                if (document.activeElement.tagName !== 'INPUT' &&
                    document.activeElement.tagName !== 'TEXTAREA') {
                    this.toggleUIMode();
                }
            }
        });

        // Mouse hover to restore opacity
        if (this.statsContainer) {
            this.statsContainer.addEventListener('mouseenter', () => {
                this.statsContainer.classList.remove('faded');
                this.resetFadeTimer();
            });

            this.statsContainer.addEventListener('mouseleave', () => {
                this.startFadeTimer();
            });
        }

        if (this.progressContainer) {
            this.progressContainer.addEventListener('mouseenter', () => {
                this.progressContainer.classList.remove('faded');
                this.resetFadeTimer();
            });

            this.progressContainer.addEventListener('mouseleave', () => {
                this.startFadeTimer();
            });
        }

        // Start auto-fade timer
        this.startFadeTimer();
    }

    startFadeTimer() {
        this.resetFadeTimer();
        this.fadeTimer = setTimeout(() => {
            if (this.statsContainer && this.uiMode !== 'hidden') {
                this.statsContainer.classList.add('faded');
            }
            if (this.progressContainer && this.uiMode !== 'hidden') {
                this.progressContainer.classList.add('faded');
            }
        }, 3000); // 3 seconds
    }

    resetFadeTimer() {
        if (this.fadeTimer) {
            clearTimeout(this.fadeTimer);
            this.fadeTimer = null;
        }
        this.lastInteractionTime = Date.now();
    }

    toggleUIMode() {
        const modes = ['expanded', 'collapsed', 'hidden'];
        const currentIndex = modes.indexOf(this.uiMode);
        const nextIndex = (currentIndex + 1) % modes.length;
        this.uiMode = modes[nextIndex];

        this.applyUIMode();
        this.savePreferences();
    }

    applyUIMode() {
        if (!this.statsContainer || !this.progressContainer) return;

        // Remove all mode classes
        this.statsContainer.classList.remove('collapsed', 'hidden', 'faded');
        this.progressContainer.classList.remove('hidden', 'faded');

        switch (this.uiMode) {
            case 'collapsed':
                this.statsContainer.classList.add('collapsed');
                this.toggleBtn.classList.add('active');
                this.startFadeTimer();
                break;
            case 'hidden':
                this.statsContainer.classList.add('hidden');
                this.progressContainer.classList.add('hidden');
                this.toggleBtn.classList.remove('active');
                this.resetFadeTimer();
                break;
            case 'expanded':
            default:
                this.toggleBtn.classList.add('active');
                this.startFadeTimer();
                break;
        }
    }

    startTracking() {
        if (!this.startTime) {
            this.startTime = Date.now();
        }
        if (!this.stageStartTime) {
            this.stageStartTime = Date.now();
        }
    }

    recordKeystroke(isCorrect) {
        this.totalKeystrokes++;
        if (isCorrect) {
            this.correctKeystrokes++;
        }
        this.updateAccuracyThrottled();

        // Brief opacity restore on interaction
        this.resetFadeTimer();
        if (this.statsContainer) {
            this.statsContainer.classList.remove('faded');
        }
        this.startFadeTimer();
    }

    recordWordCompleted(score = 0, combo = 0) {
        this.startTracking();

        this.wordsTyped++;
        this.totalWordsTyped++;
        this.wordsInCurrentStage++;
        this.stageScore += score;
        this.totalScore += score;

        if (combo > this.stageMaxCombo) {
            this.stageMaxCombo = combo;
        }
        if (combo > this.highestCombo) {
            this.highestCombo = combo;
        }

        this.updateWPMDebounced();
        this.updateStageProgress();

        // Brief opacity restore on word completion
        this.resetFadeTimer();
        if (this.statsContainer && this.progressContainer) {
            this.statsContainer.classList.remove('faded');
            this.progressContainer.classList.remove('faded');
        }
        this.startFadeTimer();

        // Check if stage is complete
        if (this.wordsInCurrentStage >= this.wordsRequiredForStage) {
            this.completeStage();
        }
    }

    // Debounced WPM update (500ms delay)
    updateWPMDebounced() {
        if (this.wpmUpdateTimer) {
            clearTimeout(this.wpmUpdateTimer);
        }
        this.wpmUpdateTimer = setTimeout(() => {
            this.updateWPM();
        }, 500);
    }

    // Throttled accuracy update (200ms delay)
    updateAccuracyThrottled() {
        if (this.accuracyUpdateTimer) return;

        this.accuracyUpdateTimer = setTimeout(() => {
            this.updateAccuracy();
            this.accuracyUpdateTimer = null;
        }, 200);
    }

    updateWPM() {
        if (!this.startTime) return;
        
        const elapsedMinutes = (Date.now() - this.startTime) / 60000;
        if (elapsedMinutes > 0) {
            this.currentWPM = Math.round(this.wordsTyped / elapsedMinutes);
            if (this.wpmElement) {
                this.wpmElement.textContent = this.currentWPM;
                
                // Color coding based on WPM
                if (this.currentWPM >= 60) {
                    this.wpmElement.style.color = '#00ff41';
                } else if (this.currentWPM >= 40) {
                    this.wpmElement.style.color = '#ffd700';
                } else {
                    this.wpmElement.style.color = '#00d4ff';
                }
            }
        }
    }

    updateAccuracy() {
        if (this.totalKeystrokes > 0) {
            this.currentAccuracy = Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100);
            if (this.accuracyElement) {
                this.accuracyElement.textContent = `${this.currentAccuracy}%`;
                
                // Color coding based on accuracy
                if (this.currentAccuracy >= 95) {
                    this.accuracyElement.style.color = '#00ff41';
                } else if (this.currentAccuracy >= 85) {
                    this.accuracyElement.style.color = '#ffd700';
                } else if (this.currentAccuracy >= 70) {
                    this.accuracyElement.style.color = '#ff9500';
                } else {
                    this.accuracyElement.style.color = '#e74c3c';
                }
            }
        }
    }

    updateStageProgress() {
        const progress = (this.wordsInCurrentStage / this.wordsRequiredForStage) * 100;
        
        if (this.progressFill) {
            this.progressFill.style.width = `${progress}%`;
        }
        
        if (this.progressText) {
            this.progressText.textContent = `Tahap ${this.currentStage}: ${this.wordsInCurrentStage}/${this.wordsRequiredForStage} kata`;
        }
        
        if (this.stageElement) {
            this.stageElement.textContent = this.currentStage;
        }
    }

    completeStage() {
        const stageTime = this.stageStartTime ? (Date.now() - this.stageStartTime) / 1000 : 0;
        const stageWPM = this.calculateStageWPM();
        
        // Show performance popup
        this.showPerformancePopup({
            stage: this.currentStage,
            wpm: stageWPM,
            accuracy: this.currentAccuracy,
            wordsTyped: this.wordsInCurrentStage,
            score: this.stageScore,
            maxCombo: this.stageMaxCombo,
            timeTaken: stageTime
        });
    }

    calculateStageWPM() {
        if (!this.stageStartTime) return 0;
        const elapsedMinutes = (Date.now() - this.stageStartTime) / 60000;
        return elapsedMinutes > 0 ? Math.round(this.wordsInCurrentStage / elapsedMinutes) : 0;
    }

    showPerformancePopup(stats) {
        // Pause the game
        if (window.gameEngine) {
            window.gameEngine.pauseGame();
        }
        
        // Create popup
        const popup = document.createElement('div');
        popup.className = 'performance-popup-overlay';
        popup.innerHTML = `
            <div class="performance-popup">
                <div class="performance-popup-header">
                    <h2>🎉 Tahap ${stats.stage} Selesai! 🎉</h2>
                </div>
                <div class="performance-popup-content">
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">⚡ WPM:</span>
                        <span class="performance-stat-value wpm-highlight">${stats.wpm}</span>
                    </div>
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">🎯 Akurasi:</span>
                        <span class="performance-stat-value accuracy-highlight">${stats.accuracy}%</span>
                    </div>
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">📝 Kata Diketik:</span>
                        <span class="performance-stat-value">${stats.wordsTyped}</span>
                    </div>
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">🔥 Kombo Tertinggi:</span>
                        <span class="performance-stat-value combo-highlight">${stats.maxCombo}x</span>
                    </div>
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">💯 Skor:</span>
                        <span class="performance-stat-value score-highlight">${stats.score.toLocaleString()}</span>
                    </div>
                    <div class="performance-stat-row">
                        <span class="performance-stat-label">⏱️ Waktu:</span>
                        <span class="performance-stat-value">${stats.timeTaken.toFixed(1)}s</span>
                    </div>
                </div>
                <div class="performance-popup-footer">
                    <button class="performance-continue-btn" id="continue-stage-btn">
                        Lanjut ke Tahap ${stats.stage + 1} ➜
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(popup);
        
        // Add continue button handler
        const continueBtn = document.getElementById('continue-stage-btn');
        continueBtn.addEventListener('click', () => {
            this.startNextStage();
            popup.remove();
        });
        
        // Add animation
        setTimeout(() => {
            popup.querySelector('.performance-popup').classList.add('popup-show');
        }, 10);
    }

    startNextStage() {
        // Increment stage
        this.currentStage++;
        this.wordsInCurrentStage = 0;
        this.wordsRequiredForStage = this.getWordsRequiredForStage(this.currentStage);
        this.stageStartTime = Date.now();
        this.stageScore = 0;
        this.stageMaxCombo = 0;
        
        // Update UI
        this.updateStageProgress();
        
        // Resume game
        if (window.gameEngine) {
            window.gameEngine.resumeGame();
        }
        
        // Trigger stage start event
        const event = new CustomEvent('stageStart', {
            detail: { stage: this.currentStage, wordsRequired: this.wordsRequiredForStage }
        });
        document.dispatchEvent(event);
    }

    getGameOverStats() {
        return {
            totalWPM: this.currentWPM,
            accuracy: this.currentAccuracy,
            totalWords: this.totalWordsTyped,
            totalScore: this.totalScore,
            highestCombo: this.highestCombo,
            stagesCompleted: this.currentStage - 1,
            totalTime: this.startTime ? (Date.now() - this.startTime) / 1000 : 0
        };
    }

    hide() {
        if (this.statsContainer) {
            this.statsContainer.style.display = 'none';
        }
        if (this.progressContainer) {
            this.progressContainer.style.display = 'none';
        }
        if (this.toggleBtn) {
            this.toggleBtn.style.display = 'none';
        }
        this.resetFadeTimer();
    }

    show() {
        if (this.statsContainer) {
            this.statsContainer.style.display = 'flex';
        }
        if (this.progressContainer) {
            this.progressContainer.style.display = 'block';
        }
        if (this.toggleBtn) {
            this.toggleBtn.style.display = 'flex';
        }
        this.applyUIMode();
        this.startFadeTimer();
    }

    // Adjust opacity during boss battles or low HP
    adjustOpacityForGameState(isBossBattle = false, hpPercentage = 100) {
        if (!this.statsContainer || !this.progressContainer) return;

        if (isBossBattle || hpPercentage < 30) {
            // Reduce opacity during intense moments
            this.statsContainer.style.opacity = '0.3';
            this.progressContainer.style.opacity = '0.3';
        } else {
            // Restore normal opacity behavior
            this.statsContainer.style.opacity = '';
            this.progressContainer.style.opacity = '';
        }
    }
}

// Export for global use
if (typeof window !== 'undefined') {
    window.PerformanceTracker = PerformanceTracker;
}

