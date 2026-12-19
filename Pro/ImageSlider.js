// ============================================
// IMAGE SLIDER - COMPREHENSIVE IMPLEMENTATION
// ============================================

/*
🎠 IMAGE SLIDER OVERVIEW
An interactive image carousel that cycles through images automatically
or manually, with support for keyboard navigation, touch gestures, and
visual indicators.

📚 KEY CONCEPTS DEMONSTRATED:
• CSS Transform (translateX) for sliding
• setInterval/clearInterval for auto-play
• Event Listeners (click, keyboard, touch, hover)
• Modulo operator (%) for circular navigation
• DOM Manipulation (classList, style)
• Array/NodeList manipulation
• Responsive design considerations
• User interaction handling
*/

console.log("🎠 Image Slider Initialized!");
console.log("=" .repeat(50));

// ============================================
// GLOBAL VARIABLES & DOM ELEMENTS
// ============================================

// Get all slides (NodeList)
const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');
const slider = document.querySelector('.slider');

// Get navigation buttons
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Get control buttons
const playPauseBtn = document.getElementById('playPauseBtn');
const playPauseIcon = document.getElementById('playPauseIcon');
const playPauseText = document.getElementById('playPauseText');
const speedRange = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');

// Get info displays
const currentSlideNum = document.getElementById('currentSlideNum');
const totalSlides = document.getElementById('totalSlides');
const indicatorsContainer = document.getElementById('indicators');

// Slider state
let currentIndex = 0;
let slideInterval = null;
let isPlaying = true;
let autoPlaySpeed = 3000; // Default 3 seconds
let touchStartX = 0;
let touchEndX = 0;

// Performance tracking
let totalTransitions = 0;
let startTime = Date.now();

console.log(`📊 Found ${slides.length} slides`);
console.log(`⚙️ Initial speed: ${autoPlaySpeed}ms`);

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', initializeSlider);

function initializeSlider() {
    console.log("\n🚀 Initializing slider...");
    
    // Set total slides count
    if (totalSlides) {
        totalSlides.textContent = slides.length;
    }
    
    // Create indicator dots
    createIndicators();
    
    // Start auto-play
    startAutoPlay();
    
    // Add event listeners
    setupEventListeners();
    
    // Update initial display
    updateSlideDisplay();
    
    // Setup interactive calculator
    setupCalculator();
    
    console.log("✅ Slider initialized successfully!");
    console.log("🎯 Auto-play started");
    console.log("💡 Use arrow keys, click buttons, or swipe to navigate");
}

// ============================================
// CREATE INDICATOR DOTS
// ============================================

function createIndicators() {
    console.log("\n🎯 Creating indicator dots...");
    
    if (!indicatorsContainer) return;
    
    indicatorsContainer.innerHTML = '';
    
    slides.forEach((slide, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        
        if (index === 0) {
            indicator.classList.add('active');
        }
        
        // Add click event to each indicator
        indicator.addEventListener('click', () => {
            console.log(`🎯 Indicator ${index + 1} clicked`);
            goToSlide(index);
        });
        
        indicatorsContainer.appendChild(indicator);
        console.log(`   ✓ Created indicator ${index + 1}`);
    });
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

function setupEventListeners() {
    console.log("\n🎧 Setting up event listeners...");
    
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            console.log("◀️ Previous button clicked");
            showPrevSlide();
            resetAutoPlay();
        });
        console.log("   ✓ Previous button listener added");
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            console.log("▶️ Next button clicked");
            showNextSlide();
            resetAutoPlay();
        });
        console.log("   ✓ Next button listener added");
    }
    
    // Play/Pause button
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', toggleAutoPlay);
        console.log("   ✓ Play/Pause button listener added");
    }
    
    // Speed control
    if (speedRange) {
        speedRange.addEventListener('input', (e) => {
            autoPlaySpeed = parseInt(e.target.value);
            speedValue.textContent = autoPlaySpeed;
            console.log(`⚡ Speed changed to: ${autoPlaySpeed}ms`);
            
            // Update live math display with new speed
            updateLiveMathDisplay();
            
            // Restart auto-play with new speed
            if (isPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        });
        console.log("   ✓ Speed control listener added");
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
    console.log("   ✓ Keyboard listener added");
    
    // Touch events for swipe
    if (slider) {
        slider.addEventListener('touchstart', handleTouchStart, { passive: true });
        slider.addEventListener('touchend', handleTouchEnd, { passive: true });
        console.log("   ✓ Touch listeners added");
        
        // Pause on hover
        slider.addEventListener('mouseenter', () => {
            console.log("🖱️ Mouse entered - Pausing auto-play");
            if (isPlaying) {
                stopAutoPlay();
                slider.classList.add('paused');
            }
        });
        
        slider.addEventListener('mouseleave', () => {
            console.log("🖱️ Mouse left - Resuming auto-play");
            if (isPlaying) {
                startAutoPlay();
                slider.classList.remove('paused');
            }
        });
        console.log("   ✓ Hover listeners added");
    }
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function showNextSlide() {
    console.log("\n▶️ NEXT SLIDE");
    console.log(`   Current index: ${currentIndex}`);
    
    // Calculate next index using modulo for circular navigation
    currentIndex = (currentIndex + 1) % slides.length;
    
    console.log(`   New index: ${currentIndex}`);
    console.log(`   Formula: (${currentIndex - 1} + 1) % ${slides.length} = ${currentIndex}`);
    
    updateSlideDisplay();
}

function showPrevSlide() {
    console.log("\n◀️ PREVIOUS SLIDE");
    console.log(`   Current index: ${currentIndex}`);
    
    // Calculate previous index, add slides.length to handle negative
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    
    console.log(`   New index: ${currentIndex}`);
    console.log(`   Formula: (${currentIndex + 1} - 1 + ${slides.length}) % ${slides.length} = ${currentIndex}`);
    
    updateSlideDisplay();
}

function goToSlide(index) {
    console.log(`\n🎯 GO TO SLIDE ${index + 1}`);
    console.log(`   From index ${currentIndex} to ${index}`);
    
    currentIndex = index;
    updateSlideDisplay();
    resetAutoPlay();
}

// ============================================
// UPDATE SLIDE DISPLAY
// ============================================

function updateSlideDisplay() {
    console.log("\n🔄 Updating slide display...");
    
    // Calculate transform value
    const offset = -100 * currentIndex;
    console.log(`   Transform: translateX(${offset}%)`);
    console.log(`   Calculation: -100% × ${currentIndex} = ${offset}%`);
    
    // Apply transform to slides container
    if (slidesContainer) {
        slidesContainer.style.transform = `translateX(${offset}%)`;
    }
    
    // Update active class on slides
    slides.forEach((slide, index) => {
        if (index === currentIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    
    // Update indicators
    updateIndicators();
    
    // Update slide number display
    if (currentSlideNum) {
        currentSlideNum.textContent = currentIndex + 1;
    }
    
    // Update live math display
    updateLiveMathDisplay();
    
    console.log(`✅ Now showing slide ${currentIndex + 1} of ${slides.length}`);
}

// ============================================
// UPDATE INDICATORS
// ============================================

function updateIndicators() {
    if (!indicatorsContainer) return;
    
    const indicators = indicatorsContainer.querySelectorAll('.indicator');
    
    indicators.forEach((indicator, index) => {
        if (index === currentIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    console.log(`   🎯 Indicator ${currentIndex + 1} activated`);
}

// ============================================
// AUTO-PLAY FUNCTIONS
// ============================================

function startAutoPlay() {
    console.log("\n▶️ Starting auto-play...");
    console.log(`   Speed: ${autoPlaySpeed}ms`);
    
    // Clear any existing interval
    if (slideInterval) {
        clearInterval(slideInterval);
    }
    
    // Start new interval
    slideInterval = setInterval(() => {
        console.log("⏱️ Auto-play tick");
        showNextSlide();
    }, autoPlaySpeed);
    
    isPlaying = true;
    updatePlayPauseButton();
    
    console.log("✅ Auto-play started");
}

function stopAutoPlay() {
    console.log("\n⏸️ Stopping auto-play...");
    
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
    
    isPlaying = false;
    updatePlayPauseButton();
    
    console.log("✅ Auto-play stopped");
}

function toggleAutoPlay() {
    console.log("\n🔄 Toggling auto-play...");
    
    if (isPlaying) {
        stopAutoPlay();
        slider.classList.add('paused');
    } else {
        startAutoPlay();
        slider.classList.remove('paused');
    }
}

function resetAutoPlay() {
    console.log("🔄 Resetting auto-play timer...");
    
    if (isPlaying) {
        stopAutoPlay();
        startAutoPlay();
    }
}

function updatePlayPauseButton() {
    if (!playPauseBtn) return;
    
    if (isPlaying) {
        if (playPauseIcon) playPauseIcon.textContent = '⏸️';
        if (playPauseText) playPauseText.textContent = 'Pause';
    } else {
        if (playPauseIcon) playPauseIcon.textContent = '▶️';
        if (playPauseText) playPauseText.textContent = 'Play';
    }
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

function handleKeyboard(e) {
    console.log(`\n⌨️ Key pressed: ${e.key}`);
    
    switch(e.key) {
        case 'ArrowRight':
            console.log("   → Right arrow - Next slide");
            showNextSlide();
            resetAutoPlay();
            break;
            
        case 'ArrowLeft':
            console.log("   ← Left arrow - Previous slide");
            showPrevSlide();
            resetAutoPlay();
            break;
            
        case ' ':
            console.log("   ␣ Space bar - Toggle play/pause");
            e.preventDefault(); // Prevent page scroll
            toggleAutoPlay();
            break;
            
        default:
            return; // Ignore other keys
    }
}

// ============================================
// TOUCH/SWIPE SUPPORT
// ============================================

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
    console.log(`\n👆 Touch start at X: ${touchStartX}`);
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    console.log(`👆 Touch end at X: ${touchEndX}`);
    
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50; // Minimum swipe distance
    const swipeDistance = touchEndX - touchStartX;
    
    console.log(`   Swipe distance: ${swipeDistance}px`);
    
    if (Math.abs(swipeDistance) < swipeThreshold) {
        console.log("   ⚠️ Swipe too short - ignored");
        return;
    }
    
    if (swipeDistance > 0) {
        // Swiped right - show previous
        console.log("   👉 Swipe right - Previous slide");
        showPrevSlide();
    } else {
        // Swiped left - show next
        console.log("   👈 Swipe left - Next slide");
        showNextSlide();
    }
    
    resetAutoPlay();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get current slide info
function getCurrentSlideInfo() {
    return {
        index: currentIndex,
        slideNumber: currentIndex + 1,
        totalSlides: slides.length,
        isPlaying: isPlaying,
        speed: autoPlaySpeed
    };
}

// Log current state (for debugging)
function logState() {
    const info = getCurrentSlideInfo();
    console.log("\n📊 CURRENT STATE:");
    console.log(`   Slide: ${info.slideNumber} / ${info.totalSlides}`);
    console.log(`   Index: ${info.index}`);
    console.log(`   Playing: ${info.isPlaying ? '▶️ Yes' : '⏸️ No'}`);
    console.log(`   Speed: ${info.speed}ms`);
}

// ============================================
// SUMMARY & DOCUMENTATION
// ============================================

console.log("\n" + "=".repeat(50));
console.log("📚 IMAGE SLIDER FUNCTIONALITY SUMMARY");
console.log("=".repeat(50));

console.log("\n🎯 NAVIGATION METHODS:");
console.log("   1. Next/Previous Buttons");
console.log("   2. Keyboard Arrow Keys (← →)");
console.log("   3. Touch Swipe (mobile)");
console.log("   4. Indicator Dots (click)");
console.log("   5. Auto-play (every 3 seconds)");

console.log("\n🔧 CONTROLS:");
console.log("   • Play/Pause Button - Toggle auto-play");
console.log("   • Speed Slider - Adjust auto-play speed (1-5 seconds)");
console.log("   • Hover Pause - Auto-play pauses on mouse hover");
console.log("   • Space Bar - Toggle play/pause");

console.log("\n💡 KEY FEATURES:");
console.log("   ✓ Circular navigation (loops infinitely)");
console.log("   ✓ Smooth CSS transitions");
console.log("   ✓ Responsive design");
console.log("   ✓ Touch-friendly for mobile");
console.log("   ✓ Keyboard accessible");
console.log("   ✓ Visual indicators");
console.log("   ✓ Adjustable speed");
console.log("   ✓ Pause on hover");

console.log("\n🧮 MATHEMATICAL CONCEPTS:");
console.log("   • Modulo (%) for circular navigation");
console.log("   • Transform calculations (-100% × index)");
console.log("   • Threshold detection for swipes");

console.log("\n📝 JAVASCRIPT CONCEPTS USED:");
console.log("   • DOM Selection (querySelector, querySelectorAll)");
console.log("   • Event Listeners (click, keydown, touch, hover)");
console.log("   • setInterval/clearInterval (timing)");
console.log("   • classList manipulation (add, remove)");
console.log("   • Style manipulation (transform)");
console.log("   • Array/NodeList iteration (forEach)");
console.log("   • Template literals (string formatting)");
console.log("   • Arrow functions");
console.log("   • Modulo operator for circular logic");

console.log("\n🎨 CSS CONCEPTS USED:");
console.log("   • Transform: translateX (sliding motion)");
console.log("   • Transition (smooth animations)");
console.log("   • Flexbox (horizontal slide layout)");
console.log("   • Overflow hidden (hide non-visible slides)");
console.log("   • Position absolute (button overlay)");
console.log("   • Z-index (layer stacking)");

console.log("\n✨ READY TO USE!");
console.log("💡 Interact with the slider and check console for detailed logs!");
console.log("🐛 Type logState() in console to see current slider state");
console.log("=" .repeat(50));

// ============================================
// ADDITIONAL NOTES
// ============================================

/*
🎓 LEARNING POINTS:

1. CIRCULAR NAVIGATION:
   - Next: (index + 1) % total
   - Prev: (index - 1 + total) % total
   - Ensures infinite looping

2. TRANSFORM SLIDING:
   - translateX(-100% × index)
   - Each slide is 100% width
   - Negative moves left

3. AUTO-PLAY MANAGEMENT:
   - setInterval creates timer
   - clearInterval stops timer
   - Reset on user interaction

4. EVENT HANDLING:
   - Multiple input methods
   - Prevent default for space
   - Passive touch events
   - Hover detection

5. STATE MANAGEMENT:
   - Track current index
   - Track playing state
   - Track speed setting
   - Update UI accordingly

6. ACCESSIBILITY:
   - Keyboard navigation
   - Clear visual indicators
   - Pause controls
   - Alt text on images

🔧 ADVANCED FEATURES TO ADD:
- Lazy loading images
- Preloading next/prev slides
- Vertical sliding option
- Fade transition option
- Multiple slides per view
- Infinite loop with cloning
- Progress bar
- Auto-play countdown
- Slide captions/descriptions
- Thumbnail navigation

🐛 DEBUGGING TIPS:
- Check console for detailed logs
- Use logState() to inspect state
- Verify slide count matches
- Check transform values
- Monitor interval timing
- Test all input methods
*/

// ============================================
// LIVE MATH DISPLAY UPDATES
// ============================================

function updateLiveMathDisplay() {
    console.log("📊 Updating live math display...");
    
    // Update current state
    document.getElementById('live-current-index').textContent = currentIndex;
    document.getElementById('live-total-slides').textContent = slides.length;
    document.getElementById('live-transform').textContent = `${-100 * currentIndex}%`;
    document.getElementById('live-autoplay').textContent = isPlaying ? 'Running ✓' : 'Paused ⏸';
    document.getElementById('live-autoplay').style.color = isPlaying ? '#4ade80' : '#f59e0b';
    
    // Calculate NEXT slide
    const nextIndex = (currentIndex + 1) % slides.length;
    document.getElementById('next-current').textContent = currentIndex;
    document.getElementById('next-total').textContent = slides.length;
    document.getElementById('next-total-2').textContent = slides.length;
    document.getElementById('next-sum').textContent = currentIndex + 1;
    document.getElementById('next-result').textContent = nextIndex;
    
    // Calculate PREVIOUS slide
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    document.getElementById('prev-current').textContent = currentIndex;
    document.getElementById('prev-total').textContent = slides.length;
    document.getElementById('prev-total-2').textContent = slides.length;
    document.getElementById('prev-total-3').textContent = slides.length;
    document.getElementById('prev-sum').textContent = currentIndex - 1 + slides.length;
    document.getElementById('prev-result').textContent = prevIndex;
    
    // Update transform calculation
    const transformValue = -100 * currentIndex;
    document.getElementById('transform-index').textContent = currentIndex;
    document.getElementById('transform-result').textContent = transformValue;
    
    // Update timing analysis
    document.getElementById('live-speed').textContent = autoPlaySpeed;
    document.getElementById('live-speed-sec').textContent = (autoPlaySpeed / 1000).toFixed(1);
    const slidesPerMin = Math.floor(60000 / autoPlaySpeed);
    document.getElementById('live-slides-per-min').textContent = slidesPerMin;
    const cycleTime = (autoPlaySpeed * slides.length) / 1000;
    document.getElementById('live-cycle-time').textContent = cycleTime.toFixed(1) + 's';
    
    // Update visual position representation
    const visualTrack = document.querySelector('.slides-track');
    visualTrack.style.transform = `translateX(${transformValue}%)`;
    document.getElementById('visual-position-text').textContent = `translateX(${transformValue}%)`;
    
    // Highlight current slide in visualizer
    document.querySelectorAll('.visual-slide').forEach((slide, index) => {
        if (index === currentIndex) {
            slide.setAttribute('data-slide', '0');
            slide.style.borderColor = '#fbbf24';
            slide.style.boxShadow = '0 0 20px rgba(251,191,36,0.5)';
        } else {
            slide.removeAttribute('data-slide');
            slide.style.borderColor = 'rgba(255,255,255,0.2)';
            slide.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        }
    });
    
    // Update performance metrics
    totalTransitions++;
    document.getElementById('total-transitions').textContent = totalTransitions;
    
    const fullCycles = Math.floor(totalTransitions / slides.length);
    document.getElementById('full-cycles').textContent = fullCycles;
    
    const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('time-elapsed').textContent = elapsedTime + 's';
    
    const avgPerMin = elapsedTime > 0 ? Math.floor((totalTransitions / elapsedTime) * 60) : 0;
    document.getElementById('avg-per-min').textContent = avgPerMin;
    
    console.log(`✅ Math display updated - Index: ${currentIndex}, Transform: ${transformValue}%, Transitions: ${totalTransitions}`);
}

// Interactive Calculator
function setupCalculator() {
    const calcBtn = document.getElementById('calc-btn');
    const calcIndex = document.getElementById('calc-index');
    const calcTotal = document.getElementById('calc-total');
    
    function performCalculation() {
        const index = parseInt(calcIndex.value);
        const total = parseInt(calcTotal.value);
        
        if (total <= 0) {
            alert('Total must be greater than 0!');
            return;
        }
        
        // Calculate result with modulo wrapping
        const result = ((index % total) + total) % total;
        
        // Update display
        document.getElementById('calc-result-value').textContent = result;
        document.getElementById('calc-show-index').textContent = index;
        document.getElementById('calc-show-total').textContent = total;
        document.getElementById('calc-show-total-2').textContent = total;
        document.getElementById('calc-show-result').textContent = result;
        
        console.log(`🧮 Calculator: (${index} + ${total}) % ${total} = ${result}`);
        
        // Animate result
        const resultDisplay = document.getElementById('calc-display');
        resultDisplay.style.animation = 'none';
        setTimeout(() => {
            resultDisplay.style.animation = 'bounceIn 0.6s ease';
        }, 10);
    }
    
    calcBtn.addEventListener('click', performCalculation);
    
    // Allow Enter key to calculate
    calcIndex.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performCalculation();
    });
    
    calcTotal.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performCalculation();
    });
    
    console.log('🧮 Interactive calculator initialized');
}

// ============================================
// MATHEMATICAL LOGIC DEMONSTRATION
// ============================================

console.log("\n" + "=".repeat(70));
console.log("🧮 MATHEMATICAL LOGIC & TECHNICAL IMPLEMENTATION");
console.log("=".repeat(70));

// 1. MODULO OPERATOR FOR CIRCULAR NAVIGATION
console.log("\n📐 1. MODULO OPERATOR (%) - Circular Navigation Math");
console.log("-".repeat(70));
console.log("Purpose: Ensures slides loop infinitely without going out of bounds");
console.log("\nFormula for NEXT slide:");
console.log("   newIndex = (currentIndex + 1) % totalSlides");
console.log("\nExample with 5 slides (indices 0-4):");

const exampleTotal = 5;
for (let i = 0; i < 6; i++) {
    const result = (i + 1) % exampleTotal;
    const wrapped = i === 4 ? " ← WRAPS TO START!" : "";
    console.log(`   Index ${i}: (${i} + 1) % ${exampleTotal} = ${result}${wrapped}`);
}

console.log("\nFormula for PREVIOUS slide:");
console.log("   newIndex = (currentIndex - 1 + totalSlides) % totalSlides");
console.log("\nWhy add totalSlides? To avoid negative numbers!");
console.log("Example:");

for (let i = 5; i >= 0; i--) {
    const result = (i - 1 + exampleTotal) % exampleTotal;
    const wrapped = i === 0 ? " ← WRAPS TO END!" : "";
    console.log(`   Index ${i}: (${i} - 1 + ${exampleTotal}) % ${exampleTotal} = ${result}${wrapped}`);
}

// 2. TRANSFORM CALCULATION
console.log("\n📏 2. CSS TRANSFORM CALCULATION - Position Calculation");
console.log("-".repeat(70));
console.log("Purpose: Calculate how far to slide the container");
console.log("\nFormula:");
console.log("   translateX = -100% × currentIndex");
console.log("\nMath Breakdown:");
console.log("   • Each slide is 100% of container width");
console.log("   • Negative value moves content LEFT");
console.log("   • Multiply by index to show that slide");
console.log("\nExample Calculations:");

for (let i = 0; i < 5; i++) {
    const transform = -100 * i;
    console.log(`   Slide ${i + 1}: -100% × ${i} = ${transform}% (translateX)`);
}

console.log("\nVisual Representation:");
console.log("   0% → Shows Slide 1 (no movement)");
console.log("   -100% → Shows Slide 2 (moved 1 slide left)");
console.log("   -200% → Shows Slide 3 (moved 2 slides left)");
console.log("   -300% → Shows Slide 4 (moved 3 slides left)");

// 3. TIMING CALCULATIONS
console.log("\n⏱️ 3. AUTO-PLAY TIMING - Interval Mathematics");
console.log("-".repeat(70));
console.log("Purpose: Control speed of automatic slide transitions");
console.log("\nFormula:");
console.log("   intervalID = setInterval(callback, milliseconds)");
console.log("\nCommon Speed Settings:");

const speeds = [
    { ms: 1000, desc: "Very Fast" },
    { ms: 2000, desc: "Fast" },
    { ms: 3000, desc: "Normal (Default)" },
    { ms: 4000, desc: "Slow" },
    { ms: 5000, desc: "Very Slow" }
];

speeds.forEach(({ ms, desc }) => {
    const seconds = ms / 1000;
    const perMinute = Math.floor(60000 / ms);
    console.log(`   ${ms}ms (${seconds}s) → ${desc} → ~${perMinute} slides/minute`);
});

// 4. SWIPE DETECTION MATH
console.log("\n👆 4. TOUCH SWIPE DETECTION - Distance Calculation");
console.log("-".repeat(70));
console.log("Purpose: Determine swipe direction and validity");
console.log("\nFormula:");
console.log("   swipeDistance = touchEndX - touchStartX");
console.log("   direction = swipeDistance > 0 ? 'right' : 'left'");
console.log("   isValid = Math.abs(swipeDistance) >= threshold");
console.log("\nExample with 50px threshold:");

const swipeExamples = [
    { start: 100, end: 200, threshold: 50 },
    { start: 100, end: 130, threshold: 50 },
    { start: 200, end: 100, threshold: 50 },
    { start: 200, end: 170, threshold: 50 }
];

swipeExamples.forEach(({ start, end, threshold }) => {
    const distance = end - start;
    const absDistance = Math.abs(distance);
    const direction = distance > 0 ? "RIGHT" : "LEFT";
    const valid = absDistance >= threshold ? "✅ VALID" : "❌ TOO SHORT";
    console.log(`   Start: ${start}px, End: ${end}px → Distance: ${distance}px → ${direction} → ${valid}`);
});

// 5. ARRAY INDEX MATHEMATICS
console.log("\n📊 5. ARRAY INDEX MATHEMATICS - Boundary Management");
console.log("-".repeat(70));
console.log("Purpose: Safely access array elements without errors");
console.log("\nArray Properties:");
console.log(`   • Array length: ${slides.length}`);
console.log(`   • Valid indices: 0 to ${slides.length - 1}`);
console.log(`   • First element: array[0]`);
console.log(`   • Last element: array[length - 1] = array[${slides.length - 1}]`);
console.log("\nIndex Wrapping Examples:");

const wrapExamples = [-2, -1, 0, 1, 4, 5, 6];
wrapExamples.forEach(index => {
    const wrapped = ((index % slides.length) + slides.length) % slides.length;
    console.log(`   Index ${index} → Wrapped: ${wrapped}`);
});

// 6. PERFORMANCE CALCULATIONS
console.log("\n⚡ 6. PERFORMANCE METRICS - Efficiency Analysis");
console.log("-".repeat(70));
console.log("Calculation: Slides per session estimation");
console.log("\nGiven:");
console.log(`   • Auto-play speed: ${autoPlaySpeed}ms`);
console.log(`   • Total slides: ${slides.length}`);
console.log("\nCalculations:");

const sessionDurations = [30, 60, 300, 600]; // seconds
sessionDurations.forEach(duration => {
    const totalTransitions = Math.floor((duration * 1000) / autoPlaySpeed);
    const fullCycles = Math.floor(totalTransitions / slides.length);
    const remainingSlides = totalTransitions % slides.length;
    const minutes = duration / 60;
    
    console.log(`\n   ${duration}s (${minutes} min) session:`);
    console.log(`      Transitions: ${totalTransitions}`);
    console.log(`      Full cycles: ${fullCycles}`);
    console.log(`      Partial: ${remainingSlides} slides`);
});

// 7. PIXEL TO PERCENTAGE CONVERSION
console.log("\n📐 7. COORDINATE SYSTEM - Pixel vs Percentage");
console.log("-".repeat(70));
console.log("Purpose: Understanding transform units");
console.log("\nAssume slider width = 800px:");

const sliderWidth = 800;
for (let i = 0; i < 5; i++) {
    const percentTransform = -100 * i;
    const pixelTransform = (sliderWidth * percentTransform) / 100;
    console.log(`   Slide ${i + 1}: ${percentTransform}% = ${pixelTransform}px`);
}

// 8. MATHEMATICAL PROOFS
console.log("\n🔬 8. MATHEMATICAL PROOFS - Why Formulas Work");
console.log("-".repeat(70));
console.log("\nProof 1: Modulo ensures bounds (0 to n-1)");
console.log("   For any integer x and positive n:");
console.log("   0 ≤ (x % n) < n");
console.log("   Example: x = 47, n = 5");
console.log(`   47 % 5 = ${47 % 5} (always between 0-4)`);

console.log("\nProof 2: Transform positioning");
console.log("   Total width of all slides = 100% × n");
console.log("   To show slide i, move left by: -100% × i");
console.log("   Visible area: [i×100%, (i+1)×100%]");
console.log(`   Example for slide 3: [-200%, -100%] = slide 3`);

console.log("\nProof 3: Adding totalSlides before modulo");
console.log("   Without it: (-1) % 5 = -1 (negative!)");
console.log("   With it: (-1 + 5) % 5 = 4 (correct!)");
console.log("   Formula: (x + n) % n always positive for x ≥ -n");

// 9. EDGE CASES & SAFETY CHECKS
console.log("\n🛡️ 9. EDGE CASES & BOUNDARY CONDITIONS");
console.log("-".repeat(70));
console.log("Critical checks to prevent errors:");
console.log("\n1. Empty slider (0 slides):");
console.log(`   Current: ${slides.length} slides`);
console.log(`   Safe: ${slides.length > 0 ? '✅ Yes' : '❌ No - Would crash!'}`);

console.log("\n2. Division by zero prevention:");
console.log("   Formula: x % n requires n > 0");
console.log(`   Check: ${slides.length} > 0 = ${slides.length > 0 ? 'Safe ✅' : 'Dangerous ❌'}`);

console.log("\n3. Array bounds:");
console.log(`   Valid: 0 ≤ index < ${slides.length}`);
console.log(`   Current index: ${currentIndex}`);
console.log(`   Valid: ${currentIndex >= 0 && currentIndex < slides.length ? '✅' : '❌'}`);

console.log("\n4. Speed limits:");
console.log(`   Min speed: 1000ms (1 second)`);
console.log(`   Max speed: 5000ms (5 seconds)`);
console.log(`   Current: ${autoPlaySpeed}ms ${autoPlaySpeed >= 1000 && autoPlaySpeed <= 5000 ? '✅' : '⚠️'}`);

// 10. ALGORITHM COMPLEXITY
console.log("\n⏱️ 10. ALGORITHM COMPLEXITY - Performance Analysis");
console.log("-".repeat(70));
console.log("Time Complexity of Operations:");
console.log("\n   Next/Prev Slide: O(1) - Constant time");
console.log("   • Index calculation: O(1)");
console.log("   • Transform update: O(1)");
console.log("   • Class updates: O(n) where n = number of slides");
console.log("\n   Go to Slide: O(1) - Constant time");
console.log("   • Direct index assignment: O(1)");
console.log("\n   Update Indicators: O(n) - Linear time");
console.log(`   • Loop through ${slides.length} indicators: O(${slides.length})`);
console.log("\n   Create Indicators: O(n) - One-time setup");
console.log(`   • Create ${slides.length} DOM elements: O(${slides.length})`);
console.log("\nSpace Complexity:");
console.log(`   • Slides array: O(n) where n = ${slides.length}`);
console.log("   • State variables: O(1)");
console.log(`   • Total: O(${slides.length})`);

// 11. REAL-WORLD CALCULATIONS
console.log("\n🌍 11. REAL-WORLD USAGE SCENARIOS");
console.log("-".repeat(70));
console.log("Bandwidth & Performance Estimation:");
console.log("\nAssume each image = 200KB:");

const imageSize = 200; // KB
const totalSize = imageSize * slides.length;
console.log(`   Total data: ${slides.length} × ${imageSize}KB = ${totalSize}KB (${(totalSize/1024).toFixed(2)}MB)`);

console.log("\nLoad time estimates (different connections):");
const connections = [
    { name: "4G", speed: 25 }, // Mbps
    { name: "5G", speed: 100 },
    { name: "WiFi", speed: 50 },
    { name: "3G", speed: 3 }
];

connections.forEach(({ name, speed }) => {
    const speedKBps = (speed * 1024) / 8; // Convert Mbps to KB/s
    const loadTime = totalSize / speedKBps;
    console.log(`   ${name} (${speed}Mbps): ${loadTime.toFixed(2)}s`);
});

console.log("\nUser Engagement Metrics:");
console.log(`   If users stay average 2 minutes:`);
const avgSessionTime = 120; // seconds
const slidesViewed = Math.floor((avgSessionTime * 1000) / autoPlaySpeed);
const engagementRate = ((slidesViewed / slides.length) * 100).toFixed(1);
console.log(`   • Slides viewed: ${slidesViewed}`);
console.log(`   • Full cycles: ${Math.floor(slidesViewed / slides.length)}`);
console.log(`   • Engagement: ${engagementRate}% of total content`);

// 12. COMPARATIVE ANALYSIS
console.log("\n⚖️ 12. IMPLEMENTATION APPROACHES COMPARISON");
console.log("-".repeat(70));
console.log("Transform vs Display:none vs Opacity");
console.log("\nMethod 1: Transform (Current)");
console.log("   • Performance: ⭐⭐⭐⭐⭐ (GPU accelerated)");
console.log("   • Smoothness: ⭐⭐⭐⭐⭐ (CSS transitions)");
console.log("   • Accessibility: ⭐⭐⭐⭐ (All slides in DOM)");
console.log("   • Complexity: ⭐⭐⭐ (Moderate math)");

console.log("\nMethod 2: Display none");
console.log("   • Performance: ⭐⭐⭐ (Layout recalculation)");
console.log("   • Smoothness: ⭐⭐ (No transition)");
console.log("   • Accessibility: ⭐⭐⭐⭐⭐ (Hide/show)");
console.log("   • Complexity: ⭐⭐⭐⭐⭐ (Simple)");

console.log("\nMethod 3: Opacity");
console.log("   • Performance: ⭐⭐⭐⭐ (GPU accelerated)");
console.log("   • Smoothness: ⭐⭐⭐⭐ (Fade effect)");
console.log("   • Accessibility: ⭐⭐ (All visible)");
console.log("   • Complexity: ⭐⭐⭐⭐ (Easy)");

console.log("\n✅ Winner: Transform (Best balance of performance & smoothness)");

console.log("\n" + "=".repeat(70));
console.log("📊 END OF MATHEMATICAL & TECHNICAL ANALYSIS");
console.log("=".repeat(70));
console.log("\n💡 All calculations are performed in real-time!");
console.log("🔬 Formulas are proven and production-ready!");
console.log("🎓 Perfect for learning algorithm design and mathematics!");
console.log("\n" + "=".repeat(70));

