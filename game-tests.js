/**
 * ZType Clone - Game Component Tests
 * Comprehensive test cases for all game components
 * 
 * Run with: loadScript('test-suite.js'); loadScript('game-tests.js'); runTests();
 */

'use strict';

// ===== UTILITY TESTS =====
describe('Utils Class', ({ it }) => {
    it('should clamp values correctly', () => {
        expect(Utils.clamp(5, 0, 10)).toBe(5);
        expect(Utils.clamp(-5, 0, 10)).toBe(0);
        expect(Utils.clamp(15, 0, 10)).toBe(10);
    });
    
    it('should interpolate values correctly', () => {
        expect(Utils.lerp(0, 10, 0.5)).toBe(5);
        expect(Utils.lerp(0, 10, 0)).toBe(0);
        expect(Utils.lerp(0, 10, 1)).toBe(10);
    });
    
    it('should generate random numbers in range', () => {
        for (let i = 0; i < 100; i++) {
            const random = Utils.randomBetween(5, 10);
            expect(random).toBeGreaterThan(4.999);
            expect(random).toBeLessThan(10.001);
        }
    });
    
    it('should sanitize input correctly', () => {
        expect(Utils.sanitizeInput('  Hello World  ')).toBe('hello world');
        expect(Utils.sanitizeInput('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
        expect(Utils.sanitizeInput('Test"String\'With&Chars')).toBe('teststringwithchars');
    });
    
    it('should calculate WPM correctly', () => {
        expect(Utils.calculateWPM(300, 1)).toBe(60); // 300 chars in 1 minute = 60 WPM
        expect(Utils.calculateWPM(150, 0.5)).toBe(60); // 150 chars in 30 seconds = 60 WPM
    });
    
    it('should calculate accuracy correctly', () => {
        expect(Utils.calculateAccuracy(80, 100)).toBe(80);
        expect(Utils.calculateAccuracy(0, 0)).toBe(100);
        expect(Utils.calculateAccuracy(50, 50)).toBe(100);
    });
});

// ===== WORD MANAGER TESTS =====
describe('WordManager Class', ({ it, beforeEach }) => {
    let wordManager;
    
    beforeEach(() => {
        wordManager = new WordManager();
        wordManager.loadFallbackWords(); // Use fallback for testing
    });
    
    it('should load fallback words', () => {
        expect(wordManager.isLoaded).toBeTruthy();
        expect(wordManager.wordLists.easy.length).toBeGreaterThan(0);
        expect(wordManager.wordLists.medium.length).toBeGreaterThan(0);
        expect(wordManager.wordLists.hard.length).toBeGreaterThan(0);
    });
    
    it('should return words of appropriate difficulty', () => {
        const easyWord = wordManager.getRandomWord('easy', 1);
        const mediumWord = wordManager.getRandomWord('medium', 5);
        const hardWord = wordManager.getRandomWord('hard', 10);
        
        expect(easyWord.length).toBeLessThan(6);
        expect(mediumWord.length).toBeGreaterThan(5);
        expect(hardWord.length).toBeGreaterThan(8);
    });
    
    it('should track used words', () => {
        const word1 = wordManager.getRandomWord('easy', 1);
        const word2 = wordManager.getRandomWord('easy', 1);
        
        expect(wordManager.usedWords.has(word1)).toBeTruthy();
        expect(typeof word2).toBe('string');
    });
});

// ===== ENEMY TESTS =====
describe('Enemy Class', ({ it, beforeEach }) => {
    let enemy;
    let gameArea;
    
    beforeEach(() => {
        gameArea = { clientHeight: 600 };
        enemy = new Enemy('test', 100, 50, 'easy');
    });
    
    it('should create enemy with correct properties', () => {
        expect(enemy.word).toBe('test');
        expect(enemy.x).toBe(100);
        expect(enemy.y).toBe(50);
        expect(enemy.type).toBe('easy');
        expect(enemy.hp).toBe(1);
        expect(enemy.isDead).toBeFalsy();
    });
    
    it('should create DOM element', () => {
        expect(enemy.element).toBeTruthy();
        expect(enemy.element.className).toContain('enemy');
        expect(enemy.element.textContent).toBe('test');
    });
    
    it('should move down when updated', () => {
        const initialY = enemy.y;
        enemy.update(16, gameArea);
        expect(enemy.y).toBeGreaterThan(initialY);
    });
    
    it('should die when reaching bottom', () => {
        enemy.y = 700; // Below game area
        const result = enemy.update(16, gameArea);
        expect(enemy.isDead).toBeTruthy();
        expect(result.type).toBe('reachedBottom');
    });
    
    it('should take damage correctly', () => {
        const died = enemy.takeDamage(1);
        expect(died).toBeTruthy();
        expect(enemy.isDead).toBeTruthy();
    });
    
    it('should calculate points correctly', () => {
        const points = enemy.getPoints();
        expect(points).toBe(40); // 'test' = 4 letters * 10 points
    });
    
    it('should set targeted state', () => {
        enemy.setTargeted(true);
        expect(enemy.isTargeted).toBeTruthy();
        expect(enemy.element.classList.contains('targeted')).toBeTruthy();
    });
});

// ===== PLAYER TESTS =====
describe('Player Class', ({ it, beforeEach }) => {
    let player;
    
    beforeEach(() => {
        player = new Player();
    });
    
    it('should initialize with correct values', () => {
        expect(player.hp).toBe(100);
        expect(player.maxHP).toBe(100);
        expect(player.score).toBe(0);
        expect(player.level).toBe(1);
        expect(player.combo).toBe(0);
        expect(player.accuracy).toBe(100);
    });
    
    it('should take damage correctly', () => {
        const died = player.takeDamage(50);
        expect(player.hp).toBe(50);
        expect(died).toBeFalsy();
        expect(player.combo).toBe(0); // Combo should reset
    });
    
    it('should die when HP reaches 0', () => {
        const died = player.takeDamage(100);
        expect(player.hp).toBe(0);
        expect(died).toBeTruthy();
    });
    
    it('should heal correctly', () => {
        player.takeDamage(50);
        player.heal(25);
        expect(player.hp).toBe(75);
        
        player.heal(50); // Should not exceed max HP
        expect(player.hp).toBe(100);
    });
    
    it('should add score and level up', () => {
        player.addScore(600);
        expect(player.score).toBe(600);
        expect(player.level).toBe(2); // Should level up at 500 points
    });
    
    it('should handle combo system', () => {
        const bonus1 = player.addCombo();
        expect(player.combo).toBe(1);
        expect(bonus1).toBe(0); // No bonus for first combo
        
        const bonus2 = player.addCombo();
        expect(player.combo).toBe(2);
        expect(bonus2).toBe(10); // 2 * 5 = 10 bonus points
    });
    
    it('should update typing statistics', () => {
        player.startTime = Date.now() - 60000; // 1 minute ago
        player.updateTypingStats(5, true);
        
        expect(player.totalCharactersTyped).toBe(5);
        expect(player.correctCharacters).toBe(5);
        expect(player.accuracy).toBe(100);
        expect(player.currentWPM).toBeGreaterThan(0);
    });
});

// ===== INPUT HANDLER TESTS =====
describe('InputHandler Class', ({ it, beforeEach }) => {
    let inputHandler;
    let mockGameEngine;
    let mockInputElement;
    
    beforeEach(() => {
        // Create mock input element
        mockInputElement = {
            addEventListener: () => {},
            focus: () => {},
            value: ''
        };
        
        // Mock getElementById to return our mock element
        const originalGetElementById = document.getElementById;
        document.getElementById = (id) => {
            if (id === 'playerInput') return mockInputElement;
            return originalGetElementById.call(document, id);
        };
        
        mockGameEngine = TestUtils.createMockGameEngine();
        inputHandler = new InputHandler(mockGameEngine);
        
        // Restore original function
        document.getElementById = originalGetElementById;
    });
    
    it('should initialize correctly', () => {
        expect(inputHandler.gameEngine).toBe(mockGameEngine);
        expect(inputHandler.currentInput).toBe('');
        expect(inputHandler.currentTarget).toBe(null);
    });
    
    it('should sanitize input', () => {
        inputHandler.handleInput('  TEST  ');
        expect(inputHandler.currentInput).toBe('test');
    });
    
    it('should clear target when input is empty', () => {
        inputHandler.currentTarget = { setTargeted: TestUtils.mockFunction() };
        inputHandler.handleInput('');
        expect(inputHandler.currentTarget).toBe(null);
    });
    
    it('should find matching enemies', () => {
        const mockEnemy = {
            word: 'test',
            isDead: false
        };
        mockGameEngine.getEnemies = () => [mockEnemy];
        
        const result = inputHandler.findMatchingEnemy('te');
        expect(result).toBe(mockEnemy);
    });
});

// ===== PARTICLE SYSTEM TESTS =====
describe('ParticleSystem Class', ({ it, beforeEach }) => {
    let particleSystem;
    let mockCanvas;
    let mockContext;
    
    beforeEach(() => {
        mockContext = {
            clearRect: TestUtils.mockFunction(),
            save: TestUtils.mockFunction(),
            restore: TestUtils.mockFunction(),
            arc: TestUtils.mockFunction(),
            fill: TestUtils.mockFunction(),
            beginPath: TestUtils.mockFunction()
        };
        
        mockCanvas = {
            getContext: () => mockContext,
            width: 800,
            height: 600,
            parentElement: {
                getBoundingClientRect: () => ({ width: 800, height: 600 })
            }
        };
        
        particleSystem = new ParticleSystem(mockCanvas);
    });
    
    it('should create explosion particles', () => {
        particleSystem.createExplosion(100, 100);
        expect(particleSystem.particles.length).toBeGreaterThan(0);
    });
    
    it('should update particles', () => {
        particleSystem.createExplosion(100, 100);
        const initialCount = particleSystem.particles.length;
        
        // Update multiple times to simulate particle decay
        for (let i = 0; i < 100; i++) {
            particleSystem.update();
        }
        
        expect(particleSystem.particles.length).toBeLessThan(initialCount);
    });
    
    it('should limit particle count', () => {
        // Create many explosions
        for (let i = 0; i < 20; i++) {
            particleSystem.createExplosion(i * 10, i * 10);
        }
        
        expect(particleSystem.particles.length).toBeLessThan(CONFIG.PERFORMANCE.maxParticles + 1);
    });
    
    it('should clear all particles', () => {
        particleSystem.createExplosion(100, 100);
        particleSystem.clear();
        expect(particleSystem.particles.length).toBe(0);
    });
});

// ===== AUDIO MANAGER TESTS =====
describe('AudioManager Class', ({ it, beforeEach }) => {
    let audioManager;
    
    beforeEach(() => {
        audioManager = new AudioManager();
    });
    
    it('should initialize with correct settings', () => {
        expect(audioManager.masterVolume).toBe(CONFIG.AUDIO.masterVolume);
        expect(audioManager.isMuted).toBeFalsy();
        expect(audioManager.isEnabled).toBeTruthy();
    });
    
    it('should toggle mute correctly', () => {
        const wasMuted = audioManager.isMuted;
        const isMuted = audioManager.toggleMute();
        expect(isMuted).toBe(!wasMuted);
        expect(audioManager.isMuted).toBe(isMuted);
    });
    
    it('should set master volume', () => {
        audioManager.setMasterVolume(0.5);
        expect(audioManager.masterVolume).toBe(0.5);
    });
    
    it('should clamp volume values', () => {
        audioManager.setMasterVolume(1.5);
        expect(audioManager.masterVolume).toBe(1);
        
        audioManager.setMasterVolume(-0.5);
        expect(audioManager.masterVolume).toBe(0);
    });
});

console.log('🧪 Game component tests loaded. Run runTests() to execute all tests.');
