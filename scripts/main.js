/**
 * Sanghvi Infotech | Next-Gen AI & Digital Growth Agency
 * Main JavaScript Controller & Interactive Simulation Engine
 */

// Theme Management System
function initTheme() {
  const savedTheme = localStorage.getItem('si_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('si_theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const lightIcon = document.querySelector('.light-icon');
  const darkIcon = document.querySelector('.dark-icon');
  if (lightIcon && darkIcon) {
    if (theme === 'light') {
      lightIcon.style.display = 'none';
      darkIcon.style.display = 'inline-block';
    } else {
      lightIcon.style.display = 'inline-block';
      darkIcon.style.display = 'none';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Initialize Lenis Buttery-Smooth Scrolling
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Connect Lenis to GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0, 0);
    }
  }

  // 3. Initialize Typed.js on Hero Section
  if (typeof Typed !== 'undefined') {
    const headlineElement = document.querySelector('.typed-headline');
    if (headlineElement) {
      new Typed(headlineElement, {
        strings: [
          'Dominate The Internet',
          'Automate WhatsApp & IG',
          'Rank #1 on Google Maps',
          'Scale With Shared Staff',
          'Build High-Converting Sites'
        ],
        typeSpeed: 45,
        backSpeed: 30,
        backDelay: 2500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
      });
    }
  }

  // 4. Initialize Vanilla-Tilt on 3D Glassmorphism Cards
  if (typeof VanillaTilt !== 'undefined') {
    const tiltElements = document.querySelectorAll('[data-tilt]');
    if (tiltElements.length > 0) {
      VanillaTilt.init(tiltElements, {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.15,
        scale: 1.02
      });
    }
  }

  // 5. GSAP Scroll Animations
  if (typeof gsap !== 'undefined') {
    gsap.utils.toArray('.gsap-fade').forEach((element) => {
      gsap.fromTo(element, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.85, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }

  // 6. Navigation Bar Scroll State & Mobile Menu Toggle
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const mobileToggle = document.getElementById('mobileToggle');
  const closeDrawer = document.getElementById('closeDrawer');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
    });
  }

  if (closeDrawer && mobileDrawer) {
    closeDrawer.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.remove('open');
    });
  });

  // Initialize ROI Calculator default values
  calculateROI();
});

/* ==========================================================================
   INTERACTIVE SIMULATOR 1: Service Pillar Tabs Controller
   ========================================================================== */
function switchTab(tabId) {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  tabPanes.forEach(pane => {
    if (pane.id === tabId) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Re-initialize icons inside activated tab
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.getAttribute('data-tab');
    switchTab(tabId);
  });
});

/* ==========================================================================
   INTERACTIVE SIMULATOR 2: WhatsApp & Instagram AI Chatbot Engine
   ========================================================================== */
const botKnowledgeBase = {
  whatsapp: "🤖 **WhatsApp Chatbots**: We build 24/7 autonomous sales and FAQ agents on WhatsApp. They instantly qualify leads, send automated appointment reminders, and integrate directly with your CRM and e-commerce checkout!",
  instagram: "📸 **Official Instagram Profile & Automations**: Click here to follow us live: [**@sanghvi_infotech**](https://www.instagram.com/sanghvi_infotech?igsh=MWhxbGZ3OXAxYXpreA==).\n<br><br>We also provide 24/7 **Instagram DM & Comment Automations**: When someone comments on your Reels or Stories, our AI automatically sends them a personalized DM with exact product links or discount codes!",
  google: "📍 **Google Business Profile Optimization & Review Automation**: We optimize your local profile to rank #1 in the Local 3-Pack! Plus, our Review Automation automatically requests 5-star Google reviews from happy clients via SMS/WhatsApp while filtering out negative complaints privately.",
  staff: "👥 **Shared Staff Services**: Need elite talent immediately? You can hire dedicated full-stack developers, AI automation engineers, SEO specialists, or UI/UX designers from Sanghvi Infotech on a flexible monthly retainer at a fraction of full-time costs.",
  catalogue: "🛍️ **AI Catalogue**: We transform static product PDFs into dynamic AI-curated digital catalogs that intelligently suggest bundles and sync real-time inventory and pricing for instant WhatsApp orders.",
  shopify: "🛒 **Shopify Consultancy & Web Designing**: We design ultra-fast, visually stunning glassmorphic websites and custom Shopify e-commerce architectures optimized for maximum conversion rate (CRO).",
  consultancy: "📈 **Business Growth Consultancy**: Our executive growth strategists work with your founders to analyze market gaps, reduce Customer Acquisition Costs (CAC), and craft a scalable roadmap to 10x your revenue.",
  location: "📍 **Our Office Address**: Sanghvi Infotech is located at 203, 3rd Floor, Madhav Complex, Opp Bhadarka Hospital, Hospital Road, Bhuj, Gujarat, India 370001. Direct Contact / WhatsApp: **+91 90813-93737**.",
  linktree: "🌲 **Official Linktree Hub**: Access all our official social profiles, contact channels, and agency resources right here: [**linktr.ee/sanghviinfotech**](https://linktr.ee/sanghviinfotech).",
  bank: "🏦 **Verified Bank Details & Secure Payments**: To make a secure payment, transfer retainer fees, or view our verified bank account details, visit our official payment portal right here: [**tr.ee/Ba6UN-3HVq**](https://tr.ee/Ba6UN-3HVq).",
  default: "🚀 **Sanghvi Infotech Command Center**: We provide all 11 digital optimization & AI automation solutions! Would you like to schedule a **Free 360° Profile Audit** with our senior team, or explore a specific service?"
};

function triggerBotPrompt(promptText) {
  addChatMessage(promptText, 'user');
  processBotResponse(promptText);
}

function handleChatSubmit(event) {
  event.preventDefault();
  const chatInput = document.getElementById('chatInput');
  const userText = chatInput.value.trim();
  if (!userText) return;

  addChatMessage(userText, 'user');
  chatInput.value = '';
  processBotResponse(userText);
}

function addChatMessage(text, sender) {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `msg msg-${sender}`;
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: #00f2fe; text-decoration: underline; font-weight: 700;">$1</a>');
  msgDiv.innerHTML = formatted;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function processBotResponse(userInput) {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) return;

  // Create typing indicator
  const typingDiv = document.createElement('div');
  typingDiv.className = 'msg msg-bot';
  typingDiv.id = 'typingIndicator';
  typingDiv.innerHTML = '<span style="color: var(--accent-cyan);">⚡ SI Assistant is typing...</span>';
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();

    const lower = userInput.toLowerCase();
    let reply = botKnowledgeBase.default;

    if (lower.includes('whatsapp') || lower.includes('bot') || lower.includes('chat')) {
      reply = botKnowledgeBase.whatsapp;
    } else if (lower.includes('instagram') || lower.includes('dm') || lower.includes('comment') || lower.includes('social')) {
      reply = botKnowledgeBase.instagram;
    } else if (lower.includes('google') || lower.includes('review') || lower.includes('rank') || lower.includes('map')) {
      reply = botKnowledgeBase.google;
    } else if (lower.includes('staff') || lower.includes('hire') || lower.includes('developer') || lower.includes('shared')) {
      reply = botKnowledgeBase.staff;
    } else if (lower.includes('catalogue') || lower.includes('catalog') || lower.includes('pdf')) {
      reply = botKnowledgeBase.catalogue;
    } else if (lower.includes('shopify') || lower.includes('web') || lower.includes('design') || lower.includes('ecommerce')) {
      reply = botKnowledgeBase.shopify;
    } else if (lower.includes('consultancy') || lower.includes('growth') || lower.includes('scale')) {
      reply = botKnowledgeBase.consultancy;
    } else if (lower.includes('address') || lower.includes('location') || lower.includes('bhuj') || lower.includes('contact') || lower.includes('phone') || lower.includes('where')) {
      reply = botKnowledgeBase.location;
    } else if (lower.includes('linktree') || lower.includes('tree') || lower.includes('hub')) {
      reply = botKnowledgeBase.linktree;
    } else if (lower.includes('bank') || lower.includes('payment') || lower.includes('account') || lower.includes('pay') || lower.includes('transfer')) {
      reply = botKnowledgeBase.bank;
    }

    addChatMessage(reply, 'bot');

    // Async serverless chat logging to MongoDB backend
    try {
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionStorage.getItem('si_session_id') || 'session_' + Math.random().toString(36).substring(2, 9),
          userPrompt: userInput,
          botReply: reply,
          detectedTopic: lower.includes('whatsapp') ? 'WhatsApp Chatbots' : lower.includes('instagram') ? 'Instagram Automation' : lower.includes('google') ? 'Google Profile Rank' : 'General Command Center'
        })
      }).catch(e => { /* Ignore background log errors */ });
    } catch (e) {}
  }, 700);
}

/* ==========================================================================
   INTERACTIVE SIMULATOR 3: Google Business Profile Rank Booster Engine
   ========================================================================== */
const reviewFeeds = [
  { rank: 8, stars: "★★☆☆☆", count: "(12 Reviews)", text: "Currently buried on page 2. Low store visits & incoming calls.", feed: "⚠️ No review automation active. Negative reviews visible on public profile." },
  { rank: 6, stars: "★★★☆☆", count: "(48 Reviews)", text: "Ranking moving up after Sanghvi Infotech citation & photo updates.", feed: "⚡ Automated SMS review requests deployed. Happy clients leaving 5-star ratings." },
  { rank: 4, stars: "★★★★☆", count: "(142 Reviews)", text: "Top 4 Map Pack reached! Calls increasing by +140% monthly.", feed: "🌟 Google Review Automation active! 1-2 star complaints routed privately to staff." },
  { rank: 2, stars: "★★★★☆", count: "(310 Reviews)", text: "Rank #2 in Local Search! Dominating local competitor traffic.", feed: "🔥 AI-powered review replies engaging happy customers instantly." },
  { rank: 1, stars: "★★★★★", count: "(520 Reviews)", text: "🏆 #1 IN LOCAL MAP PACK! Maximum store visits, calls, and market dominance!", feed: "🎉 Complete dominance achieved! Over 500 verified 5-star Google reviews!" }
];

let hasConfettiFired = false;

function updateGbpSimulator(sliderValue) {
  const rankCard = document.getElementById('rankDisplayCard');
  const gbpStars = document.getElementById('gbpStars');
  const gbpRankNum = document.getElementById('gbpRankNum');
  const gbpStatusText = document.getElementById('gbpStatusText');
  const reviewFeedText = document.getElementById('reviewFeedText');

  if (!rankCard || !gbpStars || !gbpRankNum || !gbpStatusText || !reviewFeedText) return;

  const val = parseInt(sliderValue, 10);
  let state = reviewFeeds[0];

  if (val >= 85) {
    state = reviewFeeds[4];
    rankCard.classList.add('rank-1');
    if (!hasConfettiFired && typeof confetti !== 'undefined') {
      hasConfettiFired = true;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f2fe', '#4facfe', '#ffd700', '#10b981']
      });
    }
  } else if (val >= 65) {
    state = reviewFeeds[3];
    rankCard.classList.remove('rank-1');
    hasConfettiFired = false;
  } else if (val >= 45) {
    state = reviewFeeds[2];
    rankCard.classList.remove('rank-1');
    hasConfettiFired = false;
  } else if (val >= 25) {
    state = reviewFeeds[1];
    rankCard.classList.remove('rank-1');
    hasConfettiFired = false;
  } else {
    state = reviewFeeds[0];
    rankCard.classList.remove('rank-1');
    hasConfettiFired = false;
  }

  gbpRankNum.innerText = `#${state.rank}`;
  gbpStars.innerHTML = `${state.stars} <span id="gbpReviewCount">${state.count}</span>`;
  gbpStatusText.innerText = state.text;
  reviewFeedText.innerText = state.feed;
}

/* ==========================================================================
   INTERACTIVE SIMULATOR 4: ROI & Growth Estimator Engine
   ========================================================================== */
let currentCompanyScale = 1; // 1 = Small, 2 = Mid, 3.5 = Enterprise

function setCompanyScale(scaleMultiplier, element) {
  currentCompanyScale = scaleMultiplier;
  document.querySelectorAll('.scale-opt').forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
  calculateROI();
}

function calculateROI() {
  const checkedBoxes = document.querySelectorAll('.services-checkbox-grid input[type="checkbox"]:checked');
  let totalLeadsBase = 0;
  let totalHoursBase = 0;

  checkedBoxes.forEach(box => {
    totalLeadsBase += parseInt(box.getAttribute('data-leads') || '0', 10);
    totalHoursBase += parseInt(box.getAttribute('data-hours') || '0', 10);
  });

  const finalLeads = Math.round(totalLeadsBase * currentCompanyScale);
  const finalHours = Math.round(totalHoursBase * currentCompanyScale);

  animateNumber('calcLeadsNum', `+${finalLeads}%`);
  animateNumber('calcHoursNum', `${finalHours} hrs`);
}

function animateNumber(elementId, targetString) {
  const el = document.getElementById(elementId);
  if (!el) return;
  
  // Smoothly update display text with pop animation
  el.style.transform = 'scale(1.08)';
  setTimeout(() => {
    el.innerText = targetString;
    el.style.transform = 'scale(1)';
  }, 150);
}

/* ==========================================================================
   MULTI-STEP FORM & WHATSAPP REDIRECT ENGINE (CONNECTED TO MERN API)
   ========================================================================== */
async function handleAuditSubmit(event) {
  event.preventDefault();
  
  const clientName = document.getElementById('clientName')?.value.trim() || 'Valued Client';
  const clientCompany = document.getElementById('clientCompany')?.value.trim() || 'Your Company';
  const clientPhone = document.getElementById('clientPhone')?.value.trim() || '+91';
  const clientService = document.getElementById('clientService')?.value || '360 Full Agency Retainer';

  // Populate Success Modal
  const modalClientName = document.getElementById('modalClientName');
  if (modalClientName) modalClientName.innerText = clientName;

  // Prepare pre-filled WhatsApp message URL default
  const whatsappNumber = '919081393737';
  const messageText = `Hello Sanghvi Infotech Team! 👋\n\nI just submitted my Free 360° Profile Audit request on your website.\n\n*Name*: ${clientName}\n*Company/Website*: ${clientCompany}\n*Phone*: ${clientPhone}\n*Primary Service*: ${clientService}\n\nI would like to discuss our growth strategy and pricing! 🚀`;
  let whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;

  // Send async lead payload to MERN backend API endpoint (/api/audit)
  try {
    const apiResponse = await fetch('/api/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientName,
        companyName: clientCompany,
        phoneOrWhatsApp: clientPhone,
        targetService: clientService,
        websiteOrSocialUrl: window.location.href
      })
    });
    if (apiResponse.ok) {
      const apiData = await apiResponse.json();
      if (apiData?.whatsappRedirectUrl) {
        whatsappUrl = apiData.whatsappRedirectUrl;
      }
    }
  } catch (err) {
    console.warn('Backend API offline or unreachable, proceeding with client-side WhatsApp redirection.', err);
  }

  const whatsappRedirectBtn = document.getElementById('whatsappRedirectBtn');
  if (whatsappRedirectBtn) {
    whatsappRedirectBtn.setAttribute('href', whatsappUrl);
  }

  // Show Modal & trigger celebratory confetti
  const successModal = document.getElementById('successModal');
  if (successModal) {
    successModal.classList.add('active');
  }

  if (typeof confetti !== 'undefined') {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#00f2fe', '#4facfe', '#10b981', '#a855f7']
    });
  }
}

function closeModal() {
  const successModal = document.getElementById('successModal');
  if (successModal) {
    successModal.classList.remove('active');
  }
}

/* ==========================================================================
   SIMULATOR HORIZONTAL SCROLL CONTROLS & WHEEL TRANSLATION
   ========================================================================== */
function scrollSimulator(direction) {
  const grid = document.getElementById('simulatorsGrid');
  if (grid) {
    const scrollAmount = Math.max(grid.clientWidth * 0.85, 540);
    grid.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth'
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const horizontalScrollBoxes = document.querySelectorAll('.simulators-grid, .chat-prompts');
  horizontalScrollBoxes.forEach(box => {
    box.addEventListener('wheel', (e) => {
      if (box.scrollWidth > box.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        // Only intercept if we aren't already at the edge pushing further
        const atLeftEdge = box.scrollLeft <= 0 && e.deltaY < 0;
        const atRightEdge = box.scrollLeft + box.clientWidth >= box.scrollWidth && e.deltaY > 0;
        if (!atLeftEdge && !atRightEdge) {
          e.preventDefault();
          box.scrollBy({
            left: e.deltaY * 1.5,
            behavior: 'auto'
          });
        }
      }
    }, { passive: false });
  });
});
