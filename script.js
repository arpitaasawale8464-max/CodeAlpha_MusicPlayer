const audio = document.getElementById("audio");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const songs = [
    { name: "Song 1", file: "songs/song1.mp3" },
    { name: "Song 2", file: "songs/song2.mp3" },
    { name: "Song 3", file: "songs/song3.mp3" }
];

let currentSong = 0;

function loadSong(song) {
    title.innerText = song.name;
    audio.src = song.file;
}

loadSong(songs[currentSong]);

function playPause() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

function nextSong() {
    currentSong++;
    if (currentSong >= songs.length) {
        currentSong = 0;
    }
    loadSong(songs[currentSong]);
    audio.play();
}

function prevSong() {
    currentSong--;
    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }
    loadSong(songs[currentSong]);
    audio.play();
}

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});