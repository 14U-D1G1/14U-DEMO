// ==========================================================================
// OFFICE KISSING GAME ENGINE CODE (PROGRESS BAR METHOD WITH MIDWAY WARNING)
// ==========================================================================

let isKissing = false;
let bossIsLooking = false;
let gameLoopInterval;
let bossRoutineTimeout;


let loveProgressTime = 0; 
const GIF_TOTAL_DURATION = 5000; 
const GIF_PATH = 'images/progress bar.gif'; 

const DIGI_TALKING = 'images/Digi talking.GIF';
const DIGI_WARNING = 'images/Digi warning.GIF'; 
const DIGI_LOOKING = 'images/Digi looking.GIF';

let digiState = 0; 

function changeScreen(screenId) {
    document.getElementById('screen-instructions').style.display = 'none';
    
    const gameScreen = document.getElementById('screen-game');
    const loseScreen = document.getElementById('screen-lose');
    const winScreen = document.getElementById('screen-win');

    if (gameScreen) gameScreen.classList.add('hidden');
    if (loseScreen) loseScreen.classList.add('hidden');
    if (winScreen) winScreen.classList.add('hidden');

    if (screenId === 'screen-instructions') {
        document.getElementById('screen-instructions').style.display = 'flex';
    } else {
        const target = document.getElementById(screenId);
        if (target) target.classList.remove('hidden');
    }
}

function initGame() {
    isKissing = false;
    bossIsLooking = false;
    digiState = 0; 
    loveProgressTime = 0; 

    const coupleImg = document.getElementById('couple-img');
    const digiImg = document.getElementById('digi-img');
    const meterGif = document.getElementById('meter-gif');
    
    if (coupleImg) coupleImg.src = 'images/Not kissing.gif';
    if (digiImg) digiImg.src = DIGI_TALKING;
    
    if (meterGif) {
        meterGif.src = GIF_PATH + "?r=" + new Date().getTime();
        meterGif.style.opacity = "0";
    }

    setupInputControls();
    clearInterval(gameLoopInterval);
    clearTimeout(bossRoutineTimeout);

    gameLoopInterval = setInterval(gameUpdate, 50); 
    bossAI(); 
}

function setupInputControls() {
    const coupleImg = document.getElementById('couple-img');
    coupleImg.replaceWith(coupleImg.cloneNode(true));
    
    
    const cleanCoupleImg = document.getElementById('couple-img');
    const meterGif = document.getElementById('meter-gif');
    function startKissing() {
        isKissing = true;
        
        const dynamicCoupleImg = document.getElementById('couple-img');
        if (dynamicCoupleImg) dynamicCoupleImg.src = 'images/Kissing.gif'; 
        
        if (meterGif) {
            meterGif.style.opacity = "1"; 
        }
    }

    
    function stopKissing() {
        if (isKissing) {
            isKissing = false;
            
            const dynamicCoupleImg = document.getElementById('couple-img');
            if (dynamicCoupleImg) dynamicCoupleImg.src = 'images/Not kissing.gif'; 
            
            if (meterGif) {
                meterGif.style.opacity = "0"; 
            }
        }
    }

    
    cleanCoupleImg.addEventListener('mousedown', startKissing);
    window.addEventListener('mouseup', stopKissing);

   
    cleanCoupleImg.addEventListener('touchstart', (e) => {
        e.preventDefault(); 
        startKissing();
    });
    window.addEventListener('touchend', stopKissing);
    window.addEventListener('touchcancel', stopKissing); 
}

function gameUpdate() {
   
    if (isKissing && bossIsLooking) {
        endGame(false); 
        return;
    }

    if (isKissing) {
        loveProgressTime += 50; 
        
        if (loveProgressTime >= GIF_TOTAL_DURATION) {
            endGame(true);
        }
    }
}

function bossAI() {
    const gameScreen = document.getElementById('screen-game');
    if (!gameScreen || gameScreen.classList.contains('hidden')) return;

    const digiImg = document.getElementById('digi-img');
    let nextStateTime = 2000; 

    if (digiState === 0) {
        bossIsLooking = false; 
        if (digiImg) digiImg.src = DIGI_TALKING;
        
        nextStateTime = Math.random() * 2000 + 1500; 
        digiState = 1; 
    } 
    else if (digiState === 1) {
        bossIsLooking = false; 
        if (digiImg) digiImg.src = DIGI_WARNING;
        
        nextStateTime = 1000; 
        digiState = 2; 
    } 
    else if (digiState === 2) {
        bossIsLooking = true; 
        if (digiImg) digiImg.src = DIGI_LOOKING;
        
        nextStateTime = Math.random() * 1500 + 1000; 
        digiState = 0; 
    }

    bossRoutineTimeout = setTimeout(bossAI, nextStateTime);
}

function endGame(isWin) {
    clearInterval(gameLoopInterval);
    clearTimeout(bossRoutineTimeout);
    
    if (isWin) {
        changeScreen('screen-win'); 
    } else {
        changeScreen('screen-lose'); 
    }
}