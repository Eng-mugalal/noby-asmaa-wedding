/* ==========================================================================
   ROYAL NOCTURNE & LIQUID GOLD — NOBY & ASMAA WEDDING ENGINE
   60fps Canvas Stardust • Moonlit Nile Ripples • Audio-Synced Zaffa Choreography
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    // Sunday, 3 January 2027 — 8:00 PM Cairo Time (UTC+02:00)
    weddingISO: '2027-01-03T20:00:00+02:00',
    googleMapsUrl: 'https://maps.app.goo.gl/B5Upn4XjvGpvwEhc7?g_st=ic',
    venueName: 'قاعة لوسيال — جزيرة المعادي',
    venueAddress: 'كورنيش المعادي، أمام مستشفى المعادي العسكري، القاهرة',
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  // Poetic whispers synced precisely to the user's extracted zaffa audio timestamps
  const ZAFFA_CUES = [
    { time: 0.0, text: 'سمّوا بسم الله عليها، وصلّوا على النبي يا الحاضرين' },
    { time: 15.2, text: 'انتظرتك عمري كله... عمري كله وأنتِ حلم' },
    { time: 26.8, text: 'هذه فاتنتي تلبس فستاناً من الورد ربيعي...' },
    { time: 40.0, text: 'وهي تدري أنني من يوم ميلادي ببحر الحب ضائع' },
    { time: 52.8, text: 'آهٍ يا أيتها الأنثى التي لا تتكرر ✨' },
    { time: 59.0, text: 'ألف الصلاة والسلام عليك يا حبيب الله محمد ✨', celebrate: true },
    { time: 66.2, text: 'ألف الصلاة ألف السلام على الحبيب خير الأنام ✨' },
    { time: 84.0, text: 'ادخلي عمري بخطوة حبٍ وفرح...' },
  ];

  // Utility: Toast Notification
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 2800);
  }

  /* ========================================================================
     1. FULLSCREEN CELESTIAL SKY, GOLD EMBERS & INTERACTIVE SPARKLES CANVAS
     ======================================================================== */
  const celestialAPI = (() => {
    const canvas = document.getElementById('celestial-canvas');
    if (!canvas) return { burstGold: () => {}, launchCelebration: () => {} };
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let embers = [];
    let sparks = [];
    let shootingStars = [];
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let frameCount = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    }

    function seedParticles() {
      const isMobile = width < 640;
      const starCount = isMobile ? 64 : 115;
      const emberCount = isMobile ? 26 : 48;

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        baseAlpha: Math.random() * 0.55 + 0.2,
        speed: Math.random() * 0.02 + 0.008,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.35,
      }));

      embers = Array.from({ length: emberCount }, () => createEmber(true));
    }

    function createEmber(randomY) {
      const isBokeh = Math.random() < 0.22;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 60,
        r: isBokeh ? Math.random() * 4.2 + 2.4 : Math.random() * 1.8 + 0.65,
        vy: isBokeh ? -(Math.random() * 0.22 + 0.08) : -(Math.random() * 0.42 + 0.14),
        vx: (Math.random() - 0.5) * 0.18,
        swayAmp: Math.random() * 0.45 + 0.15,
        swayFreq: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        alpha: isBokeh ? Math.random() * 0.16 + 0.05 : Math.random() * 0.52 + 0.18,
        isBokeh,
      };
    }

    function spawnShootingStar() {
      const startX = Math.random() * width * 0.85 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      const angle = Math.PI * (0.68 + Math.random() * 0.14);
      const speed = 7 + Math.random() * 5;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 75 + Math.random() * 55,
        life: 0,
        maxLife: 42 + Math.random() * 20,
      });
    }

    function burstGold(cx, cy, count = 20, power = 1) {
      if (CONFIG.prefersReducedMotion) return;
      const colors = ['#fff6dc', '#f5d88d', '#dfb255', '#ffd875', '#ffe9b2'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const velocity = (Math.random() * 4.4 + 1.1) * power;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.8 * power,
          size: Math.random() * 2.6 + 1.0,
          life: 1,
          decay: Math.random() * 0.016 + 0.011,
          color: colors[i % colors.length],
          diamond: Math.random() > 0.55,
        });
      }
      if (sparks.length > 260) {
        sparks.splice(0, sparks.length - 260);
      }
    }

    function launchCelebration() {
      burstGold(width * 0.22, height * 0.35, 34, 1.35);
      setTimeout(() => burstGold(width * 0.78, height * 0.32, 34, 1.35), 220);
      setTimeout(() => burstGold(width * 0.5, height * 0.26, 42, 1.45), 460);
    }

    function drawDiamond(x, y, size) {
      ctx.beginPath();
      ctx.moveTo(x, y - size * 1.5);
      ctx.lineTo(x + size * 0.9, y);
      ctx.lineTo(x, y + size * 1.5);
      ctx.lineTo(x - size * 0.9, y);
      ctx.closePath();
      ctx.fill();
    }

    function tick() {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Gentle scroll-velocity boost for floating gold dust
      const currentScroll = window.scrollY;
      const deltaScroll = currentScroll - lastScrollY;
      lastScrollY = currentScroll;
      scrollBoost += (Math.max(-6, Math.min(6, deltaScroll * 0.14)) - scrollBoost) * 0.12;

      // 1. Twinkling Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.fillStyle = s.warm
          ? `rgba(255, 241, 200, ${alpha.toFixed(3)})`
          : `rgba(216, 232, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Floating Liquid-Gold Embers & Soft Bokeh
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.phase += e.swayFreq;
        e.x += e.vx + Math.sin(e.phase) * e.swayAmp;
        e.y += e.vy - scrollBoost * 0.18;

        if (e.y < -20) {
          embers[i] = createEmber(false);
          continue;
        }
        if (e.x < -20) e.x = width + 20;
        if (e.x > width + 20) e.x = -20;

        if (e.isBokeh) {
          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
          grad.addColorStop(0, `rgba(247, 218, 142, ${(e.alpha * 1.15).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(212, 166, 74, ${(e.alpha * 0.4).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(212, 166, 74, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(246, 218, 146, ${e.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Occasional Shooting Stars
      if (!CONFIG.prefersReducedMotion && frameCount % 270 === 90 && shootingStars.length < 2) {
        spawnShootingStar();
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life++;
        const progress = st.life / st.maxLife;
        const opacity = progress < 0.2 ? progress * 5 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const mag = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / mag) * st.len;
        const tailY = st.y - (st.vy / mag) * st.len;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 248, 224, ${(opacity * 0.9).toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(232, 187, 94, ${(opacity * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(232, 187, 94, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      // 4. Interactive Tap & Celebration Gold Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.975;
        sp.vy = sp.vy * 0.975 + 0.032; // soft gravity shimmer
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.life);
        ctx.fillStyle = sp.color;
        if (sp.diamond) {
          drawDiamond(sp.x, sp.y, sp.size);
        } else {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!CONFIG.prefersReducedMotion) {
        requestAnimationFrame(tick);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    tick();

    // Touch / Click golden stardust bloom anywhere on page
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (e.target.closest('iframe')) return;
        burstGold(e.clientX, e.clientY, 12, 0.72);
      },
      { passive: true }
    );

    return { burstGold, launchCelebration };
  })();

  /* ========================================================================
     2. MOONLIT NILE WATER REFLECTIONS CANVAS (MAADI ISLAND SECTION)
     ======================================================================== */
  function initNileCanvas() {
    const canvas = document.getElementById('nile-canvas');
    const section = document.getElementById('location');
    if (!canvas || !section || CONFIG.prefersReducedMotion) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0;
    let h = 0;
    let active = false;
    let rafId = null;
    let t = 0;

    function resize() {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawNile() {
      if (!active) return;
      t += 0.018;
      ctx.clearRect(0, 0, w, h);

      const horizonY = h * 0.68;

      // Subtle emerald-sapphire Nile water ambient gradient
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      waterGrad.addColorStop(0, 'rgba(14, 34, 48, 0.45)');
      waterGrad.addColorStop(0.55, 'rgba(8, 20, 36, 0.65)');
      waterGrad.addColorStop(1, 'rgba(5, 7, 14, 0.92)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      // Shimmering Moonlight & Golden Lantern Ripples across the Nile
      const lightSources = [
        { x: w * 0.18, spread: w * 0.14, hue: '255, 240, 198', strength: 0.32 },
        { x: w * 0.5, spread: w * 0.24, hue: '240, 196, 102', strength: 0.28 },
        { x: w * 0.82, spread: w * 0.12, hue: '225, 178, 88', strength: 0.18 },
      ];

      const rowCount = 26;
      for (let r = 0; r < rowCount; r++) {
        const frac = r / rowCount;
        const y = horizonY + frac * frac * (h - horizonY - 8) + 6;
        const lineH = 1.2 + frac * 2.4;

        for (let s = 0; s < lightSources.length; s++) {
          const src = lightSources[s];
          const waveShift = Math.sin(t * (1.2 + s * 0.25) + r * 0.65) * (8 + frac * 22);
          const shimmerWidth =
            src.spread * (0.28 + frac * 0.95) * (0.72 + 0.28 * Math.sin(t * 1.9 + r * 1.3));
          const alpha = src.strength * (1 - frac * 0.55) * (0.6 + 0.4 * Math.sin(t * 2.4 + r));

          const g = ctx.createLinearGradient(
            src.x + waveShift - shimmerWidth,
            y,
            src.x + waveShift + shimmerWidth,
            y
          );
          g.addColorStop(0, `rgba(${src.hue}, 0)`);
          g.addColorStop(0.5, `rgba(${src.hue}, ${alpha.toFixed(3)})`);
          g.addColorStop(1, `rgba(${src.hue}, 0)`);

          ctx.fillStyle = g;
          ctx.fillRect(src.x + waveShift - shimmerWidth, y, shimmerWidth * 2, lineH);
        }
      }

      rafId = requestAnimationFrame(drawNile);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            resize();
            active = true;
            cancelAnimationFrame(rafId);
            drawNile();
          } else {
            active = false;
            cancelAnimationFrame(rafId);
          }
        });
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(section);
    window.addEventListener('resize', () => active && resize(), { passive: true });
  }

  /* ========================================================================
     3. ROYAL WAX-SEAL GATE & BULLETPROOF ZAFFA AUDIO ENGINE
     ======================================================================== */
  function initGateAndAudio() {
    const gate = document.getElementById('royal-gate');
    const sealBtn = document.getElementById('open-seal-btn');
    const ctaBtn = document.getElementById('open-cta-btn');
    const main = document.getElementById('invitation-main');
    const audio = document.getElementById('wedding-audio');
    const dock = document.getElementById('audio-dock');
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const iconPlay = document.getElementById('audio-icon-play');
    const iconPause = document.getElementById('audio-icon-pause');
    const statusText = document.getElementById('audio-status-text');
    const eq = document.getElementById('audio-eq');
    const progressRing = document.getElementById('audio-ring-fg');
    const whisperBox = document.getElementById('lyric-whisper');
    const whisperText = document.getElementById('lyric-whisper-text');

    const RING_CIRCUMFERENCE = 2 * Math.PI * 20; // 125.66
    let hasOpened = false;
    let currentCueIndex = -1;
    let celebratedThisLoop = false;

    function syncAudioUI(isPlaying) {
      if (iconPlay) iconPlay.hidden = isPlaying;
      if (iconPause) iconPause.hidden = !isPlaying;
      if (eq) eq.classList.toggle('is-playing', isPlaying);
      if (statusText) statusText.textContent = isPlaying ? 'قيد التشغيل' : 'متوقف مؤقتاً';
      if (toggleBtn) {
        toggleBtn.setAttribute(
          'aria-label',
          isPlaying ? 'إيقاف الموسيقى مؤقتاً' : 'تشغيل موسيقى الزفة'
        );
      }
    }

    function fadeVolume(targetVol, durationMs = 1100) {
      if (!audio) return;
      const startVol = audio.volume;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        try {
          audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
        } catch (_) {
          return; // iOS Safari uses hardware volume cleanly
        }
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function playAudioSafely(withFade = true) {
      if (!audio) return;
      if (withFade) {
        try {
          audio.volume = 0.2;
        } catch (_) {}
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            syncAudioUI(true);
            if (withFade) fadeVolume(0.95, 1300);
          })
          .catch(() => {
            syncAudioUI(false);
          });
      } else {
        syncAudioUI(true);
      }
    }

    function openRoyalGate() {
      if (hasOpened) return;
      hasOpened = true;

      // 1. Trigger audio SYNCHRONOUSLY inside user gesture for iOS Safari / Android Chrome
      playAudioSafely(true);

      // 2. Golden stardust explosion right from the Wax Seal center
      const sealRect = sealBtn ? sealBtn.getBoundingClientRect() : null;
      const bx = sealRect ? sealRect.left + sealRect.width / 2 : window.innerWidth / 2;
      const by = sealRect ? sealRect.top + sealRect.height / 2 : window.innerHeight * 0.42;
      celestialAPI.burstGold(bx, by, 85, 1.55);
      setTimeout(() => celestialAPI.burstGold(bx, by, 40, 1.1), 240);

      // 3. Part the twin 3D palace doors & illuminate hero
      if (gate) gate.classList.add('is-opening');
      if (main) {
        main.classList.add('is-visible');
        main.removeAttribute('aria-hidden');
      }

      // 4. Unlock scrolling & surface floating luxury audio dock
      setTimeout(() => {
        document.body.classList.remove('gate-locked');
        if (dock) dock.hidden = false;
      }, 720);

      setTimeout(() => {
        if (gate) gate.classList.add('is-gone');
      }, 1780);
    }

    if (sealBtn) sealBtn.addEventListener('click', openRoyalGate);
    if (ctaBtn) ctaBtn.addEventListener('click', openRoyalGate);

    // Floating Dock Play/Pause Toggle
    if (toggleBtn && audio) {
      toggleBtn.addEventListener('click', () => {
        if (audio.paused) {
          playAudioSafely(false);
        } else {
          audio.pause();
          syncAudioUI(false);
        }
      });

      audio.addEventListener('play', () => syncAudioUI(true));
      audio.addEventListener('pause', () => syncAudioUI(false));

      // Audio progress ring + live poetic whisper sync + zaghrouta celebration
      audio.addEventListener('timeupdate', () => {
        const dur = audio.duration || 86.76;
        const cur = audio.currentTime || 0;

        // Reset celebration trigger on loop restart
        if (cur < 2) {
          celebratedThisLoop = false;
        }

        // Update circular gold progress ring
        if (progressRing && dur > 0) {
          const offset = RING_CIRCUMFERENCE * (1 - Math.min(1, cur / dur));
          progressRing.style.strokeDashoffset = offset.toFixed(2);
        }

        // Match current poetic lyric cue
        let matchedIndex = 0;
        for (let i = ZAFFA_CUES.length - 1; i >= 0; i--) {
          if (cur >= ZAFFA_CUES[i].time) {
            matchedIndex = i;
            break;
          }
        }

        if (matchedIndex !== currentCueIndex) {
          currentCueIndex = matchedIndex;
          const cue = ZAFFA_CUES[matchedIndex];
          if (whisperBox && whisperText && cue) {
            whisperBox.classList.add('is-changing');
            setTimeout(() => {
              whisperText.textContent = cue.text;
              whisperBox.classList.remove('is-changing');
            }, 260);
          }
          if (cue && cue.celebrate && !celebratedThisLoop) {
            celebratedThisLoop = true;
            celestialAPI.launchCelebration();
          }
        }
      });
    }
  }

  /* ========================================================================
     4. CELESTIAL HOROLOGY COUNTDOWN (CAIRO TIME: 2027-01-03 20:00 +02:00)
     ======================================================================== */
  function initCountdown() {
    const targetMs = new Date(CONFIG.weddingISO).getTime();
    const CIRC = 2 * Math.PI * 52; // 326.7256

    const elDays = document.getElementById('cd-days');
    const elHours = document.getElementById('cd-hours');
    const elMinutes = document.getElementById('cd-minutes');
    const elSeconds = document.getElementById('cd-seconds');

    const ringDays = document.getElementById('ring-days');
    const ringHours = document.getElementById('ring-hours');
    const ringMinutes = document.getElementById('ring-minutes');
    const ringSeconds = document.getElementById('ring-seconds');

    const celebration = document.getElementById('countdown-celebration');

    function setNumber(el, val) {
      if (!el) return;
      const formatted = String(val).padStart(2, '0');
      if (el.textContent !== formatted) {
        el.textContent = formatted;
        el.classList.add('tick-pop');
        setTimeout(() => el.classList.remove('tick-pop'), 240);
      }
    }

    function setRing(ring, fraction) {
      if (!ring) return;
      const clamped = Math.max(0.04, Math.min(1, fraction));
      ring.style.strokeDashoffset = (CIRC * (1 - clamped)).toFixed(2);
    }

    function update() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setNumber(elDays, 0);
        setNumber(elHours, 0);
        setNumber(elMinutes, 0);
        setNumber(elSeconds, 0);
        setRing(ringDays, 1);
        setRing(ringHours, 1);
        setRing(ringMinutes, 1);
        setRing(ringSeconds, 1);
        if (celebration) celebration.hidden = false;
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setNumber(elDays, days);
      setNumber(elHours, hours);
      setNumber(elMinutes, minutes);
      setNumber(elSeconds, seconds);

      // Visual golden horology dial proportions
      const daysMax = Math.max(30, days);
      setRing(ringDays, Math.max(0.18, days / daysMax));
      setRing(ringHours, hours / 24);
      setRing(ringMinutes, minutes / 60);
      setRing(ringSeconds, seconds / 60);
    }

    update();
    setInterval(update, 1000);
  }

  /* ========================================================================
     5. 3D INTERACTIVE ROYAL INVITATION CARD TILT & SPECULAR SHEEN
     ======================================================================== */
  function initTiltCard() {
    const card = document.getElementById('tilt-card');
    if (!card || CONFIG.prefersReducedMotion) return;

    function handleMove(e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;

      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }

    function handleReset() {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '30%');
    }

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', handleReset);
    card.addEventListener('pointercancel', handleReset);
  }

  /* ========================================================================
     6. SCROLL REVEAL & PROGRESS HAIRLINE
     ======================================================================== */
  function initScrollChoreography() {
    const progressBar = document.getElementById('scroll-progress-bar');

    window.addEventListener(
      'scroll',
      () => {
        if (!progressBar) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(2)}%`;
      },
      { passive: true }
    );

    const targets = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     7. CALENDAR (.ICS), COPY LOCATION & NATIVE MOBILE SHARE
     ======================================================================== */
  function initUtilities() {
    // Apple / iOS / Outlook Calendar (.ics) Instant Download
    const icsBtn = document.getElementById('download-ics-btn');
    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        const icsLines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Noby & Asmaa Wedding//AR',
          'CALSCALE:GREGORIAN',
          'METHOD:PUBLISH',
          'BEGIN:VEVENT',
          'UID:noby-asmaa-wedding-20270103@leciel',
          'DTSTAMP:20261225T110000Z',
          'DTSTART:20270103T180000Z',
          'DTEND:20270103T220000Z',
          'SUMMARY:حفل زفاف نوبي وأسماء ✨',
          'DESCRIPTION:نتشرف بحضوركم حفل زفاف نوبي وأسماء يوم الأحد ٣ يناير ٢٠٢٧ الساعة ٨:٠٠ مساءً في قاعة لوسيال - جزيرة المعادي. رابط الموقع: https://maps.app.goo.gl/B5Upn4XjvGpvwEhc7?g_st=ic',
          'LOCATION:قاعة لوسيال - جزيرة المعادي، كورنيش المعادي، القاهرة',
          'GEO:29.96633;31.23875',
          'BEGIN:VALARM',
          'TRIGGER:-PT2H',
          'ACTION:DISPLAY',
          'DESCRIPTION:تذكير: حفل زفاف نوبي وأسماء بعد ساعتين في قاعة لوسيال - جزيرة المعادي ✨',
          'END:VALARM',
          'END:VEVENT',
          'END:VCALENDAR',
        ];
        const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Noby-Asmaa-Wedding-2027.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('تم حفظ الموعد في التقويم بنجاح ✨');
      });
    }

    // Copy Google Maps Location Link
    const copyBtn = document.getElementById('copy-location-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(CONFIG.googleMapsUrl);
          } else {
            const ta = document.createElement('textarea');
            ta.value = CONFIG.googleMapsUrl;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          showToast('تم نسخ رابط القاعة بنجاح ✨');
        } catch (_) {
          showToast('اضغط على زر خرائط جوجل للوصول مباشرة');
        }
      });
    }

    // Native Share Invitation (WhatsApp / iOS Share Sheet / Android)
    const shareBtn = document.getElementById('share-invite-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareData = {
          title: 'دعوة زفاف نوبي & أسماء ✨',
          text: `نتشرف بدعوتكم لحضور حفل زفاف نوبي وأسماء يوم الأحد ٣ يناير ٢٠٢٧ الساعة ٨:٠٠ مساءً في ${CONFIG.venueName} ✨`,
          url: window.location.href,
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch (_) {
            // User dismissed native share sheet
          }
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(window.location.href);
            showToast('تم نسخ رابط الدعوة للمشاركة ✨');
          } catch (_) {
            showToast('انسخ رابط الصفحة من المتصفح للمشاركة');
          }
        }
      });
    }
  }

  /* ========================================================================
     BOOT ALL SYSTEMS
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initGateAndAudio();
    initCountdown();
    initTiltCard();
    initScrollChoreography();
    initNileCanvas();
    initUtilities();
  });
})();
