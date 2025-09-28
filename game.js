const story = document.getElementById("story");
const choices = document.getElementById("choices");

// Audio elements
const bgMusic = document.getElementById("bg-music");
const dogBark = document.getElementById("dog-bark");
const creakDoor = document.getElementById("creak-door");
const ghostSound = document.getElementById("ghost-sound");

let soundOn = true;

function playSound(sound) {
    if (soundOn) {
        sound.currentTime = 0;
        // Use .play().catch() to handle potential errors, though 
        // secondary sounds often work once bgMusic starts.
        sound.play().catch(e => console.log("Sound effect play failed:", e));
    }
}

function startMenu() {
    story.textContent = "Welcome to the Haunted House Adventure...";
    choices.innerHTML = "";

    addChoice("Start Game", () => {
        // *** FIX: Direct user gesture to start background music ***
        bgMusic.play().catch(error => {
            console.warn("Autoplay was prevented (browser policy). Click sound is still enabled.", error);
        });
        // *******************************************************
        startGame();
    });

    addChoice("Settings", settingsMenu);
    addChoice("Exit", () => {
        bgMusic.pause();
        story.textContent = "You have exited the game.";
        choices.innerHTML = "";
        addChoice("Back to Menu", startMenu);
    });
}

function settingsMenu() {
    story.textContent = "Settings:";
    choices.innerHTML = "";

    addChoice(soundOn ? "Sound: ON" : "Sound: OFF", () => {
        soundOn = !soundOn;
        if (!soundOn) bgMusic.pause();
        else {
            // Re-attempt play when sound is toggled ON
            bgMusic.play().catch(e => console.warn("Could not resume background music:", e));
        }
        settingsMenu();
    });

    addChoice("Back to Menu", startMenu);
}

function addChoice(text, action) {
    let btn = document.createElement("button");
    btn.textContent = text;
    btn.className = "choice";
    btn.onclick = action;
    choices.appendChild(btn);
}

function showScene(text, options, sound = null) {
    story.textContent = text;
    choices.innerHTML = "";
    if (sound) playSound(sound);
    options.forEach(opt => addChoice(opt.text, opt.action));
}

function startGame() {
    showScene("It’s midnight. You stand before an old haunted house. The door creaks open by itself…", [
        { text: "Enter the house", action: enterHouse },
        { text: "Run away", action: runAway }
    ], creakDoor);
}

function enterHouse() {
    showScene("You step inside. The floorboards groan. A staircase goes up, and a dark hallway stretches ahead.", [
        { text: "Go upstairs", action: upstairs },
        { text: "Walk down the hallway", action: hallway }
    ], dogBark);
}

function runAway() {
    showScene("You run into the night, heart pounding. Safe… but the mystery remains unsolved. The End.", [
        { text: "Back to Menu", action: startMenu }
    ]);
}

function upstairs() {
    showScene("Upstairs, you see a flickering candle in a bedroom. A mirror suddenly cracks, and a whisper calls your name.", [
        { text: "Look in the mirror", action: mirrorScene },
        { text: "Run downstairs", action: hallway }
    ], ghostSound);
}

function hallway() {
    showScene("The hallway is cold. You find a locked door with strange symbols. A shadow moves behind you.", [
        { text: "Open the door", action: lockedDoor },
        { text: "Turn around", action: shadowAttack }
    ], creakDoor);
}

function mirrorScene() {
    showScene("You stare into the mirror. A ghostly figure reaches out and pulls you inside. You are trapped forever! 👻", [
        { text: "Back to Menu", action: startMenu }
    ], ghostSound);
}

function lockedDoor() {
    showScene("You push the door open. Inside is a hidden room filled with candles and an old diary. You found the house’s secret! 🕯", [
        { text: "Victory! Back to Menu", action: startMenu }
    ]);
}

function shadowAttack() {
    showScene("You turn around… A tall dark shadow grabs you. Your scream echoes in the house. Game Over.", [
        { text: "Back to Menu", action: startMenu }
    ], ghostSound);
}

startMenu();