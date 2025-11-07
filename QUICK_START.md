# WordStrike - Quick Start Guide

## 🚀 Getting Started

Welcome to **WordStrike v2.0.0** - the ultimate immersive typing shooter experience!

---

## 📋 Prerequisites

### Browser Requirements
- **Chrome**: Version 60 or higher (Recommended)
- **Firefox**: Version 55 or higher
- **Safari**: Version 12 or higher
- **Edge**: Version 79 or higher

### System Requirements
- **Minimum**: 2GB RAM, Dual-core processor
- **Recommended**: 4GB RAM, Quad-core processor
- **Display**: 1280x720 or higher resolution

---

## 🎮 How to Play

### 1. Launch the Game

#### Option A: Local File
```bash
# Simply open index.html in your browser
# Double-click index.html or right-click → Open with → Browser
```

#### Option B: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Then open: http://localhost:8000
```

#### Option C: Live Server (VS Code)
```bash
# Install Live Server extension
# Right-click index.html → Open with Live Server
```

### 2. Start Playing
1. Click **"Start Game"** on the main menu
2. Type the words that appear on enemies
3. Destroy enemies before they reach the bottom
4. Build combos for bonus points
5. Survive as long as possible!

---

## 🎯 New Features to Try

### Visual Effects

#### 1. Screen Shake
- **How to trigger**: Destroy any enemy
- **What to look for**: Camera shakes briefly
- **Intensity varies**: Bigger enemies = bigger shake

#### 2. Dynamic Background
- **Always active**: Animated starfield
- **What to look for**: Stars move faster as you level up
- **Effect**: Creates sense of speed and progression

#### 3. Damage Numbers
- **How to trigger**: Hit or destroy enemies
- **What to look for**: Floating numbers appear
- **Colors**: 
  - Red = Damage taken
  - Green = Score gained
  - Gold = Combo bonus

#### 4. Hit Markers
- **How to trigger**: Successfully hit an enemy
- **What to look for**: Cross-hair marker appears
- **Critical hits**: Larger, gold-colored markers

#### 5. Typing Indicators
- **How to trigger**: Start typing a word
- **What to look for**: Progress bar above enemy
- **Updates**: Real-time as you type

### Audio Effects

#### 1. Typing Sounds
- **Trigger**: Press any key
- **Sound**: High-pitched beep
- **Feedback**: Confirms each keystroke

#### 2. Hit Sounds
- **Trigger**: Complete a word
- **Sound**: Impact sound
- **Feedback**: Confirms successful hit

#### 3. Combo Sounds
- **Trigger**: Reach combo milestones (5x, 10x, etc.)
- **Sound**: Rising tone
- **Feedback**: Celebrates your combo

#### 4. Explosion Sounds
- **Trigger**: Enemy destruction
- **Sound**: Explosion effect
- **Feedback**: Satisfying destruction

#### 5. Background Music
- **Starts**: When you click "Start Game"
- **Type**: Ambient drone
- **Control**: Use mute button (🔊) to toggle

### Gameplay Features

#### 1. Combo Multiplier Display
- **Trigger**: Every 5 combo hits
- **What to look for**: Large "5x COMBO!" text in center
- **Duration**: 500ms
- **Effect**: Glowing gold text

#### 2. Boss Encounters
- **Trigger**: Every 5 levels (Level 5, 10, 15...)
- **Warning**: "BOSS INCOMING!" message
- **Effects**: 
  - Screen shake
  - Vignette effect
  - Warning sounds
- **Health Bar**: Red bar at top of screen

#### 3. Power-up Visual Effects

**Shield Power-up**
- **Trigger**: Destroy special enemy (⭐), get shield
- **Visual**: Blue pulsing overlay
- **Duration**: 30 seconds
- **Effect**: Immune to damage

**Slow Motion Power-up**
- **Trigger**: Destroy special enemy (⭐), get slow-mo
- **Visual**: Purple pulsing overlay
- **Duration**: 18 seconds
- **Effect**: Enemies move 50% slower

**Health Restoration**
- **Trigger**: Destroy special enemy (⭐), get heal
- **Visual**: Green flash
- **Effect**: Restore 25-50 HP

### Camera Effects

#### 1. Zoom on Level Up
- **Trigger**: Reach new level
- **Effect**: Screen zooms in slightly (1.15x)
- **Duration**: 500ms
- **Feedback**: Celebrates progression

#### 2. Vignette Effect
- **Trigger**: Boss encounters, intense moments
- **Effect**: Screen edges darken
- **Duration**: 1-2 seconds
- **Purpose**: Creates tension

#### 3. Screen Flash
- **Triggers**: 
  - Level up (green flash)
  - Damage (red flash)
  - Special events (white flash)
- **Duration**: 100-200ms
- **Effect**: Quick visual feedback

---

## 🎛️ Controls

### Keyboard
- **Type**: Any letter keys to target and destroy enemies
- **ESC**: Pause/Resume game
- **Space**: Resume when paused

### Mouse
- **Click**: Navigate menus
- **Mute Button**: Toggle sound on/off
- **Pause Button**: Pause the game

---

## ⚙️ Settings

### Audio Settings
1. Click **"Settings"** from main menu
2. Adjust **Master Volume** slider
3. Changes apply immediately

### Difficulty Settings
1. Click **"Settings"** from main menu
2. Select difficulty:
   - **Easy**: Slower enemies, more time
   - **Normal**: Balanced gameplay (default)
   - **Hard**: Faster enemies, less time
   - **Nightmare**: Extreme challenge

### Performance Settings
1. Click **"Settings"** from main menu
2. Toggle **Particle Effects** on/off
3. Enable **Performance Mode** for low-end devices

---

## 🎯 Tips for Best Experience

### Visual Effects
1. **Full Screen**: Press F11 for immersive experience
2. **Dark Room**: Play in dim lighting for better glow effects
3. **High Refresh Rate**: Use 60Hz+ monitor for smooth animations

### Audio
1. **Headphones**: Use headphones for best audio experience
2. **Volume**: Set to comfortable level (default 70%)
3. **Click to Enable**: Click page if audio doesn't start

### Performance
1. **Close Other Tabs**: Free up browser resources
2. **Update Browser**: Use latest version for best performance
3. **Hardware Acceleration**: Enable in browser settings

---

## 🐛 Troubleshooting

### No Sound?
**Solution 1**: Click anywhere on the page to enable audio
**Solution 2**: Check browser audio permissions
**Solution 3**: Unmute the game (🔊 button)
**Solution 4**: Check system volume

### Low FPS?
**Solution 1**: Enable Performance Mode in settings
**Solution 2**: Disable Particle Effects
**Solution 3**: Close other browser tabs
**Solution 4**: Update graphics drivers

### Visual Glitches?
**Solution 1**: Refresh the page (F5)
**Solution 2**: Clear browser cache
**Solution 3**: Try different browser
**Solution 4**: Update browser to latest version

### Effects Not Working?
**Solution 1**: Check browser compatibility
**Solution 2**: Enable JavaScript
**Solution 3**: Disable browser extensions
**Solution 4**: Check console for errors (F12)

---

## 📊 Testing Checklist

Use this checklist to test all new features:

### Visual Effects
- [ ] Screen shake on enemy destruction
- [ ] Dynamic background stars moving
- [ ] Damage numbers appearing
- [ ] Hit markers on successful hits
- [ ] Typing indicators above enemies
- [ ] Enemy spawn animations
- [ ] Enemy death animations

### Audio Effects
- [ ] Typing sounds on keypress
- [ ] Hit sounds on enemy destruction
- [ ] Combo sounds at milestones
- [ ] Explosion sounds
- [ ] Power-up sounds
- [ ] Warning sounds for boss
- [ ] Background music playing

### Gameplay Features
- [ ] Combo multiplier display
- [ ] Boss warning at level 5
- [ ] Boss health bar appearing
- [ ] Shield power-up visual
- [ ] Slow motion power-up visual
- [ ] Health restoration flash

### Camera Effects
- [ ] Zoom on level up
- [ ] Vignette on boss encounter
- [ ] Green flash on level up
- [ ] Screen flash effects

---

## 🎮 Recommended Play Session

### First Time Players
1. **Tutorial**: Read "How to Play" in-game
2. **Practice**: Play on Easy difficulty
3. **Explore**: Try to trigger all effects
4. **Challenge**: Increase difficulty

### Testing New Features
1. **Start Game**: Begin on Normal difficulty
2. **Build Combo**: Get to 5x combo to see display
3. **Reach Level 5**: Trigger boss encounter
4. **Find Special Enemy**: Get power-up effects
5. **Level Up**: See zoom and flash effects

---

## 📝 Feedback

### What to Look For
- Smooth animations (60 FPS)
- Clear audio feedback
- Responsive controls
- Satisfying visual effects
- Balanced difficulty

### Report Issues
If you encounter any issues:
1. Note the browser and version
2. Describe the issue
3. List steps to reproduce
4. Check browser console (F12)

---

## 🎉 Have Fun!

WordStrike is designed to be:
- **Engaging**: Every action has feedback
- **Challenging**: Progressive difficulty
- **Rewarding**: Satisfying effects
- **Polished**: Professional quality

**Enjoy the ultimate typing shooter experience!** 🎮✨

---

## 📚 Additional Resources

- **Full Documentation**: See `IMMERSIVE_FEATURES.md`
- **Changelog**: See `CHANGELOG_V2.md`
- **Original README**: See `README.md`

---

**WordStrike v2.0.0** - Type Fast, Destroy Enemies, Feel Awesome! 💥

