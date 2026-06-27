const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const vinyl = document.getElementById('vinyl');
const themeToggleBtn = document.getElementById('temabotao');

themeToggleBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('light-mode');
});

// Elementos novos
const fileUpload = document.getElementById('file-upload');
const linkInput = document.getElementById('link-input');
const loadLinkBtn = document.getElementById('load-link-btn');

// Nossa playlist dinâmica (começa vazia)
let playlist = [];
let songIndex = 0;

// Função para carregar a música na tag <audio>
function loadSong(song) {
    if (!song) return;
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
}

// Tocar Música
function playSong() {
    if (!audio.src) return;

    playBtn.querySelector("i").classList.replace("fa-play","fa-pause");

    audio.play();

    cd.style.animationPlayState = "running";
}

// Pausar Música
function pauseSong() {
    playBtn.querySelector("i").classList.replace("fa-pause","fa-play");

    audio.pause();

    cd.style.animationPlayState = "paused";
}

audio.addEventListener("ended", () => {
    cd.style.animationPlayState = "paused";
    nextSong();
});

// Alternar Play/Pause
playBtn.addEventListener('click', () => {
    if (!audio.src) return;
    const isPlaying = playBtn.querySelector('i').classList.contains('fa-pause');
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Voltar Música
prevBtn.addEventListener('click', () => {
    if (playlist.length === 0) return;
    songIndex--;
    if (songIndex < 0) songIndex = playlist.length - 1;
    loadSong(playlist[songIndex]);
    playSong();
});

// Avançar Música
function nextSong() {
    if (playlist.length === 0) return;
    songIndex++;
    if (songIndex > playlist.length - 1) songIndex = 0;
    loadSong(playlist[songIndex]);
    playSong();
}
nextBtn.addEventListener('click', nextSong);

// --- LÓGICA DE UPLOAD DE ARQUIVO ---
fileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        // Cria uma URL temporária local para o arquivo enviado
        const fileURL = URL.createObjectURL(file);
        
        const newSong = {
            title: file.name.replace(/\.[^/.]+$/, ""), // Remove a extensão (.mp3) do nome
            artist: "Arquivo Local",
            src: fileURL
        };

        playlist.push(newSong);
        songIndex = playlist.length - 1; // Vai para a música recém-adicionada
        loadSong(playlist[songIndex]);
        playSong();
    }
});

// --- LÓGICA DE LINK DA INTERNET ---
loadLinkBtn.addEventListener('click', () => {
    const url = linkInput.value.trim();
    if (url) {
        const newSong = {
            title: "Música via Link",
            artist: "Internet Stream",
            src: url
        };

        playlist.push(newSong);
        songIndex = playlist.length - 1;
        loadSong(playlist[songIndex]);
        playSong();
        linkInput.value = ''; // Limpa o campo
    }
});

// Atualizar Barra de Progresso
audio.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
    }
});

// Mudar ponto da música no clique
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
});

audio.addEventListener('ended', nextSong);