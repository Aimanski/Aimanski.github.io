document.addEventListener('DOMContentLoaded', () => {

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- dark mode toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  const setTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(current);
  });

  /* keep in sync with OS-level changes if the person hasn't chosen manually */
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });

  /* ---------- one-screen layout ----------
     Big windows show every section at once. Small ones show one section at a
     time, picked with the tabs. The page itself never scrolls. */
  const tabs = document.getElementById('tabs');
  const screenEl = document.getElementById('screen');
  const views = [...document.querySelectorAll('.view')];
  const roomy = window.matchMedia('(min-width: 1000px) and (min-height: 540px)');

  const showView = (id) => {
    if (!views.some(v => v.id === id)) id = 'home';
    views.forEach(v => v.classList.toggle('is-current', v.id === id));
    tabs.querySelectorAll('a').forEach(a => {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  };

  const overflows = () => [...screenEl.querySelectorAll('.col, .hero, .panel-body')]
    .some(el => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);

  /* use the biggest text size where nothing is cut off */
  const largestFit = (min, max) => {
    let best = 0;
    for (let size = max; size >= min; size -= 0.25) {
      root.style.fontSize = size + 'px';
      if (!overflows()) { best = size; break; }
    }
    return best;
  };

  const fit = () => {
    root.classList.add('is-measuring');
    root.dataset.layout = roomy.matches ? 'all' : 'tabs';
    if (roomy.matches && !largestFit(13, 24)) root.dataset.layout = 'tabs';
    if (root.dataset.layout === 'tabs') {
      /* one size for every tab, so text does not jump when switching */
      const current = views.find(v => v.classList.contains('is-current')).id;
      let size = 18;
      views.forEach(v => { showView(v.id); size = Math.min(size, largestFit(13, size) || 13); });
      root.style.fontSize = size + 'px';
      showView(current);
    }
    root.classList.remove('is-measuring');
    window.dispatchEvent(new Event('layoutready'));
  };

  document.querySelectorAll('.tabs a, .hero-actions a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      showView(a.hash.slice(1));
      history.replaceState(null, '', a.hash);
      window.dispatchEvent(new Event('layoutready'));
    });
  });

  showView(location.hash.slice(1));
  fit();
  let fitTimer;
  window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fit, 80); });
  if (document.fonts) {
    document.fonts.ready.then(fit);
    document.fonts.addEventListener('loadingdone', fit);
  }

  /* ---------- chatbot ---------- */
  const chatbot = document.getElementById('chatbot');
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');

  const CHATBOT_ENDPOINT = "https://portfolio-chatbot.aiman-dev.workers.dev";

  if (chatbot && chatbotToggle && chatbotForm) {

    chatbotToggle.addEventListener('click', () => {
      const isOpen = chatbot.classList.toggle('is-open');
      chatbotToggle.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) chatbotInput.focus({ preventScroll: true });
    });

    const fallbackReply = "I'm having trouble reaching my AI brain right now — please try again in a moment, or reach out directly at aimanumparabalang@gmail.com.";

    const chatbotSendBtn = chatbotForm.querySelector('.chatbot-send');
    const COOLDOWN_SECONDS = 10;
    let cooldownActive = false;

    const startCooldown = () => {
      cooldownActive = true;
      chatbotInput.disabled = true;
      chatbotSendBtn.disabled = true;
      chatbotSendBtn.classList.add('is-cooldown');

      let remaining = COOLDOWN_SECONDS;
      chatbotSendBtn.textContent = remaining;

      const tick = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(tick);
          cooldownActive = false;
          chatbotInput.disabled = false;
          chatbotSendBtn.disabled = false;
          chatbotSendBtn.classList.remove('is-cooldown');
          chatbotSendBtn.innerHTML = '<svg aria-hidden="true"><use href="#i-send"/></svg>';
          chatbotInput.focus();
        } else {
          chatbotSendBtn.textContent = remaining;
        }
      }, 1000);
    };

    const addMessage = (text, sender) => {
      const msg = document.createElement('div');
      msg.className = `chatbot-msg chatbot-msg-${sender}`;
      msg.textContent = text;
      chatbotMessages.appendChild(msg);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
      return msg;
    };

    const addTypingIndicator = () => {
      const msg = document.createElement('div');
      msg.className = 'chatbot-msg chatbot-msg-bot chatbot-msg-typing';
      msg.innerHTML = '<span></span><span></span><span></span>';
      chatbotMessages.appendChild(msg);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
      return msg;
    };

    const askAI = async (text) => {
      const res = await fetch(CHATBOT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      if (!res.ok) throw new Error('Request failed: ' + res.status);
      const data = await res.json();
      if (!data.reply) throw new Error('No reply in response');
      return data.reply;
    };

    const handleUserText = async (text) => {
      const trimmed = text.trim();
      if (!trimmed || cooldownActive) return;
      addMessage(trimmed, 'user');
      startCooldown();

      const typingEl = addTypingIndicator();

      try {
        const reply = await askAI(trimmed);
        typingEl.remove();
        addMessage(reply, 'bot');
      } catch (err) {
        typingEl.remove();
        /* the chat server only answers the live site, so say so on a copy opened from this computer */
        const localCopy = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
        addMessage(localCopy ? 'This is a local copy of the portfolio, and I can only answer on the live site: https://aimanski.vercel.app' : fallbackReply, 'bot');
      }
    };

    chatbotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cooldownActive) return;
      handleUserText(chatbotInput.value);
      chatbotInput.value = '';
    });
  }

  /* ---------- project gallery modal ---------- */
  const PROJECT_GALLERIES = {
    weighapp: [
      { src: 'assets/images/1.jpg', caption: 'Sign up screen with Google and email options.' },
      { src: 'assets/images/2.jpg', caption: 'This page is for your BMI computation.' },
      { src: 'assets/images/3.jpg', caption: 'This is a small walkthrough/tutorial.' },
      { src: 'assets/images/4.jpg', caption: 'This is the main page, WeighApp has daily streak to track your daily activity.' },
      { src: 'assets/images/5.jpg', caption: 'This is a navigation buttons.' },
      { src: 'assets/images/6.jpg', caption: 'This is admin panel, this is where you can control the Suggested foods, Users account, and View Feedbacks.' },
    ],
  };

  const galleryModal = document.getElementById('galleryModal');
  const galleryImage = document.getElementById('galleryImage');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const closeGalleryModal = document.getElementById('closeGalleryModal');

  if (galleryModal && galleryImage) {
    let currentImages = [];
    let currentIndex = 0;

    const renderThumbs = () => {
      galleryThumbs.innerHTML = '';
      currentImages.forEach((item, i) => {
        const thumb = document.createElement('img');
        thumb.src = item.src;
        thumb.className = 'gallery-thumb' + (i === currentIndex ? ' is-active' : '');
        thumb.alt = `Screenshot ${i + 1}`;
        thumb.addEventListener('click', () => showImage(i));
        galleryThumbs.appendChild(thumb);
      });
    };

    const showImage = (index) => {
      currentIndex = (index + currentImages.length) % currentImages.length;
      const item = currentImages[currentIndex];
      galleryImage.src = item.src;
      galleryCaption.textContent = item.caption || '';
      galleryCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
      galleryThumbs.querySelectorAll('.gallery-thumb').forEach((t, i) => {
        t.classList.toggle('is-active', i === currentIndex);
      });
    };

    const openGallery = (key) => {
      const images = PROJECT_GALLERIES[key];
      if (!images || !images.length) return;
      currentImages = images;
      currentIndex = 0;
      renderThumbs();
      showImage(0);
      galleryModal.style.display = 'flex';
      galleryModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };

    const closeGallery = () => {
      galleryModal.classList.remove('show');
      setTimeout(() => {
        galleryModal.style.display = 'none';
        document.body.style.overflow = '';
      }, 300);
    };

    document.querySelectorAll('.project-gallery-trigger').forEach((btn) => {
      btn.addEventListener('click', () => openGallery(btn.dataset.gallery));
    });

    galleryPrev.addEventListener('click', () => showImage(currentIndex - 1));
    galleryNext.addEventListener('click', () => showImage(currentIndex + 1));
    closeGalleryModal.addEventListener('click', closeGallery);

    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) closeGallery();
    });

    document.addEventListener('keydown', (e) => {
      if (!galleryModal.classList.contains('show')) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });
  }

  /* ---------- resume modal ---------- */
  const resumeModal = document.getElementById('resumeModal');
  const viewResumeBtn = document.getElementById('viewResumeBtn');
  const closeResumeModal = document.getElementById('closeResumeModal');

  if (resumeModal && viewResumeBtn && closeResumeModal) {
    const openModal = () => {
      resumeModal.style.display = 'flex';
      resumeModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      resumeModal.classList.remove('show');
      setTimeout(() => {
        resumeModal.style.display = 'none';
        document.body.style.overflow = '';
      }, 300);
    };

    viewResumeBtn.addEventListener('click', openModal);

    closeResumeModal.addEventListener('click', closeModal);

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeModal();
      }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && resumeModal.classList.contains('show')) {
        closeModal();
      }
    });
  }

});