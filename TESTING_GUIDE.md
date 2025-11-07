# 🧪 WordStrike v2.1.1 - Testing Guide

**Version**: 2.1.1  
**Date**: 2025-11-07  
**Purpose**: Verify UI optimizations and performance tracking features

---

## 🎯 **Quick Test Checklist**

### ✅ **Visual Positioning Tests**

1. **Stats Container Position**
   - [ ] Stats appear in **top-right corner** (not top-left)
   - [ ] Minimum 20px spacing from screen edges
   - [ ] No overlap with score/level displays
   - [ ] No overlap with HP bar

2. **Progress Bar Position**
   - [ ] Progress bar at **top-center**
   - [ ] Positioned at ~65px from top (below level indicator)
   - [ ] No overlap with other UI elements
   - [ ] Centered horizontally

3. **Toggle Button**
   - [ ] Toggle button visible in top-right corner
   - [ ] 📊 icon displayed
   - [ ] Tooltip shows on hover: "Toggle Performance Stats (T)"
   - [ ] Button responds to clicks

---

### ✅ **Size and Appearance Tests**

1. **Stat Cards**
   - [ ] Cards are **smaller** than before (~85px width)
   - [ ] Borders are **1px** (sleek, not thick)
   - [ ] Glow effects are **subtle** (not intense)
   - [ ] Text is **readable** at smaller size

2. **Progress Bar**
   - [ ] Bar is **350px wide** (not 400px)
   - [ ] Height is **16px** (not 20px)
   - [ ] Gradient fill animates smoothly
   - [ ] Label text is clear

3. **Visual Polish**
   - [ ] Backdrop blur effect visible (5px)
   - [ ] Animations are **slower** (calmer, 5s)
   - [ ] Colors match game theme (cyan/green)
   - [ ] Professional appearance

---

### ✅ **Auto-Fade Tests**

1. **Fade Activation**
   - [ ] UI starts at **100% opacity**
   - [ ] After **3 seconds** of no interaction, fades to **50%**
   - [ ] Fade transition is **smooth** (0.3s ease)

2. **Opacity Restore**
   - [ ] Hovering over stats restores **100% opacity**
   - [ ] Typing a word restores **100% opacity**
   - [ ] Completing a word restores **100% opacity**
   - [ ] Moving mouse away restarts fade timer

3. **Fade Timer Reset**
   - [ ] Each interaction resets the 3-second timer
   - [ ] Timer restarts after mouse leaves
   - [ ] No fade during active typing

---

### ✅ **Toggle Functionality Tests**

1. **Click Toggle**
   - [ ] Click 📊 button cycles modes
   - [ ] **1st click**: Expanded → Collapsed
   - [ ] **2nd click**: Collapsed → Hidden
   - [ ] **3rd click**: Hidden → Expanded
   - [ ] Button icon changes state

2. **Keyboard Shortcut**
   - [ ] Press **T key** (not in input field)
   - [ ] Cycles through modes same as clicking
   - [ ] Works during gameplay
   - [ ] Doesn't interfere with typing

3. **Display Modes**

   **Expanded Mode:**
   - [ ] Full stat cards with labels
   - [ ] 85px width cards
   - [ ] All information visible
   - [ ] Auto-fade active

   **Collapsed Mode:**
   - [ ] Minimal stat cards (60px width)
   - [ ] **No labels** (values only)
   - [ ] Compact display
   - [ ] Auto-fade active

   **Hidden Mode:**
   - [ ] All stats **completely hidden**
   - [ ] Progress bar **hidden**
   - [ ] Only toggle button visible
   - [ ] No auto-fade (already hidden)

---

### ✅ **Persistence Tests**

1. **localStorage Save**
   - [ ] Change to Collapsed mode
   - [ ] Refresh page (F5)
   - [ ] Mode is still **Collapsed** after reload
   - [ ] Preference persisted

2. **localStorage Load**
   - [ ] Change to Hidden mode
   - [ ] Close and reopen browser tab
   - [ ] Mode is still **Hidden**
   - [ ] Works across sessions

3. **Mode Memory**
   - [ ] Set to Expanded mode
   - [ ] Play a game, game over
   - [ ] Start new game
   - [ ] Mode is still **Expanded**

---

### ✅ **Performance Optimization Tests**

1. **Debounced WPM Updates**
   - [ ] Type multiple words quickly
   - [ ] WPM updates **after 500ms delay** (not instantly)
   - [ ] Smooth, not jittery
   - [ ] Accurate final value

2. **Throttled Accuracy Updates**
   - [ ] Type rapidly
   - [ ] Accuracy updates **every 200ms** (not every keystroke)
   - [ ] No lag or stuttering
   - [ ] Accurate percentage

3. **Animation Performance**
   - [ ] Game maintains **60 FPS** during gameplay
   - [ ] Animations are **smooth**
   - [ ] No frame drops
   - [ ] GPU-accelerated (check DevTools)

---

### ✅ **Tooltip Tests**

1. **WPM Tooltip**
   - [ ] Hover over WPM stat card
   - [ ] Tooltip appears: "WPM: Words Per Minute - Kecepatan mengetik Anda"
   - [ ] Dark background, cyan border
   - [ ] Readable text

2. **Accuracy Tooltip**
   - [ ] Hover over Accuracy stat card
   - [ ] Tooltip appears: "Akurasi: Persentase ketepatan ketikan"
   - [ ] Positioned correctly
   - [ ] Fades in smoothly

3. **Stage Tooltip**
   - [ ] Hover over Stage stat card
   - [ ] Tooltip appears: "Tahap: Level permainan saat ini"
   - [ ] No overlap with other elements
   - [ ] Disappears on mouse leave

---

### ✅ **Responsive Design Tests**

1. **Desktop (>768px)**
   - [ ] Stats: 85px width
   - [ ] Progress bar: 350px width
   - [ ] Toggle button: 36x36px
   - [ ] All elements properly sized

2. **Mobile (≤768px)**
   - [ ] Stats: 70px width (smaller)
   - [ ] Progress bar: 90% width
   - [ ] Toggle button: 32x32px
   - [ ] Font sizes reduced
   - [ ] Touch-friendly buttons

3. **Resize Test**
   - [ ] Resize browser window
   - [ ] UI adapts smoothly
   - [ ] No layout breaks
   - [ ] Responsive at all sizes

---

### ✅ **Gameplay Integration Tests**

1. **No Overlap with Enemies**
   - [ ] Enemies spawn in top 30% of screen
   - [ ] Stats don't block enemy visibility
   - [ ] Progress bar doesn't interfere
   - [ ] Clear sightlines

2. **No Overlap with HUD**
   - [ ] Score display visible (top-left)
   - [ ] Level indicator visible
   - [ ] HP bar visible (bottom)
   - [ ] Combo multiplier visible (center)

3. **Stage Completion**
   - [ ] Complete 10 words (Stage 1)
   - [ ] Performance popup appears
   - [ ] Stats are accurate
   - [ ] "Lanjut ke Tahap 2" button works
   - [ ] Stage 2 begins (15 words required)

4. **Game Over**
   - [ ] Lose all HP
   - [ ] Game over screen shows
   - [ ] Final WPM displayed
   - [ ] Final Accuracy displayed
   - [ ] Stats are correct

---

### ✅ **Special Scenarios**

1. **Boss Battle Opacity**
   - [ ] Reach Stage 5 (boss appears)
   - [ ] Stats reduce to **30% opacity**
   - [ ] Progress bar reduces to **30% opacity**
   - [ ] Less distracting during boss fight

2. **Low HP Opacity**
   - [ ] Let HP drop below 30%
   - [ ] Stats reduce to **30% opacity**
   - [ ] Allows focus on survival
   - [ ] Restores when HP increases

3. **Pause/Resume**
   - [ ] Pause game (Spacebar or button)
   - [ ] Stats remain visible
   - [ ] Resume game
   - [ ] Stats continue updating
   - [ ] No issues

---

## 🎮 **Full Gameplay Test Scenario**

### Test Flow:

1. **Start Game**
   - Open WordStrike in browser
   - Click "Start Game"
   - Verify stats appear in **top-right**
   - Verify progress bar at **top-center**

2. **Play Stage 1 (10 words)**
   - Type words to destroy enemies
   - Watch WPM update (debounced 500ms)
   - Watch Accuracy update (throttled 200ms)
   - Watch progress bar fill
   - Verify auto-fade after 3 seconds

3. **Test Toggle**
   - Press **T key**
   - Verify mode changes to Collapsed
   - Press **T key** again
   - Verify mode changes to Hidden
   - Press **T key** again
   - Verify mode changes to Expanded

4. **Complete Stage 1**
   - Type 10th word
   - Performance popup appears
   - Review stats (WPM, Accuracy, etc.)
   - Click "Lanjut ke Tahap 2"
   - Stage 2 begins (15 words)

5. **Test Persistence**
   - Set mode to Collapsed
   - Refresh page (F5)
   - Start new game
   - Verify mode is still Collapsed

6. **Test Tooltips**
   - Hover over each stat card
   - Verify tooltips appear
   - Verify Indonesian text
   - Verify readable

7. **Test Responsive**
   - Resize browser window
   - Verify UI adapts
   - Test on mobile device (if available)
   - Verify touch controls work

8. **Game Over**
   - Let HP reach 0
   - Game over screen appears
   - Verify final stats displayed
   - Verify WPM and Accuracy correct

---

## 🐛 **Known Issues to Check**

### Potential Issues:

1. **Toggle Button Overlap**
   - [ ] Check if toggle button overlaps with stats
   - [ ] Verify z-index is correct
   - [ ] Ensure clickable

2. **localStorage Errors**
   - [ ] Check browser console for errors
   - [ ] Verify localStorage is enabled
   - [ ] Test in incognito mode

3. **Animation Performance**
   - [ ] Monitor FPS in DevTools
   - [ ] Check for frame drops
   - [ ] Verify GPU acceleration

4. **Mobile Touch**
   - [ ] Test toggle button on mobile
   - [ ] Verify touch targets are large enough
   - [ ] Check responsive breakpoints

---

## 📊 **Performance Benchmarks**

### Expected Results:

| Metric | Target | Pass/Fail |
|--------|--------|-----------|
| **FPS** | 60 FPS | [ ] |
| **DOM Updates** | <30/second | [ ] |
| **Auto-Fade Delay** | 3 seconds | [ ] |
| **Debounce Delay** | 500ms | [ ] |
| **Throttle Delay** | 200ms | [ ] |
| **Opacity Transition** | 0.3s | [ ] |
| **Toggle Response** | <100ms | [ ] |
| **localStorage Save** | <50ms | [ ] |

---

## ✅ **Final Verification**

### All Features Working:

- [ ] **Repositioning**: Stats in top-right, progress at top-center
- [ ] **Sizing**: 25-30% smaller, sleeker appearance
- [ ] **Auto-Fade**: Fades to 50% after 3 seconds
- [ ] **Toggle**: Three modes (expanded/collapsed/hidden)
- [ ] **Keyboard**: T key cycles modes
- [ ] **Persistence**: localStorage saves preferences
- [ ] **Performance**: Debounced/throttled updates
- [ ] **Tooltips**: Helpful explanations on hover
- [ ] **Responsive**: Works on mobile and desktop
- [ ] **Integration**: No overlap, no interference

### No Regressions:

- [ ] **WPM Tracking**: Still accurate
- [ ] **Accuracy Tracking**: Still precise
- [ ] **Stage System**: Still functional
- [ ] **Performance Popup**: Still appears
- [ ] **Game Over Stats**: Still displayed
- [ ] **Existing Features**: All still working

---

## 🎉 **Test Complete!**

If all checkboxes are marked ✅, the UI optimization is **successful**!

**WordStrike v2.1.1** - Optimized, Polished, and Ready! 🚀✨

---

## 📝 **Bug Report Template**

If you find issues, report using this format:

```
**Issue**: [Brief description]
**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected**: [What should happen]
**Actual**: [What actually happens]
**Browser**: [Chrome/Firefox/Safari/Edge]
**Device**: [Desktop/Mobile]
**Screenshot**: [If applicable]
```

---

**Happy Testing!** 🧪🎮

