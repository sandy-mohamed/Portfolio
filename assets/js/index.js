"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ================= 1. THEME TOGGLE (DARK / LIGHT) =================
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle-button");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    htmlEl.classList.toggle("dark", isDark);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    }
    localStorage.setItem("portfolio_theme", theme);
  }

  applyTheme(localStorage.getItem("portfolio_theme") || "dark");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = htmlEl.classList.contains("dark");
      applyTheme(isDark ? "light" : "dark");
    });
  }

  // ================= 2. NAVBAR SCROLL-SPY & SCROLL TO TOP =================
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const scrollTopBtn = document.getElementById("scroll-to-top");

  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  function onScroll() {
    const scrollPos = window.scrollY + 140;
    let activeId = trackedSections[0]?.id || "hero-section";

    trackedSections.forEach(({ id, section }) => {
      if (scrollPos >= section.offsetTop) {
        activeId = id;
      }
    });

    navLinks.forEach((link) => {
      const hrefId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", hrefId === activeId);
    });

    if (scrollTopBtn) {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.remove("opacity-0", "invisible");
        scrollTopBtn.classList.add("opacity-100", "visible");
      } else {
        scrollTopBtn.classList.add("opacity-0", "invisible");
        scrollTopBtn.classList.remove("opacity-100", "visible");
      }
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ================= 3. PORTFOLIO NAVS & TABS (PURE JS) =================
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  const activeFilterClasses = [
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "hover:shadow-lg",
    "hover:shadow-primary/50",
  ];
  const inactiveFilterClasses = [
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "hover:bg-slate-100",
    "dark:hover:bg-slate-700",
    "border",
    "border-slate-300",
    "dark:border-slate-700",
  ];

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.setAttribute("aria-pressed", String(isSelected));
        if (isSelected) {
          b.classList.remove(...inactiveFilterClasses);
          b.classList.add(...activeFilterClasses);
        } else {
          b.classList.remove(...activeFilterClasses);
          b.classList.add(...inactiveFilterClasses);
        }
      });

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;
        const match = filter === "all" || category === filter;
        item.style.display = match ? "" : "none";
      });
    });
  });

  // ================= 4. TESTIMONIALS CAROUSEL =================
  const carouselTrack = document.getElementById("testimonials-carousel");
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");
  const indicators = document.querySelectorAll(".carousel-indicator");
  const testimonialCards = document.querySelectorAll(".testimonial-card");

  let currentSlide = 0;

  function getVisibleSlides() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function getMaxSlide() {
    return Math.max(0, testimonialCards.length - getVisibleSlides());
  }

  function updateCarousel(index) {
    if (!carouselTrack || testimonialCards.length === 0) return;
    const maxSlide = getMaxSlide();
    if (index < 0) currentSlide = maxSlide;
    else if (index > maxSlide) currentSlide = 0;
    else currentSlide = index;

    const visible = getVisibleSlides();
    // In RTL, positive translateX shifts the flex row to reveal upcoming cards
    const shiftPercent = (currentSlide * 100) / visible;
    carouselTrack.style.transform = `translateX(${shiftPercent}%)`;

    indicators.forEach((dot, idx) => {
      const isActive = idx === Math.min(currentSlide, indicators.length - 1);
      dot.setAttribute("aria-selected", String(isActive));
      dot.classList.toggle("bg-accent", isActive);
      dot.classList.toggle("scale-125", isActive);
      dot.classList.toggle("dark:bg-slate-600", !isActive);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => updateCarousel(currentSlide - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => updateCarousel(currentSlide + 1));
  }
  indicators.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.index || 0);
      updateCarousel(idx);
    });
  });
  window.addEventListener("resize", () => updateCarousel(currentSlide));
  updateCarousel(0);

  // ================= 5. CUSTOMIZATION SIDEBAR (GEAR ICON) =================
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");
  const fontOptions = document.querySelectorAll(".font-option");
  const colorsGrid = document.getElementById("theme-colors-grid");

  const themePalettes = [
    { name: "Indigo", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { name: "Rose", primary: "#f43f5e", secondary: "#ec4899", accent: "#fb7185" },
    { name: "Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { name: "Sky", primary: "#0ea5e9", secondary: "#3b82f6", accent: "#38bdf8" },
    { name: "Amber", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
    { name: "Red", primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" },
    { name: "Teal", primary: "#14b8a6", secondary: "#0d9488", accent: "#2dd4bf" },
    { name: "Violet", primary: "#8b5cf6", secondary: "#7c3aed", accent: "#c084fc" },
  ];

  function toggleSidebar(open) {
    if (!settingsSidebar || !settingsToggle) return;
    const shouldOpen =
      typeof open === "boolean"
        ? open
        : settingsSidebar.classList.contains("translate-x-full");
    settingsSidebar.classList.toggle("translate-x-full", !shouldOpen);
    settingsSidebar.classList.toggle("translate-x-0", shouldOpen);
    settingsSidebar.setAttribute("aria-hidden", String(!shouldOpen));
    settingsToggle.setAttribute("aria-expanded", String(shouldOpen));
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", () => toggleSidebar());
  }
  if (closeSettings) {
    closeSettings.addEventListener("click", () => toggleSidebar(false));
  }

  function applyFont(fontKey) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add(`font-${fontKey}`);
    fontOptions.forEach((btn) => {
      const active = btn.dataset.font === fontKey;
      btn.classList.toggle("active", active);
      btn.classList.toggle("border-primary", active);
      btn.setAttribute("aria-checked", String(active));
    });
    localStorage.setItem("portfolio_font", fontKey);
  }

  function applyPalette(palette) {
    htmlEl.style.setProperty("--color-primary", palette.primary);
    htmlEl.style.setProperty("--color-secondary", palette.secondary);
    htmlEl.style.setProperty("--color-accent", palette.accent);

    document.querySelectorAll(".theme-color-btn").forEach((btn) => {
      const isActive = btn.dataset.name === palette.name;
      btn.classList.toggle("ring-2", isActive);
      btn.classList.toggle("ring-primary", isActive);
      btn.classList.toggle("ring-offset-2", isActive);
      btn.classList.toggle("scale-110", isActive);
    });
    localStorage.setItem("portfolio_palette", JSON.stringify(palette));
  }

  if (colorsGrid) {
    colorsGrid.innerHTML = "";
    themePalettes.forEach((palette) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "theme-color-btn w-10 h-10 rounded-full cursor-pointer transition-all duration-200 hover:scale-110";
      btn.style.background = `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`;
      btn.dataset.name = palette.name;
      btn.setAttribute("aria-label", palette.name);
      btn.addEventListener("click", () => applyPalette(palette));
      colorsGrid.appendChild(btn);
    });
  }

  fontOptions.forEach((btn) => {
    btn.addEventListener("click", () => applyFont(btn.dataset.font));
  });

  if (resetSettings) {
    resetSettings.addEventListener("click", () => {
      applyFont("tajawal");
      applyPalette(themePalettes[0]);
      applyTheme("dark");
    });
  }

  applyFont(localStorage.getItem("portfolio_font") || "tajawal");
  try {
    const savedPalette = JSON.parse(localStorage.getItem("portfolio_palette"));
    applyPalette(savedPalette || themePalettes[0]);
  } catch {
    applyPalette(themePalettes[0]);
  }

  // ================= 6. CUSTOM SELECT DROPDOWNS & CONTACT FORM =================
  const customSelects = document.querySelectorAll(".custom-select-wrapper");

  customSelects.forEach((wrapper) => {
    const trigger = wrapper.querySelector(".custom-select");
    const optionsBox = wrapper.querySelector(".custom-options");
    const options = wrapper.querySelectorAll(".custom-option");
    const selectedText = wrapper.querySelector(".selected-text");
    const arrow = trigger.querySelector("i");

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = optionsBox.classList.contains("hidden");
      document.querySelectorAll(".custom-options").forEach((box) => box.classList.add("hidden"));
      optionsBox.classList.toggle("hidden", !isHidden);
      trigger.setAttribute("aria-expanded", String(isHidden));
      if (arrow) arrow.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
    });

    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        selectedText.textContent = opt.dataset.value || opt.textContent.trim();
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        optionsBox.classList.add("hidden");
        trigger.setAttribute("aria-expanded", "false");
        if (arrow) arrow.style.transform = "rotate(0deg)";
      });
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".custom-options").forEach((box) => box.classList.add("hidden"));
  });

  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let statusEl = document.getElementById("contact-form-status");
      if (!statusEl) {
        statusEl = document.createElement("div");
        statusEl.id = "contact-form-status";
        statusEl.className = "mt-4 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 font-bold text-center";
        contactForm.appendChild(statusEl);
      }
      const isEn = htmlEl.lang === "en";
      statusEl.textContent = isEn
        ? "Thank you for reaching out! Your message has been received."
        : "شكراً لتواصلك! تم استلام رسالتك بنجاح.";
      contactForm.reset();
    });
  }

  // ================= 7. BILINGUAL TRANSLATION (ARABIC RTL <-> ENGLISH LTR) =================
  const langToggleBtn = document.getElementById("lang-toggle-button");
  const langToggleLabel = document.getElementById("lang-toggle-label");

  const arToEnPairs = [
    ["ساندي حسني", "Sandy Hosny"],
    ["الرئيسية", "Home"],
    ["عني", "About"],
    ["الأعمال", "Projects"],
    ["الخبرة", "Experience"],
    ["التوصيات", "Testimonials"],
    ["تواصل", "Contact"],
    ["متاحة للمشاريع والتعاون", "Available for Projects & Collaboration"],
    ["مرحباً، أنا 👋", "Hello, I'm 👋"],
    ["ساندي محمد حسني", "Sandy Mohamed Hosny"],
    ["طالبة في المستوى الثالث بكلية الذكاء الاصطناعي - جامعة الدلتا. بحول أفكارك لـ", "3rd-Year AI Student at Delta University. Transforming your ideas into"],
    ["تجارب رقمية ذكية", "smart digital experiences"],
    ["وبجمع بين تطوير الويب والذكاء الاصطناعي.", "combining web development and artificial intelligence."],
    ["استكشف أعمالي", "Explore My Work"],
    ["تواصل معي", "Contact Me"],
    ["اكتشف المزيد", "Discover More"],
    ["من أنا", "About Me"],
    ["عن", "About"],
    ["بحب أحول الأفكار", "Turning Ideas Into"],
    ["لواقع رقمي", "Digital Reality"],
    ["طالبة في المستوى الثالث بكلية الذكاء الاصطناعي - جامعة الدلتا، ومطورة واجهات أمامية ومهندسة ذكاء اصطناعي من مصر.", "3rd-Year Artificial Intelligence student at Delta University, Front-End Developer & AI Engineer based in Egypt."],
    ["شغفي إني أكون متميزة وشاطرة في مجالي، وأبني مواقع وتطبيقات ذكية بتجمع بين التصميم العصري وتقنيات الذكاء الاصطناعي.", "Passionate about building intelligent web applications that blend modern UI/UX design with AI capabilities."],
    ["ذكاء اصطناعي - جامعة الدلتا (Level 3)", "AI - Delta University (Level 3)"],
    ["+11 مشروع متكامل", "11+ Full Projects"],
    ["11 مستودع على GitHub", "11 GitHub Repositories"],
    ["ما أقدمه", "What I Do"],
    ["تطوير تطبيقات ويب متكاملة بـ React & Next.js", "Full-featured Web Apps with React & Next.js"],
    ["تصميم واجهات مستخدم حديثة وجذابة", "Modern & Engaging UI/UX Design"],
    ["تحسين الأداء وسرعة التحميل", "Performance & Speed Optimization"],
    ["تطوير مواقع متوافقة مع جميع الأجهزة", "Fully Responsive Cross-Device Websites"],
    ["مشاريع", "Projects"],
    ["كلية AI", "AI Faculty"],
    ["التزام", "Commitment"],
    ["ما أتقنه", "What I Master"],
    ["المهارات و", "Skills &"],
    ["التقنيات", "Technologies"],
    ["خبرة متقدمة في بناء تطبيقات React معقدة", "Advanced experience building scalable React applications"],
    ["تطوير تطبيقات SSR وSSG متقدمة", "Modern SSR & SSG web application development"],
    ["كتابة كود آمن ومنظم بشكل احترافي", "Writing clean, type-safe, maintainable code"],
    ["تصميم واجهات حديثة بسرعة عالية", "Rapidly crafting modern responsive interfaces"],
    ["بناء APIs وخدمات الخلفية", "Building REST APIs and backend services"],
    ["تصميم واجهات احترافية ونماذج تفاعلية", "Designing wireframes and interactive UI prototypes"],
    ["أعمالي الحقيقية", "My Real Work"],
    ["معرض", "Featured"],
    ["المشاريع", "Projects"],
    ["الكل", "All"],
    ["الذكاء الاصطناعي والأنظمة", "AI & Systems"],
    ["مواقع الويب", "Websites"],
    ["التطبيقات ولوحات التحكم", "Apps & Dashboards"],
    ["التجارة الإلكترونية", "E-Commerce"],
    ["ذكاء اصطناعي & 3D", "AI & 3D Twin"],
    ["توأم رقمي ثلاثي الأبعاد لإدارة المرور ومراقبة انبعاثات الكربون في الوقت الفعلي مع لوحة تحكم تفاعلية وتشفير للبيانات.", "3D Digital Twin HUD for real-time traffic management, CO2 telemetry monitoring, and encrypted data logs."],
    ["ذكاء اصطناعي طبي", "Medical AI"],
    ["منصة ذكية لتوزيع وحدات الدم بين المستشفيات وبنوك الدم باستخدام الأنظمة متعددة الوكلاء (MAS) وخوارزمية PSO.", "Intelligent blood unit allocation platform connecting hospitals and blood banks using Multi-Agent Systems (MAS) & PSO."],
    ["ذكاء اصطناعي & React", "AI & React"],
    ["مرشد أكاديمي ذكي للطلاب لتخطيط الجداول الدراسية وتوقع المعدل التراكمي (GPA) وتحليل المخاطر الدراسية.", "Smart academic advising dashboard for course planning, GPA forecasting, and student risk analysis."],
    ["تجارة إلكترونية", "E-Commerce"],
    ["متجر إلكتروني متكامل مرتبط بـ REST APIs لعرض المنتجات، البحث والفلترة، وإدارة سلة المشتريات والمفضلة.", "Full-featured online store integrated with REST APIs for product browsing, filtering, wishlist, and cart management."],
    ["لوحة تحكم", "Dashboard"],
    ["لوحة تحكم مالية عربية لإدارة الميزانية الشخصية، تتبع الدخل والمصروفات، وتحليل أهداف الادخار والفواتير.", "Personal finance dashboard for budget management, income/expense tracking, and savings analytics."],
    ["تطبيق ويب", "Web App"],
    ["تطبيق ذكي لإدارة وتنظيم جهات الاتصال مع عمليات CRUD والبحث الفوري وتصنيف المفضلة وحفظ البيانات محلياً.", "Smart contact manager featuring full CRUD operations, instant search, favorites, and LocalStorage persistence."],
    ["موقع ويب", "Website"],
    ["منصة تفاعلية لاقتراح وصفات الطعام اليومية مع عرض المكونات وخطوات التحضير والقيم الغذائية وتقييمات الوصفات.", "Interactive daily meal inspiration app displaying ingredients, step-by-step instructions, and nutrition facts."],
    ["منصة متكاملة لعالم الألعاب الإلكترونية والبطولات العالمية مع تصميم عصري وتأثيرات بصرية لعرض الفرق والألعاب.", "Esports & gaming hub showcasing global tournaments, pro teams, and interactive dark neon UI."],
    ["مدونة & تصميم", "Blog & UI/UX"],
    ["مدونة ومجلة رقمية متخصصة في تجربة المستخدم وتصميم الواجهات بأسلوب Neo-Brutalist جريء وتنسيق طباعي مميز.", "Digital editorial blog focused on UX/UI design crafted in a bold Neo-Brutalist grid layout."],
    ["React & Vite", "React & Vite"],
    ["مدونة تصوير فوتوغرافي متجاوبة مبنية بـ React و Vite مع تصفح سلس للمقالات وتصميم عصري سريع الأداء.", "Responsive photography blog built with React and Vite featuring smooth article browsing and high-performance UI."],
    ["لوحة تحكم لاستكشاف الفضاء تعرض صور NASA اليومية ومواعيد إطلاق الصواريخ وبيانات كواكب المجموعة الشمسية.", "Space exploration dashboard showcasing NASA imagery, rocket launch schedules, and solar system planet data."],
    ["تطبيق اختبارات تفاعلي متعدد التصنيفات ومستويات الصعوبة مع مؤقت زمني ولوحة متصدرين (Leaderboard).", "Interactive quiz application featuring multiple categories, difficulty levels, countdown timers, and a leaderboard."],
    ["قائدة تطوير الواجهات الأمامية (Frontend Lead)", "Frontend Development Lead"],
    ["مشاريع EcoTwins & Hemora AI", "EcoTwins & Hemora AI Projects"],
    ["دبلومة تطوير الواجهات الأمامية", "Frontend Web Development Diploma"],
    ["تطبيقات React & JavaScript", "React & JavaScript Applications"],
    ["بكالوريوس الذكاء الاصطناعي", "B.Sc. in Artificial Intelligence"],
    ["جامعة الدلتا للعلوم والتكنولوجيا (Level 3)", "Delta University for Science & Technology (Level 3)"],
    ["مشاريع AI متكاملة", "Integrated AI Projects"],
    ["قيادة فرق العمل", "Team Leadership"],
    ["تصفح جميع المشاريع على GitHub", "Browse All Projects on GitHub"],
    ["مسيرتي المهنية", "My Journey"],
    ["العملية", "Experience"],
    ["آراء العملاء", "Testimonials"],
    ["ماذا يقول", "What People"],
    ["العملاء", "Say"],
    ["جاهز تبدأ مشروعك؟", "Ready to Start Your Project?"],
    ["يلا نشتغل سوا عشان نحول أفكارك لواقع مبهر", "Let's collaborate to turn your ideas into an impressive digital product."],
    ["تواصل معي الآن", "Contact Me Now"],
    ["شاهد المزيد من الأعمال", "View More Projects"],
    ["مشاريع متكاملة", "Completed Projects"],
    ["مستودعات GitHub", "GitHub Repositories"],
    ["كلية الذكاء الاصطناعي", "AI Faculty"],
    ["واجهات ثنائية اللغة", "Bilingual UI (AR/EN)"],
    ["يلا نبدأ", "Let's Start"],
    ["مشروعك", "Your Project"],
    ["عندك فكرة مشروع؟ تعالى نتكلم ونحولها لواقع", "Have a project idea? Let's talk and bring it to life."],
    ["البريد الإلكتروني", "Email Address"],
    ["جاهز للرد خلال 24 ساعة", "Available to reply within 24 hours"],
    ["تواصل معي مهنياً على لينكد إن", "Connect with me professionally on LinkedIn"],
    ["الموقع", "Location"],
    ["مصر", "Egypt"],
    ["متاح للعمل عن بعد", "Available for remote work"],
    ["تابعني على", "Follow Me On"],
    ["الاسم الكامل", "Full Name"],
    ["رقم الهاتف", "Phone Number"],
    ["نوع المشروع", "Project Type"],
    ["اختر نوع المشروع", "Select Project Type"],
    ["الميزانية المتوقعة", "Expected Budget"],
    ["اختر الميزانية", "Select Budget"],
    ["تفاصيل المشروع", "Project Details"],
    ["ابعت الرسالة", "Send Message"],
    ["أؤمن بأن البرمجة فن. هدفي مش بس كتابة كود، بل خلق تجربة مستخدم سلسة بتسيب أثر. بدمج التصميم الجمالي مع الأداء القوي عشان أقدم منتج نهائي متكامل.", "I believe programming is an art. My goal is not just writing code, but crafting seamless, impactful user experiences that blend aesthetic design with high performance."],
    ["تعرف على خبراتي", "Explore my background"],
    ["حمل السيرة الذاتية (CV)", "Download Resume (CV)"],
    ["أعمل حالياً على:", "Currently building:"],
    ["منصة المرشد الأكاديمي الذكي (Acadwise AI)", "AI Academic Advisor Platform (Acadwise AI)"],
    ["روابط سريعة", "Quick Links"],
    ["الخدمات", "Services"],
    ["تطوير الويب", "Web Development"],
    ["تطوير التطبيقات", "App Development"],
    ["تصميم UI/UX", "UI/UX Design"],
    ["الاستشارات التقنية", "Tech Consulting"],
    ["تحسين الأداء", "Performance Optimization"],
    ["الصيانة والدعم", "Maintenance & Support"],
    ["© 2026 ساندي محمد حسني. جميع الحقوق محفوظة.", "© 2026 Sandy Mohamed Hosny. All rights reserved."],
    ["تخصيص المظهر", "Customize Appearance"],
    ["نوع الخط", "Font Family"],
    ["الخط الافتراضي", "Default Font"],
    ["لون الثيم", "Theme Color"],
    ["إعادة الضبط", "Reset Settings"]
  ];

  const arToEnMap = new Map(arToEnPairs);
  const originalTextMap = new WeakMap();
  const originalPlaceholderMap = new WeakMap();

  const placeholderPairs = {
    "أدخل اسمك الكامل": "Enter your full name",
    "احكيلي تفاصيل مشروعك...": "Tell me about your project..."
  };

  function translateDOM(lang) {
    const isEn = lang === "en";
    htmlEl.lang = isEn ? "en" : "ar";
    htmlEl.dir = isEn ? "ltr" : "rtl";
    if (langToggleLabel) {
      langToggleLabel.textContent = isEn ? "AR" : "EN";
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest("script, style, code")) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, raw);
      }
      const origRaw = originalTextMap.get(node);
      const origTrimmed = origRaw.trim();

      if (isEn) {
        if (arToEnMap.has(origTrimmed)) {
          node.nodeValue = origRaw.replace(origTrimmed, arToEnMap.get(origTrimmed));
        }
      } else {
        node.nodeValue = origRaw;
      }
    }

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.getAttribute("placeholder"));
      }
      const origPh = originalPlaceholderMap.get(el);
      if (isEn && placeholderPairs[origPh]) {
        el.setAttribute("placeholder", placeholderPairs[origPh]);
      } else {
        el.setAttribute("placeholder", origPh);
      }
    });

    // Update Hero alignment classes for LTR vs RTL
    const heroTextCol = document.querySelector("#hero-section .order-2");
    if (heroTextCol) {
      heroTextCol.classList.toggle("lg:text-right", !isEn);
      heroTextCol.classList.toggle("lg:text-left", isEn);
    }

    localStorage.setItem("portfolio_lang", lang);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const nextLang = htmlEl.lang === "en" ? "ar" : "en";
      translateDOM(nextLang);
    });
  }

  translateDOM(localStorage.getItem("portfolio_lang") || "ar");

});
