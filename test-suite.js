/**
 * ZType Clone - Comprehensive Test Suite
 * Production-ready testing framework for game components
 * 
 * @author ZType Clone Developer
 * @version 1.0.0
 */

'use strict';

// ===== TEST FRAMEWORK =====
class TestFramework {
    constructor() {
        this.tests = [];
        this.results = [];
        this.isRunning = false;
    }
    
    describe(suiteName, testFunction) {
        const suite = {
            name: suiteName,
            tests: [],
            beforeEach: null,
            afterEach: null
        };
        
        const context = {
            it: (testName, testFn) => {
                suite.tests.push({ name: testName, fn: testFn });
            },
            beforeEach: (fn) => {
                suite.beforeEach = fn;
            },
            afterEach: (fn) => {
                suite.afterEach = fn;
            }
        };
        
        testFunction(context);
        this.tests.push(suite);
    }
    
    async runTests() {
        if (this.isRunning) {
            console.warn('Tests are already running');
            return;
        }
        
        this.isRunning = true;
        this.results = [];
        
        console.log('🧪 Starting ZType Clone Test Suite...\n');
        
        for (const suite of this.tests) {
            console.log(`📋 Running suite: ${suite.name}`);
            
            for (const test of suite.tests) {
                try {
                    // Run beforeEach if defined
                    if (suite.beforeEach) {
                        await suite.beforeEach();
                    }
                    
                    // Run the test
                    const startTime = performance.now();
                    await test.fn();
                    const duration = performance.now() - startTime;
                    
                    this.results.push({
                        suite: suite.name,
                        test: test.name,
                        status: 'PASS',
                        duration: duration,
                        error: null
                    });
                    
                    console.log(`  ✅ ${test.name} (${duration.toFixed(2)}ms)`);
                    
                    // Run afterEach if defined
                    if (suite.afterEach) {
                        await suite.afterEach();
                    }
                    
                } catch (error) {
                    this.results.push({
                        suite: suite.name,
                        test: test.name,
                        status: 'FAIL',
                        duration: 0,
                        error: error.message
                    });
                    
                    console.error(`  ❌ ${test.name}: ${error.message}`);
                }
            }
            
            console.log('');
        }
        
        this.printSummary();
        this.isRunning = false;
    }
    
    printSummary() {
        const passed = this.results.filter(r => r.status === 'PASS').length;
        const failed = this.results.filter(r => r.status === 'FAIL').length;
        const total = this.results.length;
        const totalTime = this.results.reduce((sum, r) => sum + r.duration, 0);
        
        console.log('📊 Test Summary:');
        console.log('================');
        console.log(`Total Tests: ${total}`);
        console.log(`Passed: ${passed}`);
        console.log(`Failed: ${failed}`);
        console.log(`Success Rate: ${((passed / total) * 100).toFixed(1)}%`);
        console.log(`Total Time: ${totalTime.toFixed(2)}ms`);
        
        if (failed > 0) {
            console.log('\n❌ Failed Tests:');
            this.results
                .filter(r => r.status === 'FAIL')
                .forEach(r => {
                    console.log(`  - ${r.suite} > ${r.test}: ${r.error}`);
                });
        }
        
        if (passed === total) {
            console.log('\n🎉 All tests passed! Game is ready for production.');
        } else {
            console.log('\n⚠️ Some tests failed. Please review and fix issues.');
        }
    }
}

// ===== TEST UTILITIES =====
class TestUtils {
    static expect(actual) {
        return {
            toBe: (expected) => {
                if (actual !== expected) {
                    throw new Error(`Expected ${expected}, but got ${actual}`);
                }
            },
            toEqual: (expected) => {
                if (JSON.stringify(actual) !== JSON.stringify(expected)) {
                    throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
                }
            },
            toBeTruthy: () => {
                if (!actual) {
                    throw new Error(`Expected truthy value, but got ${actual}`);
                }
            },
            toBeFalsy: () => {
                if (actual) {
                    throw new Error(`Expected falsy value, but got ${actual}`);
                }
            },
            toBeGreaterThan: (expected) => {
                if (actual <= expected) {
                    throw new Error(`Expected ${actual} to be greater than ${expected}`);
                }
            },
            toBeLessThan: (expected) => {
                if (actual >= expected) {
                    throw new Error(`Expected ${actual} to be less than ${expected}`);
                }
            },
            toContain: (expected) => {
                if (!actual.includes(expected)) {
                    throw new Error(`Expected ${actual} to contain ${expected}`);
                }
            },
            toThrow: () => {
                let threw = false;
                try {
                    actual();
                } catch (e) {
                    threw = true;
                }
                if (!threw) {
                    throw new Error('Expected function to throw an error');
                }
            }
        };
    }
    
    static async waitFor(condition, timeout = 5000) {
        const startTime = Date.now();
        while (Date.now() - startTime < timeout) {
            if (await condition()) {
                return;
            }
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        throw new Error('Condition not met within timeout');
    }
    
    static mockFunction() {
        const calls = [];
        const fn = (...args) => {
            calls.push(args);
            return fn.returnValue;
        };
        fn.calls = calls;
        fn.returnValue = undefined;
        fn.mockReturnValue = (value) => {
            fn.returnValue = value;
            return fn;
        };
        return fn;
    }
    
    static createMockGameEngine() {
        return {
            isPlaying: () => true,
            getEnemies: () => [],
            player: {
                hp: 100,
                score: 0,
                level: 1,
                updateTypingStats: TestUtils.mockFunction()
            },
            destroyEnemy: TestUtils.mockFunction(),
            audioManager: {
                play: TestUtils.mockFunction()
            }
        };
    }
}

// ===== PERFORMANCE BENCHMARKS =====
class PerformanceBenchmark {
    static async benchmarkEnemySpawning(count = 100) {
        console.log(`🏃 Benchmarking enemy spawning (${count} enemies)...`);
        
        const startTime = performance.now();
        const enemies = [];
        
        for (let i = 0; i < count; i++) {
            const enemy = new Enemy(`word${i}`, i * 10, 0, 'easy');
            enemies.push(enemy);
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        // Cleanup
        enemies.forEach(enemy => enemy.destroy());
        
        console.log(`Enemy spawning: ${duration.toFixed(2)}ms for ${count} enemies`);
        console.log(`Average: ${(duration / count).toFixed(2)}ms per enemy`);
        
        return duration;
    }
    
    static async benchmarkParticleSystem(particleCount = 1000) {
        console.log(`🎆 Benchmarking particle system (${particleCount} particles)...`);
        
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        
        const particleSystem = new ParticleSystem(canvas);
        
        const startTime = performance.now();
        
        // Create particles
        for (let i = 0; i < particleCount / 10; i++) {
            particleSystem.createExplosion(
                Math.random() * 800,
                Math.random() * 600
            );
        }
        
        // Update and render for 60 frames
        for (let frame = 0; frame < 60; frame++) {
            particleSystem.update();
            particleSystem.render();
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        console.log(`Particle system: ${duration.toFixed(2)}ms for ${particleCount} particles over 60 frames`);
        console.log(`Average: ${(duration / 60).toFixed(2)}ms per frame`);
        
        return duration;
    }
    
    static async benchmarkInputProcessing(inputCount = 1000) {
        console.log(`⌨️ Benchmarking input processing (${inputCount} inputs)...`);
        
        const mockGameEngine = TestUtils.createMockGameEngine();
        const inputHandler = new InputHandler(mockGameEngine);
        
        const testInputs = [
            'a', 'ab', 'abc', 'test', 'hello', 'world', 'javascript', 'programming'
        ];
        
        const startTime = performance.now();
        
        for (let i = 0; i < inputCount; i++) {
            const input = testInputs[i % testInputs.length];
            inputHandler.handleInput(input);
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        console.log(`Input processing: ${duration.toFixed(2)}ms for ${inputCount} inputs`);
        console.log(`Average: ${(duration / inputCount).toFixed(2)}ms per input`);
        
        return duration;
    }
    
    static async runAllBenchmarks() {
        console.log('🚀 Running Performance Benchmarks...\n');
        
        const results = {};
        
        results.enemySpawning = await this.benchmarkEnemySpawning();
        results.particleSystem = await this.benchmarkParticleSystem();
        results.inputProcessing = await this.benchmarkInputProcessing();
        
        console.log('\n📊 Benchmark Summary:');
        console.log('=====================');
        Object.entries(results).forEach(([test, duration]) => {
            const status = duration < 100 ? '✅ Excellent' : 
                          duration < 200 ? '⚠️ Good' : '❌ Needs Optimization';
            console.log(`${test}: ${duration.toFixed(2)}ms ${status}`);
        });
        
        return results;
    }
}

// ===== EXPORT FOR BROWSER =====
if (typeof window !== 'undefined') {
    window.TestFramework = TestFramework;
    window.TestUtils = TestUtils;
    window.PerformanceBenchmark = PerformanceBenchmark;
    
    // Global test functions
    window.expect = TestUtils.expect;
    window.describe = (name, fn) => {
        if (!window.testFramework) {
            window.testFramework = new TestFramework();
        }
        window.testFramework.describe(name, fn);
    };
    window.runTests = () => {
        if (window.testFramework) {
            return window.testFramework.runTests();
        }
    };
    window.runBenchmarks = () => PerformanceBenchmark.runAllBenchmarks();
}

console.log(`
🧪 ZType Clone Test Suite Loaded

Available Commands:
- runTests() - Run all unit tests
- runBenchmarks() - Run performance benchmarks
- describe(name, fn) - Define test suites
- expect(value) - Make assertions

Example:
describe('My Test', ({ it }) => {
    it('should work', () => {
        expect(1 + 1).toBe(2);
    });
});
runTests();
`);
