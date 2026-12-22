
let audioContext = null;

// DOB enter karne ke 30 seconds baad ka time
let birthdayStartTime = null;


// =========================================================
// STOP ALL SONGS ON INITIAL PAGE LOAD
// =========================================================

const birthdayAudio = document.getElementById("birthdaySong");
const favoriteAudio = document.getElementById("favoriteSong");

if (birthdayAudio) {
    birthdayAudio.pause();
    birthdayAudio.currentTime = 0;
}

if (favoriteAudio) {
    favoriteAudio.pause();
    favoriteAudio.currentTime = 0;
}


// =========================================================
// VOICE FUNCTION
// =========================================================

function playVoice(text) {

    if ('speechSynthesis' in window) {

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.rate = 0.85;
        utterance.pitch = 1.35;
        utterance.volume = 1;

        const voices = window.speechSynthesis.getVoices();

        const femaleVoice = voices.find(voice =>
            /female|zira|samantha|susan|karen|victoria|google uk english female|google us english/i
                .test(voice.name)
        );

        const indianVoice = voices.find(voice =>
            /india|hindi|en-in/i.test(voice.name + " " + voice.lang)
        );

        if (femaleVoice) {
            utterance.voice = femaleVoice;
        }
        else if (indianVoice) {
            utterance.voice = indianVoice;
        }

        window.speechSynthesis.speak(utterance);
    }
}

window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
};


// =========================================================
// MULTI-PAGE NAVIGATION
// =========================================================

function nextPage(pageNumber) {

    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    const target = document.getElementById(`page-${pageNumber}`);

    if (target) {
        target.classList.add('active');
    }

    if (pageNumber === 3) {
        startCinematicCountdown();
    }
}


// =========================================================
// CINEMATIC COUNTDOWN
// =========================================================

function startCinematicCountdown() {

    let count = 3;

    const counterEl = document.getElementById('counter-val');

    counterEl.innerText = count;

    playVoice("Three");

    const interval = setInterval(() => {

        count--;

        if (count === 2) {

            counterEl.innerText = "2";
            playVoice("Two");

        }
        else if (count === 1) {

            counterEl.innerText = "1";
            playVoice("One");

        }
        else if (count === 0) {

            counterEl.innerText = "✨";
            playVoice("Surprise!");

        }
        else {

            clearInterval(interval);

            nextPage(4);

            launchDashboardFeatures();
        }

    }, 1000);
}


// =========================================================
// DASHBOARD FEATURES
// =========================================================

function launchDashboardFeatures() {

    initInteractiveParticles();

    startTerminalTyping();

    // Wait until 30 seconds after correct DOB entry
    const remainingTime = Math.max(
        0,
        birthdayStartTime - Date.now()
    );

    setTimeout(() => {
        playBirthdaySequence();
    }, remainingTime);
}


// =========================================================
// PARTICLE ENGINE
// =========================================================

function initInteractiveParticles() {

    const canvas = document.getElementById('particle-canvas');

    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 60; i++) {

        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedY: Math.random() * 0.5 - 0.25,
            speedX: Math.random() * 0.5 - 0.25,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {

            p.y += p.speedY;
            p.x += p.speedX;

            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;

            ctx.fillStyle = `rgba(244, 114, 182, ${p.alpha})`;

            ctx.beginPath();

            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}


// =========================================================
// BACKGROUND SYNTH SOUND
// =========================================================

function initSynthMelody() {

    try {

        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();

        const chords = [261.63, 329.63, 392.00, 523.25];

        setInterval(() => {

            if (!audioContext) return;

            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }

            let osc = audioContext.createOscillator();

            let gain = audioContext.createGain();

            osc.type = 'triangle';

            osc.frequency.value =
                chords[Math.floor(Math.random() * chords.length)];

            gain.gain.setValueAtTime(
                0.02,
                audioContext.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                audioContext.currentTime + 2.5
            );

            osc.connect(gain);

            gain.connect(audioContext.destination);

            osc.start();

            osc.stop(audioContext.currentTime + 2.5);

        }, 1200);

    } catch (e) {

        console.log("Audio active.");
    }
}


// =========================================================
// TYPEWRITER MESSAGE
// =========================================================

const secretMessage =
    "System initialized successfully. Wishing you a phenomenal birthday! apka presence hamesha mere liye khusi ka pal tha  aur aas-paas ke maahol ko bright kar deti hai. May this year bring extraordinary success, endless smiles, and amazing vibes your way. I always pray to god every dreams comes true for you be happy!!!!! ✨";

let index = 0;

function startTerminalTyping() {

    const target = document.getElementById('typed-output');

    target.innerHTML = "";

    index = 0;

    function typeChar() {

        if (index < secretMessage.length) {

            target.innerHTML += secretMessage.charAt(index);

            index++;

            setTimeout(typeChar, 35);
        }
    }

    setTimeout(typeChar, 500);
}


// =========================================================
// BIRTHDAY SONG + FAVOURITE SONG + FINAL VIDEO
// =========================================================

function playBirthdaySequence() {

    const birthdaySong =
        document.getElementById("birthdaySong");

    const favoriteSong =
        document.getElementById("favoriteSong");

    const favoriteMessage =
        document.getElementById("favoriteMessage");

    // Stop both songs before starting
    birthdaySong.pause();
    favoriteSong.pause();

    birthdaySong.currentTime = 0;
    favoriteSong.currentTime = 0;

    // Start birthday song
    birthdaySong.volume = 1;

    birthdaySong.play().catch(error => {
        console.log("Birthday song playback blocked:", error);
    });

    // Show favourite song message after 10 seconds
    setTimeout(() => {

        favoriteMessage.classList.add("show");

    }, 10000);


    // After 13 seconds, start favourite song
    setTimeout(() => {

        birthdaySong.pause();

        birthdaySong.currentTime = 0;

        // When favourite song ends, play final video
        favoriteSong.onended = function () {

            const videoSection =
                document.getElementById("finalVideoSection");

            const finalVideo =
                document.getElementById("finalVideo");

            videoSection.classList.add("show");

            finalVideo.currentTime = 0;

            finalVideo.play().catch(error => {
                console.log("Video autoplay blocked:", error);
            });
        };

        favoriteSong.currentTime = 0;

        favoriteSong.volume = 1;

        favoriteSong.play().catch(error => {
            console.log("Favourite song playback blocked:", error);
        });

        // Hide favourite song message
        setTimeout(() => {

            favoriteMessage.classList.remove("show");

        }, 1300);

    }, 13000);
}


// =========================================================
// DOB VERIFICATION
// =========================================================

// Format: YYYY-MM-DD

const correctDOB = "2002-12-23";

const dobInput = document.getElementById("dobInput");

const verifyBtn = document.getElementById("verifyBtn");

const dobMessage = document.getElementById("dobMessage");


// Enable button when DOB is selected

dobInput.addEventListener("change", function () {

    if (dobInput.value !== "") {

        verifyBtn.disabled = false;

        dobMessage.innerHTML = "";

        dobMessage.className = "dob-message";

    }
    else {

        verifyBtn.disabled = true;
    }
});


// =========================================================
// VERIFY DOB
// =========================================================

function verifyDOB() {

    const enteredDOB = dobInput.value;


    // Empty DOB

    if (enteredDOB === "") {

        dobMessage.innerHTML =
            "⚠️ Please enter your Date of Birth.";

        dobMessage.className =
            "dob-message error";

        return;
    }


    // Wrong DOB

    if (enteredDOB !== correctDOB) {

        dobMessage.innerHTML =
            "❌ Incorrect Date of Birth";

        dobMessage.className =
            "dob-message error";

        return;
    }


    // Correct DOB

    dobMessage.innerHTML =
        "✓ Correct! Access Granted ❤️";

    dobMessage.className =
        "dob-message success";

    verifyBtn.disabled = true;


    // Start 30-second timer from correct DOB entry
    birthdayStartTime = Date.now() + 30;


    // Open Page 1 after 1 second

    setTimeout(function () {

        nextPage(1);

    }, 1000);
}
