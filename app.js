/* ==========================================
   CodeRishta - Interactive Logic Script
   Author: Antigravity
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. Mobile Navigation Menu Toggle
    // ----------------------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('open');
            // Toggle visual state of burger lines
            const spans = mobileToggle.querySelectorAll('span');
            if (mobileToggle.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('open');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ----------------------------------------------------------------
    // 2. Typing Effect for Hero Title
    // ----------------------------------------------------------------
    const typingTextElement = document.getElementById('typing-text');
    const words = [
        "Data Structures & Algorithms", 
        "Full-Stack Web Development", 
        "Python, Java & C++", 
        "OS, DBMS & Networks", 
        "Coding Interview Prep"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typingTextElement) return;

        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at full word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            // Brief pause before typing next word
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typing
    typeEffect();

    // ----------------------------------------------------------------
    // 3. Stats Counter Animation on Scroll
    // ----------------------------------------------------------------
    const stats = document.querySelectorAll('.stat-num');
    let animatedStats = false;

    function animateStats() {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-val'), 10);
            const duration = 2000; // 2 seconds
            let current = 0;
            
            const timer = setInterval(() => {
                current += Math.ceil(target / 40);
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                // Formatting
                if (stat.textContent.includes('+')) {
                    stat.textContent = current + '+';
                } else if (stat.textContent.includes('%')) {
                    stat.textContent = current + '%';
                } else {
                    stat.textContent = current;
                }
            }, 30);
        });
    }

    // Scroll Observer for Stats
    const statsSection = document.querySelector('.stats-section');
    if (statsSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animatedStats) {
                    animateStats();
                    animatedStats = true;
                }
            });
        }, { threshold: 0.15 });
        observer.observe(statsSection);
    } else {
        // Fallback
        setTimeout(animateStats, 1000);
    }

    // ----------------------------------------------------------------
    // 4. Interactive Roadmap Goal Selector
    // ----------------------------------------------------------------
    const roadmapBtns = document.querySelectorAll('.roadmap-btn');
    const timelines = document.querySelectorAll('.timeline');

    roadmapBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            roadmapBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');

            // Hide all timelines
            timelines.forEach(t => {
                t.classList.remove('active');
            });

            // Show target timeline
            const targetTimeline = document.getElementById(`timeline-${target}`);
            if (targetTimeline) {
                targetTimeline.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------------------
    // 5. Testimonial Slider / Carousel
    // ----------------------------------------------------------------
    const sliderWrapper = document.getElementById('testimonialWrapper');
    const sliderDots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;

    function goToSlide(slideIndex) {
        if (!sliderWrapper) return;
        currentSlide = slideIndex;
        sliderWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;
        
        // Update dots
        sliderDots.forEach(dot => dot.classList.remove('active'));
        if (sliderDots[slideIndex]) {
            sliderDots[slideIndex].classList.add('active');
        }
    }

    sliderDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
            goToSlide(slideIndex);
        });
    });

    // Autoplay testimonials with safety guards
    setInterval(() => {
        if (sliderWrapper && sliderDots.length > 0) {
            let nextSlide = (currentSlide + 1) % sliderDots.length;
            goToSlide(nextSlide);
        }
    }, 6000);

    // ----------------------------------------------------------------
    // 6. Free Resource Hub Tab Controller & File Download Mock
    // ----------------------------------------------------------------
    const sideButtons = document.querySelectorAll('.side-btn');
    const resourcePanels = document.querySelectorAll('.resource-panel');

    sideButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sideButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const resTarget = btn.getAttribute('data-res');

            resourcePanels.forEach(panel => {
                panel.classList.remove('active');
            });

            const targetPanel = document.getElementById(`res-${resTarget}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    const downloadButtons = document.querySelectorAll('.btn-download');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const fileName = btn.getAttribute('data-file');
            btn.textContent = "Connecting to Hub...";
            btn.style.backgroundColor = "var(--secondary)";
            btn.style.color = "var(--bg-main)";
            btn.style.borderColor = "var(--secondary)";

            setTimeout(() => {
                btn.textContent = "Downloading Notes...";
                
                setTimeout(() => {
                    alert(`📥 Download simulation: "${fileName}" has been compiled and saved to your device!\nReady to build connections!`);
                    btn.textContent = (fileName.includes('tracker') || fileName.includes('strategy')) ? "Access Spreadsheet" : "Download Notes";
                    btn.style.backgroundColor = "var(--primary)";
                    btn.style.color = "var(--bg-main)";
                    btn.style.borderColor = "var(--primary)";
                }, 1000);
            }, 800);
        });
    });

    // ----------------------------------------------------------------
    // ----------------------------------------------------------------
    // 7. Interactive Visualizers Logic
    // ----------------------------------------------------------------
    
    // Elements
    const arrayContainer = document.getElementById('array-container');
    const btnGenerate = document.getElementById('btn-generate');
    const btnSort = document.getElementById('btn-sort');
    const algoSelect = document.getElementById('algo-select');
    const speedSelect = document.getElementById('speed-select');
    const visualizerStatus = document.getElementById('visualizer-status');
    const searchTargetWrapper = document.getElementById('search-target-wrapper');
    const searchTargetInput = document.getElementById('search-target');
    const customArrayInput = document.getElementById('custom-array-input');
    
    // Debugger elements
    const btnPause = document.getElementById('btn-pause');
    const btnStep = document.getElementById('btn-step');

    // Trace elements
    const bubbleTrace = document.getElementById('bubble-trace-code');
    const selectionTrace = document.getElementById('selection-trace-code');
    const insertionTrace = document.getElementById('insertion-trace-code');
    const mergeTrace = document.getElementById('merge-trace-code');
    const quickTrace = document.getElementById('quick-trace-code');
    const linearTrace = document.getElementById('linear-trace-code');
    const binaryTrace = document.getElementById('binary-trace-code');

    // Stats elements
    const statComparisons = document.getElementById('v-stat-comparisons');
    const statSwaps = document.getElementById('v-stat-swaps');
    const statTime = document.getElementById('v-stat-time');
    const statSpace = document.getElementById('v-stat-space');

    // State Variables
    let array = [];
    let isSorting = false;
    let isPaused = false;
    let stepResolve = null;
    let comparisonsCount = 0;
    let swapsCount = 0;

    // Web Audio Engine
    let audioCtx = null;
    let isMuted = false;
    const btnMute = document.getElementById('btn-mute');

    function playTone(val) {
        if (isMuted) return;
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            // Map val (10 to 85) to freq (220Hz to 780Hz)
            const freq = 220 + ((val - 10) / 75) * 560;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.1);
        } catch (e) {
            console.error("Audio Context Init Error:", e);
        }
    }

    if (btnMute) {
        btnMute.addEventListener('click', () => {
            isMuted = !isMuted;
            btnMute.textContent = isMuted ? "🔇 Muted" : "🔊 Sound On";
        });
    }

    // sleep timer
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Debug State Check Helper
    async function checkDebugState() {
        if (!isPaused) return;
        return new Promise(resolve => {
            stepResolve = resolve;
        });
    }

    if (btnPause) {
        btnPause.addEventListener('click', () => {
            isPaused = !isPaused;
            btnPause.textContent = isPaused ? "▶️ Resume" : "⏸️ Pause";
            if (!isPaused && stepResolve) {
                stepResolve();
                stepResolve = null;
            }
        });
    }

    if (btnStep) {
        btnStep.addEventListener('click', () => {
            if (isPaused && stepResolve) {
                stepResolve();
                stepResolve = null;
            }
        });
    }

    // Stats Controllers
    function resetStats() {
        comparisonsCount = 0;
        swapsCount = 0;
        if (statComparisons) statComparisons.textContent = "0";
        if (statSwaps) statSwaps.textContent = "0";
    }

    function incrementComparisons() {
        comparisonsCount++;
        if (statComparisons) statComparisons.textContent = comparisonsCount;
    }

    function incrementSwaps() {
        swapsCount++;
        if (statSwaps) statSwaps.textContent = swapsCount;
    }

    const complexityMapping = {
        bubble: { time: "O(N²)", space: "O(1)" },
        selection: { time: "O(N²)", space: "O(1)" },
        insertion: { time: "O(N²)", space: "O(1)" },
        merge: { time: "O(N log N)", space: "O(N)" },
        quick: { time: "O(N log N)", space: "O(log N)" },
        linear: { time: "O(N)", space: "O(1)" },
        binary: { time: "O(log N)", space: "O(1)" }
    };

    function updateComplexityDisplay(algo) {
        const compl = complexityMapping[algo];
        if (compl) {
            if (statTime) statTime.textContent = compl.time;
            if (statSpace) statSpace.textContent = compl.space;
        }
    }

    // Algorithm change handler to toggle code traces and inputs
    if (algoSelect) {
        algoSelect.addEventListener('change', () => {
            const selectedAlgo = algoSelect.value;
            
            // Hide all traces
            bubbleTrace.classList.add('hidden');
            selectionTrace.classList.add('hidden');
            insertionTrace.classList.add('hidden');
            mergeTrace.classList.add('hidden');
            quickTrace.classList.add('hidden');
            linearTrace.classList.add('hidden');
            binaryTrace.classList.add('hidden');
            
            clearTraceHighlights();
            updateComplexityDisplay(selectedAlgo);
            resetStats();
            
            if (selectedAlgo === 'linear' || selectedAlgo === 'binary') {
                searchTargetWrapper.classList.remove('hidden');
            } else {
                searchTargetWrapper.classList.add('hidden');
            }
            
            if (selectedAlgo === 'bubble') {
                bubbleTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Bubble Sort loaded. Ready to trace.";
            } else if (selectedAlgo === 'selection') {
                selectionTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Selection Sort loaded. Ready to trace.";
            } else if (selectedAlgo === 'insertion') {
                insertionTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Insertion Sort loaded. Ready to trace.";
            } else if (selectedAlgo === 'merge') {
                mergeTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Merge Sort loaded. Ready to trace.";
            } else if (selectedAlgo === 'quick') {
                quickTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Quick Sort loaded. Ready to trace.";
            } else if (selectedAlgo === 'linear') {
                linearTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Linear Search loaded. Ready to trace.";
            } else if (selectedAlgo === 'binary') {
                binaryTrace.classList.remove('hidden');
                visualizerStatus.textContent = "Binary Search loaded. Ready to trace.";
            }
            
            // Regenerate array to clear old search colors
            generateNewArray();
        });
    }

    // Generate random array
    function generateNewArray() {
        if (isSorting) return;
        if (!arrayContainer) return;
        
        arrayContainer.innerHTML = '';
        array = [];
        const numBars = window.innerWidth < 600 ? 8 : 12; // Compact sizes to fit side-by-side

        for (let i = 0; i < numBars; i++) {
            // Random values between 10 and 85
            const val = Math.floor(Math.random() * 75) + 10;
            array.push(val);

            const bar = document.createElement('div');
            bar.classList.add('array-bar');
            bar.style.height = `${val * 1.5}px`;
            bar.textContent = val;
            arrayContainer.appendChild(bar);
        }
        
        visualizerStatus.textContent = "Generated new random array. Click 'Start' to begin.";
        clearTraceHighlights();
        resetStats();
    }

    // Custom Array Input Parser
    if (customArrayInput) {
        customArrayInput.addEventListener('input', () => {
            if (isSorting) return;
            const valStr = customArrayInput.value;
            const parsed = valStr.split(',')
                                 .map(x => parseInt(x.trim(), 10))
                                 .filter(x => !isNaN(x) && x >= 10 && x <= 85);
            if (parsed.length > 0) {
                // limit custom input to max 12 elements
                const items = parsed.slice(0, 12);
                renderCustomArray(items);
            }
        });
    }

    function renderCustomArray(items) {
        if (!arrayContainer) return;
        arrayContainer.innerHTML = '';
        array = [...items];
        items.forEach(val => {
            const bar = document.createElement('div');
            bar.classList.add('array-bar');
            bar.style.height = `${val * 1.5}px`;
            bar.textContent = val;
            arrayContainer.appendChild(bar);
        });
        visualizerStatus.textContent = "Loaded custom array. Click 'Start' to begin.";
        clearTraceHighlights();
        resetStats();
    }

    // Clear trace highlights
    function clearTraceHighlights() {
        const lines = document.querySelectorAll('.code-line');
        lines.forEach(l => l.classList.remove('highlight'));
    }

    // Highlight code line in trace terminal
    function highlightLine(lineId, prefix = '') {
        clearTraceHighlights();
        const line = document.getElementById(`${prefix}line-${lineId}`);
        if (line) {
            line.classList.add('highlight');
        }
    }

    // Disable visualizer inputs during running
    function disableControls(disable) {
        isSorting = disable;
        btnGenerate.disabled = disable;
        btnSort.disabled = disable;
        algoSelect.disabled = disable;
        speedSelect.disabled = disable;
        if (customArrayInput) customArrayInput.disabled = disable;
        if (searchTargetInput) searchTargetInput.disabled = disable;
        
        if (disable) {
            btnSort.textContent = "Running...";
            btnSort.classList.remove('btn-glow');
            btnGenerate.style.opacity = 0.5;
            btnSort.style.opacity = 0.7;
            btnPause.classList.remove('hidden');
            btnStep.classList.remove('hidden');
        } else {
            btnSort.textContent = "Start";
            btnSort.classList.add('btn-glow');
            btnGenerate.style.opacity = 1;
            btnSort.style.opacity = 1;
            btnPause.classList.add('hidden');
            btnStep.classList.add('hidden');
            isPaused = false;
            btnPause.textContent = "⏸️ Pause";
        }
    }

    // Helper to get active bars list
    function getBars() {
        return document.querySelectorAll('.array-bar');
    }

    // ----------------------------------------------------------------
    // Algorithm 1: Bubble Sort
    // ----------------------------------------------------------------
    async function runBubbleSort() {
        const bars = getBars();
        const n = array.length;
        const speed = parseInt(speedSelect.value, 10);

        highlightLine(1);
        visualizerStatus.textContent = "Outer loop started: scanning elements";
        await sleep(speed);
        await checkDebugState();

        for (let i = 0; i < n - 1; i++) {
            highlightLine(2);
            await sleep(speed);
            await checkDebugState();

            for (let j = 0; j < n - i - 1; j++) {
                highlightLine(3);
                bars[j].classList.add('bar-active');
                bars[j + 1].classList.add('bar-active');
                incrementComparisons();
                playTone(array[j]);
                visualizerStatus.textContent = `Comparing: arr[${j}] (${array[j]}) and arr[${j+1}] (${array[j+1]})`;
                await sleep(speed);
                await checkDebugState();

                if (array[j] > array[j + 1]) {
                    highlightLine(4);
                    visualizerStatus.textContent = `Swapping! ${array[j]} > ${array[j+1]}`;
                    
                    bars[j].classList.remove('bar-active');
                    bars[j + 1].classList.remove('bar-active');
                    bars[j].classList.add('bar-swap');
                    bars[j + 1].classList.add('bar-swap');

                    let temp = array[j];
                    array[j] = array[j + 1];
                    array[j + 1] = temp;

                    bars[j].style.height = `${array[j] * 1.5}px`;
                    bars[j].textContent = array[j];
                    bars[j + 1].style.height = `${array[j + 1] * 1.5}px`;
                    bars[j + 1].textContent = array[j + 1];
                    
                    incrementSwaps();
                    playTone(array[j+1]);
                    await sleep(speed);
                    await checkDebugState();
                    
                    bars[j].classList.remove('bar-swap');
                    bars[j + 1].classList.remove('bar-swap');
                } else {
                    bars[j].classList.remove('bar-active');
                    bars[j + 1].classList.remove('bar-active');
                }
            }
            bars[n - i - 1].classList.add('bar-sorted');
            visualizerStatus.textContent = `Index ${n - i - 1} sorted.`;
            await sleep(speed / 2);
        }
        bars[0].classList.add('bar-sorted');
        clearTraceHighlights();
        visualizerStatus.textContent = "Bubble Sort Complete!";
    }

    // ----------------------------------------------------------------
    // Algorithm 2: Selection Sort
    // ----------------------------------------------------------------
    async function runSelectionSort() {
        const bars = getBars();
        const n = array.length;
        const speed = parseInt(speedSelect.value, 10);

        for (let i = 0; i < n - 1; i++) {
            highlightLine(1, 's-');
            visualizerStatus.textContent = `Pass ${i + 1}: Setting min index to ${i}`;
            let min_idx = i;
            bars[i].classList.add('bar-swap');
            await sleep(speed);
            await checkDebugState();

            highlightLine(2, 's-');
            await sleep(speed);
            await checkDebugState();

            for (let j = i + 1; j < n; j++) {
                highlightLine(3, 's-');
                bars[j].classList.add('bar-active');
                incrementComparisons();
                playTone(array[j]);
                visualizerStatus.textContent = `Scanning: index ${j} (${array[j]})`;
                await sleep(speed);
                await checkDebugState();

                highlightLine(4, 's-');
                if (array[j] < array[min_idx]) {
                    if (min_idx !== i) {
                        bars[min_idx].classList.remove('bar-swap');
                    }
                    min_idx = j;
                    bars[min_idx].classList.add('bar-swap');
                    visualizerStatus.textContent = `New minimum found: arr[${min_idx}] (${array[min_idx]})`;
                }
                
                await sleep(speed);
                await checkDebugState();
                bars[j].classList.remove('bar-active');
            }

            if (min_idx !== i) {
                highlightLine(6, 's-');
                visualizerStatus.textContent = `Swapping min element arr[${min_idx}] (${array[min_idx]}) with arr[${i}] (${array[i]})`;
                
                let temp = array[i];
                array[i] = array[min_idx];
                array[min_idx] = temp;

                bars[i].style.height = `${array[i] * 1.5}px`;
                bars[i].textContent = array[i];
                bars[min_idx].style.height = `${array[min_idx] * 1.5}px`;
                bars[min_idx].textContent = array[min_idx];
                
                incrementSwaps();
                playTone(array[i]);
                await sleep(speed);
                await checkDebugState();
                bars[min_idx].classList.remove('bar-swap');
            }
            
            bars[i].classList.remove('bar-swap');
            bars[i].classList.add('bar-sorted');
            visualizerStatus.textContent = `Element arr[${i}] sorted.`;
            await sleep(speed / 2);
        }
        
        bars[n - 1].classList.add('bar-sorted');
        clearTraceHighlights();
        visualizerStatus.textContent = "Selection Sort Complete!";
    }

    // ----------------------------------------------------------------
    // Algorithm 3: Insertion Sort
    // ----------------------------------------------------------------
    async function runInsertionSort() {
        const bars = getBars();
        const n = array.length;
        const speed = parseInt(speedSelect.value, 10);

        for (let i = 1; i < n; i++) {
            highlightLine(1, 'i-');
            visualizerStatus.textContent = `Inserting arr[${i}] (${array[i]})`;
            let key = array[i];
            let j = i - 1;
            
            bars[i].classList.add('bar-swap');
            await sleep(speed);
            await checkDebugState();

            highlightLine(2, 'i-');
            await sleep(speed);
            await checkDebugState();

            while (j >= 0 && array[j] > key) {
                highlightLine(4, 'i-');
                bars[j].classList.add('bar-active');
                incrementComparisons();
                playTone(array[j]);
                visualizerStatus.textContent = `Comparing: arr[${j}] (${array[j]}) > key (${key})`;
                await sleep(speed);
                await checkDebugState();

                highlightLine(5, 'i-');
                array[j + 1] = array[j];
                bars[j + 1].style.height = `${array[j + 1] * 1.5}px`;
                bars[j + 1].textContent = array[j + 1];
                bars[j + 1].classList.add('bar-swap');
                
                incrementSwaps();
                await sleep(speed);
                await checkDebugState();
                
                bars[j].classList.remove('bar-active');
                bars[j + 1].classList.remove('bar-swap');
                
                highlightLine(6, 'i-');
                j--;
                await sleep(speed);
                await checkDebugState();
            }
            
            highlightLine(8, 'i-');
            array[j + 1] = key;
            bars[j + 1].style.height = `${array[j + 1] * 1.5}px`;
            bars[j + 1].textContent = array[j + 1];
            bars[i].classList.remove('bar-swap');
            bars[j + 1].classList.add('bar-active');
            visualizerStatus.textContent = `Placed key (${key}) at position ${j + 1}`;
            await sleep(speed);
            await checkDebugState();
            bars[j + 1].classList.remove('bar-active');
        }

        for (let k = 0; k < n; k++) {
            bars[k].classList.add('bar-sorted');
        }
        clearTraceHighlights();
        visualizerStatus.textContent = "Insertion Sort Complete!";
    }

    // ----------------------------------------------------------------
    // Algorithm 4: Merge Sort
    // ----------------------------------------------------------------
    async function runMergeSort() {
        const bars = getBars();
        const n = array.length;
        const speed = parseInt(speedSelect.value, 10);

        async function merge(l, m, r) {
            highlightLine(6, 'm-');
            visualizerStatus.textContent = `Merging subarrays: [${l}..${m}] and [${m+1}..${r}]`;
            
            for (let a = l; a <= r; a++) {
                bars[a].classList.add('bar-swap');
            }
            await sleep(speed);
            await checkDebugState();

            let n1 = m - l + 1;
            let n2 = r - m;
            let L = [];
            let R = [];

            for (let x = 0; x < n1; x++) L.push(array[l + x]);
            for (let y = 0; y < n2; y++) R.push(array[m + 1 + y]);

            let i = 0, j = 0, k = l;

            while (i < n1 && j < n2) {
                bars[l + i].classList.add('bar-active');
                bars[m + 1 + j].classList.add('bar-active');
                incrementComparisons();
                playTone(L[i]);
                await sleep(speed);
                await checkDebugState();

                if (L[i] <= R[j]) {
                    array[k] = L[i];
                    i++;
                } else {
                    array[k] = R[j];
                    j++;
                }
                
                bars[k].style.height = `${array[k] * 1.5}px`;
                bars[k].textContent = array[k];
                incrementSwaps();
                
                for (let a = l; a <= r; a++) {
                    bars[a].classList.remove('bar-active');
                }
                k++;
                await sleep(speed);
                await checkDebugState();
            }

            while (i < n1) {
                array[k] = L[i];
                bars[k].style.height = `${array[k] * 1.5}px`;
                bars[k].textContent = array[k];
                incrementSwaps();
                playTone(L[i]);
                i++;
                k++;
                await sleep(speed);
                await checkDebugState();
            }

            while (j < n2) {
                array[k] = R[j];
                bars[k].style.height = `${array[k] * 1.5}px`;
                bars[k].textContent = array[k];
                incrementSwaps();
                playTone(R[j]);
                j++;
                k++;
                await sleep(speed);
                await checkDebugState();
            }

            for (let a = l; a <= r; a++) {
                bars[a].classList.remove('bar-swap');
                bars[a].classList.add('bar-sorted');
            }
        }

        async function mergeSortHelper(l, r) {
            if (l < r) {
                highlightLine(2, 'm-');
                await sleep(speed);
                await checkDebugState();

                let m = l + Math.floor((r - l) / 2);
                highlightLine(3, 'm-');
                await sleep(speed);
                await checkDebugState();

                highlightLine(4, 'm-');
                await mergeSortHelper(l, m);

                highlightLine(5, 'm-');
                await mergeSortHelper(m + 1, r);

                await merge(l, m, r);
            }
        }

        await mergeSortHelper(0, n - 1);
        clearTraceHighlights();
        visualizerStatus.textContent = "Merge Sort Complete!";
    }

    // ----------------------------------------------------------------
    // Algorithm 5: Quick Sort
    // ----------------------------------------------------------------
    async function runQuickSort() {
        const bars = getBars();
        const n = array.length;
        const speed = parseInt(speedSelect.value, 10);

        async function partition(low, high) {
            highlightLine(3, 'q-');
            visualizerStatus.textContent = `Partitioning: Pivot is arr[${high}] (${array[high]})`;
            
            let pivot = array[high];
            bars[high].classList.add('bar-swap');
            await sleep(speed);
            await checkDebugState();

            let i = low - 1;

            for (let j = low; j < high; j++) {
                bars[j].classList.add('bar-active');
                incrementComparisons();
                playTone(array[j]);
                visualizerStatus.textContent = `Comparing: arr[${j}] (${array[j]}) with pivot (${pivot})`;
                await sleep(speed);
                await checkDebugState();

                if (array[j] < pivot) {
                    i++;
                    
                    let temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;

                    bars[i].style.height = `${array[i] * 1.5}px`;
                    bars[i].textContent = array[i];
                    bars[j].style.height = `${array[j] * 1.5}px`;
                    bars[j].textContent = array[j];
                    
                    incrementSwaps();
                    bars[i].classList.add('bar-swap');
                    await sleep(speed);
                    await checkDebugState();
                    bars[i].classList.remove('bar-swap');
                }
                bars[j].classList.remove('bar-active');
            }

            let temp = array[i + 1];
            array[i + 1] = array[high];
            array[high] = temp;

            bars[i + 1].style.height = `${array[i + 1] * 1.5}px`;
            bars[i + 1].textContent = array[i + 1];
            bars[high].style.height = `${array[high] * 1.5}px`;
            bars[high].textContent = array[high];

            bars[high].classList.remove('bar-swap');
            bars[i + 1].classList.add('bar-sorted');
            incrementSwaps();
            await sleep(speed);
            await checkDebugState();

            return i + 1;
        }

        async function quickSortHelper(low, high) {
            if (low < high) {
                highlightLine(2, 'q-');
                await sleep(speed);
                await checkDebugState();

                let pi = await partition(low, high);

                highlightLine(4, 'q-');
                await quickSortHelper(low, pi - 1);

                highlightLine(5, 'q-');
                await quickSortHelper(pi + 1, high);
            } else if (low === high) {
                bars[low].classList.add('bar-sorted');
            }
        }

        await quickSortHelper(0, n - 1);
        for (let k = 0; k < n; k++) {
            bars[k].className = 'array-bar bar-sorted';
        }
        clearTraceHighlights();
        visualizerStatus.textContent = "Quick Sort Complete!";
    }

    // ----------------------------------------------------------------
    // Algorithm 6: Linear Search
    // ----------------------------------------------------------------
    async function runLinearSearch() {
        const bars = getBars();
        const n = array.length;
        const targetVal = parseInt(searchTargetInput.value, 10);
        const speed = parseInt(speedSelect.value, 10);

        highlightLine(1, 'l-');
        visualizerStatus.textContent = `Searching for Target: ${targetVal}`;
        await sleep(speed);
        await checkDebugState();

        for (let i = 0; i < n; i++) {
            highlightLine(2, 'l-');
            bars[i].classList.add('bar-active');
            incrementComparisons();
            playTone(array[i]);
            visualizerStatus.textContent = `Checking index ${i}: Is arr[${i}] (${array[i]}) == target (${targetVal})?`;
            await sleep(speed);
            await checkDebugState();

            highlightLine(3, 'l-');
            await sleep(speed / 2);
            await checkDebugState();

            if (array[i] === targetVal) {
                highlightLine(4, 'l-');
                bars[i].classList.remove('bar-active');
                bars[i].classList.add('bar-sorted');
                visualizerStatus.textContent = `Success! Target found at index ${i}.`;
                await sleep(speed);
                return;
            }
            
            bars[i].classList.remove('bar-active');
            bars[i].classList.add('bar-dimmed');
        }

        highlightLine(7, 'l-');
        visualizerStatus.textContent = `Target ${targetVal} not found in array.`;
        await sleep(speed);
    }

    // ----------------------------------------------------------------
    // Algorithm 7: Binary Search
    // ----------------------------------------------------------------
    function instantSort() {
        array.sort((a, b) => a - b);
        const bars = getBars();
        bars.forEach((bar, index) => {
            bar.className = 'array-bar';
            bar.style.height = `${array[index] * 1.5}px`;
            bar.textContent = array[index];
        });
    }

    async function runBinarySearch() {
        // Automatically sort first for Binary Search
        instantSort();
        visualizerStatus.textContent = "Sorted array for Binary Search. Beginning search...";
        await sleep(700);
        
        const bars = getBars();
        const n = array.length;
        const targetVal = parseInt(searchTargetInput.value, 10);
        const speed = parseInt(speedSelect.value, 10);

        let l = 0;
        let r = n - 1;

        highlightLine(1, 'b-');
        visualizerStatus.textContent = `Binary Search in range [0, ${r}]`;
        await sleep(speed);
        await checkDebugState();

        while (l <= r) {
            highlightLine(2, 'b-');
            
            // Set search range visual cues
            for (let k = 0; k < n; k++) {
                if (k < l || k > r) {
                    bars[k].classList.add('bar-dimmed');
                    bars[k].classList.remove('bar-boundary');
                } else {
                    bars[k].classList.remove('bar-dimmed');
                    bars[k].classList.add('bar-boundary');
                }
            }
            await sleep(speed);
            await checkDebugState();

            highlightLine(3, 'b-');
            let m = Math.floor(l + (r - l) / 2);
            bars[m].classList.remove('bar-boundary');
            bars[m].classList.add('bar-mid');
            incrementComparisons();
            playTone(array[m]);
            visualizerStatus.textContent = `Midpoint calculated: index ${m} (value ${array[m]})`;
            await sleep(speed);
            await checkDebugState();

            highlightLine(4, 'b-');
            if (array[m] === targetVal) {
                bars[m].classList.remove('bar-mid');
                bars[m].classList.add('bar-sorted');
                visualizerStatus.textContent = `Success! Target found at index ${m}.`;
                
                // Clean boundaries
                for (let k = 0; k < n; k++) {
                    bars[k].classList.remove('bar-boundary');
                }
                await sleep(speed);
                return;
            }
            await sleep(speed);
            await checkDebugState();

            if (array[m] < targetVal) {
                highlightLine(5, 'b-');
                visualizerStatus.textContent = `Since arr[m] (${array[m]}) < target (${targetVal}), discard left half. Set l = m + 1 (${m + 1})`;
                bars[m].classList.remove('bar-mid');
                bars[m].classList.add('bar-dimmed');
                l = m + 1;
            } else {
                highlightLine(6, 'b-');
                visualizerStatus.textContent = `Since arr[m] (${array[m]}) > target (${targetVal}), discard right half. Set r = m - 1 (${m - 1})`;
                bars[m].classList.remove('bar-mid');
                bars[m].classList.add('bar-dimmed');
                r = m - 1;
            }
            await sleep(speed);
            await checkDebugState();
        }

        // Clean boundaries
        for (let k = 0; k < n; k++) {
            bars[k].classList.remove('bar-boundary');
        }
        highlightLine(8, 'b-');
        visualizerStatus.textContent = `Target ${targetVal} not found.`;
        await sleep(speed);
    }

    // Sort Button Event Listener
    if (btnSort) {
        btnSort.addEventListener('click', async () => {
            if (isSorting) return;
            disableControls(true);
            resetStats();
            
            const selectedAlgo = algoSelect.value;
            if (selectedAlgo === 'bubble') {
                await runBubbleSort();
            } else if (selectedAlgo === 'selection') {
                await runSelectionSort();
            } else if (selectedAlgo === 'insertion') {
                await runInsertionSort();
            } else if (selectedAlgo === 'merge') {
                await runMergeSort();
            } else if (selectedAlgo === 'quick') {
                await runQuickSort();
            } else if (selectedAlgo === 'linear') {
                await runLinearSearch();
            } else if (selectedAlgo === 'binary') {
                await runBinarySearch();
            }
            
            disableControls(false);
        });
    }

    // Generate Button Event Listener
    if (btnGenerate) {
        btnGenerate.addEventListener('click', generateNewArray);
    }

    // Initialize arrays on start
    if (arrayContainer) {
        generateNewArray();
    }


    // ----------------------------------------------------------------
    // [NEW] Network Topology Visualizer Logic
    // ----------------------------------------------------------------
    const topologySelect = document.getElementById('topology-select');
    const senderSelect = document.getElementById('sender-select');
    const receiverSelect = document.getElementById('receiver-select');
    const netSpeedSelect = document.getElementById('net-speed-select');
    const btnSendPacket = document.getElementById('btn-send-packet');
    
    // SVG Canvas elements
    const topologyCanvas = document.getElementById('topology-canvas');
    const topologySvg = document.getElementById('topology-svg');
    const networkPacket = document.getElementById('network-packet');
    
    // Stats Elements
    const statHops = document.getElementById('n-stat-hops');
    const statLatency = document.getElementById('n-stat-latency');
    const statCollision = document.getElementById('n-stat-collision');
    const statProtocol = document.getElementById('n-stat-protocol');
    
    // Log elements
    const terminalLog = document.getElementById('network-terminal-log');
    const networkStatus = document.getElementById('network-status');

    // Topology node layouts: positions relative to 100% canvas (x: 0-100, y: 0-100)
    const layouts = {
        star: {
            'node-central': { x: 50, y: 50, label: 'Switch' },
            'node-client-a': { x: 20, y: 20, label: 'Client A' },
            'node-client-b': { x: 20, y: 80, label: 'Client B' },
            'node-router': { x: 80, y: 20, label: 'Router' },
            'node-server': { x: 80, y: 80, label: 'Server' }
        },
        ring: {
            'node-client-a': { x: 50, y: 20, label: 'Client A' },
            'node-client-b': { x: 80, y: 50, label: 'Client B' },
            'node-server': { x: 50, y: 80, label: 'Server' },
            'node-router': { x: 20, y: 50, label: 'Router' },
            'node-central': { x: 50, y: 50, label: 'Repeater', hidden: true }
        },
        bus: {
            'node-client-a': { x: 15, y: 20, label: 'Client A' },
            'node-client-b': { x: 40, y: 80, label: 'Client B' },
            'node-router': { x: 65, y: 20, label: 'Router' },
            'node-server': { x: 90, y: 80, label: 'Server' },
            'node-central': { x: 50, y: 50, label: 'Central', hidden: true }
        },
        mesh: {
            'node-client-a': { x: 15, y: 50, label: 'Client A' },
            'node-central': { x: 50, y: 20, label: 'Router A' },
            'node-router': { x: 50, y: 80, label: 'Router B' },
            'node-server': { x: 85, y: 50, label: 'Server' },
            'node-client-b': { x: 15, y: 15, label: 'Client B', hidden: true }
        }
    };

    const protocolMapping = {
        star: "Ethernet (CSMA/CD)",
        ring: "Token Ring (IEEE 802.5)",
        bus: "Bus (IEEE 802.3)",
        mesh: "OSPF Link State"
    };

    function printLog(message, isHeader = false) {
        if (!terminalLog) return;
        const line = document.createElement('div');
        line.style.marginBottom = "4px";
        if (isHeader) {
            line.style.color = "var(--secondary)";
            line.style.fontWeight = "bold";
        } else {
            line.style.color = "var(--text-muted)";
        }
        line.textContent = `> ${message}`;
        terminalLog.appendChild(line);
        terminalLog.parentElement.scrollTop = terminalLog.parentElement.scrollHeight;
    }

    function clearLog() {
        if (terminalLog) terminalLog.innerHTML = '';
    }

    function getAbsoluteCoords(element) {
        const parentRect = topologyCanvas.getBoundingClientRect();
        const elemRect = element.getBoundingClientRect();
        return {
            x: elemRect.left - parentRect.left + elemRect.width / 2,
            y: elemRect.top - parentRect.top + elemRect.height / 2
        };
    }

    // Draw connection lines on SVG
    function drawConnections() {
        if (!topologySvg) return;
        topologySvg.innerHTML = ''; // Clear lines
        
        const currentTopology = topologySelect.value;
        const layout = layouts[currentTopology];
        const canvasWidth = topologyCanvas.clientWidth;
        const canvasHeight = topologyCanvas.clientHeight;
        
        const nodes = Object.keys(layout);
        
        // Helper to draw a single SVG line
        function drawLine(id1, id2) {
            if (layout[id1].hidden || layout[id2].hidden) return;
            
            const n1 = document.getElementById(id1);
            const n2 = document.getElementById(id2);
            if (!n1 || !n2) return;
            
            const p1 = getAbsoluteCoords(n1);
            const p2 = getAbsoluteCoords(n2);
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', p1.x);
            line.setAttribute('y1', p1.y);
            line.setAttribute('x2', p2.x);
            line.setAttribute('y2', p2.y);
            line.setAttribute('class', 'connection-line');
            line.setAttribute('id', `line-${id1}-${id2}`);
            topologySvg.appendChild(line);
        }

        if (currentTopology === 'star') {
            // All nodes connect to node-central
            nodes.forEach(id => {
                if (id !== 'node-central') {
                    drawLine('node-central', id);
                }
            });
        } else if (currentTopology === 'ring') {
            // Sequential loop: Client A -> Client B -> Server -> Router -> Client A
            drawLine('node-client-a', 'node-client-b');
            drawLine('node-client-b', 'node-server');
            drawLine('node-server', 'node-router');
            drawLine('node-router', 'node-client-a');
        } else if (currentTopology === 'bus') {
            // Draw backbone line in SVG
            const p1_x = canvasWidth * 0.08;
            const p_y = canvasHeight * 0.5;
            const p2_x = canvasWidth * 0.92;
            
            const backbone = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            backbone.setAttribute('x1', p1_x);
            backbone.setAttribute('y1', p_y);
            backbone.setAttribute('x2', p2_x);
            backbone.setAttribute('y2', p_y);
            backbone.setAttribute('class', 'connection-line');
            backbone.setAttribute('id', 'backbone-line');
            topologySvg.appendChild(backbone);
            
            // Draw vertical drops to backbone for each visible node
            nodes.forEach(id => {
                const nodeInfo = layout[id];
                if (!nodeInfo.hidden) {
                    const n = document.getElementById(id);
                    const coords = getAbsoluteCoords(n);
                    
                    const drop = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    drop.setAttribute('x1', coords.x);
                    drop.setAttribute('y1', coords.y);
                    drop.setAttribute('x2', coords.x);
                    drop.setAttribute('y2', p_y);
                    drop.setAttribute('class', 'connection-line');
                    drop.setAttribute('id', `drop-${id}`);
                    topologySvg.appendChild(drop);
                }
            });
        } else if (currentTopology === 'mesh') {
            // Links: Client A, Router A (central), Router B (router), Server
            const meshNodes = ['node-client-a', 'node-central', 'node-router', 'node-server'];
            for (let i = 0; i < meshNodes.length; i++) {
                for (let j = i + 1; j < meshNodes.length; j++) {
                    drawLine(meshNodes[i], meshNodes[j]);
                }
            }
        }
    }

    // Position node coordinates dynamically based on layout
    function applyTopologyLayout() {
        const currentTopology = topologySelect.value;
        const layout = layouts[currentTopology];
        
        Object.keys(layout).forEach(id => {
            const nodeEl = document.getElementById(id);
            const data = layout[id];
            if (nodeEl) {
                if (data.hidden) {
                    nodeEl.classList.add('hidden');
                } else {
                    nodeEl.classList.remove('hidden');
                    nodeEl.style.left = `${data.x}%`;
                    nodeEl.style.top = `${data.y}%`;
                    
                    // Update node label text (mainly central node Switch vs Router A)
                    const labelEl = nodeEl.querySelector('.network-node-label');
                    if (labelEl) {
                        labelEl.textContent = data.label;
                    }
                }
            }
        });

        // Set protocol display
        if (statProtocol) statProtocol.textContent = protocolMapping[currentTopology];
        if (statHops) statHops.textContent = "0";
        if (statLatency) statLatency.textContent = "0ms";
        if (statCollision) statCollision.textContent = "None";
        
        clearLog();
        if (networkStatus) networkStatus.textContent = `Switched to ${currentTopology.toUpperCase()} topology. Nodes reconfigured.`;
        
        // Wait a brief frame for positions to settle, then draw lines
        setTimeout(drawConnections, 100);
    }

    // Trigger update on change
    if (topologySelect) {
        topologySelect.addEventListener('change', applyTopologyLayout);
        window.addEventListener('resize', drawConnections);
        // Initial setup
        setTimeout(applyTopologyLayout, 300);
    }

    // Highlight line inside SVG
    function highlightLink(id1, id2, highlight = true) {
        const line = document.getElementById(`line-${id1}-${id2}`) || document.getElementById(`line-${id2}-${id1}`);
        if (line) {
            if (highlight) line.classList.add('active');
            else line.classList.remove('active');
        }
    }

    // Highlight vertical drops for Bus topology
    function highlightDrop(nodeId, highlight = true) {
        const drop = document.getElementById(`drop-${nodeId}`);
        if (drop) {
            if (highlight) drop.classList.add('active');
            else drop.classList.remove('active');
        }
    }

    // Clear link highlights
    function clearLinkHighlights() {
        const lines = document.querySelectorAll('.connection-line');
        lines.forEach(l => l.classList.remove('active'));
        
        const nodes = document.querySelectorAll('.network-node');
        nodes.forEach(n => n.classList.remove('active', 'receiver'));
    }

    // Packet Transmission Simulation
    async function simulateTransmission() {
        const currentTopology = topologySelect.value;
        const senderId = `node-${senderSelect.value}`;
        const receiverId = `node-${receiverSelect.value}`;
        
        const senderEl = document.getElementById(senderId);
        const receiverEl = document.getElementById(receiverId);
        if (!senderEl || !receiverEl) return;
        
        // Disable controls
        btnSendPacket.disabled = true;
        topologySelect.disabled = true;
        senderSelect.disabled = true;
        receiverSelect.disabled = true;
        
        clearLog();
        clearLinkHighlights();
        
        const speed = parseInt(netSpeedSelect.value, 10);
        let hops = 0;
        let latency = 0;
        
        senderEl.classList.add('active');
        receiverEl.classList.add('receiver', 'active');
        
        printLog(`[ARP] ${senderSelect.value.toUpperCase()} broadcasting ARP Request...`, true);
        playTone(35);
        await sleep(600);
        
        const senderCoords = getAbsoluteCoords(senderEl);
        networkPacket.style.left = `${senderCoords.x}px`;
        networkPacket.style.top = `${senderCoords.y}px`;
        networkPacket.classList.add('visible');
        
        // Path discovery
        let path = [];
        if (currentTopology === 'star') {
            path = [senderId, 'node-central', receiverId];
        } else if (currentTopology === 'ring') {
            // Ring path sequential clockwise
            const ringOrder = ['node-client-a', 'node-client-b', 'node-server', 'node-router'];
            let sIdx = ringOrder.indexOf(senderId);
            let rIdx = ringOrder.indexOf(receiverId);
            
            path.push(senderId);
            let curr = sIdx;
            while (curr !== rIdx) {
                curr = (curr + 1) % ringOrder.length;
                path.push(ringOrder[curr]);
            }
        } else if (currentTopology === 'bus') {
            path = [senderId, 'backbone', receiverId];
        } else if (currentTopology === 'mesh') {
            // Mesh direct hop (since mesh connects everything) or via Router A
            if (senderId === 'node-client-a' && receiverId === 'node-server') {
                // Show indirect path to demonstrate routing logic!
                path = ['node-client-a', 'node-central', 'node-server'];
                printLog(`[OSPF] Routing Table chosen: Client A -> Router A -> Server (Cost: 2)`);
            } else {
                path = [senderId, receiverId];
            }
        }
        
        printLog(`[Transmit] Path resolved. Commencing transmission...`);
        await sleep(500);

        // Run Path hops
        if (currentTopology === 'bus') {
            // Bus Broadcast Animation
            const senderDropCoords = getAbsoluteCoords(senderEl);
            const backboneY = topologyCanvas.clientHeight * 0.5;
            
            // Hop 1: Sender to Backbone drop
            highlightDrop(senderId, true);
            networkPacket.style.left = `${senderDropCoords.x}px`;
            networkPacket.style.top = `${backboneY}px`;
            playTone(40);
            hops++;
            if (statHops) statHops.textContent = hops;
            if (statLatency) statLatency.textContent = `${hops * 15}ms`;
            printLog(`[Link] Packet dropping down vertical line to backbone...`);
            await sleep(speed);
            
            // Hop 2: Propagate horizontally along backbone & broadcast up all drops
            const backboneLine = document.getElementById('backbone-line');
            if (backboneLine) backboneLine.classList.add('active');
            
            // Move packet to receiver drop intersection
            const receiverCoords = getAbsoluteCoords(receiverEl);
            networkPacket.style.left = `${receiverCoords.x}px`;
            networkPacket.style.top = `${backboneY}px`;
            playTone(45);
            hops++;
            if (statHops) statHops.textContent = hops;
            if (statLatency) statLatency.textContent = `${hops * 15}ms`;
            printLog(`[Broadcast] Packet propagating horizontally. Broadcasting to all nodes...`);
            
            // Highlight all drops representing broad-cast
            const layout = layouts.bus;
            Object.keys(layout).forEach(id => {
                if (!layout[id].hidden && id !== senderId) {
                    highlightDrop(id, true);
                }
            });
            await sleep(speed);
            
            // Hop 3: Up drop to receiver
            highlightDrop(receiverId, true);
            networkPacket.style.left = `${receiverCoords.x}px`;
            networkPacket.style.top = `${receiverCoords.y}px`;
            playTone(55);
            hops++;
            if (statHops) statHops.textContent = hops;
            if (statLatency) statLatency.textContent = `${hops * 15}ms`;
            printLog(`[Filter] Nodes discard packet except target ${receiverSelect.value.toUpperCase()}`);
            await sleep(speed);

        } else {
            // Point-to-Point Hops
            for (let i = 0; i < path.length - 1; i++) {
                const u = path[i];
                const v = path[i + 1];
                const uNode = document.getElementById(u);
                const vNode = document.getElementById(v);
                
                vNode.classList.add('active');
                highlightLink(u, v, true);
                
                const vCoords = getAbsoluteCoords(vNode);
                networkPacket.style.left = `${vCoords.x}px`;
                networkPacket.style.top = `${vCoords.y}px`;
                
                hops++;
                playTone(40 + hops * 8);
                if (statHops) statHops.textContent = hops;
                if (statLatency) statLatency.textContent = `${hops * 12}ms`;
                
                const uLabel = u === 'node-central' ? layouts[currentTopology]['node-central'].label : u.replace('node-', '').toUpperCase();
                const vLabel = v === 'node-central' ? layouts[currentTopology]['node-central'].label : v.replace('node-', '').toUpperCase();
                printLog(`[Hop ${hops}] Packet forwarded: ${uLabel} -> ${vLabel}`);
                
                await sleep(speed);
            }
        }
        
        // Final success state
        networkPacket.classList.remove('visible');
        printLog(`[Success] Packet successfully received by destination ${receiverSelect.value.toUpperCase()}!`, true);
        if (networkStatus) networkStatus.textContent = `Routing completed. Packet successfully delivered in ${hops} hops.`;
        
        // Flash receiver green
        receiverEl.classList.remove('receiver');
        receiverEl.style.borderColor = '#27c93f';
        receiverEl.style.boxShadow = '0 0 10px #27c93f';
        playTone(80);
        await sleep(1000);
        
        // Reset element styles back to normal
        receiverEl.style.borderColor = '';
        receiverEl.style.boxShadow = '';
        clearLinkHighlights();
        
        // Enable controls
        btnSendPacket.disabled = false;
        topologySelect.disabled = false;
        senderSelect.disabled = false;
        receiverSelect.disabled = false;
    }

    if (btnSendPacket) {
        btnSendPacket.addEventListener('click', simulateTransmission);
    }

    // ----------------------------------------------------------------
    // [NEW] LogicLoops (Nested Loops Visualizer) Logic
    // ----------------------------------------------------------------
    const loopPatternSelect = document.getElementById('loop-pattern-select');
    const loopRowsSelect = document.getElementById('loop-rows-select');
    const loopSpeedSelect = document.getElementById('loop-speed-select');
    const btnDrawLoops = document.getElementById('btn-draw-loops');
    const loopsConsole = document.getElementById('loops-console');
    const loopStatI = document.getElementById('loop-stat-i');
    const loopStatJ = document.getElementById('loop-stat-j');
    const loopStatChar = document.getElementById('loop-stat-char');
    const loopStatus = document.getElementById('loop-status');
    const loopTraceCode = document.getElementById('loop-trace-code');

    let isDrawingLoops = false;

    function highlightLoopLine(lineNum) {
        if (!loopTraceCode) return;
        for (let l = 1; l <= 7; l++) {
            const el = document.getElementById(`lp-line-${l}`);
            if (el) {
                if (l === lineNum) {
                    el.classList.add('highlight');
                } else {
                    el.classList.remove('highlight');
                }
            }
        }
    }

    function shouldPrintChar(pattern, i, j, rows) {
        if (pattern === 'pyramid') {
            return j <= i;
        } else if (pattern === 'inverted') {
            return j <= (rows - i + 1);
        } else if (pattern === 'square') {
            return i === 1 || i === rows || j === 1 || j === rows;
        }
        return false;
    }

    async function drawLoopsPattern() {
        if (isDrawingLoops) return;
        if (!loopsConsole || !btnDrawLoops) return;

        isDrawingLoops = true;
        btnDrawLoops.disabled = true;
        if (loopPatternSelect) loopPatternSelect.disabled = true;
        if (loopRowsSelect) loopRowsSelect.disabled = true;
        if (loopSpeedSelect) loopSpeedSelect.disabled = true;

        loopsConsole.innerHTML = '';
        if (loopStatus) loopStatus.textContent = 'Drawing pattern step-by-step...';

        const pattern = loopPatternSelect ? loopPatternSelect.value : 'pyramid';
        const rows = loopRowsSelect ? parseInt(loopRowsSelect.value, 10) : 4;
        const speed = loopSpeedSelect ? parseInt(loopSpeedSelect.value, 10) : 400;

        for (let i = 1; i <= rows; i++) {
            highlightLoopLine(1);
            if (loopStatI) loopStatI.textContent = i;
            if (loopStatJ) loopStatJ.textContent = '-';
            if (loopStatChar) loopStatChar.textContent = '-';
            
            // Create a row container
            const rowDiv = document.createElement('div');
            rowDiv.className = 'console-row';
            loopsConsole.appendChild(rowDiv);

            playTone(35);
            await sleep(speed);

            highlightLoopLine(2);
            await sleep(speed);

            for (let j = 1; j <= rows; j++) {
                if (loopStatJ) loopStatJ.textContent = j;
                
                const isStar = shouldPrintChar(pattern, i, j, rows);
                
                // Create cell
                const cell = document.createElement('div');
                cell.className = `console-cell ${isStar ? 'star' : 'space'}`;
                cell.textContent = isStar ? '*' : '·';
                rowDiv.appendChild(cell);
                cell.classList.add('active-draw');

                if (isStar) {
                    highlightLoopLine(3);
                    if (loopStatChar) loopStatChar.textContent = '*';
                    playTone(45 + i * 5 + j * 3);
                } else {
                    highlightLoopLine(4);
                    if (loopStatChar) loopStatChar.textContent = 'Space';
                    playTone(25 + i * 2);
                }

                // Force reflow and add visible class for transition
                cell.offsetHeight;
                cell.classList.add('visible');

                await sleep(speed);
                cell.classList.remove('active-draw');

                highlightLoopLine(5);
                await sleep(speed);
            }

            highlightLoopLine(6);
            if (loopStatChar) loopStatChar.textContent = 'Newline';
            playTone(30);
            await sleep(speed);

            highlightLoopLine(7);
            await sleep(speed);
        }

        // Clean up highlights
        highlightLoopLine(0);
        if (loopStatI) loopStatI.textContent = rows;
        if (loopStatJ) loopStatJ.textContent = rows;
        if (loopStatChar) loopStatChar.textContent = 'Done';
        if (loopStatus) loopStatus.textContent = 'Drawing completed! Code executed successfully.';

        isDrawingLoops = false;
        btnDrawLoops.disabled = false;
        if (loopPatternSelect) loopPatternSelect.disabled = false;
        if (loopRowsSelect) loopRowsSelect.disabled = false;
        if (loopSpeedSelect) loopSpeedSelect.disabled = false;
    }

    if (btnDrawLoops) {
        btnDrawLoops.addEventListener('click', drawLoopsPattern);
    }

    // ----------------------------------------------------------------
    // [NEW] WebCraft Animate (CSS Box Model Visualizer) Logic
    // ----------------------------------------------------------------
    const sliderMargin = document.getElementById('slider-margin');
    const sliderPadding = document.getElementById('slider-padding');
    const sliderBorder = document.getElementById('slider-border');
    const selectSizing = document.getElementById('select-sizing');
    
    const wcTotalWidth = document.getElementById('wc-total-width');
    const wcTotalHeight = document.getElementById('wc-total-height');
    const wcFormulaW = document.getElementById('wc-formula-w');
    const wcFormulaH = document.getElementById('wc-formula-h');
    const webcraftStatus = document.getElementById('webcraft-status');

    function updateBoxModel() {
        if (!sliderMargin || !sliderPadding || !sliderBorder || !selectSizing) return;

        const margin = parseInt(sliderMargin.value, 10);
        const padding = parseInt(sliderPadding.value, 10);
        const border = parseInt(sliderBorder.value, 10);
        const sizing = selectSizing.value;

        const baseW = 100;
        const baseH = 45;

        let contentW = baseW;
        let contentH = baseH;
        let totalW = 0;
        let totalH = 0;

        if (sizing === 'content-box') {
            contentW = baseW;
            contentH = baseH;
            totalW = baseW + 2 * (padding + border + margin);
            totalH = baseH + 2 * (padding + border + margin);
        } else {
            // border-box: content absorbs padding & border
            contentW = Math.max(10, baseW - 2 * (padding + border));
            contentH = Math.max(5, baseH - 2 * (padding + border));
            totalW = baseW + 2 * margin;
            totalH = baseH + 2 * margin;
        }

        // Apply style properties to box container
        const boxContainer = document.querySelector('.box-model-container');
        if (boxContainer) {
            boxContainer.style.setProperty('--m-padding', `${margin}px`);
            boxContainer.style.setProperty('--b-width', `${border}px`);
            boxContainer.style.setProperty('--p-padding', `${padding}px`);
            boxContainer.style.setProperty('--c-width', `${contentW}px`);
            boxContainer.style.setProperty('--c-height', `${contentH}px`);
        }

        // Update stats
        if (wcTotalWidth) wcTotalWidth.textContent = `${totalW}px`;
        if (wcTotalHeight) wcTotalHeight.textContent = `${totalH}px`;

        // Update formulas and status
        if (sizing === 'content-box') {
            if (wcFormulaW) wcFormulaW.textContent = `Width = Content(${baseW}) + 2*(Padding(${padding}) + Border(${border}) + Margin(${margin})) = ${totalW}px`;
            if (wcFormulaH) wcFormulaH.textContent = `Height = Content(${baseH}) + 2*(Padding(${padding}) + Border(${border}) + Margin(${margin})) = ${totalH}px`;
            if (webcraftStatus) webcraftStatus.textContent = 'Box-sizing is content-box. Padding & Border add to outer dimension.';
        } else {
            if (wcFormulaW) wcFormulaW.textContent = `Width = Border-Box(${baseW}) + 2*Margin(${margin}) = ${totalW}px (Content: ${contentW}px)`;
            if (wcFormulaH) wcFormulaH.textContent = `Height = Border-Box(${baseH}) + 2*Margin(${margin}) = ${totalH}px (Content: ${contentH}px)`;
            if (webcraftStatus) webcraftStatus.textContent = 'Box-sizing is border-box. Padding & Border are absorbed into width/height.';
        }
    }

    // Set listeners and sound triggering
    if (sliderMargin) {
        sliderMargin.addEventListener('input', () => {
            updateBoxModel();
            playTone(30 + parseInt(sliderMargin.value, 10));
        });
    }
    if (sliderPadding) {
        sliderPadding.addEventListener('input', () => {
            updateBoxModel();
            playTone(40 + parseInt(sliderPadding.value, 10));
        });
    }
    if (sliderBorder) {
        sliderBorder.addEventListener('input', () => {
            updateBoxModel();
            playTone(50 + parseInt(sliderBorder.value, 10) * 2);
        });
    }
    if (selectSizing) {
        selectSizing.addEventListener('change', () => {
            updateBoxModel();
            playTone(60);
        });
    }

    // Initialize Box Model values on load
    updateBoxModel();

    // ----------------------------------------------------------------

    // 8. GATE/NET College Predictor Logic
    // ----------------------------------------------------------------
    const gateSlider = document.getElementById('gate-marks-slider');
    const categorySelect = document.getElementById('gate-category');
    const marksDisplay = document.getElementById('marks-display');
    const predictedScore = document.getElementById('predicted-score');
    const predictedRank = document.getElementById('predicted-rank');
    const predictedColleges = document.getElementById('predicted-colleges');

    function predictCSOpportunities() {
        if (!gateSlider || !categorySelect) return;
        const marks = parseInt(gateSlider.value, 10);
        const category = categorySelect.value;

        // Display updated marks
        if (marksDisplay) marksDisplay.textContent = marks;

        // 1. Predict Score (Piecewise linear approximation for GATE CSE)
        let score = 250;
        if (marks < 30) {
            score = 250 + (marks - 20) * 10;
        } else if (marks < 45) {
            score = 350 + (marks - 30) * 12;
        } else if (marks < 60) {
            score = 530 + (marks - 45) * 14;
        } else if (marks < 80) {
            score = 740 + (marks - 60) * 11;
        } else {
            score = 960 + (marks - 80) * 2;
        }
        score = Math.min(1000, Math.max(100, Math.round(score)));

        // 2. Predict Rank
        let rank = "~15000+";
        if (marks >= 85) rank = `~1 - 25`;
        else if (marks >= 75) rank = `~26 - 120`;
        else if (marks >= 65) rank = `~121 - 380`;
        else if (marks >= 55) rank = `~381 - 1400`;
        else if (marks >= 45) rank = `~1401 - 3500`;
        else if (marks >= 35) rank = `~3501 - 7000`;
        else if (marks >= 28) rank = `~7001 - 12000`;

        // 3. College target opportunities based on Category
        let colleges = "";
        if (category === 'general') {
            if (marks >= 75) colleges = "IIT Bombay (Direct M.Tech), IIT Madras, IISc Bangalore, Top PSU SDE jobs";
            else if (marks >= 60) colleges = "IIT Delhi, IIT Kharagpur, IIT Roorkee, NIT Trichy (CSE), NIT Surathkal";
            else if (marks >= 45) colleges = "Newer IITs (Ropar/Mandi), Top NITs, IIIT Gwalior, PEC Chandigarh";
            else if (marks >= 28) colleges = "NIT Jalandhar, State Engineering Universities (DTU/NSUT PG), Private CS Labs";
            else colleges = "Cut-off not cleared for General. Recommended: Revision of DBMS/OS/Networks.";
        } else if (category === 'obc') {
            if (marks >= 70) colleges = "IIT Bombay (M.Tech), IIT Madras, IISc Bangalore, PSU recruitment interviews";
            else if (marks >= 55) colleges = "IIT Delhi, IIT Roorkee, IIT Kanpur, NIT Trichy, NIT Warangal (CSE)";
            else if (marks >= 40) colleges = "Newer IITs (Ropar/Mandi), NIT Calicut, IIIT Allahabad, PEC CSE";
            else if (marks >= 25) colleges = "State Engineering Universities, NIT Hamirpur, Private PG colleges";
            else colleges = "Cut-off not cleared for OBC. Recommended: revision of DSA and COA fundamentals.";
        } else { // SC / ST
            if (marks >= 55) colleges = "IIT Bombay (M.Tech), IIT Madras, IISc Bangalore, PSU Direct selection (IOCL/ONGC)";
            else if (marks >= 45) colleges = "IIT Delhi, IIT Roorkee, IIT Kanpur, IIT Kharagpur (Direct M.Tech)";
            else if (marks >= 30) colleges = "Newer IITs, NIT Trichy, NIT Warangal, IIIT Allahabad (CSE)";
            else if (marks >= 20) colleges = "All NITs, State Government Engineering Colleges, MHRD PG Scholarships";
            else colleges = "GATE qualification threshold not met. Recommended: basic programming languages and logic loops.";
        }

        // Update DOM
        if (predictedScore) predictedScore.textContent = `~${score}/1000`;
        if (predictedRank) predictedRank.textContent = rank;
        if (predictedColleges) predictedColleges.textContent = colleges;
    }

    if (gateSlider && categorySelect) {
        gateSlider.addEventListener('input', predictCSOpportunities);
        categorySelect.addEventListener('change', predictCSOpportunities);
        // Initial run
        predictCSOpportunities();
    }

    // ----------------------------------------------------------------
    // 9. Daily CS MCQ Quiz Logic
    // ----------------------------------------------------------------
    const quizOptions = document.querySelectorAll('.quiz-opt-btn');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizStatus = document.getElementById('quiz-feedback-status');
    const quizExplanation = document.getElementById('quiz-feedback-explanation');

    quizOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const isCorrect = opt.getAttribute('data-correct') === 'true';

            // Disable all buttons and show colors
            quizOptions.forEach(btn => {
                btn.disabled = true;
                if (btn.getAttribute('data-correct') === 'true') {
                    btn.style.backgroundColor = 'rgba(39, 201, 63, 0.15)';
                    btn.style.borderColor = '#27c93f';
                    btn.style.color = '#27c93f';
                } else {
                    btn.style.opacity = '0.5';
                }
            });

            // Highlight clicked button
            if (isCorrect) {
                opt.style.backgroundColor = 'rgba(39, 201, 63, 0.25)';
                opt.style.borderColor = '#27c93f';
                opt.style.color = '#27c93f';
                if (quizStatus) quizStatus.textContent = '🎉 Correct Answer!';
                if (quizStatus) quizStatus.style.color = '#27c93f';
            } else {
                opt.style.backgroundColor = 'rgba(255, 95, 86, 0.2)';
                opt.style.borderColor = '#ff5f56';
                opt.style.color = '#ff5f56';
                opt.style.opacity = '1'; // keep fully visible
                if (quizStatus) quizStatus.textContent = '❌ Incorrect. Try again tomorrow!';
                if (quizStatus) quizStatus.style.color = '#ff5f56';
            }

            // Show feedback explanation
            if (quizFeedback) {
                quizFeedback.classList.remove('hidden');
            }
        });
    });

    // ----------------------------------------------------------------
    // 10. Student Mock Scorecard Simulator Logic
    // ----------------------------------------------------------------
    const studentSelect = document.getElementById('mock-student-select');
    const scoreDsa = document.getElementById('score-dsa');
    const scoreCore = document.getElementById('score-core');
    const scoreDesign = document.getElementById('score-design');
    const barDsa = document.getElementById('bar-dsa');
    const barCore = document.getElementById('bar-core');
    const barDesign = document.getElementById('bar-design');
    const feedbackText = document.getElementById('simulator-feedback-text');

    const studentData = {
        rohan: {
            dsa: "8.5/10", dsaW: "85%",
            core: "8.0/10", coreW: "80%",
            design: "7.0/10", designW: "70%",
            feedback: "Rohan's logic building in Tree traversals is solid. Needs to optimize recursion execution stack space. Web backend portfolio is well-built."
        },
        neha: {
            dsa: "7.5/10", dsaW: "75%",
            core: "9.5/10", coreW: "95%",
            design: "8.5/10", designW: "85%",
            feedback: "Neha has exceptional clarity in relational algebra and transaction states (DBMS). Operating system process synchronization concepts are strong. Ready for UGC NET JRF."
        },
        vijay: {
            dsa: "9.5/10", dsaW: "95%",
            core: "9.0/10", coreW: "90%",
            design: "8.0/10", designW: "80%",
            feedback: "Vijay's math and programming bases are brilliant. Cache mapping and pipelining math in COA are perfect. Focus on compiler parsing syntax tables to hit Top 100."
        }
    };

    if (studentSelect) {
        studentSelect.addEventListener('change', () => {
            const data = studentData[studentSelect.value];
            if (!data) return;

            // Update scores
            if (scoreDsa) scoreDsa.textContent = data.dsa;
            if (scoreCore) scoreCore.textContent = data.core;
            if (scoreDesign) scoreDesign.textContent = data.design;

            // Update progress bars
            if (barDsa) barDsa.style.width = data.dsaW;
            if (barCore) barCore.style.width = data.coreW;
            if (barDesign) barDesign.style.width = data.designW;

            // Update feedback
            if (feedbackText) feedbackText.textContent = `"${data.feedback}"`;
        });
    }

    // ----------------------------------------------------------------
    // 11. Contact Form Query Submission Mock
    // ----------------------------------------------------------------
    const queryForm = document.getElementById('queryForm');
    const successModal = document.getElementById('formSuccessModal');
    const btnCloseModal = document.getElementById('btn-close-modal');

    if (queryForm && successModal && btnCloseModal) {
        queryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show modal
            successModal.classList.remove('hidden');
            // Disable document scrolling
            document.body.style.overflow = 'hidden';
        });

        btnCloseModal.addEventListener('click', () => {
            // Hide modal
            successModal.classList.add('hidden');
            // Restore scrolling
            document.body.style.overflow = 'auto';
            // Reset form fields
            queryForm.reset();
        });
    }

    // ----------------------------------------------------------------
    // [NEW] NeuralLink (Neural Network Visualizer) Logic
    // ----------------------------------------------------------------
    const nnInputsSelect = document.getElementById('nn-inputs');
    const nnHiddenSelect = document.getElementById('nn-hidden');
    const nnActivationSelect = document.getElementById('nn-activation');
    const btnRunNN = document.getElementById('btn-run-nn');
    const neuralSvg = document.getElementById('neural-svg');
    const neuralNodesWrapper = document.getElementById('neural-nodes-wrapper');
    const nnStatInput = document.getElementById('nn-stat-input');
    const nnStatSum = document.getElementById('nn-stat-sum');
    const nnStatAct = document.getElementById('nn-stat-act');
    const nnStatOutput = document.getElementById('nn-stat-output');
    const nnStatus = document.getElementById('nn-status');
    const nnTraceCode = document.getElementById('nn-trace-code');

    let isRunningNN = false;
    let inputNodes = [];
    let hiddenNodes = [];
    let outputNodeObj = null;
    let nnConnections = [];

    // Activation Functions
    const activations = {
        sigmoid: {
            calc: z => 1 / (1 + Math.exp(-z)),
            deriv: a => a * (1 - a)
        },
        relu: {
            calc: z => Math.max(0, z),
            deriv: a => a > 0 ? 1 : 0
        },
        tanh: {
            calc: z => Math.tanh(z),
            deriv: a => 1 - a * a
        }
    };

    function highlightNNLine(lineNum) {
        if (!nnTraceCode) return;
        for (let l = 1; l <= 4; l++) {
            const el = document.getElementById(`nn-line-${l}`);
            if (el) {
                if (l === lineNum) {
                    el.classList.add('highlight');
                } else {
                    el.classList.remove('highlight');
                }
            }
        }
    }

    // Initialize Network Visual nodes and paths
    function initNeuralNetwork() {
        if (!neuralSvg || !neuralNodesWrapper) return;

        // Clear previous
        neuralSvg.innerHTML = '';
        neuralNodesWrapper.innerHTML = '';
        inputNodes = [];
        hiddenNodes = [];
        nnConnections = [];

        const inputsCount = nnInputsSelect ? parseInt(nnInputsSelect.value, 10) : 2;
        const hiddenCount = nnHiddenSelect ? parseInt(nnHiddenSelect.value, 10) : 3;

        const canvasWidth = 500; // fit inside container width
        const canvasHeight = 160;

        // Coordinates
        const xInput = 80;
        const xHidden = 250;
        const xOutput = 420;

        // 1. Create Input Nodes
        for (let i = 0; i < inputsCount; i++) {
            const y = canvasHeight / 2 + (i - (inputsCount - 1) / 2) * 40;
            const node = { id: `in-${i}`, x: xInput, y: y, type: 'input' };
            inputNodes.push(node);
            createNodeEl(node, `X${i+1}`);
        }

        // 2. Create Hidden Nodes
        for (let i = 0; i < hiddenCount; i++) {
            const y = canvasHeight / 2 + (i - (hiddenCount - 1) / 2) * 32;
            const node = { id: `hid-${i}`, x: xHidden, y: y, type: 'hidden' };
            hiddenNodes.push(node);
            createNodeEl(node, `H${i+1}`);
        }

        // 3. Create Output Node
        const outputNode = { id: 'out-0', x: xOutput, y: canvasHeight / 2, type: 'output' };
        outputNodeObj = outputNode;
        createNodeEl(outputNode, 'ŷ');

        // 4. Create connections (SVG lines)
        // Input to Hidden
        for (let i = 0; i < inputsCount; i++) {
            for (let h = 0; h < hiddenCount; h++) {
                const line = createSvgLine(inputNodes[i], hiddenNodes[h], `line-ih-${i}-${h}`);
                nnConnections.push({ el: line, from: inputNodes[i].id, to: hiddenNodes[h].id });
            }
        }

        // Hidden to Output
        for (let h = 0; h < hiddenCount; h++) {
            const line = createSvgLine(hiddenNodes[h], outputNode, `line-ho-${h}-0`);
            nnConnections.push({ el: line, from: hiddenNodes[h].id, to: outputNode.id });
        }
    }

    function createNodeEl(node, label) {
        const div = document.createElement('div');
        div.className = 'neural-node' + (node.type === 'output' ? ' output-node' : '');
        div.style.left = `${node.x}px`;
        div.style.top = `${node.y}px`;
        div.id = node.id;
        
        const labelSpan = document.createElement('span');
        labelSpan.className = 'neural-node-label';
        labelSpan.textContent = label;
        div.appendChild(labelSpan);

        neuralNodesWrapper.appendChild(div);
    }

    function createSvgLine(fromNode, toNode, id) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}`);
        path.setAttribute('class', 'neural-connection');
        path.setAttribute('id', id);
        neuralSvg.appendChild(path);
        return path;
    }

    async function runForwardPass() {
        if (isRunningNN) return;
        isRunningNN = true;
        
        if (btnRunNN) btnRunNN.disabled = true;
        if (nnInputsSelect) nnInputsSelect.disabled = true;
        if (nnHiddenSelect) nnHiddenSelect.disabled = true;
        if (nnActivationSelect) nnActivationSelect.disabled = true;

        if (nnStatus) nnStatus.textContent = 'Inputs generated. Feeding forward...';

        const inputsCount = nnInputsSelect ? parseInt(nnInputsSelect.value, 10) : 2;
        const hiddenCount = nnHiddenSelect ? parseInt(nnHiddenSelect.value, 10) : 3;
        const activationKey = nnActivationSelect ? nnActivationSelect.value : 'sigmoid';
        const activation = activations[activationKey];

        // Generate inputs
        const inputs = Array.from({ length: inputsCount }, () => parseFloat((0.2 + Math.random() * 0.7).toFixed(1)));
        if (nnStatInput) nnStatInput.textContent = inputs.join(', ');

        // Reset visual active states
        document.querySelectorAll('.neural-node').forEach(n => n.classList.remove('active'));
        document.querySelectorAll('.neural-connection').forEach(c => {
            c.classList.remove('active');
            c.classList.remove('active-output');
        });

        // 1. Highlight Input nodes
        inputNodes.forEach(node => {
            const el = document.getElementById(node.id);
            if (el) el.classList.add('active');
        });
        playTone(40);
        await sleep(600);

        // 2. Feedforward Input to Hidden
        highlightNNLine(1);
        nnConnections.forEach(conn => {
            if (conn.from.startsWith('in-')) {
                conn.el.classList.add('active');
            }
        });
        playTone(50);
        
        // Calculate hidden activations
        // Random static weights just for simulation
        const weightsIH = [
            [0.5, -0.6, 0.8, -0.4],
            [0.7, 0.3, -0.2, 0.9],
            [-0.3, 0.8, 0.5, 0.1]
        ];
        const biasH = 0.1;
        let hiddenSums = [];
        let hiddenOutputs = [];

        for (let h = 0; h < hiddenCount; h++) {
            let sum = biasH;
            for (let i = 0; i < inputsCount; i++) {
                sum += inputs[i] * (weightsIH[i] ? weightsIH[i][h] || 0.1 : 0.2);
            }
            hiddenSums.push(sum);
        }

        if (nnStatSum) nnStatSum.textContent = hiddenSums.map(s => s.toFixed(2)).join(', ');
        await sleep(800);

        // 3. Activate Hidden nodes
        highlightNNLine(2);
        hiddenNodes.forEach((node, h) => {
            const el = document.getElementById(node.id);
            if (el) el.classList.add('active');
            hiddenOutputs.push(activation.calc(hiddenSums[h]));
        });
        if (nnStatAct) nnStatAct.textContent = hiddenOutputs.map(o => o.toFixed(2)).join(', ');
        playTone(60);
        await sleep(800);

        // 4. Feedforward Hidden to Output
        highlightNNLine(3);
        nnConnections.forEach(conn => {
            if (conn.from.startsWith('hid-') && conn.to === 'out-0') {
                conn.el.classList.add('active-output');
            }
        });
        playTone(70);

        const weightsHO = [0.4, -0.8, 0.9, 0.5];
        const biasO = -0.2;
        let outputSum = biasO;
        for (let h = 0; h < hiddenCount; h++) {
            outputSum += hiddenOutputs[h] * (weightsHO[h] || 0.3);
        }
        await sleep(800);

        // 5. Activate Output Node
        highlightNNLine(4);
        const finalOutput = activation.calc(outputSum);
        if (outputNodeObj) {
            const el = document.getElementById(outputNodeObj.id);
            if (el) el.classList.add('active');
        }
        if (nnStatOutput) nnStatOutput.textContent = finalOutput.toFixed(3);
        playTone(85);
        
        if (nnStatus) nnStatus.textContent = `Forward propagation finished! Output prediction completed.`;
        
        await sleep(1000);
        highlightNNLine(0);

        isRunningNN = false;
        if (btnRunNN) btnRunNN.disabled = false;
        if (nnInputsSelect) nnInputsSelect.disabled = false;
        if (nnHiddenSelect) nnHiddenSelect.disabled = false;
        if (nnActivationSelect) nnActivationSelect.disabled = false;
    }

    if (btnRunNN) {
        btnRunNN.addEventListener('click', runForwardPass);
    }
    if (nnInputsSelect) {
        nnInputsSelect.addEventListener('change', initNeuralNetwork);
    }
    if (nnHiddenSelect) {
        nnHiddenSelect.addEventListener('change', initNeuralNetwork);
    }

    // Initialize NN visual layout on page load
    initNeuralNetwork();


    // ----------------------------------------------------------------
    // [NEW] SQL Join Visualizer Logic
    // ----------------------------------------------------------------
    const sqlJoinSelect = document.getElementById('sql-join-select');
    const btnRunSql = document.getElementById('btn-run-sql');
    const vennLeft = document.getElementById('venn-left');
    const vennRight = document.getElementById('venn-right');
    const vennIntersection = document.getElementById('venn-intersection');
    const sqlQueryText = document.getElementById('sql-query-text');
    const sqlResultTableBody = document.querySelector('#sql-result-table tbody');
    const sqlStatus = document.getElementById('sql-status');

    const sqlStatMatched = document.getElementById('sql-stat-matched');
    const sqlStatUnmatched = document.getElementById('sql-stat-unmatched');
    const sqlStatTotal = document.getElementById('sql-stat-total');

    let isExecutingSql = false;

    // Database Tables Dataset
    const tableA_Students = [
        { id: 1, name: 'Rohan' },
        { id: 2, name: 'Neha' },
        { id: 3, name: 'Vijay' },
        { id: 4, name: 'Priya' }
    ];

    const tableB_Enrollments = [
        { student_id: 1, course: 'DSA Star' },
        { student_id: 2, course: 'OS & Network' },
        { student_id: 1, course: 'WebCraft Pro' },
        { student_id: 5, course: 'Compiler Dev' } // Student ID 5 doesn't exist in Table A
    ];

    function updateSQLQueryDisplay() {
        if (!sqlJoinSelect || !sqlQueryText) return;
        const joinType = sqlJoinSelect.value;
        let query = '';

        if (joinType === 'inner') {
            query = 'SELECT A.name, B.course FROM Students A INNER JOIN Enrollments B ON A.id = B.student_id;';
        } else if (joinType === 'left') {
            query = 'SELECT A.name, B.course FROM Students A LEFT JOIN Enrollments B ON A.id = B.student_id;';
        } else if (joinType === 'right') {
            query = 'SELECT A.name, B.course FROM Students A RIGHT JOIN Enrollments B ON A.id = B.student_id;';
        } else if (joinType === 'full') {
            query = 'SELECT A.name, B.course FROM Students A FULL OUTER JOIN Enrollments B ON A.id = B.student_id;';
        }

        sqlQueryText.textContent = query;
    }

    async function executeSQLJoin() {
        if (isExecutingSql) return;
        isExecutingSql = true;

        if (btnRunSql) btnRunSql.disabled = true;
        if (sqlJoinSelect) sqlJoinSelect.disabled = true;

        if (sqlStatus) sqlStatus.textContent = 'Connecting to database and index scanning...';
        
        // Reset diagram active states
        if (vennLeft) vennLeft.classList.remove('active');
        if (vennRight) vennRight.classList.remove('active');
        if (vennIntersection) vennIntersection.classList.remove('active');

        // Clear result table
        if (sqlResultTableBody) sqlResultTableBody.innerHTML = '';
        
        playTone(35);
        await sleep(500);

        const joinType = sqlJoinSelect ? sqlJoinSelect.value : 'inner';

        // 1. Venn Diagram highlighting
        if (joinType === 'inner') {
            if (vennIntersection) vennIntersection.classList.add('active');
        } else if (joinType === 'left') {
            if (vennLeft) vennLeft.classList.add('active');
            if (vennIntersection) vennIntersection.classList.add('active');
        } else if (joinType === 'right') {
            if (vennRight) vennRight.classList.add('active');
            if (vennIntersection) vennIntersection.classList.add('active');
        } else if (joinType === 'full') {
            if (vennLeft) vennLeft.classList.add('active');
            if (vennRight) vennRight.classList.add('active');
            if (vennIntersection) vennIntersection.classList.add('active');
        }
        playTone(50);
        await sleep(500);

        // 2. Perform joining math and build table rows
        let resultRows = [];
        let matchedCount = 0;
        let unmatchedCount = 0;

        // INNER JOIN logic
        if (joinType === 'inner') {
            tableA_Students.forEach(student => {
                const enrolls = tableB_Enrollments.filter(e => e.student_id === student.id);
                if (enrolls.length > 0) {
                    enrolls.forEach(e => {
                        resultRows.push({ name: student.name, course: e.course, joined: true });
                        matchedCount++;
                    });
                }
            });
        } 
        // LEFT JOIN logic
        else if (joinType === 'left') {
            tableA_Students.forEach(student => {
                const enrolls = tableB_Enrollments.filter(e => e.student_id === student.id);
                if (enrolls.length > 0) {
                    enrolls.forEach(e => {
                        resultRows.push({ name: student.name, course: e.course, joined: true });
                        matchedCount++;
                    });
                } else {
                    resultRows.push({ name: student.name, course: 'NULL', joined: false });
                    unmatchedCount++;
                }
            });
        } 
        // RIGHT JOIN logic
        else if (joinType === 'right') {
            tableB_Enrollments.forEach(enroll => {
                const student = tableA_Students.find(s => s.id === enroll.student_id);
                if (student) {
                    resultRows.push({ name: student.name, course: enroll.course, joined: true });
                    matchedCount++;
                } else {
                    resultRows.push({ name: 'NULL', course: enroll.course, joined: false });
                    unmatchedCount++;
                }
            });
        } 
        // FULL OUTER JOIN logic
        else if (joinType === 'full') {
            // Table A left records + Table B unmatched right records
            let joinedIds = new Set();
            tableA_Students.forEach(student => {
                const enrolls = tableB_Enrollments.filter(e => e.student_id === student.id);
                if (enrolls.length > 0) {
                    enrolls.forEach(e => {
                        resultRows.push({ name: student.name, course: e.course, joined: true });
                        matchedCount++;
                        joinedIds.add(student.id);
                    });
                } else {
                    resultRows.push({ name: student.name, course: 'NULL', joined: false });
                    unmatchedCount++;
                }
            });

            tableB_Enrollments.forEach(enroll => {
                const student = tableA_Students.find(s => s.id === enroll.student_id);
                if (!student) {
                    resultRows.push({ name: 'NULL', course: enroll.course, joined: false });
                    unmatchedCount++;
                }
            });
        }

        // Render rows step-by-step
        for (let idx = 0; idx < resultRows.length; idx++) {
            const rowData = resultRows[idx];
            const tr = document.createElement('tr');
            
            const tdName = document.createElement('td');
            tdName.textContent = rowData.name;
            const tdCourse = document.createElement('td');
            tdCourse.textContent = rowData.course;
            
            tr.appendChild(tdName);
            tr.appendChild(tdCourse);

            if (sqlResultTableBody) {
                sqlResultTableBody.appendChild(tr);
            }

            // Animate row entrance
            if (rowData.joined) {
                tr.classList.add('sql-row-joined');
                playTone(60 + idx * 4);
            } else {
                playTone(40 + idx * 2);
            }

            await sleep(250);
        }

        // Update stats
        if (sqlStatMatched) sqlStatMatched.textContent = matchedCount;
        if (sqlStatUnmatched) sqlStatUnmatched.textContent = unmatchedCount;
        if (sqlStatTotal) sqlStatTotal.textContent = resultRows.length;

        if (sqlStatus) sqlStatus.textContent = `JOIN executed. Query returned ${resultRows.length} rows in 0.02ms.`;
        
        isExecutingSql = false;
        if (btnRunSql) btnRunSql.disabled = false;
        if (sqlJoinSelect) sqlJoinSelect.disabled = false;
    }

    if (btnRunSql) {
        btnRunSql.addEventListener('click', executeSQLJoin);
    }
    if (sqlJoinSelect) {
        sqlJoinSelect.addEventListener('change', () => {
            updateSQLQueryDisplay();
            playTone(45);
        });
    }

    // Initialize SQL display query on startup
    updateSQLQueryDisplay();


    // ----------------------------------------------------------------
    // 12. Dark/Light Theme Toggle Logic
    // ----------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeToggleIcon = document.getElementById('themeToggleIcon');

    // SVGs for Sun and Moon
    const sunIconSVG = `<circle cx="12" cy="12" r="5"></circle>
<line x1="12" y1="1" x2="12" y2="3"></line>
<line x1="12" y1="21" x2="12" y2="23"></line>
<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
<line x1="1" y1="12" x2="3" y2="12"></line>
<line x1="21" y1="12" x2="23" y2="12"></line>
<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;

    const moonIconSVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;

    // Check saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        if (themeToggleIcon) themeToggleIcon.innerHTML = sunIconSVG;
    } else {
        document.body.classList.remove('light-theme');
        if (themeToggleIcon) themeToggleIcon.innerHTML = moonIconSVG;
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            
            // Save theme
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            
            // Swap icon
            if (themeToggleIcon) {
                themeToggleIcon.innerHTML = isLight ? sunIconSVG : moonIconSVG;
            }

            // Play tone
            playTone(isLight ? 75 : 55);
        });
    }
});
