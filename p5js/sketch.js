// Define landmark URLs
const landmarkURLs = [
    'https://en.wikipedia.org/wiki/Selamat_Datang_Monument',
    'https://en.wikipedia.org/wiki/National_Monument_(Indonesia)',
    'https://en.wikipedia.org/wiki/Kota_Tua_Jakarta',
    'https://en.wikipedia.org/wiki/Istiqlal_Mosque,_Jakarta'
];

let hoverSound;
let cursorImg;


// Background elements
let cloud1, cloud2, townscape;

// Foreground elements
let railwayback, railwayfront, train, trainstation; 

// Cloud variables
let cloudSpeedX1 = 0.3;
let cloud1PosX1, cloud1PosX2;

let cloudSpeedX2 = 0.8;
let cloud2PosX1, cloud2PosX2;

// Townscape variables
let townscapeSpeedX = 2;
let townscapePosX1, townscapePosX2;

// Train variables
let trainPosX = 350;
let trainBasePosY = 600;
let trainShakeMagnitude = 1;
let trainShakeSpeed = 0.8;
let trainOffsetY = 0;

// Railway variables
let railwaySpeedX = 2;
let railwayPosX1, railwayPosX2;

let railway2SpeedX = 2;
let railway2PosX1, railway2PosX2;

// Define landmarks and hover images
let LMhi, LMmonas, LMkotu, LMistiqlal;
let LMhiHover, LMmonasHover, LMkotuHover, LMistiqlalHover;
let landmarkSpeed = 3.5;

let landmarks = [];
let currentLandmarkIndex = 0;
let previousHoveredLandmark = null;
let hoverOffsets = {
    LMhi: { x: -400, y: -150 },
    LMmonas: { x: -380, y: -80 },
    LMkotu: { x: -50, y: -200 },
    LMistiqlal: { x: 5, y: -200 }
};

// Preload images and sounds
function preload() {
    cursorImg = loadImage('./assets/cursor.png');

    cloud1 = loadImage('./assets/cloud1.png');
    cloud2 = loadImage('./assets/cloud2.png');
    townscape = loadImage('./assets/townscape.png');
    railwayback = loadImage('./assets/railwayback.png');
    railwayfront = loadImage('./assets/railwayfront.png');
    train = loadImage('./assets/train.png');
    trainstation = loadImage('./assets/trainstation.png');

    LMhi = loadImage('./assets/hi.png');
    LMmonas = loadImage('./assets/monas.png');
    LMkotu = loadImage('./assets/fatahillah.png');
    LMistiqlal = loadImage('./assets/istiqlal.png');

    LMhiHover = loadImage('./assets/hi-hover.png');
    LMmonasHover = loadImage('./assets/monas-hover.png');
    LMkotuHover = loadImage('./assets/kotu-hover.png');
    LMistiqlalHover = loadImage('./assets/istiqlal-hover.png');

    hoverSound = loadSound('./assets/pop-hover.wav');
    music = loadSound('./assets/halo-jakarta.mp3');
}

function setup() {
    let c = createCanvas(1440, 900);
    c.mousePressed(mousePressed);
    c.parent('canvas-container');

    noCursor();
    music.loop();
    music.setVolume(0.1);

    initializePositions();
}

function initializePositions() {
    cloud1PosX1 = width / 2 - cloud1.width / 2;
    cloud1PosX2 = width / 2 + cloud1.width / 2;

    cloud2PosX1 = width / 2 - cloud2.width / 2;
    cloud2PosX2 = width / 2 + cloud2.width / 2;

    townscapePosX1 = width / 2 - townscape.width / 2;
    townscapePosX2 = width / 2 + townscape.width / 2;

    railwayPosX1 = width / 2 - railwayback.width / 2;
    railwayPosX2 = width / 2 + railwayback.width / 2;

    railway2PosX1 = width / 2 - railwayfront.width / 2;
    railway2PosX2 = width / 2 + railwayfront.width / 2;

    landmarks = [
        { image: LMhi, posX: -LMhi.width * 2, posY: 300 },
        { image: LMmonas, posX: -LMmonas.width * 2, posY: 230 },
        { image: LMkotu, posX: -LMkotu.width * 2, posY: 380 },
        { image: LMistiqlal, posX: -LMistiqlal.width * 2, posY: 370 }
    ];
}

function draw() {
    background('#A1C2FF');

    // Draw background elements
    moveCloudBack();
    moveCloudFront();
    image(cloud1, cloud1PosX1, 150);
    image(cloud1, cloud1PosX2, 150);
    image(cloud2, cloud2PosX1, 300);
    image(cloud2, cloud2PosX2, 300);

    moveTownscape();
    image(townscape, townscapePosX1, 450);
    image(townscape, townscapePosX2, 450);

    // Draw landmarks
    moveLandmarks();
    let anyLandmarkHovered = false;
    let currentlyHoveredLandmark = null;

    if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        // Only check hover if mouse is inside the canvas
        for (let i = 0; i < landmarks.length; i++) {
            let landmark = landmarks[i];
            let isHovered = isMouseOverLandmark(landmark);

            if (isHovered) {
                let hoverImage = getHoverImage(i);
                let offset = hoverOffsets[Object.keys(hoverOffsets)[i]];
                image(hoverImage, landmark.posX + offset.x, landmark.posY + offset.y);
                currentlyHoveredLandmark = i;
                anyLandmarkHovered = true;
            }
        }
    }

    for (let i = 0; i < landmarks.length; i++) {
        let landmark = landmarks[i];
        push();
        translate(landmark.posX + landmark.image.width / 2, landmark.posY + landmark.image.height / 2);

        if (currentlyHoveredLandmark === i) {
            scale(1.1);
            tint(255, 200);
        }

        image(landmark.image, -landmark.image.width / 2, -landmark.image.height / 2);
        pop();
    }

    handleHoverSound(anyLandmarkHovered, currentlyHoveredLandmark);

    // Draw foreground elements
    noStroke();
    fill('#303030');
    rect(0, 620, 1440, 500);

    moveRailwayBack();
    image(railwayback, railwayPosX1, 680);
    image(railwayback, railwayPosX2, 680);

    moveTrain();
    image(train, trainPosX, trainBasePosY + trainOffsetY);

    moveRailwayFront();
    image(railwayfront, railway2PosX1, 770);
    image(railwayfront, railway2PosX2, 770);

    image(trainstation, -1500, 480);
    image(cursorImg, mouseX, mouseY);
}


function getHoverImage(index) {
    switch (index) {
        case 0: return LMhiHover;
        case 1: return LMmonasHover;
        case 2: return LMkotuHover;
        case 3: return LMistiqlalHover;
    }
    return null;
}

function handleHoverSound(anyLandmarkHovered, currentlyHoveredLandmark) {
    if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        if (anyLandmarkHovered && currentlyHoveredLandmark !== previousHoveredLandmark) {
            hoverSound.play();
            previousHoveredLandmark = currentlyHoveredLandmark;
        } else if (!anyLandmarkHovered) {
            hoverSound.stop();
            previousHoveredLandmark = null;
        }
    } else {
        // Mouse is outside the canvas
        hoverSound.stop();
        previousHoveredLandmark = null;
    }
}


function moveLandmarks() {
    landmarks[currentLandmarkIndex].posX += landmarkSpeed;

    if (landmarks[currentLandmarkIndex].posX > width) {
        currentLandmarkIndex = (currentLandmarkIndex + 1) % landmarks.length;
        landmarks[currentLandmarkIndex].posX = -landmarks[currentLandmarkIndex].image.width;
    }
}

function isMouseOverLandmark(landmark) {
    if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) {
        return false; // Mouse is outside the canvas
    }
    return (
        mouseX > landmark.posX &&
        mouseX < landmark.posX + landmark.image.width &&
        mouseY > landmark.posY &&
        mouseY < landmark.posY + landmark.image.height
    );
}


function mousePressed() {
    for (let i = 0; i < landmarks.length; i++) {
        if (isMouseOverLandmark(landmarks[i])) {
            window.open(landmarkURLs[i], '_blank');
        }
    }
}

function moveCloudBack() {
    cloud1PosX1 += cloudSpeedX1;
    cloud1PosX2 += cloudSpeedX1;

    if (cloud1PosX1 >= width) cloud1PosX1 = -cloud1.width;
    if (cloud1PosX2 >= width) cloud1PosX2 = -cloud1.width;
}

function moveCloudFront() {
    cloud2PosX1 += cloudSpeedX2;
    cloud2PosX2 += cloudSpeedX2;

    if (cloud2PosX1 >= width) cloud2PosX1 = -cloud2.width;
    if (cloud2PosX2 >= width) cloud2PosX2 = -cloud2.width;
}

function moveTownscape() {
    townscapePosX1 += townscapeSpeedX;
    townscapePosX2 += townscapeSpeedX;

    if (townscapePosX1 >= width) townscapePosX1 = -townscape.width;
    if (townscapePosX2 >= width) townscapePosX2 = -townscape.width;
}

function moveTrain() {
    trainOffsetY = sin(frameCount * trainShakeSpeed) * trainShakeMagnitude;
}

function moveRailwayBack() {
    railwayPosX1 += railwaySpeedX;
    railwayPosX2 += railwaySpeedX;

    if (railwayPosX1 >= width) railwayPosX1 = -railwayback.width;
    if (railwayPosX2 >= width) railwayPosX2 = -railwayback.width;
}

function moveRailwayFront() {
    railway2PosX1 += railway2SpeedX;
    railway2PosX2 += railway2SpeedX;

    if (railway2PosX1 >= width) railway2PosX1 = -railwayfront.width;
    if (railway2PosX2 >= width) railway2PosX2 = -railwayfront.width;
}
