/**
 * ====================================================================
 *   FOR YOU, MELODY - SPECIAL SURPRISE WEBSITE
 *   JavaScript Core Logic - Part 1
 *   Developed by Shaikh Jubair
 * ====================================================================
 */

// ==========================================
// 1. DOM ELEMENTS & GLOBAL STATE SETUP
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Application State ---
    const appState = {
        isMusicPlaying: false,
        isEnvelopeOpen: false,
        isSurpriseActivated: false,
        currentSongIndex: 0
    };

    // --- DOM Elements Cache ---
    
    // Navigation & Scroll Elements
    const header = document.querySelector('.main-header');
    const hiddenElements = document.querySelectorAll('.hidden-element');
    const startBtn = document.getElementById('btn-start-journey');
    
    // Typing Effect Elements
    const typingElement = document.querySelector('.main-title');
    const originalText = "Beautiful Melody ✨";
    
    // Music Player Elements
    const audioPlayer = document.getElementById('melody-audio');
    const playBtn = document.getElementById('btn-play');
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    const vinylRecord = document.getElementById('vinyl');
    const playerArm = document.getElementById('arm');
    const progressBar = document.getElementById('song-progress');
    const progressContainer = document.querySelector('.progress-bar');
    const currentTimeEl = document.querySelector('.time-current');
    const totalTimeEl = document.querySelector('.time-total');
    
    // We will initialize gallery and envelope elements in the next parts...

    console.log("%c Magic is initializing... ✨", "color: #ff6b81; font-size: 20px; font-weight: bold;");

    // ==========================================
    // 2. SCROLL & NAVIGATION EFFECTS
    // ==========================================
    
    /**
     * Handles the transparent to solid background transition of the navbar
     */
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);
    // Initial check
    handleNavbarScroll();

    /**
     * Intersection Observer to reveal elements as they scroll into view
     * This creates the beautiful fade-up effect for all sections
     */
    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return; // If not in view, do nothing
            } else {
                // Add visible class to trigger CSS animation
                entry.target.classList.add('visible');
                // Stop observing once revealed to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Observe all elements with the 'hidden-element' class
    hiddenElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Smooth Scroll for "Open Your Surprise" Button
    if(startBtn) {
        startBtn.addEventListener('click', () => {
            const musicSection = document.getElementById('music-box');
            if(musicSection) {
                musicSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // ==========================================
    // 3. TYPING EFFECT LOGIC
    // ==========================================
    
    /**
     * Creates a realistic typewriter effect for the main greeting
     */
    const initTypingEffect = () => {
        if (!typingElement) return;
        
        typingElement.innerHTML = ''; // Clear existing text
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 150; // Milliseconds per character

        function typeText() {
            // We just want to type it out once and let it stay, 
            // but we add a nice cursor blink at the end
            if (charIndex < originalText.length) {
                // Handle the HTML sparkle span gracefully
                if (originalText.charAt(charIndex) === '<') {
                    // Skip to the end of the span tag if needed (simplified for text only)
                }
                
                typingElement.innerHTML = originalText.substring(0, charIndex + 1) + '<span class="cursor">|</span>';
                charIndex++;
                setTimeout(typeText, typingSpeed);
            } else {
                // Finish typing, keep cursor blinking
                typingElement.innerHTML = originalText + '<span class="cursor blink">|</span>';
                
                // Add simple CSS for cursor dynamically
                const style = document.createElement('style');
                style.innerHTML = `
                    .cursor { font-weight: 300; color: var(--primary-color); }
                    .cursor.blink { animation: blinkCursor 1s step-end infinite; }
                    @keyframes blinkCursor { 50% { opacity: 0; } }
                `;
                document.head.appendChild(style);
            }
        }

        // Start typing after a short delay
        setTimeout(typeText, 1000);
    };

    // Run the typing effect
    initTypingEffect();

    // ==========================================
    // 4. MUSIC PLAYER ADVANCED LOGIC
    // ==========================================
    
    if (audioPlayer && playBtn) {
        
        // Playlist (You can add more songs here if you want)
        const playlist = [
            { title: "Your Favorite Song", artist: "Played with ❤️", file: "melody-song.mp3" }
            // Add more objects to the array if you want a playlist
        ];

        /**
         * Formats time in seconds to mm:ss format
         */
        const formatTime = (seconds) => {
            if (isNaN(seconds)) return "0:00";
            const min = Math.floor(seconds / 60);
            const sec = Math.floor(seconds % 60);
            return `${min}:${sec < 10 ? '0' + sec : sec}`;
        };

        /**
         * Update the song details in the DOM
         */
        const loadSong = (song) => {
            document.querySelector('.song-title').textContent = song.title;
            document.querySelector('.artist-name').textContent = song.artist;
            audioPlayer.src = song.file; // Uncomment this when you add real audio files
        };

        /**
         * Play Music Functionality
         */
        const playMusic = () => {
            appState.isMusicPlaying = true;
            audioPlayer.play(); // Uncomment when you have a real audio file
            
            // UI Updates
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            vinylRecord.classList.add('playing');
            playerArm.classList.add('playing');
            
            // Note: Browsers block autoplay without user interaction. 
            // We fake the play logic visually for now until you add a real .mp3 file
        };

        /**
         * Pause Music Functionality
         */
        const pauseMusic = () => {
            appState.isMusicPlaying = false;
            audioPlayer.pause();
            
            // UI Updates
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            vinylRecord.classList.remove('playing');
            playerArm.classList.remove('playing');
        };

        /**
         * Toggle Play/Pause on button click
         */
        playBtn.addEventListener('click', () => {
            if (appState.isMusicPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }
        });

        /**
         * Update Progress Bar as song plays
         */
        audioPlayer.addEventListener('timeupdate', (e) => {
            const { duration, currentTime } = e.srcElement;
            
            if (duration) {
                // Update progress bar width
                const progressPercent = (currentTime / duration) * 100;
                progressBar.style.width = `${progressPercent}%`;
                
                // Update time display
                currentTimeEl.textContent = formatTime(currentTime);
                totalTimeEl.textContent = formatTime(duration);
            }
        });

        /**
         * Setup metadata loaded event to display total time immediately
         */
        audioPlayer.addEventListener('loadedmetadata', () => {
            totalTimeEl.textContent = formatTime(audioPlayer.duration);
        });

        /**
         * Click on progress bar to seek specific time
         */
        progressContainer.addEventListener('click', (e) => {
            const width = progressContainer.clientWidth;
            const clickX = e.offsetX;
            const duration = audioPlayer.duration;
            
            if (duration) {
                audioPlayer.currentTime = (clickX / width) * duration;
            }
        });

        /**
         * When song ends, stop playing visually
         */
        audioPlayer.addEventListener('ended', () => {
            pauseMusic();
            progressBar.style.width = '0%';
            currentTimeEl.textContent = "0:00";
        });

        // Initialize first song
        loadSong(playlist[appState.currentSongIndex]);
    }

    // Expose app state to window for the next parts
    window.melodyApp = {
        state: appState
    };


// ==========================================
    // 5. POLAROID GALLERY 3D TILT EFFECT
    // ==========================================
    
    /**
     * Advanced Vanilla JS 3D Tilt Effect for Polaroid Cards
     * Gives a physical, realistic feel when hovering over the pictures
     */
    const polaroidCards = document.querySelectorAll('.polaroid-card');
    
    // Tilt Configuration Options
    const tiltOptions = {
        maxTilt: 15, // Maximum tilt rotation in degrees
        perspective: 1000, // Transform perspective
        scale: 1.05, // Scale on hover
        speed: 400, // Transition speed
        glare: true, // Add glare effect
        maxGlare: 0.3 // Maximum glare opacity
    };

    /**
     * Handles the 3D rotation based on mouse position
     */
    const handleTilt = (event, card) => {
        // Get card dimensions and position
        const cardRect = card.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        const cardLeft = cardRect.left;
        const cardTop = cardRect.top;

        // Calculate mouse position relative to the card
        // Mouse event for desktop, Touch event for mobile
        let clientX = event.clientX;
        let clientY = event.clientY;
        
        if (event.type === 'touchmove') {
            clientX = event.touches[0].clientX;
            clientY = event.touches[0].clientY;
        }

        const mouseX = clientX - cardLeft;
        const mouseY = clientY - cardTop;

        // Calculate rotation percentage (-1 to 1)
        const rotateXPercentage = ((mouseY / cardHeight) - 0.5) * 2;
        const rotateYPercentage = ((mouseX / cardWidth) - 0.5) * 2;

        // Calculate actual rotation degrees
        const rotateX = -1 * (tiltOptions.maxTilt * rotateXPercentage);
        const rotateY = tiltOptions.maxTilt * rotateYPercentage;

        // Apply transformations dynamically
        card.style.transform = `
            perspective(${tiltOptions.perspective}px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale3d(${tiltOptions.scale}, ${tiltOptions.scale}, ${tiltOptions.scale})
        `;
        
        card.style.zIndex = "20"; // Bring to front while interacting
    };

    /**
     * Resets the card position when mouse/touch leaves
     */
    const resetTilt = (card) => {
        card.style.transform = `
            perspective(${tiltOptions.perspective}px)
            rotateX(0deg)
            rotateY(0deg)
            scale3d(1, 1, 1)
        `;
        
        // Add smooth transition for reset
        card.style.transition = `transform ${tiltOptions.speed}ms cubic-bezier(.03,.98,.52,.99)`;
        
        // Remove z-index boost after a slight delay
        setTimeout(() => {
            card.style.zIndex = "";
        }, tiltOptions.speed);
    };

    // Attach Event Listeners to each Polaroid Card
    polaroidCards.forEach(card => {
        // Desktop Mouse Events
        card.addEventListener('mouseenter', () => {
            // Remove transition for snappy tracking
            card.style.transition = 'none';
        });
        
        card.addEventListener('mousemove', (e) => handleTilt(e, card));
        
        card.addEventListener('mouseleave', () => resetTilt(card));

        // Mobile Touch Events
        card.addEventListener('touchstart', () => {
            card.style.transition = 'none';
        }, { passive: true });
        
        card.addEventListener('touchmove', (e) => handleTilt(e, card), { passive: true });
        
        card.addEventListener('touchend', () => resetTilt(card));
    });

    // ==========================================
    // 6. FULLSCREEN IMAGE MODAL LOGIC
    // ==========================================
    
    const modalContainer = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeModalBtn = document.querySelector('.close-modal');
    const viewerIcons = document.querySelectorAll('.viewer-icon');

    /**
     * Opens the fullscreen modal with specific image and text
     */
    const openModal = (imgSrc, captionText) => {
        if (!modalContainer || !modalImg) return;
        
        // Set content
        modalImg.src = imgSrc;
        modalCaption.textContent = captionText;
        
        // Show modal with animation
        modalContainer.classList.add('show');
        
        // Prevent background scrolling
        document.body.style.overflow = 'hidden';
    };

    /**
     * Closes the fullscreen modal
     */
    const closeModal = () => {
        if (!modalContainer) return;
        
        modalContainer.classList.remove('show');
        
        // Restore background scrolling
        document.body.style.overflow = 'auto';
        
        // Clear image source after animation to prevent flashing old image next time
        setTimeout(() => {
            modalImg.src = '';
        }, 300);
    };

    // Attach click events to the gallery image overlays
    polaroidCards.forEach(card => {
        const overlay = card.querySelector('.image-overlay');
        const img = card.querySelector('.gallery-img');
        const caption = card.querySelector('.caption-text');
        
        if (overlay && img && caption) {
            overlay.addEventListener('click', (e) => {
                // Prevent the tilt effect from interfering
                e.stopPropagation(); 
                
                const imgSrc = img.getAttribute('src');
                const captionText = caption.textContent;
                
                openModal(imgSrc, captionText);
            });
        }
    });

    // Close Modal Events
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside the image
    if (modalContainer) {
        modalContainer.addEventListener('click', (e) => {
            if (e.target === modalContainer) {
                closeModal();
            }
        });
    }

    // Keyboard accessibility for closing modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalContainer && modalContainer.classList.contains('show')) {
            closeModal();
        }
    });

    // ==========================================
    // 7. INTERACTIVE LOVE LETTER (ENVELOPE)
    // ==========================================
    
    const envelope = document.getElementById('envelope');
    const openLetterBtn = document.getElementById('open-letter-btn');
    const envelopeInstruction = document.querySelector('.instruction-text');

    /**
     * Handles the complex sequential animation of opening the envelope
     */
    const openEnvelope = () => {
        if (!envelope || appState.isEnvelopeOpen) return;

        // Mark state as open
        appState.isEnvelopeOpen = true;

        // 1. Add class to trigger CSS 3D flap animation
        envelope.classList.add('open');
        
        // 2. Hide the instruction text smoothly
        if (envelopeInstruction) {
            envelopeInstruction.style.transition = 'opacity 0.5s ease';
            envelopeInstruction.style.opacity = '0';
        }

        // 3. Sequential sound effects or additional JS logic can go here
        console.log("💌 Envelope opened! Revealing the special message...");

        // 4. Create floating hearts coming out of the envelope
        createEnvelopeParticles();
    };

    /**
     * Generates small particles (hearts) that fly out when the letter opens
     */
    const createEnvelopeParticles = () => {
        const particleCount = 15;
        const envelopeRect = envelope.getBoundingClientRect();
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('i');
                particle.className = 'fa-solid fa-heart envelope-particle';
                
                // Random styles for natural explosion effect
                const size = Math.random() * 15 + 10; // 10px to 25px
                const startX = envelopeRect.width / 2;
                const startY = envelopeRect.height / 2;
                
                // Random trajectory angles
                const angle = (Math.random() * Math.PI) - (Math.PI / 2); // Upward semi-circle
                const velocity = Math.random() * 50 + 50;
                
                const tx = Math.sin(angle) * velocity;
                const ty = -Math.cos(angle) * velocity - (Math.random() * 50);

                // Inject dynamic CSS variables for the animation
                particle.style.cssText = `
                    position: absolute;
                    top: ${startY}px;
                    left: ${startX}px;
                    font-size: ${size}px;
                    color: ${Math.random() > 0.5 ? '#ff4757' : '#ff6b81'};
                    z-index: 20;
                    pointer-events: none;
                    opacity: 1;
                    transition: all 1.5s cubic-bezier(0.1, 0.8, 0.3, 1);
                    transform: translate(-50%, -50%) scale(1);
                `;
                
                envelope.appendChild(particle);

                // Trigger animation next frame
                requestAnimationFrame(() => {
                    particle.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(${Math.random() * 360}deg)`;
                    particle.style.opacity = '0';
                });

                // Cleanup particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1500);

            }, i * 100); // Stagger particle creation
        }
    };

    // Attach click event to the heart seal
    if (openLetterBtn) {
        openLetterBtn.addEventListener('click', openEnvelope);
    }

    // Also allow opening by clicking the top flap directly (for intuition)
    const topFlap = document.querySelector('.envelope .flap');
    if (topFlap) {
        topFlap.addEventListener('click', openEnvelope);
    }


// ==========================================
    // 8. ADVANCED CHERRY BLOSSOM PARTICLE SYSTEM
    // ==========================================
    
    /**
     * Creates a beautiful, performance-optimized canvas animation
     * for falling petals/cherry blossoms after clicking the magic button.
     */
    class CherryBlossomFall {
        constructor() {
            this.canvas = document.createElement('canvas');
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.numParticles = window.innerWidth < 768 ? 50 : 100; // Responsive count
            this.animationFrame = null;
            this.isActive = false;

            this.initCanvas();
            this.createParticles();
            
            // Handle resize
            window.addEventListener('resize', () => {
                if (this.isActive) {
                    this.canvas.width = window.innerWidth;
                    this.canvas.height = window.innerHeight;
                }
            });
        }

        initCanvas() {
            this.canvas.style.position = 'fixed';
            this.canvas.style.top = '0';
            this.canvas.style.left = '0';
            this.canvas.style.width = '100vw';
            this.canvas.style.height = '100vh';
            this.canvas.style.pointerEvents = 'none'; // Clicks pass through
            this.canvas.style.zIndex = '9999';
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }

        createParticles() {
            for (let i = 0; i < this.numParticles; i++) {
                this.particles.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight - window.innerHeight,
                    size: Math.random() * 8 + 4, // 4px to 12px
                    speedY: Math.random() * 1.5 + 0.5,
                    speedX: Math.random() * 2 - 1,
                    rotation: Math.random() * 360,
                    rotationSpeed: Math.random() * 2 - 1,
                    color: this.getRandomPinkColor()
                });
            }
        }

        getRandomPinkColor() {
            const pinks = [
                'rgba(255, 183, 197, 0.8)', // Light pink
                'rgba(255, 105, 180, 0.8)', // Hot pink
                'rgba(255, 192, 203, 0.8)', // Pink
                'rgba(255, 20, 147, 0.7)'   // Deep pink
            ];
            return pinks[Math.floor(Math.random() * pinks.length)];
        }

        drawPetal(p) {
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            
            // Draw a realistic petal shape
            this.ctx.beginPath();
            this.ctx.moveTo(0, 0);
            this.ctx.quadraticCurveTo(p.size, -p.size, p.size * 1.5, 0);
            this.ctx.quadraticCurveTo(p.size, p.size, 0, p.size * 1.2);
            this.ctx.quadraticCurveTo(-p.size, p.size, -p.size * 1.5, 0);
            this.ctx.quadraticCurveTo(-p.size, -p.size, 0, 0);
            
            this.ctx.fillStyle = p.color;
            this.ctx.fill();
            this.ctx.restore();
        }

        update() {
            if (!this.isActive) return;

            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            for (let i = 0; i < this.particles.length; i++) {
                let p = this.particles[i];
                
                // Movement
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;

                // Add a slight gentle wave motion
                p.x += Math.sin(p.y * 0.01) * 0.5;

                // Reset particle to top if it goes off screen
                if (p.y > this.canvas.height + 20) {
                    p.y = -20;
                    p.x = Math.random() * this.canvas.width;
                }
                
                // Wrap horizontally
                if (p.x > this.canvas.width + 20) p.x = -20;
                if (p.x < -20) p.x = this.canvas.width + 20;

                this.drawPetal(p);
            }

            this.animationFrame = requestAnimationFrame(this.update.bind(this));
        }

        start() {
            if (this.isActive) return;
            this.isActive = true;
            document.body.appendChild(this.canvas);
            this.update();
        }

        stop() {
            this.isActive = false;
            if (this.animationFrame) {
                cancelAnimationFrame(this.animationFrame);
            }
            if (this.canvas.parentNode) {
                this.canvas.parentNode.removeChild(this.canvas);
            }
        }
    }

    // ==========================================
    // 9. FINAL SURPRISE TRIGGER LOGIC
    // ==========================================
    
    const magicBtn = document.getElementById('hug-btn');
    const cherryBlossomEffect = new CherryBlossomFall();

    /**
     * Triggers multiple canvas-confetti bursts for a fireworks effect
     */
    const fireConfetti = () => {
        // Ensure canvas-confetti library is loaded
        if (typeof confetti === 'undefined') {
            console.error("Confetti library not loaded!");
            return;
        }

        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff6b81', '#ff4757', '#ffffff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff6b81', '#ff4757', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    /**
     * Executes the final magic sequence when the button is clicked
     */
    const executeMagicSequence = () => {
        if (appState.isSurpriseActivated) return;
        appState.isSurpriseActivated = true;

        // 1. Change button appearance
        if (magicBtn) {
            const btnFront = magicBtn.querySelector('.btn-front');
            if (btnFront) {
                btnFront.innerHTML = '<i class="fa-solid fa-heart fa-beat"></i> Magic Activated!';
                btnFront.style.background = '#ff4757';
                btnFront.style.color = '#fff';
            }
        }

        // 2. Fire the Confetti Library Cannons
        fireConfetti();

        // 3. Start the continuous Cherry Blossom rain
        cherryBlossomEffect.start();

        // 4. Show a beautiful SweetAlert popup with a special message
        setTimeout(() => {
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    title: 'For the Most Amazing Girl! 🌸',
                    html: `
                        <p style="font-family: 'Montserrat', sans-serif; font-size: 16px; color: #555; line-height: 1.6;">
                            I really hope this little surprise brought a big, beautiful smile to your face today. You deserve all the happiness in the world, Melody. 
                        </p>
                        <p style="font-family: 'Montserrat', sans-serif; font-size: 16px; color: #ff6b81; font-weight: 600; margin-top: 15px;">
                            Never forget how special you are! ✨
                        </p>
                    `,
                    imageUrl: 'https://cdn-icons-png.flaticon.com/512/833/833472.png', // Cute pixel heart (placeholder)
                    imageWidth: 100,
                    imageHeight: 100,
                    imageAlt: 'Cute Heart',
                    confirmButtonText: 'I am smiling! 😊',
                    confirmButtonColor: '#ff6b81',
                    background: '#fffaf0',
                    backdrop: `
                        rgba(0,0,0,0.4)
                        url("https://sweetalert2.github.io/images/nyan-cat.gif")
                        left top
                        no-repeat
                    `,
                    customClass: {
                        popup: 'magic-popup-class'
                    },
                    showClass: {
                        popup: 'animate__animated animate__fadeInDown'
                    },
                    hideClass: {
                        popup: 'animate__animated animate__fadeOutUp'
                    }
                }).then((result) => {
                    if (result.isConfirmed) {
                        // Keep the blossoms falling but let her know she's awesome
                        Swal.fire({
                            title: 'Yay!',
                            text: 'Mission Accomplished! ❤️',
                            icon: 'success',
                            confirmButtonColor: '#ff6b81'
                        });
                    }
                });
            } else {
                // Fallback if SweetAlert isn't loaded (though we added it in HTML)
                alert("I hope this brought a smile to your face, Melody! Never forget how special you are!");
            }
        }, 1500); // Delay popup slightly so she sees the explosion first
    };

    // Attach click listener to magic button
    if (magicBtn) {
        magicBtn.addEventListener('click', executeMagicSequence);
    }

    // ==========================================
    // 10. CLEANUP & FINAL TOUCHES
    // ==========================================
    
    // Disable right click to protect the images/code (optional but adds a neat touch)
    document.addEventListener('contextmenu', (e) => {
        // e.preventDefault(); 
        // Uncomment the line above if you actually want to disable right click
    });

    // Console message for anyone inspecting the code
    console.log(
        "%c Made with ❤️ by Shaikh Jubair", 
        "background: #fff; color: #ff6b81; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px; border: 2px solid #ff6b81;"
    );

});