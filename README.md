- 👋 Hi, I’m @Akbarlosers
- 👀 I’m interested in hardwear and modding
- 🌱 I’m currently learning coding
- 😄 Pronouns: Male
- ⚡ Fun fact: I love kebab

<!---
Akbarlosers/Akbarlosers is a ✨ special ✨ repository because its `# WordStrike - Advanced Typing Shooter Game

A production-ready, advanced typing shooter game built with modern web technologies and Indonesian language support. Players type words to destroy enemies falling from the top of the screen while improving their typing speed and accuracy.

## 🎮 Game Features

### Core Gameplay
- **Four Enemy Types**: Easy (2-5 letters), Medium (6-8 letters with projectiles), Hard (9+ letters with minions), Special (10-15 letters with power-ups)
- **Real-time Targeting**: Dynamic enemy targeting system with visual feedback
- **Progressive Difficulty**: Adaptive difficulty scaling based on player level
- **HP System**: 100 HP with regeneration mechanics and multiple damage sources
- **Combo System**: Consecutive hits build combos for bonus points
- **Typing Statistics**: Real-time WPM, accuracy tracking, and performance metrics

### Special Enemy & Power-up System (v1.2.0)
- **Special Enemies**: Rare enemies (8% spawn chance) with unique visual design and challenging 10-15 letter words
- **Power-up Rewards**: Three random power-ups when destroying special enemies:
  - **💚 Health Restoration**: Instantly restore 25-50 HP
  - **🛡️ Temporary Shield**: 30 seconds of damage immunity with visual indicator
  - **⏰ Slow Motion**: All enemies move 50% slower for 18 seconds
- **Balanced Spawning**: Only appears after level 3, maximum one special enemy on screen
- **Enhanced Effects**: Special particle effects and audio feedback for power-up activation

### Gameplay Balance (v1.1.0)
- **Slower Pace**: Enemy speeds reduced by ~40% for more manageable gameplay
- **Extended Reaction Time**: Spawn intervals increased by 50% (4.5s initial, 1.5s minimum)
- **Rapid Minion Spawning**: Hard enemies spawn minions every 1 second (was 5 seconds)
- **Reduced Projectile Speed**: Medium enemy projectiles move 40% slower for better dodging

### Technical Features
- **Modular ES6 Architecture**: Clean, maintainable code with class-based design
- **Performance Optimized**: 60 FPS target with object pooling and efficient rendering
- **Responsive Design**: Mobile-first approach with touch optimization
- **Progressive Web App**: Offline support with Service Worker caching
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Error Handling**: Graceful degradation and comprehensive error management

### Visual & Audio
- **Particle System**: Canvas-based particle effects for explosions and feedback
- **Audio Management**: Spatial audio with volume controls and mute functionality
- **Smooth Animations**: CSS3 animations with reduced motion support
- **Modern UI**: Clean, professional interface with dark theme

## 📁 Struktur File

```
WordStrike/
├── index.html          # Struktur HTML utama
├── styles.css          # Styling dan animasi
├── script.js           # Logic game utama
└── README.md           # Dokumentasi
```

## 🚀 Cara Menjalankan

1. Clone atau download repository ini
2. Buka file `index.html` di browser web
3. Klik "Mulai Game" untuk memulai
4. Ketik kata yang muncul di musuh untuk menghancurkannya

## 🎯 Cara Bermain

1. **Targeting**: Mulai ketik kata yang muncul di musuh untuk menargetkannya
2. **Menembak**: Selesaikan mengetik kata untuk menghancurkan musuh
3. **Skor**: Dapatkan poin berdasarkan panjang kata (10 poin per huruf)
4. **Level Up**: Setiap 500 poin, level naik dan game menjadi lebih sulit
5. **Game Over**: Game berakhir jika semua nyawa habis

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur dasar game
- **CSS3**: Styling, animasi, dan efek visual
- **JavaScript (ES6)**: Logic game, event handling, dan animasi

## 📋 Komponen Utama

### 1. Game State Management
```javascript
let gameState = {
    isPlaying: false,
    score: 0,
    lives: 3,
    level: 1,
    enemies: [],
    currentTarget: null,
    spawnRate: 2000,
    enemySpeed: 1,
    lastSpawn: 0
};
```

### 2. Enemy System
- Spawn musuh secara berkala
- Pergerakan musuh dari atas ke bawah
- Sistem targeting berdasarkan input pemain
- Penghapusan musuh saat dihancurkan atau mencapai dasar

### 3. Input Handling
- Real-time input processing
- Fuzzy matching untuk targeting
- Auto-complete detection

### 4. Visual Effects
- Explosion animations
- Glow effects
- Smooth transitions
- Responsive feedback

## 🎨 Kustomisasi

### Mengubah Daftar Kata
Edit array `wordLists` di `script.js`:
```javascript
const wordLists = {
    easy: ['cat', 'dog', 'run', ...],
    medium: ['house', 'computer', ...],
    hard: ['javascript', 'programming', ...]
};
```

### Mengatur Tingkat Kesulitan
Modifikasi parameter di `gameState`:
- `spawnRate`: Interval spawn musuh (ms)
- `enemySpeed`: Kecepatan pergerakan musuh
- Level up threshold di fungsi `checkLevelUp()`

### Styling
Edit `styles.css` untuk mengubah:
- Warna tema
- Animasi
- Layout responsive
- Efek visual

## 🚀 Fitur Tambahan yang Bisa Dikembangkan

### 1. Sistem Audio
```javascript
// Tambahkan di HTML
<audio id="shootSound" src="sounds/shoot.mp3"></audio>
<audio id="explosionSound" src="sounds/explosion.mp3"></audio>
<audio id="bgMusic" src="sounds/background.mp3" loop></audio>

// Tambahkan di JavaScript
function playSound(soundId) {
    document.getElementById(soundId).play();
}
```

### 2. Power-ups
- Slow motion
- Multi-shot
- Shield
- Bonus points

### 3. Berbagai Jenis Musuh
- Musuh cepat dengan kata pendek
- Musuh lambat dengan kata panjang
- Boss enemies dengan kalimat

### 4. Sistem Highscore
```javascript
// Local storage untuk menyimpan skor tertinggi
function saveHighScore(score) {
    const highScore = localStorage.getItem('wordstrike-highscore') || 0;
    if (score > highScore) {
        localStorage.setItem('wordstrike-highscore', score);
    }
}
```

### 5. Multiplayer Mode
- Real-time competition
- Shared enemy pool
- Leaderboard

## 🔧 Tips Optimasi Performa

### 1. Object Pooling
```javascript
// Reuse enemy objects instead of creating new ones
const enemyPool = [];
function getEnemyFromPool() {
    return enemyPool.pop() || createNewEnemy();
}
```

### 2. Efficient DOM Manipulation
```javascript
// Batch DOM updates
function updateEnemyPositions() {
    requestAnimationFrame(() => {
        enemies.forEach(enemy => {
            enemy.element.style.transform = `translateY(${enemy.y}px)`;
        });
    });
}
```

### 3. Debounced Input
```javascript
// Debounce input untuk mengurangi pemrosesan
const debouncedInput = debounce(handleInput, 50);
```

## 🐛 Debugging Tips

1. **Console Logging**: Tambahkan `console.log()` untuk tracking game state
2. **Browser DevTools**: Gunakan untuk inspect DOM dan debug CSS
3. **Performance Tab**: Monitor frame rate dan memory usage
4. **Error Handling**: Tambahkan try-catch blocks untuk error handling

## 📱 Mobile Optimization

- Touch-friendly input
- Responsive layout
- Optimized performance untuk mobile browsers
- Virtual keyboard handling

## 🎓 Konsep Programming yang Dipelajari

1. **Game Loop**: RequestAnimationFrame untuk smooth animation
2. **Event Handling**: Keyboard input dan DOM events
3. **State Management**: Centralized game state
4. **Object-Oriented Programming**: Enemy dan game objects
5. **CSS Animations**: Keyframes dan transitions
6. **Responsive Design**: Mobile-first approach
7. **Performance Optimization**: Efficient DOM manipulation

## 📈 Roadmap Pengembangan

### Phase 1 (Current)
- [x] Basic gameplay
- [x] Enemy spawning
- [x] Input handling
- [x] Scoring system

### Phase 2
- [ ] Sound effects
- [ ] Better animations
- [ ] Power-ups
- [ ] Different enemy types

### Phase 3
- [ ] Multiplayer support
- [ ] Advanced graphics
- [ ] Mobile app version
- [ ] Backend integration

## 🤝 Kontribusi

Silakan fork repository ini dan submit pull request untuk perbaikan atau fitur baru!

## 📄 Lisensi

MIT License - Bebas digunakan untuk pembelajaran dan pengembangan.

---

**Selamat bermain dan coding! 🎮💻**` (this file) appears on your GitHub profile.
You can click the Preview link to take a look at your changes.
--->
