(() => {
  const PENDING_TRACK_KEY = 'jovens_pending_spotify_track';
  const tracks = {
    'give-me-mercy': { title: 'Give Me Mercy', artist: 'The Weeknd', embed: 'https://open.spotify.com/embed/track/3qGiNlNOuGjVocanXiM7mB?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/3qGiNlNOuGjVocanXiM7mB' },
    'one-more-time': { title: 'One More Time', artist: 'Daft Punk', embed: 'https://open.spotify.com/embed/track/0DiWol3AO6WpXZgp0goxAV?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/0DiWol3AO6WpXZgp0goxAV' },
    'mewtwo': { title: 'mewtwo', artist: 'Ken Carson', embed: 'https://open.spotify.com/embed/track/6xZYGIixR3zhhOHwu7UEMY?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/6xZYGIixR3zhhOHwu7UEMY' },
    'wake-me-up': { title: 'Wake Me Up (feat. Justice)', artist: 'The Weeknd', embed: 'https://open.spotify.com/embed/track/5673WA8EEUSPx1ir26lhGW?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/5673WA8EEUSPx1ir26lhGW' },
    'let-it-happen': { title: 'Let It Happen', artist: 'Tame Impala', embed: 'https://open.spotify.com/embed/track/2X485T9Z5Ly0xyaghN73ed?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/2X485T9Z5Ly0xyaghN73ed' },
    'wait': { title: 'Wait', artist: 'Maroon 5', embed: 'https://open.spotify.com/embed/track/6AvfZXpbb6r35DfF7gHPRq?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/6AvfZXpbb6r35DfF7gHPRq' },
    'alexa-loves-it': { title: 'Alexa Loves It', artist: 'Tory Lanez', embed: 'https://open.spotify.com/embed/track/29ZSZeUzuCIMp8Solb3MP9?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/29ZSZeUzuCIMp8Solb3MP9' },
    'sweet-home': { title: 'Sweet Home', artist: 'Don Toliver', embed: 'https://open.spotify.com/embed/track/5xEDRg4tI8ixoAvbrupsEg?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/5xEDRg4tI8ixoAvbrupsEg' },
    'durango': { title: 'Durango', artist: "Pz'", embed: 'https://open.spotify.com/embed/album/0FBKJlYTfU0ZSrI3KtgWVW?utm_source=generator&theme=0', open: 'https://open.spotify.com/album/0FBKJlYTfU0ZSrI3KtgWVW' },
    'nangs': { title: 'Nangs', artist: 'Tame Impala', embed: 'https://open.spotify.com/embed/track/3YxF6c4qHkRTUsMhFamyuh?utm_source=generator&theme=0', open: 'https://open.spotify.com/track/3YxF6c4qHkRTUsMhFamyuh' }
  };

  function ensureDemoAudio() {
    let audio = document.getElementById('jovens-demo-audio');
    if (!audio && document.body) {
      audio = document.createElement('audio');
      audio.id = 'jovens-demo-audio';
      audio.preload = 'metadata';
      audio.loop = true;
      audio.style.display = 'none';
      const source = document.createElement('source');
      source.src = 'audio/cyber-pulse-original.mp3';
      source.type = 'audio/mpeg';
      audio.appendChild(source);
      document.body.appendChild(audio);
    }
    return audio;
  }
  function demoAudio() { return ensureDemoAudio(); }
  function playerFrame() { return document.getElementById('jovens-spotify-player'); }

  function setDemoStatus(message) {
    const el = document.getElementById('jovens-demo-audio-status');
    if (el) el.textContent = message;
  }

  async function playDemo() {
    const audio = demoAudio();
    if (!audio) return { ok:false, message:'The website music player is available on Assignment 8.' };
    try {
      await audio.play();
      setDemoStatus('Playing: Cyber Pulse — original website demo track');
      return { ok:true, message:'Playing the Cyber Pulse website music track.' };
    } catch (error) {
      setDemoStatus('Playback is ready. Your browser may require one click on the page first.');
      return { ok:false, message:'The music player is ready, but the browser blocked automatic playback. Click the player once, then voice controls can continue.' };
    }
  }

  function pauseDemo() {
    const audio = demoAudio();
    if (!audio) return false;
    audio.pause();
    setDemoStatus('Paused: Cyber Pulse');
    return true;
  }

  function stopDemo() {
    const audio = demoAudio();
    if (!audio) return false;
    audio.pause();
    audio.currentTime = 0;
    setDemoStatus('Stopped: Cyber Pulse');
    return true;
  }

  function adjustVolume(delta) {
    const audio = demoAudio();
    if (!audio) return null;
    audio.volume = Math.max(0, Math.min(1, audio.volume + delta));
    const pct = Math.round(audio.volume * 100);
    setDemoStatus(`Cyber Pulse volume: ${pct}%`);
    return pct;
  }

  function focusMusic() {
    document.getElementById('music-center')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }

  function loadSpotifyTrack(key, shouldFocus = true) {
    const track = tracks[key];
    const frame = playerFrame();
    if (!track || !frame) return null;
    frame.src = track.embed;
    frame.title = `${track.title} by ${track.artist} on Spotify`;
    const title = document.getElementById('jovens-spotify-now-title');
    const artist = document.getElementById('jovens-spotify-now-artist');
    const link = document.getElementById('jovens-spotify-open-link');
    if (title) title.textContent = track.title;
    if (artist) artist.textContent = track.artist;
    if (link) link.href = track.open;
    document.querySelectorAll('[data-music-track]').forEach(btn => btn.classList.toggle('active', btn.dataset.musicTrack === key));
    if (shouldFocus) focusMusic();
    return track;
  }

  function queueSpotifyTrack(key) {
    try { localStorage.setItem(PENDING_TRACK_KEY, key); } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    const audio = ensureDemoAudio();
    if (audio) {
      audio.volume = 0.55;
      audio.addEventListener('play', () => setDemoStatus('Playing: Cyber Pulse — original website demo track'));
      audio.addEventListener('pause', () => {
        if (audio.currentTime > 0 && !audio.ended) setDemoStatus('Paused: Cyber Pulse');
      });
      audio.addEventListener('ended', () => setDemoStatus('Finished: Cyber Pulse'));
    }

    document.getElementById('jovens-music-play')?.addEventListener('click', playDemo);
    document.getElementById('jovens-music-pause')?.addEventListener('click', pauseDemo);
    document.getElementById('jovens-music-stop')?.addEventListener('click', stopDemo);
    document.getElementById('jovens-music-volume-down')?.addEventListener('click', () => adjustVolume(-0.15));
    document.getElementById('jovens-music-volume-up')?.addEventListener('click', () => adjustVolume(0.15));

    document.querySelectorAll('[data-music-track]').forEach(button => {
      button.addEventListener('click', () => loadSpotifyTrack(button.dataset.musicTrack));
    });

    let pending = null;
    try {
      pending = localStorage.getItem(PENDING_TRACK_KEY);
      if (pending) localStorage.removeItem(PENDING_TRACK_KEY);
    } catch (_) {}
    loadSpotifyTrack(pending && tracks[pending] ? pending : 'give-me-mercy', false);
    if (pending && tracks[pending]) setTimeout(focusMusic, 250);
  });

  window.JovensMusic = {
    tracks,
    playDemo,
    pauseDemo,
    stopDemo,
    adjustVolume,
    focusMusic,
    loadSpotifyTrack,
    queueSpotifyTrack
  };
})();
