// Test file untuk menguji berbagai komponen game
// Jalankan di browser console untuk testing

class GameTester {
    constructor() {
        this.testResults = [];
    }
    
    // Test spawn musuh
    testEnemySpawn() {
        console.log('🧪 Testing Enemy Spawn...');
        
        const originalEnemyCount = gameState.enemies.length;
        spawnEnemy();
        
        const newEnemyCount = gameState.enemies.length;
        const success = newEnemyCount > originalEnemyCount;
        
        this.logTest('Enemy Spawn', success, 
            success ? 'Musuh berhasil di-spawn' : 'Gagal spawn musuh');
        
        return success;
    }
    
    // Test input handling
    testInputHandling() {
        console.log('🧪 Testing Input Handling...');
        
        // Spawn musuh untuk testing
        spawnEnemy();
        const enemy = gameState.enemies[0];
        
        if (!enemy) {
            this.logTest('Input Handling', false, 'Tidak ada musuh untuk testing');
            return false;
        }
        
        // Simulasi input
        const playerInput = document.getElementById('playerInput');
        const testWord = enemy.word;
        
        playerInput.value = testWord.substring(0, 2);
        handleInput();
        
        const isTargeted = gameState.currentTarget === enemy;
        this.logTest('Input Targeting', isTargeted, 
            isTargeted ? 'Targeting berhasil' : 'Targeting gagal');
        
        // Test complete word
        playerInput.value = testWord;
        const originalScore = gameState.score;
        handleInput();
        
        const scoreIncreased = gameState.score > originalScore;
        this.logTest('Word Completion', scoreIncreased, 
            scoreIncreased ? 'Skor bertambah setelah mengetik kata lengkap' : 'Skor tidak bertambah');
        
        return isTargeted && scoreIncreased;
    }
    
    // Test collision detection
    testCollisionDetection() {
        console.log('🧪 Testing Collision Detection...');
        
        // Spawn musuh dan pindahkan ke dasar layar
        spawnEnemy();
        const enemy = gameState.enemies[0];
        
        if (!enemy) {
            this.logTest('Collision Detection', false, 'Tidak ada musuh untuk testing');
            return false;
        }
        
        const originalLives = gameState.lives;
        
        // Simulasi musuh mencapai dasar layar
        enemy.y = gameArea.clientHeight + 100;
        updateEnemies();
        
        const livesDecreased = gameState.lives < originalLives;
        this.logTest('Collision Detection', livesDecreased, 
            livesDecreased ? 'Nyawa berkurang saat musuh mencapai dasar' : 'Collision detection tidak bekerja');
        
        return livesDecreased;
    }
    
    // Test level progression
    testLevelProgression() {
        console.log('🧪 Testing Level Progression...');
        
        const originalLevel = gameState.level;
        const originalScore = gameState.score;
        
        // Simulasi peningkatan skor untuk level up
        gameState.score = 500;
        checkLevelUp();
        
        const levelIncreased = gameState.level > originalLevel;
        this.logTest('Level Progression', levelIncreased, 
            levelIncreased ? 'Level naik setelah mencapai skor target' : 'Level tidak naik');
        
        // Reset
        gameState.score = originalScore;
        gameState.level = originalLevel;
        
        return levelIncreased;
    }
    
    // Test power-up system (jika tersedia)
    testPowerUpSystem() {
        console.log('🧪 Testing Power-up System...');
        
        if (typeof PowerUp === 'undefined') {
            this.logTest('Power-up System', false, 'PowerUp class tidak tersedia');
            return false;
        }
        
        try {
            const powerup = new PowerUp('slow', 100, 100);
            const hasElement = powerup.element !== null;
            
            this.logTest('Power-up Creation', hasElement, 
                hasElement ? 'Power-up berhasil dibuat' : 'Gagal membuat power-up');
            
            // Test activation
            const originalSpeed = gameState.enemySpeed;
            powerup.activate(gameState);
            
            const speedChanged = gameState.enemySpeed !== originalSpeed;
            this.logTest('Power-up Activation', speedChanged, 
                speedChanged ? 'Power-up berhasil diaktivasi' : 'Power-up tidak berpengaruh');
            
            return hasElement && speedChanged;
        } catch (error) {
            this.logTest('Power-up System', false, `Error: ${error.message}`);
            return false;
        }
    }
    
    // Test sound system (jika tersedia)
    testSoundSystem() {
        console.log('🧪 Testing Sound System...');
        
        if (typeof SoundManager === 'undefined') {
            this.logTest('Sound System', false, 'SoundManager class tidak tersedia');
            return false;
        }
        
        try {
            const soundManager = new SoundManager();
            const hasToggle = typeof soundManager.toggleMute === 'function';
            
            this.logTest('Sound System', hasToggle, 
                hasToggle ? 'SoundManager berhasil diinisialisasi' : 'SoundManager tidak lengkap');
            
            return hasToggle;
        } catch (error) {
            this.logTest('Sound System', false, `Error: ${error.message}`);
            return false;
        }
    }
    
    // Test performance
    testPerformance() {
        console.log('🧪 Testing Performance...');
        
        const startTime = performance.now();
        
        // Simulasi spawn banyak musuh
        for (let i = 0; i < 10; i++) {
            spawnEnemy();
        }
        
        // Update semua musuh
        for (let i = 0; i < 100; i++) {
            updateEnemies();
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        const isPerformant = duration < 100; // Harus selesai dalam 100ms
        this.logTest('Performance', isPerformant, 
            `Operasi selesai dalam ${duration.toFixed(2)}ms ${isPerformant ? '(Good)' : '(Slow)'}`);
        
        // Cleanup
        gameState.enemies.forEach(enemy => {
            if (enemy.element && enemy.element.parentNode) {
                enemy.element.parentNode.removeChild(enemy.element);
            }
        });
        gameState.enemies = [];
        
        return isPerformant;
    }
    
    // Test responsive design
    testResponsiveDesign() {
        console.log('🧪 Testing Responsive Design...');
        
        const gameArea = document.getElementById('gameArea');
        const originalWidth = gameArea.clientWidth;
        
        // Simulasi resize
        gameArea.style.width = '400px';
        
        spawnEnemy();
        const enemy = gameState.enemies[0];
        
        if (enemy) {
            const isWithinBounds = enemy.x >= 0 && enemy.x <= 400 - 80;
            this.logTest('Responsive Design', isWithinBounds, 
                isWithinBounds ? 'Musuh spawn dalam batas area yang benar' : 'Musuh spawn di luar batas');
            
            // Cleanup
            removeEnemy(0);
            gameArea.style.width = '';
            
            return isWithinBounds;
        } else {
            this.logTest('Responsive Design', false, 'Gagal spawn musuh untuk testing');
            return false;
        }
    }
    
    // Jalankan semua test
    runAllTests() {
        console.log('🚀 Memulai Game Testing...\n');
        
        this.testResults = [];
        
        const tests = [
            () => this.testEnemySpawn(),
            () => this.testInputHandling(),
            () => this.testCollisionDetection(),
            () => this.testLevelProgression(),
            () => this.testPowerUpSystem(),
            () => this.testSoundSystem(),
            () => this.testPerformance(),
            () => this.testResponsiveDesign()
        ];
        
        tests.forEach(test => {
            try {
                test();
            } catch (error) {
                console.error('Test error:', error);
            }
        });
        
        this.showResults();
    }
    
    // Log hasil test
    logTest(testName, success, message) {
        const result = {
            name: testName,
            success: success,
            message: message
        };
        
        this.testResults.push(result);
        
        const icon = success ? '✅' : '❌';
        console.log(`${icon} ${testName}: ${message}`);
    }
    
    // Tampilkan ringkasan hasil
    showResults() {
        console.log('\n📊 Ringkasan Test Results:');
        console.log('========================');
        
        const passed = this.testResults.filter(r => r.success).length;
        const total = this.testResults.length;
        const percentage = ((passed / total) * 100).toFixed(1);
        
        console.log(`Passed: ${passed}/${total} (${percentage}%)`);
        
        if (passed === total) {
            console.log('🎉 Semua test berhasil! Game siap untuk dimainkan.');
        } else {
            console.log('⚠️ Beberapa test gagal. Periksa implementasi yang bermasalah.');
        }
        
        // Tampilkan test yang gagal
        const failed = this.testResults.filter(r => !r.success);
        if (failed.length > 0) {
            console.log('\n❌ Test yang gagal:');
            failed.forEach(test => {
                console.log(`- ${test.name}: ${test.message}`);
            });
        }
    }
}

// Utility functions untuk debugging
const GameDebugger = {
    // Tampilkan state game saat ini
    showGameState() {
        console.log('🎮 Current Game State:');
        console.log('=====================');
        console.log('Playing:', gameState.isPlaying);
        console.log('Score:', gameState.score);
        console.log('Lives:', gameState.lives);
        console.log('Level:', gameState.level);
        console.log('Enemies:', gameState.enemies.length);
        console.log('Current Target:', gameState.currentTarget?.word || 'None');
        console.log('Spawn Rate:', gameState.spawnRate);
        console.log('Enemy Speed:', gameState.enemySpeed);
    },
    
    // Spawn musuh dengan kata tertentu
    spawnCustomEnemy(word) {
        const x = Math.random() * (gameArea.clientWidth - 80);
        const enemy = {
            word: word,
            x: x,
            y: -80,
            element: createEnemyElement(word, x)
        };
        
        gameState.enemies.push(enemy);
        gameArea.appendChild(enemy.element);
        
        console.log(`Spawned enemy with word: "${word}"`);
    },
    
    // Tambah skor langsung
    addScore(points) {
        gameState.score += points;
        updateUI();
        console.log(`Added ${points} points. Total: ${gameState.score}`);
    },
    
    // Set level langsung
    setLevel(level) {
        gameState.level = level;
        updateUI();
        console.log(`Set level to: ${level}`);
    },
    
    // Clear semua musuh
    clearAllEnemies() {
        gameState.enemies.forEach(enemy => {
            if (enemy.element && enemy.element.parentNode) {
                enemy.element.parentNode.removeChild(enemy.element);
            }
        });
        gameState.enemies = [];
        console.log('Cleared all enemies');
    }
};

// Export untuk penggunaan di console
if (typeof window !== 'undefined') {
    window.GameTester = GameTester;
    window.GameDebugger = GameDebugger;
}

// Instruksi penggunaan
console.log(`
🧪 Game Testing Tools Loaded!

Untuk menjalankan test:
1. const tester = new GameTester();
2. tester.runAllTests();

Untuk debugging:
1. GameDebugger.showGameState();
2. GameDebugger.spawnCustomEnemy('test');
3. GameDebugger.addScore(100);
4. GameDebugger.setLevel(5);
5. GameDebugger.clearAllEnemies();
`);
