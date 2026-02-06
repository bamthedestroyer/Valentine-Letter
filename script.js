// --- ELEMENTS ---
const envelope = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const letterWindow = document.querySelector("#letter-container .letter-window");

const messageContainer = document.getElementById("message-container");
const messageWindow = document.querySelector("#message-container .letter-window");

const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Buttons to switch pages
const readLetterBtn = document.getElementById("read-letter-btn");
const openGiftsBtn = document.getElementById("open-gifts-btn");

// Gift Shop Elements
const giftContainer = document.getElementById("gift-container");
const giftWindow = document.getElementById("gift-window");
const mysteryBtn = document.getElementById("mystery-gift-btn");

// Reveal Page Elements
const revealContainer = document.getElementById("gift-reveal-container");
const revealWindow = document.querySelector("#gift-reveal-container .letter-window");
const revealTitle = document.getElementById("reveal-title");
const revealImg = document.getElementById("reveal-img");
const revealText = document.getElementById("reveal-text");
const backBtn = document.getElementById("back-btn"); // "Pick Another" button

// Music & QR Elements
const musicBtn = document.getElementById("music-btn");
const qrContainer = document.getElementById("qr-container");
const qrWindow = document.querySelector("#qr-container .letter-window");
const restartBtn = document.getElementById("restart-btn"); 

// Memories / Valentine Button
const memoriesBtn = document.getElementById("memories-btn");

// --- FORCE HIDE MEMORIES BUTTON ON LOAD ---
if (memoriesBtn) {
    memoriesBtn.style.display = "none";
}

// --- MUSIC PLAYER ELEMENTS ---
const bgMusic = document.getElementById("bg-music");
const musicIcon = document.getElementById("music-icon");
let isPlaying = false;

// UPDATED: Set volume to 50%
bgMusic.volume = 0.5; 

// --- DATA: ALL GIFTS ---
const giftsData = [
    {
        inside: "inside1.png",
        title: "For You! 🌸",
        text: "Our love is <b>blooming!</b><br><small>(Real flowers die, my love won't)</small>"
    },
    {
        inside: "inside2.png",
        title: "Yum! 🍫",
        text: "You're <b>sweeter</b> than chocolate!<br><small>(Zero calories and zero like my bank account!)</small>"
    },
    {
        inside: "inside3.png",
        title: "Cuddles! 🧸",
        text: "I can't <b>bear</b> to be apart!<br><small>(Would've got you that bear if I wasn't such a brokie sorry... here's a photo tho haha)</small>"
    },
    {
        inside: "inside4.png",
        title: "Sparkle! 💎",
        text: "You are <b>precious</b> to me!<br><small>(I'm broke, so here's a png)</small>"
    }
];

// Create a copy of the list that we can modify
let availableGifts = [...giftsData];

/* ========================================= */
/* MUSIC FUNCTION                            */
/* ========================================= */
function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicIcon.textContent = "🔇";
        isPlaying = false;
    } else {
        bgMusic.play();
        musicIcon.textContent = "🎵";
        isPlaying = true;
    }
}

// --- 1. ENVELOPE CLICKED -> SHOW QUESTION & START MUSIC ---
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letterContainer.style.display = "flex";
    
    // Attempt to play music
    bgMusic.play().then(() => {
        isPlaying = true;
        musicIcon.textContent = "🎵";
    }).catch(error => {
        console.log("Auto-play blocked. User must click note manually.");
    });

    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 50);
});

// --- NO BUTTON LOGIC (Moves on Click ONLY) ---
noBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Stop it from actually "clicking" or submitting

    const min = 100;
    const max = 300;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * (max - min) + min;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// --- 2. YES BUTTON CLICKED -> SHOW "READ LETTER" OPTION ---
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    catImg.src = "cat_dance.gif"; 
    letterWindow.classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block"; 
});

// --- 3. READ LETTER BUTTON -> SHOW MESSAGE PAGE ---
readLetterBtn.addEventListener("click", () => {
    letterContainer.style.display = "none";
    messageContainer.style.display = "flex";
    setTimeout(() => {
        messageWindow.classList.add("open");
    }, 50);
});

// --- 4. OPEN GIFTS BUTTON -> SHOW GIFT SHOP ---
openGiftsBtn.addEventListener("click", () => {
    messageContainer.style.display = "none";
    giftContainer.style.display = "flex";
    setTimeout(() => {
        giftWindow.classList.add("open");
    }, 50);
});

// --- 5. MYSTERY BOX LOGIC (Remove from list logic) ---
if (mysteryBtn) {
    mysteryBtn.addEventListener("click", function() {
        
        // If no gifts left, alert and stop
        if (availableGifts.length === 0) {
            alert("You've opened all the gifts!");
            return;
        }

        // Randomly pick one gift from the AVAILABLE list
        const randomIndex = Math.floor(Math.random() * availableGifts.length);
        const gift = availableGifts[randomIndex];

        // REMOVE the selected gift from the array so it can't be picked again
        availableGifts.splice(randomIndex, 1);

        // Open the Reveal
        giftContainer.style.display = "none";
        revealContainer.style.display = "flex";
        setTimeout(() => {
            revealWindow.classList.add("open");
        }, 50);

        // Set Content
        revealTitle.textContent = gift.title;
        revealImg.src = gift.inside;
        revealText.innerHTML = gift.text;
    });
}

// --- REVEAL BACK BUTTON LOGIC (Pick Another) ---
backBtn.addEventListener("click", () => {
    revealContainer.style.display = "none";
    revealWindow.classList.remove("open");
    giftContainer.style.display = "flex";

    // CHECK: If all gifts are gone, update the box to look "Empty"
    if (availableGifts.length === 0) {
        const mysteryImg = mysteryBtn.querySelector("img");
        const mysteryText = mysteryBtn.querySelector("span");

        mysteryBtn.style.opacity = "0.6";
        mysteryBtn.style.cursor = "default";
        mysteryText.textContent = "All Opened! ♡";
        
        // --- SHOW THE "SEE MY VALENTINE" BUTTON NOW ---
        if (memoriesBtn) {
            memoriesBtn.style.display = "inline-block"; // Make it visible
            memoriesBtn.textContent = "See my Valentine 📸"; // Change text
            memoriesBtn.style.animation = "pulse 1s infinite"; // Make it pulse
        }
    }
});

/* ========================================= */
/* UNIVERSAL BACK ARROW LOGIC                */
/* ========================================= */

// 1. Message Page -> Back to Letter (Cat Page)
const backToLetter = document.getElementById("back-to-letter");
if (backToLetter) {
    backToLetter.addEventListener("click", () => {
        messageContainer.style.display = "none";
        messageWindow.classList.remove("open");
        letterContainer.style.display = "flex";
    });
}

// 2. Gift Shop -> Back to Message Note
const backToMessage = document.getElementById("back-to-message");
if (backToMessage) {
    backToMessage.addEventListener("click", () => {
        giftContainer.style.display = "none";
        giftWindow.classList.remove("open");
        messageContainer.style.display = "flex";
        setTimeout(() => messageWindow.classList.add("open"), 50);
    });
}

// 3. Album -> Back to Gift Shop
const backToGifts = document.getElementById("back-to-gifts");
if (backToGifts) {
    backToGifts.addEventListener("click", () => {
        albumContainer.style.display = "none";
        albumWindow.classList.remove("open");
        giftContainer.style.display = "flex";
        setTimeout(() => giftWindow.classList.add("open"), 50);
    });
}

// 4. QR Code -> Back to Album
const backToAlbum = document.getElementById("back-to-album");
if (backToAlbum) {
    backToAlbum.addEventListener("click", () => {
        qrContainer.style.display = "none";
        qrWindow.classList.remove("open");
        albumContainer.style.display = "flex";
        setTimeout(() => albumWindow.classList.add("open"), 50);
    });
}

// --- MUSIC BUTTON (Go to QR Page) ---
musicBtn.addEventListener("click", () => {
    if (albumContainer) albumContainer.style.display = "none";
    giftContainer.style.display = "none";
    
    qrContainer.style.display = "flex";
    setTimeout(() => {
        qrWindow.classList.add("open");
    }, 50);
});

/* ========================================= */
/* ALBUM LOGIC (See My Valentine)            */
/* ========================================= */

const albumContainer = document.getElementById("album-container");
const albumWindow = document.querySelector("#album-container .letter-window");

if (memoriesBtn) {
    memoriesBtn.addEventListener("click", () => {
        giftContainer.style.display = "none"; 
        albumContainer.style.display = "flex"; 
        setTimeout(() => {
            albumWindow.classList.add("open");
        }, 50);
    });
}

window.scrollGallery = function(direction) {
    const gallery = document.querySelector('.photo-gallery');
    const scrollAmount = 220; 
    if (direction === 'left') {
        gallery.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        gallery.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
};

/* ========================================= */
/* RESTART BUTTON LOGIC                      */
/* ========================================= */
if (restartBtn) {
    restartBtn.addEventListener("click", () => {
        // 1. Hide Current Page
        qrContainer.style.display = "none";
        qrWindow.classList.remove("open");

        // 2. Show Envelope (Start)
        envelope.style.display = "block";
        letterContainer.style.display = "none";
        letterWindow.classList.remove("open");
        letterWindow.classList.remove("final");

        // 3. Reset Variables & Gifts
        availableGifts = [...giftsData]; // Refill gifts
        
        // 4. Reset Text & Images on First Page
        title.textContent = "Will you be my Valentine?";
        catImg.src = "cat_heart.gif";
        buttons.style.display = "flex"; // Show Yes/No again
        finalText.style.display = "none"; // Hide "Read Letter" button

        // --- RESET NO BUTTON POSITION ---
        noBtn.style.transform = "translate(0px, 0px)"; 

        // 5. Reset Mystery Box Style
        mysteryBtn.style.opacity = "1";
        mysteryBtn.style.cursor = "pointer";
        mysteryBtn.querySelector("span").textContent = "Tap to open!";
        
        // --- HIDE "SEE MY VALENTINE" BUTTON AGAIN ---
        if (memoriesBtn) {
            memoriesBtn.style.display = "none"; 
            memoriesBtn.style.animation = "none";
        }

        // (Optional) Stop Music
        // bgMusic.pause(); isPlaying = false; musicIcon.textContent = "🔇";
    });
}