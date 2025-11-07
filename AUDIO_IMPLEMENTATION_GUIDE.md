# 🎵 WordStrike Audio System - Implementation Guide

**Quick Start Guide for the Audio System**

---

## 🚀 **Quick Start**

### **1. Files Added**

The audio system consists of 5 new files:

```
✅ audio-generator.js          - Procedural sound generation
✅ audio-manager.js            - Audio system management
✅ audio-ui-integration.js     - UI controls integration
✅ game-audio-integration.js   - Game event hooks
✅ audio-styles.css            - Audio UI styling
```

### **2. Files Modified**

```
✅ index.html                  - Added audio scripts and settings UI
```

---

## 📦 **What's Included**

### **Sound Effects (20+)**

All sounds are generated procedurally using Web Audio API:

| Category | Sounds |
|----------|--------|
| **Typing** | Keystroke, Word Complete, Incorrect Key |
| **Combat** | Enemy Hit, Enemy Destroy, Critical Hit |
| **Enemies** | Enemy Spawn, Boss Appear |
| **Power-Ups** | Power-up Collect |
| **UI** | Button Click, Level Up, HP Loss |
| **Combos** | Combo 5x, 10x, 15x, 20x, 25+ |

### **Background Music**

- Procedural ambient music with chord progressions
- C major → D minor → E minor → F major loop
- Adjustable volume and intensity

### **Volume Controls**

- **Master Volume** - Controls all audio
- **SFX Volume** - Sound effects only
- **Music Volume** - Background music only
- **Mute Button** - Quick silence (M key)

---

## 🎮 **How It Works**

### **Automatic Integration**

The audio system automatically hooks into game events:

```javascript
// When you type a correct key → keystroke sound plays
// When you complete a word → word complete sound plays
// When an enemy is destroyed → explosion sound plays
// When you reach 10x combo → combo sound plays
// etc.
```

**No manual code changes needed!** The system uses function hooking to integrate seamlessly.

---

## 🎛️ **Using the Audio System**

### **For Players**

1. **Open Settings** - Click "Settings" button
2. **Adjust Volume** - Use the sliders in "Pengaturan Audio" section
3. **Test Sounds** - Click test buttons to preview
4. **Mute/Unmute** - Click mute button or press M key
5. **Quick Mute** - Click 🔊 icon in top-right corner

### **For Developers**

#### **Play a Sound Effect**

```javascript
// Use the global audio helpers
window.audioHelpers.playKeystroke();
window.audioHelpers.playWordComplete();
window.audioHelpers.playEnemyDestroy();
window.audioHelpers.playLevelUp();
```

#### **Control Background Music**

```javascript
// Start music
window.audioHelpers.playGameplayMusic();

// Stop music
window.audioHelpers.stopMusic();

// Adjust music volume
window.audioHelpers.updateMusicVolume();
```

#### **Control Volume**

```javascript
// Set master volume (0.0 to 1.0)
window.audioManager.setMasterVolume(0.7);

// Set SFX volume
window.audioManager.setSFXVolume(0.8);

// Set music volume
window.audioManager.setMusicVolume(0.6);

// Mute/unmute
window.audioManager.toggleMute();
```

---

## 🔧 **Customization**

### **Adjust Sound Parameters**

Edit `audio-generator.js` to customize sounds:

```javascript
// Example: Make keystroke sound higher pitched
keystroke(volume = 0.2) {
    this.playTone(1000, 0.05, volume, 'square'); // Changed from 800 to 1000
}

// Example: Make explosions longer
enemyDestroy(volume = 0.3) {
    // Change duration from 0.3 to 0.5 seconds
    const buffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * 0.5, ...);
}
```

### **Add New Sounds**

1. Add method to `AudioGenerator` class:

```javascript
myCustomSound(volume = 0.3) {
    this.playTone(frequency, duration, volume, waveType);
}
```

2. Add to audio helpers in `audio-ui-integration.js`:

```javascript
window.audioHelpers = {
    // ... existing helpers
    playMyCustomSound: () => window.audioGenerator.myCustomSound()
};
```

3. Call it in your game code:

```javascript
window.audioHelpers.playMyCustomSound();
```

---

## 🎨 **UI Customization**

### **Change Colors**

Edit `audio-styles.css`:

```css
/* Change slider thumb color */
.volume-slider::-webkit-slider-thumb {
    background: linear-gradient(135deg, #ff00ff, #00ffff); /* Custom gradient */
}

/* Change mute button color */
.mute-button {
    border-color: rgba(255, 0, 255, 0.5); /* Custom border */
}
```

### **Change Labels**

Edit `index.html`:

```html
<!-- Change from Indonesian to English -->
<h3 class="audio-settings-title">🔊 Audio Settings</h3>

<div class="volume-label">
    <span>Master Volume</span>
    <span class="volume-value">70%</span>
</div>
```

---

## 📱 **Mobile Considerations**

### **Autoplay Policy**

Modern browsers block audio until user interaction:

```javascript
// The system automatically handles this by:
// 1. Resuming audio context on first click/touch
// 2. Showing visual feedback when audio is blocked
// 3. Gracefully degrading if audio is unavailable
```

### **Touch Controls**

- All buttons are touch-friendly (36x36px minimum)
- Sliders work with touch gestures
- Audio toggle icon is easily accessible

---

## 🐛 **Common Issues**

### **Issue: No sound playing**

**Solution:**
1. Check if muted (🔇 icon)
2. Click anywhere to resume audio context
3. Check volume sliders
4. Open browser console for errors

### **Issue: Audio lag**

**Solution:**
1. Close other tabs
2. Disable browser extensions
3. Refresh the page

### **Issue: Music not looping**

**Solution:**
1. Check music volume slider
2. Verify `playGameplayMusic()` was called
3. Check browser console

---

## 🔮 **Adding Real Audio Files**

Currently using procedural audio. To add real audio files:

### **1. Create sounds directory**

```
sounds/
├── sfx/
│   ├── keystroke.mp3
│   ├── word-complete.mp3
│   └── ...
└── music/
    ├── menu.mp3
    ├── gameplay.mp3
    └── ...
```

### **2. Update AudioManager**

The `AudioManager` class already supports real audio files:

```javascript
// Audio files are preloaded automatically
// Just add the files to the sounds/ directory
// The paths are defined in audio-manager.js
```

### **3. Switch from procedural to file-based**

In `audio-ui-integration.js`, change:

```javascript
// From:
window.audioHelpers.playKeystroke = () => window.audioGenerator.keystroke();

// To:
window.audioHelpers.playKeystroke = () => window.audioManager.playSound('keystroke');
```

---

## 📊 **Performance Tips**

### **Optimize for Low-End Devices**

```javascript
// Reduce simultaneous sounds
// In audio-manager.js, change pool size:
this.sfxPool[soundName] = this.createAudioPool(path, 2); // Reduced from 3

// Disable music on low-end devices
if (navigator.hardwareConcurrency < 4) {
    window.audioHelpers.stopMusic();
}
```

### **Reduce Audio Spam**

```javascript
// In game-audio-integration.js
// Enemy spawn sounds play 30% of the time
if (Math.random() < 0.3) {
    window.audioHelpers.playEnemySpawn();
}

// Adjust this percentage as needed
```

---

## ✅ **Testing**

### **Test Checklist**

1. **Open Settings** → Audio section visible
2. **Adjust Master Volume** → All sounds change
3. **Adjust SFX Volume** → Sound effects change
4. **Adjust Music Volume** → Music changes
5. **Click Mute** → All audio stops
6. **Press M key** → Toggles mute
7. **Click Test Buttons** → Sounds play
8. **Play Game** → Sounds trigger on events
9. **Refresh Page** → Settings persist
10. **Test on Mobile** → Touch controls work

---

## 🎉 **Summary**

The audio system is **fully integrated and ready to use**!

**Key Features:**
- ✅ Automatic game event integration
- ✅ Full volume controls
- ✅ Procedural sound generation
- ✅ Background music
- ✅ Mobile-friendly
- ✅ localStorage persistence
- ✅ Performance optimized

**No additional setup required!** Just open the game and enjoy the sounds.

---

## 📚 **Additional Resources**

- **Full Documentation**: `AUDIO_SYSTEM_DOCUMENTATION.md`
- **API Reference**: See documentation for complete API
- **Web Audio API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

---

**Happy Gaming! 🎮🔊**

