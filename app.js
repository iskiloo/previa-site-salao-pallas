/**
 * PALLAS SALÃO DELUXE BEAUTY — LUXURY EDITORIAL EXPERIENCE
 * --------------------------------------------------------------------------
 * CONFIGURAÇÃO CENTRAL:
 * Preencha abaixo os dados oficiais antes da publicação final.
 */
const PALLAS_CONFIG = {
  whatsappNumber: "5527996568209", // Ex: "5527999999999"
  instagramUrl: "https://www.instagram.com/pallassalao/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jardim+Camburi,+Vit%C3%B3ria+-+ES",
  googleReviewsUrl:
    "https://www.google.com/search?q=PALLAS+Sal%C3%A3o+Deluxe+Beauty+Jardim+Camburi+Vit%C3%B3ria+ES",
  messages: {
    geral: "Olá! Gostaria de agendar um horário no PALLAS.",
    noiva:
      "Olá! Gostaria de saber mais sobre os atendimentos do PALLAS.",
    cabelo:
      "Olá! Gostaria de saber mais sobre os atendimentos de Cabelo no PALLAS.",
    maquiagem:
      "Olá! Gostaria de saber mais sobre os atendimentos de Maquiagem no PALLAS.",
    unhas:
      "Olá! Gostaria de saber mais sobre os atendimentos de Unhas no PALLAS.",
    estetica:
      "Olá! Gostaria de saber mais sobre os atendimentos de Estética no PALLAS.",
  },
};

function buildWhatsAppUrl(messageKey = "geral", customText = null) {
  const text = encodeURIComponent(
    customText || PALLAS_CONFIG.messages[messageKey] || PALLAS_CONFIG.messages.geral
  );
  if (PALLAS_CONFIG.whatsappNumber && PALLAS_CONFIG.whatsappNumber.trim() !== "") {
    return `https://wa.me/${PALLAS_CONFIG.whatsappNumber.trim()}?text=${text}`;
  }
  return `https://api.whatsapp.com/send?text=${text}`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------------------
  // 1. WhatsApp, Maps & Social Links
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const key = el.getAttribute("data-whatsapp") || "geral";
    el.setAttribute("href", buildWhatsAppUrl(key));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", PALLAS_CONFIG.googleMapsUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    el.setAttribute("href", PALLAS_CONFIG.instagramUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-reviews-link]").forEach((el) => {
    el.setAttribute("href", PALLAS_CONFIG.googleReviewsUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // ------------------------------------------------------------------------
  // 2. Sticky Header, Scroll Progress, Floating WA & Chapter Indicator
  // ------------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const floatingWa = document.getElementById("floating-wa");
  const scrollProgress = document.getElementById("scroll-progress");
  const chapterDots = Array.from(document.querySelectorAll("[data-chapter-link]"));
  const sections = chapterDots
    .map((dot) => document.querySelector(dot.getAttribute("href")))
    .filter(Boolean);

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / docHeight))})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 48);
    }

    if (floatingWa) {
      const showWa = scrollY > 280;
      floatingWa.classList.toggle("opacity-0", !showWa);
      floatingWa.classList.toggle("pointer-events-none", !showWa);
      floatingWa.classList.toggle("translate-y-3", !showWa);
    }

    // Update active chapter indicator
    const midpoint = scrollY + window.innerHeight * 0.42;
    let activeIdx = 0;
    sections.forEach((sec, idx) => {
      if (sec.offsetTop <= midpoint) activeIdx = idx;
    });
    chapterDots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIdx);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 3. Mobile Drawer Navigation
  // ------------------------------------------------------------------------
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileClose = document.getElementById("mobile-menu-close");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll("[data-mobile-link]");

  const openMobileMenu = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("translate-x-full", "pointer-events-none");
    mobileDrawer.classList.add("translate-x-0");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    mobileClose?.focus();
  };

  const closeMobileMenu = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("translate-x-full", "pointer-events-none");
    mobileDrawer.classList.remove("translate-x-0");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    mobileToggle?.focus();
  };

  mobileToggle?.addEventListener("click", openMobileMenu);
  mobileClose?.addEventListener("click", closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

  // ------------------------------------------------------------------------
  // 4. Universo PALLAS — Troca Rápida & Elegante das Palavras (1.8s)
  // ------------------------------------------------------------------------
  const dynamicWordEl = document.getElementById("dynamic-word");
  const words = ["Radiante.", "Confiante.", "Poderosa.", "Sofisticada.", "Extraordinária."];
  let wordIndex = 0;

  if (dynamicWordEl && !prefersReducedMotion) {
    setInterval(() => {
      dynamicWordEl.classList.add("is-exiting");

      setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        dynamicWordEl.textContent = words[wordIndex];
        dynamicWordEl.classList.remove("is-exiting");
        dynamicWordEl.classList.add("is-entering");
        void dynamicWordEl.offsetWidth;
        dynamicWordEl.classList.remove("is-entering");
      }, 300);
    }, 1800);
  }

  // ------------------------------------------------------------------------
  // 5. O Novo PALLAS — Card Retangular Arredondado Rotativo (0.95s)
  // ------------------------------------------------------------------------
  const tickerCard = document.getElementById("ambiente-ticker");
  const tickerTitle = document.getElementById("ticker-title");
  const tickerDesc = document.getElementById("ticker-desc");
  const tickerCounter = document.getElementById("ticker-counter");
  const tickerIcon = document.getElementById("ticker-icon");

  const AMBIENTE_FEATURES = [
    {
      title: "Estacionamento próprio",
      desc: "Comodidade e tranquilidade desde a sua chegada.",
      icon: "car",
    },
    {
      title: "Sala VIP",
      desc: "Privacidade e conforto para atendimentos exclusivos.",
      icon: "gem",
    },
    {
      title: "Equipe especializada",
      desc: "Profissionais dedicados à excelência em cada detalhe.",
      icon: "award",
    },
    {
      title: "Produtos profissionais",
      desc: "Redken, Schwarzkopf Professional e L'Oréal Professionnel.",
      icon: "sparkles",
    },
    {
      title: "Ambiente acolhedor",
      desc: "Iluminação quente, madeira, espelhos e poltronas confortáveis.",
      icon: "armchair",
    },
    {
      title: "Hospitalidade durante a visita",
      desc: "Recepção atenciosa com café, bolo, biscoitos e chá.",
      icon: "coffee",
    },
  ];

  let featureIndex = 0;
  let tickerPaused = false;

  const updateTicker = (idx) => {
    if (!tickerCard || !tickerTitle || !tickerDesc) return;
    featureIndex = idx % AMBIENTE_FEATURES.length;
    const item = AMBIENTE_FEATURES[featureIndex];

    tickerCard.classList.add("is-switching");
    setTimeout(() => {
      tickerTitle.textContent = item.title;
      tickerDesc.textContent = item.desc;
      if (tickerCounter) {
        tickerCounter.textContent = `0${featureIndex + 1} / 0${AMBIENTE_FEATURES.length}`;
      }
      if (tickerIcon && window.lucide) {
        tickerIcon.setAttribute("data-lucide", item.icon);
        window.lucide.createIcons({ nodes: [tickerIcon] });
      }
      tickerCard.classList.remove("is-switching");
    }, 180);
  };

  if (tickerCard && !prefersReducedMotion) {
    tickerCard.addEventListener("mouseenter", () => (tickerPaused = true));
    tickerCard.addEventListener("mouseleave", () => (tickerPaused = false));
    tickerCard.addEventListener("click", () => updateTicker(featureIndex + 1));

    setInterval(() => {
      if (!tickerPaused) {
        updateTicker(featureIndex + 1);
      }
    }, 1100);
  }

  // ------------------------------------------------------------------------
  // 6. Transformações — Carrossel Estilo galeria (Pronto para Vídeos) + Lightbox
  // ------------------------------------------------------------------------
  const galeriaTrack = document.getElementById("galeria-track");
  const galeriaCards = Array.from(document.querySelectorAll("[data-galeria-card]"));
  const galeriaPrevBtn = document.getElementById("galeria-prev");
  const galeriaNextBtn = document.getElementById("galeria-next");

  let activegaleriaIndex = 0;
  let galeriaTimer = null;

  const setActivegaleria = (index, scrollIntoView = false) => {
    if (galeriaCards.length === 0) return;
    activegaleriaIndex = (index + galeriaCards.length) % galeriaCards.length;

    galeriaCards.forEach((card, i) => {
      card.classList.toggle("is-active", i === activegaleriaIndex);
      card.classList.toggle("border-champagne/70", i === activegaleriaIndex);
      card.classList.toggle("border-gold/20", i !== activegaleriaIndex);
    });

    if (scrollIntoView && galeriaTrack) {
      const target = galeriaCards[activegaleriaIndex];
      const offset = target.offsetLeft - galeriaTrack.offsetLeft;
      galeriaTrack.scrollTo({ left: offset, behavior: "smooth" });
    }
  };

  const resetgaleriaTimer = () => {
    if (galeriaTimer) clearInterval(galeriaTimer);
    if (!prefersReducedMotion && galeriaCards.length > 1) {
      galeriaTimer = null; if (false) setInterval(() => {
        setActivegaleria(activegaleriaIndex + 1, false);
      }, 4200);
    }
  };

  galeriaPrevBtn?.addEventListener("click", () => {
    setActivegaleria(activegaleriaIndex - 1, true);
    resetgaleriaTimer();
  });

  galeriaNextBtn?.addEventListener("click", () => {
    setActivegaleria(activegaleriaIndex + 1, true);
    resetgaleriaTimer();
  });

  galeriaCards.forEach((card, idx) => {
    card.addEventListener("mouseenter", () => card.classList.add("is-paused"));
    card.addEventListener("mouseleave", () => card.classList.remove("is-paused"));
    card.addEventListener("click", () => {
      setActivegaleria(idx, false);
      openLightbox(card);
    });
  });

  setActivegaleria(0, false);
  resetgaleriaTimer();

  // Lightbox (Suporta Imagens e Futuros Vídeos MP4)
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentLightboxIndex = 0;
  let lastFocusedTrigger = null;

  const updateLightboxSlide = (index) => {
    if (galeriaCards.length === 0) return;
    currentLightboxIndex = (index + galeriaCards.length) % galeriaCards.length;
    const card = galeriaCards[currentLightboxIndex];
    const videoSrc = card.getAttribute("data-video");
    const img = card.querySelector("img");

    if (videoSrc && lightboxVideo) {
      lightboxImg.classList.add("hidden");
      lightboxVideo.classList.remove("hidden");
      lightboxVideo.src = videoSrc;
      lightboxVideo.play().catch(() => {});
    } else if (lightboxImg && img) {
      if (lightboxVideo) {
        lightboxVideo.pause(); lightboxVideo.removeAttribute("src"); lightboxVideo.load();
        lightboxVideo.classList.add("hidden");
      }
      lightboxImg.classList.remove("hidden");
      lightboxImg.src = img.getAttribute("src");
      lightboxImg.alt = img.getAttribute("alt");
    }

    lightboxTitle.textContent = card.getAttribute("data-title") || "";
    lightboxCategory.textContent = card.getAttribute("data-label") || "";
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${galeriaCards.length}`;
  };

  const openLightbox = (clickedCard) => {
    const index = galeriaCards.indexOf(clickedCard);
    lastFocusedTrigger = clickedCard;
    updateLightboxSlide(index >= 0 ? index : 0);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (lightboxVideo) lightboxVideo.pause(); lightboxVideo.removeAttribute("src"); lightboxVideo.load();
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocusedTrigger?.focus();
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => updateLightboxSlide(currentLightboxIndex - 1));
  lightboxNext?.addEventListener("click", () => updateLightboxSlide(currentLightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ------------------------------------------------------------------------
  // 7. Especialidades & Profissionais — Modal de Detalhes
  // ------------------------------------------------------------------------
  const infoModal = document.getElementById("info-modal");
  const infoModalEyebrow = document.getElementById("info-modal-eyebrow");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalBody = document.getElementById("info-modal-body");
  const infoModalNote = document.getElementById("info-modal-note");
  const infoModalCta = document.getElementById("info-modal-cta");
  const infoModalClose = document.getElementById("info-modal-close");

  const SPECIALTY_DETAILS = {
    cabelo: {
      eyebrow: "ESPECIALIDADE • CABELO",
      title: "Cabelo",
      body: "Atendimento personalizado para valorizar a saúde, o movimento e a identidade dos seus fios. A lista completa de serviços será disponibilizada nesta estrutura após confirmação oficial do salão.",
      note: "Estrutura preparada para cadastro futuro de cortes, colorações, tratamentos e finalizações.",
      waKey: "cabelo",
    },
    maquiagem: {
      eyebrow: "ESPECIALIDADE • MAQUIAGEM",
      title: "Maquiagem",
      body: "Produções com acabamento natural, sofisticado e duradouro, pensadas para eventos sociais, ensaios e ocasiões especiais.",
      note: "Estrutura preparada para cadastro futuro de serviços e produções de maquiagem.",
      waKey: "maquiagem",
    },
    unhas: {
      eyebrow: "ESPECIALIDADE • UNHAS",
      title: "Unhas",
      body: "Cuidado minucioso, estética impecável e atenção aos detalhes para mãos e pés, em um ambiente confortável e higienizado.",
      note: "Estrutura preparada para cadastro futuro de serviços de manicure, pedicure e alongamentos.",
      waKey: "unhas",
    },
    estetica: {
      eyebrow: "ESPECIALIDADE • ESTÉTICA",
      title: "Estética",
      body: "Momentos de autocuidado e bem-estar conduzidos com calma e atenção individualizada, respeitando as necessidades de cada cliente.",
      note: "Estrutura preparada para cadastro futuro de protocolos faciais e corporais.",
      waKey: "estetica",
    },
  };

  const TEAM_DETAILS = {
    "prof-1": {
      eyebrow: "PROFISSIONAL • CABELO (PERFIL DEMONSTRATIVO)",
      title: "Especialista em Cabelos",
      body: "Espaço reservado para a biografia oficial, trajetória e especialidades da profissional do PALLAS.",
      note: "Placeholder demonstrativo — sem atribuição de qualificações fictícias.",
      waKey: "cabelo",
    },
    "prof-2": {
      eyebrow: "PROFISSIONAL • MAQUIAGEM (PERFIL DEMONSTRATIVO)",
      title: "Especialista em Maquiagem",
      body: "Espaço reservado para a biografia oficial, trajetória e especialidades da maquiadora do PALLAS.",
      note: "Placeholder demonstrativo — sem atribuição de qualificações fictícias.",
      waKey: "maquiagem",
    },
    "prof-3": {
      eyebrow: "PROFISSIONAL • UNHAS (PERFIL DEMONSTRATIVO)",
      title: "Especialista em Unhas",
      body: "Espaço reservado para a biografia oficial, trajetória e especialidades da profissional de unhas do PALLAS.",
      note: "Placeholder demonstrativo — sem atribuição de qualificações fictícias.",
      waKey: "unhas",
    },
    "prof-4": {
      eyebrow: "PROFISSIONAL • ESTÉTICA (PERFIL DEMONSTRATIVO)",
      title: "Especialista em Estética",
      body: "Espaço reservado para a biografia oficial, trajetória e especialidades da esteticista do PALLAS.",
      note: "Placeholder demonstrativo — sem atribuição de qualificações fictícias.",
      waKey: "estetica",
    },
  };

  const openInfoModal = (data, triggerEl) => {
    if (!infoModal || !data) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    infoModalEyebrow.textContent = data.eyebrow;
    infoModalTitle.textContent = data.title;
    infoModalBody.textContent = data.body;
    infoModalNote.textContent = data.note;
    infoModalCta.setAttribute("href", buildWhatsAppUrl(data.waKey));
    infoModal.classList.add("is-open");
    infoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    infoModalClose?.focus();
  };

  const closeInfoModal = () => {
    if (!infoModal || !infoModal.classList.contains("is-open")) return;
    infoModal.classList.remove("is-open");
    infoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocusedTrigger?.focus();
  };

  document.querySelectorAll("[data-specialty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInfoModal(SPECIALTY_DETAILS[btn.getAttribute("data-specialty")], btn);
    });
  });

  document.querySelectorAll("[data-team-member]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInfoModal(TEAM_DETAILS[btn.getAttribute("data-team-member")], btn);
    });
  });

  infoModalClose?.addEventListener("click", closeInfoModal);
  infoModal?.addEventListener("click", (e) => {
    if (e.target === infoModal) closeInfoModal();
  });

  // Global Keyboard Navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeInfoModal();
      if (mobileDrawer && !mobileDrawer.classList.contains("translate-x-full")) {
        closeMobileMenu();
      }
    }
    if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") updateLightboxSlide(currentLightboxIndex - 1);
      if (e.key === "ArrowRight") updateLightboxSlide(currentLightboxIndex + 1);
    }
  });

  // ------------------------------------------------------------------------
  // 8. GSAP Editorial Animations & Parallax
  // ------------------------------------------------------------------------
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero Entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-stagger", {
          opacity: 0,
          y: 26,
          duration: 0.85,
          stagger: 0.1,
        })
        .from(
          ".hero-portrait",
          {
            opacity: 0,
            scale: 1.04,
            duration: 1.2,
            ease: "power2.out",
          },
          0.08
        );

      // Subtle Parallax on Hero & Bridal Portraits
      gsap.to(".hero-portrait", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: "#inicio",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(".bridal-parallax", {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: "#dia-da-noiva",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // Section Scroll Reveals
      gsap.utils.toArray(".reveal-section").forEach((section) => {
        const targets = section.querySelectorAll(".reveal-item");
        if (targets.length === 0) return;

        gsap.from(targets, {
          opacity: 0,
          y: 22,
          duration: 0.72,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      });

      // Staggered Grids
      gsap.utils.toArray(".reveal-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".reveal-card");
        if (cards.length === 0) return;

        gsap.from(cards, {
          opacity: 0,
          y: 26,
          scale: 0.98,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            once: true,
          },
        });
      });
    });
  }
});

// Galeria: arrasto nativo sem clique acidental; vídeo sem reprodução fora de vista.
(() => {
  const track = document.getElementById("galeria-track");
  if (track) {
    let startX = 0, startScroll = 0, dragged = false;
    track.addEventListener("pointerdown", (e) => { startX = e.clientX; startScroll = track.scrollLeft; dragged = false; }, { passive: true });
    track.addEventListener("pointermove", (e) => { if (Math.abs(e.clientX - startX) > 8 || Math.abs(track.scrollLeft - startScroll) > 8) dragged = true; }, { passive: true });
    track.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    const fill = document.querySelector(".galeria-progress-fill");
    const update = () => { if (!fill) return; const max = track.scrollWidth - track.clientWidth; fill.style.width = (max > 0 ? 12 + (track.scrollLeft / max) * 88 : 100) + "%"; };
    track.addEventListener("scroll", update, { passive: true }); update();
  }
  document.querySelectorAll("video").forEach((v) => { v.setAttribute("playsinline", ""); v.preload = "none"; v.removeAttribute("autoplay"); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) document.querySelectorAll("video").forEach((v) => v.pause()); });
})();

// Rodada aprovada: trilhos arrastáveis, cartão da frente e esteira de avaliações.
(() => {
  const uni = document.querySelector('#universo img');
  if (uni && uni.parentElement) uni.parentElement.classList.add('universo-media');
  const difImg = document.querySelector('#o-pallas img');
  if (difImg) { let n = difImg; for (let i = 0; i < 4 && n.parentElement; i++) n = n.parentElement; n.classList.add('dif-card'); }
  const markFront = (track) => {
    if (!track) return;
    const cards = [...track.children];
    let best = cards[0], bestDist = Infinity;
    cards.forEach((c) => { const d = Math.abs(c.offsetLeft - track.scrollLeft - 24); if (d < bestDist) { bestDist = d; best = c; } });
    cards.forEach((c) => c.classList.toggle('is-front', c === best));
  };
  const dragScroll = (track) => {
    if (!track) return;
    let down = false, startX = 0, startScroll = 0, moved = false;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft; });
    window.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 6) moved = true; track.scrollLeft = startScroll - dx; });
    window.addEventListener('pointerup', () => { down = false; });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener('scroll', () => markFront(track), { passive: true });
    markFront(track);
  };
  dragScroll(document.getElementById('galeria-track'));
  const profBtn = document.querySelector('#profissionais button');
  if (profBtn && profBtn.parentElement) { profBtn.parentElement.classList.add('prof-track'); dragScroll(profBtn.parentElement); }
  const aval = document.querySelector('#avaliacoes article');
  if (aval && aval.parentElement) {
    const track = aval.parentElement;
    track.classList.add('aval-track');
    if (track.parentElement) track.parentElement.classList.add('aval-viewport');
    [...track.children].forEach((c) => { const clone = c.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); track.appendChild(clone); });
    const vp = track.parentElement;
    if (vp) {
      vp.addEventListener('touchstart', () => vp.classList.add('is-paused'), { passive: true });
      vp.addEventListener('touchend', () => setTimeout(() => vp.classList.remove('is-paused'), 2500), { passive: true });
    }
  }
})();
