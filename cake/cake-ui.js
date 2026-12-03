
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
        let songCountdownValue = 38;
        let songCountdownInterval;
        
        // تابع شروع تایمر معکوس (به‌روزرسانی شده)
        function startSongCountdown() {
            songCountdownValue = 38;
            countdownNumber.textContent = songCountdownValue;
            countdownLabel.innerHTML = `<span>Song Time</span><small>seconds remaining</small>`;
            songCountdown.style.display = 'flex';
            
            songCountdownInterval = setInterval(() => {
                songCountdownValue--;
                countdownNumber.textContent = songCountdownValue;
                
                if (songCountdownValue <= 0) {
                    clearInterval(songCountdownInterval);
                    // وقتی آهنگ تموم شد → نمایش "Wait..."
                    countdownNumber.textContent = '★';
                    countdownLabel.innerHTML = `
                        <span style="font-size: 1.1em; font-weight: bold;">Wait...</span>
                        <small>getting ready</small>
                    `;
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
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                const soundContext = new AudioContextClass();
                soundContext.resume().catch(() => {});
                const master = soundContext.createGain();
                master.gain.value = 0.22;
                master.connect(soundContext.destination);

                [560, 740, 990].forEach((frequency, index) => {
                    const oscillator = soundContext.createOscillator();
                    const envelope = soundContext.createGain();
                    const startAt = soundContext.currentTime + index * 0.11;
                    oscillator.type = 'triangle';
                    oscillator.frequency.setValueAtTime(frequency, startAt);
                    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.62, startAt + 0.16);
                    envelope.gain.setValueAtTime(0.0001, startAt);
                    envelope.gain.exponentialRampToValueAtTime(0.55, startAt + 0.015);
                    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2);
                    oscillator.connect(envelope);
                    envelope.connect(master);
                    oscillator.start(startAt);
                    oscillator.stop(startAt + 0.22);
                });
                window.setTimeout(() => soundContext.close().catch(() => {}), 900);
            }

            if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
                window.speechSynthesis.cancel();
                const cheer = new SpeechSynthesisUtterance('Yay!');
                cheer.lang = 'en-US';
                cheer.pitch = 1.45;
                cheer.rate = 1.08;
                cheer.volume = 0.9;
                window.speechSynthesis.speak(cheer);
            }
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

        const cakeSongButton = document.getElementById('cake-song-button');
        const cakeInteractionHint = document.getElementById('cake-interaction-hint');
        let cakeSongStarted = false;

        async function startBirthdaySong() {
            try {
                await audio.play();
                if (!cakeSongStarted) {
                    cakeSongStarted = true;
                    startSongCountdown();
                    startConfetti();
                }
                cakeSongButton.hidden = true;
                cakeInteractionHint.textContent = 'Enjoy your song... your candles will be ready when it ends.';
            } catch {
                cakeSongButton.textContent = 'Tap to start the birthday song';
                cakeSongButton.hidden = false;
                cakeSongButton.classList.add('is-visible');
            }
        }

        cakeSongButton.addEventListener('click', startBirthdaySong);
        window.setTimeout(startBirthdaySong, 550);

        audio.addEventListener('ended', () => {
            cakeSongButton.hidden = true;
            cakeInteractionHint.textContent = 'Make a wish, then press and hold to blow out your candles';
            cakeInteractionHint.classList.add('is-visible');
        });
        // ============================================================
