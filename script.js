// --- 1. Atmospheric Generators & Engine Frameworks ---
const starsContainer = document.getElementById('starsContainer');
const balloonContainer = document.getElementById('balloonContainer');
const confettiContainer = document.getElementById('confettiContainer');
const shootingStarsContainer = document.getElementById('shootingStarsContainer');

function spawnHeavyShootingStars() {
    const starNode = document.createElement('div');
    starNode.classList.add('shooting-star-spawn');
    starNode.style.left = `${Math.random() * 80}vw`;
    starNode.style.top = `${Math.random() * 25}vh`;
    starNode.style.width = `${Math.random() * 90 + 60}px`;
    starNode.style.animationDuration = `${Math.random() * 1.8 + 1.2}s`;
    shootingStarsContainer.appendChild(starNode);
    setTimeout(() => starNode.remove(), 3000);
}
setInterval(spawnHeavyShootingStars, 500); // Super active shooting stars loop

for (let i = 0; i < 70; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.width = `${Math.random() * 2.5}px`;
    star.style.height = star.style.width;
    star.style.left = `${Math.random() * 100}vw`;
    star.style.top = `${Math.random() * 100}vh`;
    star.style.animationDuration = `${Math.random() * 4 + 2}s`;
    starsContainer.appendChild(star);
}

const balloonColors = ['#ff758f', '#a2d2ff', '#ffb703', '#b5e2fa', '#edafb8'];
function spawnBalloon() {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    balloon.style.left = `${Math.random() * 90}vw`;
    balloon.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.animationDuration = `${Math.random() * 6 + 7}s`;
    balloonContainer.appendChild(balloon);
    setTimeout(() => balloon.remove(), 13000);
}
setInterval(spawnBalloon, 1200);

// --- 2. Navigation Routing Engine ---
function switchPage(pageId, btnElement) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active-page'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(pageId).classList.add('active-page');
    btnElement.classList.add('active');
    if(pageId !== 'mirrorPage') { stopMirror(); }
}

// --- 3. Advanced Date Matrix Life Counter (Years, Months, Days...) ---
const birthDate = new Date("August 19, 2006 00:00:00");

function calculateTimeline() {
    const now = new Date();
    
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    
    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Direct millisecond delta for time tracking components
    const totalMsToday = now.getHours()*3600000 + now.getMinutes()*60000 + now.getSeconds()*1000;
    const totalDaysRaw = Math.floor((now.getTime() - birthDate.getTime()) / (1000*60*60*24));

    document.getElementById("lifeYears").innerText = years;
    document.getElementById("lifeMonths").innerText = months;
    document.getElementById("lifeDays").innerText = totalDaysRaw;
    document.getElementById("lifeHours").innerText = String(now.getHours()).padStart(2, '0');
    document.getElementById("lifeMinutes").innerText = String(now.getMinutes()).padStart(2, '0');
    document.getElementById("lifeSeconds").innerText = String(now.getSeconds()).padStart(2, '0');

    // Countdown target calculation logic
    const currentYear = now.getFullYear();
    let nextBday = new Date(`August 19, ${currentYear} 00:00:00`).getTime();
    if (now.getTime() > nextBday) { nextBday = new Date(`August 19, ${currentYear + 1} 00:00:00`).getTime(); }
    
    const daysLeft = Math.floor((nextBday - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (now.getMonth() === 7 && now.getDate() === 19) {
        document.getElementById("countdownTitle").innerText = "🎉 Today is the Big Day!";
        document.getElementById("miniCountdown").innerText = "Happy Birthday Chest No 61! Your matrix celebration is fully active! 🥳✨";
    } else {
        document.getElementById("countdownTitle").innerText = "⏳ Countdown to Next Annual Milestone:";
        document.getElementById("miniCountdown").innerText = `${daysLeft} Days remaining until your next milestone!`;
    }
}
setInterval(calculateTimeline, 1000);

// --- 4. Interactive Teddy Physics Action ---
let isCandleBlown = false;
function teddyBlowsCandle() {
    if(isCandleBlown) return;
    const femaleTeddy = document.getElementById('femaleTeddy');
    const maleTeddy = document.getElementById('maleTeddy');
    const flame = document.getElementById('cakeFlame');
    const secretBox = document.getElementById('secretTeddyWishBox');
    
    femaleTeddy.classList.add('blowing-action');
    setTimeout(() => {
        flame.style.display = "none";
        isCandleBlown = true;
        maleTeddy.classList.add('clapping-action');
        triggerConfettiBurst();
        secretBox.style.display = "block";
    }, 800);
}

// --- 5. Custom Inside Jokes Data Array ---
const extraMemories = [
    "Memories manta Hun ki Ham Aaj Tak matlab jab Se Ham academy se Gaye Hain Ham ek dusre Apne per sab ghar ka hai uske bad se aaj tak Ham mile bhi nahin Hai to humne kabhi officially offline to memories nahin banai but hamne jitni bhi pyari khubsurat memory online bnai Hai voh sab priceless Hai mere liye, FIR chahe vah subah थोड़ा-थोड़ा ties karna ho chhed Na Ho ya tumse tumhari hi photo mangne ke liye please boln ho! 🎀🫂",
    "Aur yad jaise ki humne ek baar imagination kra tha ki Main Uttrakhand aaya humne hotel room book kiya FIR Ham bahut jagah ghumne gye ,tumne didi ko bhi hostel s pickup kara aur ham kafi jagah ghumne gye , movie dekho Park Gaye khoob maje karen vah to mujhe abhi tak yad hai,hamne ek pura role kra tha 😂🌲",
    "Aur fir hamre net 🥅 bhiyaa 😂 inko kese bhul skte hai 🤣 inko wajah se toh aap blushing krti thii 🫣😂. Same pinch moments and everything!",
    "Aur strating mein hamre bich hrr cheez same milna ,fir ham ek sath bolte same pinch 😂😂🤣 vo sabse badiya tha 😆.",
    "Aur fir roj thumare sath batten krte krte khana bna na ,tumse hi recipe lena 😂. vaki memories toh itni hai ki kabhi esa lga Nhii ki tum itna durr ho mere se. It always feels like ur everytime with me at every place 🥹🥹.",
    "Mujhe nhi pta kyu kese u means a lot for me. Tumne ek baar pucha tha na ki mein thume itna priority kyu deta hu , sacch btau toh mujhe bhi nhi pta ,bass jab se Mila hu tumse uss time se or aaj tak or aane vale kal tak mein itni hi priority Dene vala hu ,hrr din thumare liye respect,bond increase ho ta hu jaa rha , everlasting 🥹🥹. Thank you for everything 🫂🫠"
];
let memoryIndex = 0;
function nextStoryMessage() {
    const storyBox = document.getElementById("currentStoryText");
    storyBox.style.opacity = 0;
    setTimeout(() => {
        memoryIndex = (memoryIndex + 1) % extraMemories.length;
        storyBox.innerText = extraMemories[memoryIndex];
        storyBox.style.opacity = 1;
    }, 250);
}
document.getElementById("currentStoryText").innerText = extraMemories[0];

// --- 6. Infinite Wishes System ---
const coreWishes = [
    "Wishing you a day filled with pure happiness and an everlasting bond of joy! 🎉",
    "May all your strategic decisions lead to absolute grandeur and beautiful victories! 🏆",
    "Cheers to another fantastic year of late-night rants, shared smiles, and priceless online memories! 🥂",
    "Distance can never change our bond or the respect that increases for you day by day. 🫂",
    "Keep pushing hard, stay brilliant, and fully achieve your majestic Air Force/Army dreams! ✈️🎖️"
];
const wishPool = [];
for (let k = 0; k < 100; k++) { wishPool.push(`${coreWishes[k % coreWishes.length]} — Happy Birthday Chest No 61! 🎀 (Wish #${k+1} ✨)`); }
function generateNewWish() { document.getElementById("dynamicWishText").innerText = wishPool[Math.floor(Math.random() * wishPool.length)]; }
generateNewWish();

// --- 7. Mirror Camera Capture Engine ---
let localStream = null;
function startMirror() {
    const video = document.getElementById('webcam');
    const frame = document.getElementById('mirrorFrame');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false })
    .then(stream => { localStream = stream; video.srcObject = stream; frame.classList.add('glowing'); })
    .catch(err => { alert("Camera access blocked! 🔮"); });
}
function stopMirror() {
    if(localStream) { localStream.getTracks().forEach(track => track.stop()); document.getElementById('mirrorFrame').classList.remove('glowing'); }
}
function capturePhoto() {
    const video = document.getElementById('webcam');
    const canvas = document.getElementById('captureCanvas');
    const ctx = canvas.getContext('2d');
    if(!localStream || video.readyState !== video.HAVE_ENOUGH_DATA) { alert("Please open the mirror panel first! 🔮"); return; }
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    ctx.translate(canvas.width, 0); ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "rgba(255, 117, 143, 0.85)"; ctx.font = "bold 24px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Chest No 61 ✨ Polaroid Snapshot Card", canvas.width / 2, canvas.height - 30);
    const downloadAnchor = document.createElement('a'); downloadAnchor.href = canvas.toDataURL('image/png');
    downloadAnchor.download = `HBD_61_Polaroid_${new Date().getTime()}.png`;
    document.body.appendChild(downloadAnchor); downloadAnchor.click(); document.body.removeChild(downloadAnchor);
    triggerConfettiBurst();
}

// --- 8. Modals UI Controls ---
function openLetter() { document.getElementById("letterModal").style.display = "flex"; triggerConfettiBurst(); }
function closeLetter() { document.getElementById("letterModal").style.display = "none"; }
const audioTrack = document.getElementById('bgMusic');
const audioToggleBtn = document.getElementById('musicBtn');
function toggleMusic() {
    if (audioTrack.paused) { audioTrack.play().catch(e => {}); audioToggleBtn.innerHTML = '<i class="fas fa-pause"></i>'; }
    else { audioTrack.pause(); audioToggleBtn.innerHTML = '<i class="fas fa-music"></i>'; }
}
function triggerConfettiBurst() {
    for (let i = 0; i < 35; i++) {
        const piece = document.createElement('div'); piece.classList.add('confetti');
        piece.style.left = `${Math.random() * 100}vw`; piece.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        piece.style.width = `${Math.random() * 6 + 6}px`; piece.style.height = `${Math.random() * 12 + 10}px`;
        piece.style.animationDuration = `${Math.random() * 2 + 2}s`; confettiContainer.appendChild(piece);
        setTimeout(() => piece.remove(), 4000);
    }
}