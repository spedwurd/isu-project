const tracks = [
    { title: "Liebestraum No. 3",        artist: "Liszt",       src: "assets/music/liebestraum.mp3" },
    { title: "I Want You To Love Me", artist: "Fiona Apple",      src: "assets/music/iwantyoutoloveme.mp3" },
    { title: "Lover, You Should've Come Over",     artist: "Jeff Buckley", src: "assets/music/lover.mp3" },
    { title: "Shades of Cool",     artist: "Lana Del Rey",           src: "assets/music/shadesofcool.mp3" },
];

const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('btn-play');
let currentIndex = 0;
let isPlaying = false;

function buildPlaylist() {
    const ul = document.getElementById('playlist');
    tracks.forEach((track, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="t-name">${track.title}</span><span class="t-artist">${track.artist}</span>`;
        li.addEventListener('click', () => { loadTrack(i); audio.play(); setPlaying(true); });
        ul.appendChild(li);
    });
}

function loadTrack(index) {
    currentIndex = index;
    audio.src = tracks[index].src;
    document.getElementById('now-title').textContent = tracks[index].title;
    document.getElementById('now-artist').textContent = tracks[index].artist;
    document.querySelectorAll('#playlist li').forEach((li, i) => li.classList.toggle('active', i === index));
}

function setPlaying(state) {
    isPlaying = state;
    playBtn.textContent = state ? '⏸' : '▶';
}

function togglePlay() {
    if (isPlaying) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
}

function prevTrack() {
    loadTrack((currentIndex - 1 + tracks.length) % tracks.length);
    if (isPlaying) audio.play();
}

function nextTrack() {
    loadTrack((currentIndex + 1) % tracks.length);
    if (isPlaying) audio.play();
}

audio.addEventListener('ended', nextTrack);

buildPlaylist();
loadTrack(0);
reveal('sacrifice');

function reveal(p) {
    ['independence','sacrifice','authenticity'].forEach(id => {
        const el = document.getElementById(id);
        el.style.opacity = '0';
        el.style.display = 'none';
    });

    const el = document.getElementById(p);
    el.style.display = 'block';
    el.getBoundingClientRect();
    el.style.opacity = '1';
}
