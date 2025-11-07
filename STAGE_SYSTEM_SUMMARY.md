# 🎮 WordStrike v2.1 - Stage System Quick Reference

**Version**: 2.1.0  
**Date**: 2025-11-07

---

## 📊 **What's New?**

### 1. Performance Tracking
- ⚡ **WPM Counter** - Real-time typing speed
- 🎯 **Accuracy Meter** - Keystroke precision
- 📈 **Live Updates** - Continuous feedback

### 2. Stage-Based Progression
- 🎯 **Fixed Goals** - Complete X words per stage
- 📊 **Progress Bar** - Visual completion indicator
- 🎉 **Stage Completion** - Performance review popup

### 3. Performance Statistics
- 📝 **End-of-Stage Stats** - Comprehensive review
- 🏆 **Performance Metrics** - WPM, accuracy, combo, score
- ⏱️ **Time Tracking** - Stage completion time

---

## 🎯 **Stage Progression Table**

| Stage | Words Required | Cumulative Words | Estimated Time* |
|-------|----------------|------------------|-----------------|
| 1     | 10             | 10               | 10-15s          |
| 2     | 15             | 25               | 15-20s          |
| 3     | 20             | 45               | 20-25s          |
| 4     | 25             | 70               | 25-30s          |
| 5     | 30             | 100              | 30-35s          |
| 6     | 35             | 135              | 35-40s          |
| 7     | 40             | 175              | 40-45s          |
| 8     | 45             | 220              | 45-50s          |
| 9     | 50             | 270              | 50-55s          |
| 10    | 55             | 325              | 55-60s          |

*Based on 60 WPM average

**Formula**: `Words Required = 10 + (Stage - 1) × 5`

---

## 📊 **Performance Metrics**

### WPM (Words Per Minute)

| Rating | WPM Range | Color | Description |
|--------|-----------|-------|-------------|
| ⭐⭐⭐ | 60+       | 🟢 Green | Excellent - Professional level |
| ⭐⭐   | 40-59     | 🟡 Yellow | Good - Above average |
| ⭐     | 0-39      | 🔵 Cyan | Learning - Keep practicing |

### Accuracy

| Rating | Accuracy | Color | Description |
|--------|----------|-------|-------------|
| ⭐⭐⭐ | 95-100%  | 🟢 Green | Perfect - Minimal errors |
| ⭐⭐   | 85-94%   | 🟡 Yellow | Great - Few errors |
| ⭐     | 70-84%   | 🟠 Orange | Good - Some errors |
| ❌     | 0-69%    | 🔴 Red | Needs work - Many errors |

---

## 🎨 **UI Layout**

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌──────────┐     ┌────────────────────────┐          │
│  │   WPM    │     │  Tahap 1: 5/10 kata   │          │
│  │    45    │     └────────────────────────┘          │
│  └──────────┘              ▓▓▓▓▓░░░░░                 │
│  ┌──────────┐         (Progress Bar)                  │
│  │ Akurasi  │                                          │
│  │   92%    │                                          │
│  └──────────┘                                          │
│  ┌──────────┐                                          │
│  │  Tahap   │         [Game Area]                     │
│  │    1     │                                          │
│  └──────────┘                                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🎉 **Performance Popup Layout**

```
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║         🎉 Tahap 1 Selesai! 🎉                       ║
║                                                       ║
╠═══════════════════════════════════════════════════════╣
║                                                       ║
║  ⚡ WPM:                                    45        ║
║  🎯 Akurasi:                               92%       ║
║  📝 Kata Diketik:                          10        ║
║  🔥 Kombo Tertinggi:                       8x        ║
║  💯 Skor:                                  1,250     ║
║  ⏱️ Waktu:                                 13.5s     ║
║                                                       ║
╠═══════════════════════════════════════════════════════╣
║                                                       ║
║         [ Lanjut ke Tahap 2 ➜ ]                      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
```

---

## 🎮 **Gameplay Flow**

### Starting a Stage
1. Stage number and word count displayed
2. Progress bar shows 0% completion
3. WPM and Accuracy start at 0 and 100%
4. Timer begins on first keystroke

### During a Stage
1. Type words to destroy enemies
2. Each word completion:
   - Updates progress bar
   - Recalculates WPM
   - Updates accuracy
   - Increments word count
3. Progress bar fills gradually
4. Stats update in real-time

### Completing a Stage
1. Final word typed
2. Game pauses automatically
3. Performance popup appears
4. Review your stats
5. Click "Lanjut" to continue
6. Next stage begins with more words

---

## 📈 **Tracking Your Progress**

### What Gets Tracked?

**Per Stage:**
- Words typed in this stage
- WPM for this stage
- Score earned in this stage
- Highest combo in this stage
- Time taken for this stage

**Overall Game:**
- Total words typed
- Average WPM across all stages
- Overall accuracy percentage
- Total score
- Stages completed
- Highest combo ever

---

## 🎯 **Tips for Better Performance**

### Improve WPM
1. ✅ Focus on rhythm, not speed
2. ✅ Type in bursts during combos
3. ✅ Use power-ups strategically
4. ✅ Practice common Indonesian words
5. ✅ Maintain consistent typing pace

### Improve Accuracy
1. ✅ Look at the word, not keyboard
2. ✅ Take time to type correctly
3. ✅ Don't rush on difficult words
4. ✅ Use backspace sparingly
5. ✅ Focus on one enemy at a time

### Complete Stages Faster
1. ✅ Prioritize closest enemies
2. ✅ Build and maintain combos
3. ✅ Use slow-motion power-ups
4. ✅ Target easy words first
5. ✅ Stay calm under pressure

---

## 🏆 **Achievement Targets**

### Beginner Goals
- ⭐ Complete Stage 1
- ⭐ Reach 30 WPM
- ⭐ Achieve 80% accuracy
- ⭐ Get 5x combo

### Intermediate Goals
- ⭐⭐ Complete Stage 5
- ⭐⭐ Reach 45 WPM
- ⭐⭐ Achieve 90% accuracy
- ⭐⭐ Get 10x combo

### Advanced Goals
- ⭐⭐⭐ Complete Stage 10
- ⭐⭐⭐ Reach 60+ WPM
- ⭐⭐⭐ Achieve 95%+ accuracy
- ⭐⭐⭐ Get 20x+ combo

### Master Goals
- 🏆 Complete Stage 15+
- 🏆 Maintain 70+ WPM
- 🏆 Maintain 98%+ accuracy
- 🏆 Get 30x+ combo

---

## 🔄 **How Stages Work with Levels**

### Dual Progression System

**Stages** (New):
- Based on word count
- Fixed goals per stage
- Performance review after each
- Resets on game over

**Levels** (Existing):
- Based on score points
- Increases difficulty
- Unlocks new enemies
- Continues throughout game

**Example:**
```
Stage 1 (10 words) → Level 1-2
Stage 2 (15 words) → Level 2-3
Stage 3 (20 words) → Level 3-5
Stage 4 (25 words) → Level 5-7
```

Both systems work together:
- **Stages** provide structure and goals
- **Levels** increase difficulty and variety

---

## 🎨 **Visual Indicators**

### Progress Bar Colors
- **Empty**: Dark gray with cyan border
- **Filling**: Cyan to green gradient
- **Complete**: Full green with glow

### Stat Card Colors
- **WPM**: Dynamic (cyan/yellow/green)
- **Accuracy**: Dynamic (red/orange/yellow/green)
- **Stage**: Cyan glow

### Popup Colors
- **Header**: Gold with orange glow
- **WPM**: Green highlight
- **Accuracy**: Cyan highlight
- **Combo**: Orange highlight
- **Score**: Gold highlight

---

## 📱 **Mobile Optimization**

### Responsive Adjustments
- Smaller stat cards (100px width)
- Narrower progress bar (90% width)
- Compact popup (90% width)
- Reduced font sizes
- Touch-friendly buttons

### Performance
- Smooth 60 FPS animations
- Optimized for mobile devices
- Minimal battery impact
- Fast popup rendering

---

## 🚀 **Quick Start Guide**

1. **Start Game** → Performance tracker appears
2. **Type Words** → WPM and accuracy update
3. **Watch Progress** → Bar fills as you type
4. **Complete Stage** → Review your stats
5. **Continue** → Next stage begins
6. **Repeat** → Keep improving!

---

## 📊 **Example Session**

```
Stage 1: 10 words
├─ WPM: 42
├─ Accuracy: 88%
├─ Time: 14.2s
└─ Score: 1,150

Stage 2: 15 words
├─ WPM: 48
├─ Accuracy: 91%
├─ Time: 18.8s
└─ Score: 1,850

Stage 3: 20 words
├─ WPM: 51
├─ Accuracy: 94%
├─ Time: 23.5s
└─ Score: 2,600

Total Session:
├─ Stages Completed: 3
├─ Total Words: 45
├─ Average WPM: 47
├─ Overall Accuracy: 91%
└─ Total Score: 5,600
```

---

## ✅ **Feature Checklist**

- [x] Real-time WPM tracking
- [x] Keystroke accuracy measurement
- [x] Stage-based progression (10, 15, 20, 25... words)
- [x] Visual progress bar
- [x] Performance statistics popup
- [x] Indonesian language labels
- [x] Color-coded performance indicators
- [x] Game over stats integration
- [x] Responsive design
- [x] Smooth animations

---

## 🎉 **Summary**

**WordStrike v2.1** adds:

✅ **Performance Tracking** - Know your WPM and accuracy  
✅ **Stage System** - Clear goals and progression  
✅ **Statistics Popup** - Detailed performance review  
✅ **Visual Indicators** - Beautiful, informative UI  
✅ **Indonesian Labels** - Fully localized  

**Play smarter, type faster, track your progress!** 🚀⚡

---

**WordStrike v2.1** - Structured Typing Practice with Performance Metrics! 📊🎮

