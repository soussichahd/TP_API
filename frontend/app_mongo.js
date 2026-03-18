const API = 'http://localhost:3000';

async function loadSongs() {
  try {
    const res = await fetch(`${API}/api/songs`);
    const songs = await res.json();

    const container = document.getElementById('liste');

    container.innerHTML = songs.map(s => `
      <div class="music">
        <div class="rank">#${s.rank}</div>
        <img src="${s.image}" alt="${s.title}">
        <div class="title">${s.title}</div>
        <div class="artist">${s.artist}</div>
      </div>
    `).join('');

  } catch (err) {
    console.error("Erreur chargement :", err);
  }
}

async function fetchAndStore() {
  await fetch(`${API}/api/fetch`, { method: 'POST' });//charger les musiques ds mongodb
  loadSongs();//charger le contenu de mongodb ds le frontend
}

