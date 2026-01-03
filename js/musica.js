
const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

function playMusic1() {
    music2.pause();
    music2.currentTime = 0;

    music1.volume = 0.5;
    music1.play();
}

function playMusic2() {
    music1.pause();
    music1.currentTime = 0;

    music2.volume = 0.5;
    music2.play();
}

function stopAll() {
    music1.pause();
    music2.pause();

    music1.currentTime = 0;
    music2.currentTime = 0;
}

