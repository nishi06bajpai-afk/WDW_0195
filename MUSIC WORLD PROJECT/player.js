/* =====================================================================
   MUSIC WORLD — Lightweight Player & Theme Controller
   No dependencies. Works cleanly alongside native <audio> elements.
   ===================================================================== */

(function () {
  const THEME_KEY = 'music_world_theme';

  // Full library of tracks across all 9 genres
  const TRACKS = [
    // Hindi Hits
    { title: 'Apna Bana Le', artist: 'Hindi · Bhediya', src: 'music/apna_bana_le.mp3', genre: 'Hindi Hits', page: 'hindi.html', isDemo: false },
    { title: 'Arz Kiya Hai', artist: 'Hindi · Coke Studio Bharat', src: 'music/arz_kiya_hai.mp3', genre: 'Hindi Hits', page: 'hindi.html', isDemo: false },
    { title: 'Bairan', artist: 'Hindi', src: 'music/bairan.mp3', genre: 'Hindi Hits', page: 'hindi.html', isDemo: false },
    { title: 'Chashni Reprise', artist: 'Hindi · Bharat', src: 'music/chashni_reprise.mp3', genre: 'Hindi Hits', page: 'hindi.html', isDemo: false },
    { title: 'Dilruba Dilnasheen', artist: 'Hindi · Dilfek', src: 'music/dilruba_dilnasheen.mp3', genre: 'Hindi Hits', page: 'hindi.html', isDemo: false },
    // Telugu
    { title: 'Aeroplane – Scene', artist: 'Scene · Uploaded track', src: 'music/aeroplane_scene.mp3', genre: 'Telugu', page: 'telugu.html', isDemo: false },
    { title: 'Aeroplane – Scene (Telugu)', artist: 'Telugu version · Uploaded track', src: 'music/aeroplane_scene_telugu.mp3', genre: 'Telugu', page: 'telugu.html', isDemo: false },
    // Romance
    { title: 'Dreamy Love', artist: 'Original Romance · 82 BPM', src: 'music/romance_dreamy_love.wav', genre: 'Romance', page: 'romance.html', isDemo: true },
    { title: 'Soft Hearts', artist: 'Original Romance · 92 BPM', src: 'music/romance_soft_hearts.wav', genre: 'Romance', page: 'romance.html', isDemo: true },
    // Classical
    { title: 'Morning Melody', artist: 'Original Classical · 76 BPM', src: 'music/classical_morning_raga.wav', genre: 'Classical', page: 'classical.html', isDemo: true },
    { title: 'Piano Sketch', artist: 'Original Classical · 88 BPM', src: 'music/classical_piano_sketch.wav', genre: 'Classical', page: 'classical.html', isDemo: true },
    // Rap Beats
    { title: 'Street Pulse', artist: 'Original Rap Beats · 96 BPM', src: 'music/rap_street_pulse.wav', genre: 'Rap Beats', page: 'rap.html', isDemo: true },
    { title: 'Night Flow', artist: 'Original Rap Beats · 104 BPM', src: 'music/rap_night_flow.wav', genre: 'Rap Beats', page: 'rap.html', isDemo: true },
    { title: 'Brown Rang', artist: 'Punjabi pop / rap · International Villager', src: 'music/brown_rang.mp3', genre: 'Rap Beats', page: 'rap.html', isDemo: false },
    // Lo-fi
    { title: 'Rainy Window', artist: 'Original Lo-fi · 72 BPM', src: 'music/lofi_rainy_window.wav', genre: 'Lo-fi', page: 'lofi.html', isDemo: true },
    { title: 'Midnight Study', artist: 'Original Lo-fi · 78 BPM', src: 'music/lofi_midnight_study.wav', genre: 'Lo-fi', page: 'lofi.html', isDemo: true },
    // Motivational
    { title: 'Rise Up', artist: 'Original Motivational · 112 BPM', src: 'music/motivational_rise_up.wav', genre: 'Motivational', page: 'motivational.html', isDemo: true },
    { title: 'New Day', artist: 'Original Motivational · 120 BPM', src: 'music/motivational_new_day.wav', genre: 'Motivational', page: 'motivational.html', isDemo: true },
    // English Pop
    { title: 'City Lights', artist: 'Original English Pop · 108 BPM', src: 'music/english_city_lights.wav', genre: 'English Pop', page: 'english.html', isDemo: true },
    { title: 'Summer Drive', artist: 'Original English Pop · 116 BPM', src: 'music/english_summer_drive.wav', genre: 'English Pop', page: 'english.html', isDemo: true },
    { title: 'Die With A Smile', artist: 'English · Bruno Mars & Lady Gaga', src: 'music/die_with_a_smile.mp3', genre: 'English Pop', page: 'english.html', isDemo: false },
    // Remix
    { title: 'Neon Dance', artist: 'Original Remix · 124 BPM', src: 'music/remix_neon_dance.wav', genre: 'Remix', page: 'remix.html', isDemo: true },
    { title: 'Party Wave', artist: 'Original Remix · 128 BPM', src: 'music/remix_party_wave.wav', genre: 'Remix', page: 'remix.html', isDemo: true },
    { title: 'Balam Pichkari', artist: 'Hindi party song · Yeh Jawaani Hai Deewani', src: 'music/balam_pichkari.mp3', genre: 'Remix', page: 'remix.html', isDemo: false }
  ];

  // -------------------- THEME TOGGLE --------------------

  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      const label = themeBtn.querySelector('.theme-label');
      if (theme === 'dark') {
        if (icon) icon.textContent = '☀️';
        if (label) label.textContent = 'Light';
        themeBtn.setAttribute('aria-label', 'Switch to light mode');
      } else {
        if (icon) icon.textContent = '🌙';
        if (label) label.textContent = 'Dark';
        themeBtn.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // -------------------- MOBILE MENU --------------------

  const menuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // -------------------- BOTTOM PLAYER --------------------

  const audio = new Audio();
  audio.preload = 'metadata';

  const titleEl = document.getElementById('playerTitle');
  const artistEl = document.getElementById('playerArtist');
  const playBtn = document.getElementById('playerPlay');
  const prevBtn = document.getElementById('playerPrev');
  const nextBtn = document.getElementById('playerNext');
  const seekBar = document.getElementById('playerSeek');
  const currentEl = document.getElementById('playerCurrent');
  const durationEl = document.getElementById('playerDuration');
  const volumeBar = document.getElementById('playerVolume');
  const muteBtn = document.getElementById('playerMute');

  const PLAY_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const PAUSE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.2"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.2"/></svg>';

  // Build active playlist from cards present on the page, or fallback to all demo tracks
  const pageCards = Array.from(document.querySelectorAll('[data-track-src]'));
  const playlist = pageCards.length
    ? pageCards.map((el) => ({
        title: el.dataset.trackTitle || 'Untitled Track',
        artist: el.dataset.trackArtist || 'Music World',
        src: el.dataset.trackSrc,
        isDemo: el.dataset.trackDemo === 'true',
        el
      }))
    : TRACKS.filter((t) => t.isDemo).concat(TRACKS.filter((t) => !t.isDemo));

  let currentIndex = -1;
  let lastVolume = 0.8;
  audio.volume = lastVolume;

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const setRangeFill = (input, pct) => {
    if (!input) return;
    input.style.setProperty('--fill', `${Math.max(0, Math.min(100, pct))}%`);
  };

  const updateActiveUI = (playing) => {
    document.body.classList.toggle('is-playing', playing);
    if (playBtn) {
      playBtn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
      playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    }

    pageCards.forEach((card, idx) => {
      const active = idx === currentIndex;
      card.classList.toggle('is-active', active);
      const btn = card.querySelector('.track-play-btn');
      if (btn) {
        btn.innerHTML = active && playing ? PAUSE_SVG : PLAY_SVG;
        btn.setAttribute('aria-label', active && playing ? `Pause ${card.dataset.trackTitle}` : `Play ${card.dataset.trackTitle}`);
      }
    });
  };

  const pauseInlineAudios = () => {
    document.querySelectorAll('audio').forEach((el) => {
      try { el.pause(); } catch (_) {}
    });
  };

  const loadTrack = (idx, autoPlay = true) => {
    if (!playlist.length) return;
    currentIndex = (idx + playlist.length) % playlist.length;
    const track = playlist[currentIndex];

    pauseInlineAudios();
    audio.src = track.src;
    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;
    if (currentEl) currentEl.textContent = '0:00';
    if (durationEl) durationEl.textContent = '0:00';
    if (seekBar) {
      seekBar.value = 0;
      setRangeFill(seekBar, 0);
    }

    if (autoPlay) {
      audio.play().then(() => {
        updateActiveUI(true);
      }).catch(() => {
        const filename = track.src.split('/').pop();
        if (artistEl && !track.isDemo) {
          artistEl.textContent = `Add ${filename} to music/ to play`;
        }
        updateActiveUI(false);
      });
    } else {
      updateActiveUI(false);
    }
  };

  // Wire card play buttons
  pageCards.forEach((card, idx) => {
    const btn = card.querySelector('.track-play-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        if (idx === currentIndex) {
          if (audio.paused) {
            pauseInlineAudios();
            audio.play().then(() => updateActiveUI(true)).catch(() => {
              const filename = playlist[idx].src.split('/').pop();
              if (artistEl) artistEl.textContent = `Add ${filename} to music/ to play`;
              updateActiveUI(false);
            });
          } else {
            audio.pause();
            updateActiveUI(false);
          }
        } else {
          loadTrack(idx, true);
        }
      });
    }
  });

  // Pause bottom bar if user plays a native inline <audio> element directly
  document.querySelectorAll('.track-card audio').forEach((nativeAudio) => {
    nativeAudio.addEventListener('play', () => {
      audio.pause();
      updateActiveUI(false);
    });
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (currentIndex === -1) {
        loadTrack(0, true);
        return;
      }
      if (audio.paused) {
        pauseInlineAudios();
        audio.play().then(() => updateActiveUI(true)).catch(() => updateActiveUI(false));
      } else {
        audio.pause();
        updateActiveUI(false);
      }
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => loadTrack(currentIndex <= 0 ? playlist.length - 1 : currentIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => loadTrack(currentIndex + 1, true));

  audio.addEventListener('loadedmetadata', () => {
    if (durationEl) durationEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    if (seekBar) {
      seekBar.value = pct;
      setRangeFill(seekBar, pct);
    }
    if (currentEl) currentEl.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener('ended', () => {
    loadTrack(currentIndex + 1, true);
  });

  audio.addEventListener('error', () => {
    const track = playlist[currentIndex];
    if (track && !track.isDemo && artistEl) {
      const filename = track.src.split('/').pop();
      artistEl.textContent = `Add ${filename} to music/ to play`;
    }
    updateActiveUI(false);
  });

  if (seekBar) {
    setRangeFill(seekBar, 0);
    seekBar.addEventListener('input', () => {
      const pct = Number(seekBar.value);
      setRangeFill(seekBar, pct);
      if (audio.duration) {
        audio.currentTime = (pct / 100) * audio.duration;
      }
    });
  }

  if (volumeBar) {
    setRangeFill(volumeBar, lastVolume * 100);
    volumeBar.addEventListener('input', () => {
      const val = Number(volumeBar.value) / 100;
      audio.volume = val;
      if (val > 0) lastVolume = val;
      setRangeFill(volumeBar, val * 100);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (audio.volume > 0) {
        lastVolume = audio.volume;
        audio.volume = 0;
        if (volumeBar) {
          volumeBar.value = 0;
          setRangeFill(volumeBar, 0);
        }
      } else {
        audio.volume = lastVolume || 0.8;
        if (volumeBar) {
          volumeBar.value = audio.volume * 100;
          setRangeFill(volumeBar, audio.volume * 100);
        }
      }
    });
  }
})();
