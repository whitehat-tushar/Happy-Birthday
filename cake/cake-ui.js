import partyBirthdayTrack from '../src/assets/happy-birthday-with-party-horn.mp3'
import yayEffect from '../src/assets/kids-saying-yay-sound-effect_3.mp3'
import partyBlowerEffect from '../src/assets/partyblower.mp3'

const SONG_COUNTDOWN_SECONDS = 17

        // Store user name globally
        let userName = localStorage.getItem('birthdayUserName') || '';
        
        // Name input functionality
        const nameInputScreen = document.getElementById('name-input-screen');
        const userNameInput = document.getElementById('user-name-input');
        userNameInput.value = localStorage.getItem('birthdayUserName') || '';
        document.body.classList.add('cake-direct-mode');
        nameInputScreen.style.display = 'none';
        const startCelebrationBtn = document.getElementById('start-celebration-btn');
        const volumeReminder = document.getElementById('volume-reminder');
        volumeReminder.style.display = 'none';
        document.getElementById('song-countdown').style.display = 'none';
        document.getElementById('hold-reminder').style.display = 'none';
        const audio = document.getElementById('happy-birthday-audio');
        // Keep the original birthday song that shipped with the project.
        audio.src = '/happy-birthday.mp3';
        const personalizedNameElement = document.getElementById('personalized-name');
        document.getElementById('cake-recipient-name').textContent = userNameInput.value || 'Ridhi';
        window.setTimeout(() => document.getElementById('cake-sweet-reveal').classList.add('is-leaving'), 2450);
        window.setTimeout(() => document.getElementById('cake-sweet-reveal').remove(), 3400);
        window.setTimeout(() => document.getElementById('cake-song-button').classList.add('is-visible'), 2850);
        window.setTimeout(() => document.getElementById('cake-interaction-hint').classList.add('is-visible'), 2850);
        
        // متغیرهای تایمر معکوس اضافه شده
        const songCountdown = document.getElementById('song-countdown');
        const countdownNumber = document.getElementById('countdown-number');
        const countdownLabel = document.getElementById('countdown-label'); // برای تغییر متن
        let songCountdownValue = SONG_COUNTDOWN_SECONDS;
        let songCountdownInterval;
        let songCountdownStarted = false;
        
        // تابع شروع تایمر معکوس (به‌روزرسانی شده)
        function startSongCountdown() {
            if (songCountdownStarted) return;
            songCountdownStarted = true;
            songCountdownValue = SONG_COUNTDOWN_SECONDS;
            countdownNumber.textContent = songCountdownValue;
            countdownLabel.innerHTML = `<span>Birthday song</span><small>candles unlock in</small>`;
            songCountdown.style.display = 'flex';

            // The song continues after the countdown, until the candle scene changes.
            audio.loop = true;
            
            songCountdownInterval = setInterval(() => {
                songCountdownValue--;
                countdownNumber.textContent = songCountdownValue;
                
                if (songCountdownValue <= 0) {
                    clearInterval(songCountdownInterval);
                    countdownNumber.textContent = '🎤';
                    countdownLabel.innerHTML = '<span>Make a wish!</span><small>blow out the candles</small>';
                    window.dispatchEvent(new CustomEvent('birthday-countdown-complete'));
                }
            }, 1000);
        }
        
        // Start celebration when button is clicked
        startCelebrationBtn.addEventListener("click", function () {
            userName = userNameInput.value.trim();
            
            // If no name entered, use default
            if (!userName) {
                userName = "Friend";
            }
            
            // Store the name for later use
            localStorage.setItem('birthdayUserName', userName);
            
            // تنظیم نام در المان نمایش
            if (personalizedNameElement) {
                personalizedNameElement.innerHTML = `<i class="fas fa-birthday-cake"></i> ${userName}! <i class="fas fa-balloon"></i>`;
            }
            
            // Hide name input screen
            nameInputScreen.classList.remove('show');
            setTimeout(function () {
                nameInputScreen.style.display = 'none';
            }, 1000);
            
            // Show volume reminder
            volumeReminder.style.display = 'flex';
            setTimeout(function () {
                volumeReminder.classList.add('show');
            }, 50);
        });
        
        // Allow pressing Enter to start
        userNameInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                startCelebrationBtn.click();
            }
        });
        
        // Set personalized name when congratulation appears
        window.addEventListener('load', function () {
            // Check if we have a stored name from script.js
            const storedName = localStorage.getItem('birthdayUserName');
            if (storedName && personalizedNameElement) {
                personalizedNameElement.innerHTML = `<i class="fas fa-birthday-cake"></i> ${userName}! <i class="fas fa-balloon"></i>`;
                userName = storedName;
            }
        });
        
        // Original volume reminder functionality
        volumeReminder.addEventListener("click", function () {
            audio.play();
            volumeReminder.classList.remove('show');
            setTimeout(function () {
                volumeReminder.style.display = 'none';
            }, 1000);
            
            // شروع تایمر معکوس وقتی آهنگ پخش می‌شود
            startSongCountdown();

            // فعال‌سازی افکت کنفتی جدید
            startConfetti();
        });
        
        // پاک کردن interval هنگام بسته شدن صفحه
        window.addEventListener('beforeunload', function() {
            if (songCountdownInterval) clearInterval(songCountdownInterval);
        });

        // ================== ویژگی جدید: تشخیص نمایش hold-reminder و تغییر متن به "Blow!" ==================
        const holdReminder = document.getElementById('hold-reminder');
        const observer = new MutationObserver(() => {
            if (holdReminder.style.display === 'flex' || holdReminder.style.display === 'block' || 
                window.getComputedStyle(holdReminder).display !== 'none') {
                
                songCountdown.style.display = 'flex'; // دوباره نمایش بده اگر مخفی شده بود
                countdownNumber.textContent = '🎤';
                countdownLabel.innerHTML = `
                    <span style="font-size: 1.3em; font-weight: bold; letter-spacing: 1px;">Blow!</span>
                    <small>into microphone</small>
                `;
            }
        });

        observer.observe(holdReminder, {
            attributes: true,
            attributeFilter: ['style', 'class']
        });

        // همچنین چک اولیه در صورت لود شدن صفحه با حالت فعال
        if (window.getComputedStyle(holdReminder).display !== 'none') {
            countdownNumber.textContent = '🎤';
            countdownLabel.innerHTML = `<span style="font-size: 1.3em; font-weight: bold;">Blow!</span><small>into microphone</small>`;
            songCountdown.style.display = 'flex';
        }
        // =================================================================================================

        // ================== ویژگی جدید: افکت کنفتی ==================
        const confettiCanvas = document.getElementById('confetti-canvas');
        const ctx = confettiCanvas.getContext('2d');
        let confettiParticles = [];
        let confettiAnimation;

        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            confettiCanvas.width = window.innerWidth;
            confettiCanvas.height = window.innerHeight;
        });

        function randomColor() {
            const colors = ['#ff3366', '#ff9933', '#ffd700', '#ff69b4', '#00ffcc', '#ff4500', '#9400d3', '#00bfff'];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        function createConfetti() {
            return {
                x: Math.random() * confettiCanvas.width,
                y: -10,
                size: Math.random() * 8 + 5,
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 3 - 1.5,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5,
                color: randomColor(),
                opacity: 1
            };
        }

        function startConfetti(initialParticles = []) {
            // پاک کردن کنفتی قبلی اگر وجود داشت
            cancelAnimationFrame(confettiAnimation);
            confettiParticles = initialParticles;

            function animate() {
                ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

                // ایجاد ذرات جدید
                if (Math.random() > 0.3) {
                    confettiParticles.push(createConfetti());
                }

                confettiParticles.forEach((p, i) => {
                    if (p.burst) {
                        p.age += 1;
                        p.x += p.speedX;
                        p.y += p.speedY;
                        p.speedY += 0.12;
                        p.rotation += p.rotationSpeed;
                        p.opacity = Math.max(0, 1 - p.age / p.life);
                        if (p.age >= p.life) confettiParticles.splice(i, 1);
                    } else {
                        p.y += p.speedY;
                        p.x += p.speedX;
                        p.rotation += p.rotationSpeed;
                        p.opacity = 1 - (p.y / confettiCanvas.height);
                        if (p.y > confettiCanvas.height || p.opacity <= 0) confettiParticles.splice(i, 1);
                    }

                    ctx.save();
                    ctx.globalAlpha = p.opacity;
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation * Math.PI / 180);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
                    ctx.restore();
                });

                if (confettiParticles.length > 0 || audio.currentTime < audio.duration - 1) {
                    confettiAnimation = requestAnimationFrame(animate);
                }
            }

            animate();

            // توقف خودکار کنفتی بعد از پایان آهنگ
        }
        function playYayPartySound() {
            const partyBlower = new Audio(partyBlowerEffect);
            partyBlower.volume = 0.85;
            partyBlower.play().catch(() => {});
            window.setTimeout(() => {
                const yay = new Audio(yayEffect);
                yay.volume = 0.9;
                yay.play().catch(() => {});
            }, 180);
        }

        function launchBirthdayPoppers() {
            const layer = document.createElement('div');
            layer.className = 'party-popper-burst';

            const yay = document.createElement('span');
            yay.className = 'party-yay';
            yay.textContent = 'Yay!';
            layer.appendChild(yay);

            ['left', 'right'].forEach((side) => {
                const popper = document.createElement('span');
                popper.className = `party-popper party-popper--${side}`;
                popper.textContent = '\u{1F389}';
                layer.appendChild(popper);
            });

            document.body.appendChild(layer);
            const burstParticles = [];
            [0, 1].forEach((side) => {
                for (let index = 0; index < 48; index += 1) {
                    burstParticles.push({
                        x: side === 0 ? 18 : confettiCanvas.width - 18,
                        y: confettiCanvas.height * (0.66 + Math.random() * 0.18),
                        size: Math.random() * 7 + 4,
                        speedX: (side === 0 ? 1 : -1) * (Math.random() * 5 + 1),
                        speedY: -(Math.random() * 8 + 3),
                        rotation: Math.random() * 360,
                        rotationSpeed: Math.random() * 18 - 9,
                        color: randomColor(),
                        opacity: 1,
                        burst: true,
                        age: 0,
                        life: Math.random() * 55 + 70,
                    });
                }
            });
            startConfetti(burstParticles);
            playYayPartySound();
            window.setTimeout(() => layer.remove(), 2300);
        }

        window.launchBirthdayPoppers = launchBirthdayPoppers;

        const cakeInteractionHint = document.getElementById('cake-interaction-hint');
        const cakeSongButton = document.getElementById('cake-song-button');
        let cakeSongStarted = false;
        let cakeCountdownStarted = false;

        async function startBirthdaySong() {
            if (cakeSongStarted) return;
            if (!cakeCountdownStarted) {
                cakeCountdownStarted = true;
                startSongCountdown();
                startConfetti();
            }

            try {
                audio.loop = true;
                await audio.play();
                cakeSongStarted = true;
                cakeSongButton.hidden = true;
                cakeInteractionHint.textContent = 'Your birthday song is playing. Candles unlock when the timer ends.';
            } catch {
                cakeSongButton.textContent = 'Tap to start the birthday song';
                cakeSongButton.hidden = false;
                cakeSongButton.classList.add('is-visible');
                cakeInteractionHint.textContent = 'Your timer is running. Tap the button to start the song if it stayed quiet.';
            }
        }

        function playPartyHornTrack() {
            audio.pause();
            audio.loop = false;
            audio.currentTime = 0;
            audio.src = partyBirthdayTrack;
            audio.load();
            audio.play().catch(() => {});
        }

        window.playPartyHornTrack = playPartyHornTrack;
        cakeSongButton.addEventListener('click', startBirthdaySong);
        window.addEventListener('birthday-countdown-complete', () => {
            cakeInteractionHint.textContent = 'Your wish is ready! Press and hold to blow out the candles.';
        });
        cakeInteractionHint.textContent = 'Your birthday song starts with Celebrate!';
        cakeSongButton.hidden = true;

        if (sessionStorage.getItem('startBirthdaySong') === 'yes') {
            sessionStorage.removeItem('startBirthdaySong');
            window.setTimeout(startBirthdaySong, 350);
        } else {
            cakeSongButton.hidden = false;
            cakeSongButton.classList.add('is-visible');
        }
        // ============================================================
