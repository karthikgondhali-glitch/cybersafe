(() => {
  "use strict";

  const STORAGE_KEY = "cybersafe_app_state_v1";

  const DAILY_TIPS = [
    "You never need to enter your UPI PIN or scan a QR code to RECEIVE money.",
    "Government agencies, police, or CBI never conduct 'Digital Arrests' or demand money over video calls.",
    "Always check the exact domain before the first slash—'paytm.com.verify-login.tk' is NOT Paytm.",
    "Never install .apk files sent over WhatsApp or Telegram, even if they look like wedding invites or courier tracking apps.",
    "For financial cyber fraud in India, calling 1930 within the first hour gives banks the best chance to freeze stolen funds.",
    "A padlock icon (HTTPS) only means traffic is encrypted—phishing websites use HTTPS too."
  ];

  const AWARENESS_LESSONS = [
    {
      id: "phishing",
      title: "1. Phishing Scams",
      category: "phishing",
      categoryLabel: "Links & Phishing",
      icon: "🎣",
      summary: "Fraudsters send fake emails, SMS, or lookalike websites pretending to be banks, couriers, or services to steal passwords and OTPs.",
      example: "\"Dear Customer, your PAN/KYC is expired. Click http://sbi-kyc-update.xyz within 2 hours to avoid account suspension.\"",
      redFlags: [
        "Urgent deadlines ('within 2 hours', 'account blocked today').",
        "Misspelled or lookalike domain names (e.g., paytm-verify.top).",
        "Requests for login passwords, card CVV, or PIN via a web form."
      ],
      safetySteps: [
        "Verify directly using the official app or website typed manually.",
        "Never click login links from unexpected SMS or WhatsApp messages.",
        "Check sender domain and hover over links before trusting them."
      ]
    },
    {
      id: "upi",
      title: "2. UPI and OTP Fraud",
      category: "financial",
      categoryLabel: "UPI & Financial",
      icon: "💳",
      summary: "Scammers trick victims into sharing OTPs or approving UPI 'Collect' requests under the false promise of sending a refund or marketplace payment.",
      example: "\"I am paying Rs 4,500 for your OLX item. Open your UPI app, accept the request, and enter your PIN to receive the amount.\"",
      redFlags: [
        "Caller claims you must enter your UPI PIN or scan a QR code to receive money.",
        "Remote screen-sharing apps (AnyDesk/TeamViewer) requested during banking.",
        "Urgent call asking you to read out a 6-digit OTP to 'cancel' a transaction."
      ],
      safetySteps: [
        "Remember: UPI PIN is ONLY for sending money, never for receiving.",
        "Never share OTPs, CVV, or ATM PIN with anyone—including 'bank staff'.",
        "Decline unexpected collect requests inside your UPI app immediately."
      ]
    },
    {
      id: "jobs",
      title: "3. Fake Job Offers",
      category: "impersonation",
      categoryLabel: "Calls & Jobs",
      icon: "💼",
      summary: "Fraudsters promise high-paying remote jobs or simple 'like & review' Telegram tasks, then demand registration fees or prepaid deposits.",
      example: "\"Earn Rs 3,000–5,000 daily liking YouTube videos! Deposit Rs 1,000 to unlock your VIP task tier.\"",
      redFlags: [
        "Guaranteed high pay with no interview or relevant skill screening.",
        "Requests for registration, training, laptop, or 'task upgrade' fees.",
        "Communication restricted to WhatsApp/Telegram using personal Gmail addresses."
      ],
      safetySteps: [
        "Legitimate employers never charge candidates to get hired or unlock tasks.",
        "Verify job openings on the company's official career portal.",
        "Block recruiters who ask for bank transfers or security deposits."
      ]
    },
    {
      id: "digital-arrest",
      title: "4. Digital Arrest Scams",
      category: "impersonation",
      categoryLabel: "Calls & Jobs",
      icon: "🚨",
      summary: "Scammers impersonate police, CBI, customs, or TRAI officials on video calls, claiming a parcel or Aadhaar is linked to crime and demanding 'verification deposits'.",
      example: "\"This is Inspector Sharma from Crime Branch. Stay on Skype/WhatsApp video call—you are under Digital Arrest until you transfer Rs 50,000.\"",
      redFlags: [
        "Threats of immediate arrest, court warrants, or SIM disconnection via phone/video.",
        "Fake police station backgrounds and pressure not to tell family members.",
        "Demands to transfer money to a 'government verification' or RBI safe account."
      ],
      safetySteps: [
        "Indian law enforcement has NO concept of 'Digital Arrest' over video calls.",
        "Hang up immediately—do not stay isolated or transfer money out of fear.",
        "Independently verify with your local police station or call 1930."
      ]
    },
    {
      id: "malicious-apps",
      title: "5. Malicious Applications",
      category: "malware",
      categoryLabel: "Apps & Files",
      icon: "📱",
      summary: "Rogue apps and .apk files disguised as wedding cards, traffic challans, or bank support tools steal SMS OTPs and hijack device access.",
      example: "\"RTO_eChallan_Check.apk\" or \"Wedding_Invitation.apk\" shared directly in a WhatsApp group.",
      redFlags: [
        "App sent as an .apk file outside Google Play Store / Apple App Store.",
        "Calculator or flashlight app asking for SMS, Contacts, or Accessibility permissions.",
        "Caller urging you to install screen-sharing software for 'KYC support'."
      ],
      safetySteps: [
        "Install apps strictly from official app stores and check developer names.",
        "Disable 'Install unknown apps' and never open unsolicited .apk files.",
        "Regularly audit app permissions and uninstall anything suspicious."
      ]
    },
    {
      id: "fake-prizes",
      title: "6. Fake Prize Messages",
      category: "financial",
      categoryLabel: "UPI & Financial",
      icon: "🎁",
      summary: "Unexpected messages or calls claim you won a lottery, smartphone, or cash reward and demand a 'processing fee' or tax before release.",
      example: "\"Congrats! Your number won a Lucky Draw SUV + Rs 10 Lakh. Pay Rs 4,999 GST fee first to dispatch your prize.\"",
      redFlags: [
        "Winning a contest or lottery you never entered.",
        "Upfront payment requested for taxes, courier charges, or registration.",
        "Pressure to keep the win confidential or act within minutes."
      ],
      safetySteps: [
        "Never pay money to receive a prize or gift.",
        "Ignore and delete unsolicited lottery messages and block the sender.",
        "Never share Aadhaar, PAN, or bank details on unverified prize forms."
      ]
    }
  ];

  const SIMULATOR_SCENARIOS = [
    {
      id: "sim-kyc",
      title: "Bank KYC Suspension SMS",
      channel: "SMS • +91-89104-XXXXX",
      tag: "Phishing",
      message: "ALERT: Your Bank account will be blocked tonight at 11:59 PM due to pending PAN KYC. Update immediately: http://hdfc-kyc-verify.top/login",
      clue: "Look at the sender (personal mobile number) and the domain 'hdfc-kyc-verify.top' using plain HTTP.",
      choices: [
        {
          text: "Click the link quickly and enter customer ID & OTP before midnight.",
          safe: false,
          outcome: "Trap triggered! The fake page steals your credentials and drains funds using your OTP."
        },
        {
          text: "Ignore the link, open your official banking app directly or call the bank's official number on your card.",
          safe: true,
          outcome: "Great defense! Checking inside your official banking app confirms whether any KYC update is actually needed."
        },
        {
          text: "Reply 'STOP' with your account number to confirm you are the real owner.",
          safe: false,
          outcome: "Risky! Replying confirms your number is active and exposes personal account details."
        }
      ]
    },
    {
      id: "sim-upi",
      title: "Marketplace QR / Collect Trap",
      channel: "WhatsApp • Buyer 'Amit'",
      tag: "UPI Fraud",
      message: "I want to buy your study table right now. I sent a Rs 3,500 payment request. Just tap 'Pay' and enter your UPI PIN so the money credits to your bank!",
      clue: "Entering a UPI PIN ALWAYS deducts money from your account—it is never required to receive funds.",
      choices: [
        {
          text: "Tap Pay and enter UPI PIN so the buyer's payment comes through.",
          safe: false,
          outcome: "You lost Rs 3,500! Approving a UPI collect request with your PIN sends money out of your account."
        },
        {
          text: "Decline the collect request and explain you only accept direct UPI transfers (where no PIN is entered by the receiver).",
          safe: true,
          outcome: "Spot on! Receivers never enter a UPI PIN or scan a QR code to get paid."
        },
        {
          text: "Install AnyDesk so the buyer can help fix your UPI app.",
          safe: false,
          outcome: "Dangerous! Screen-sharing gives scammers full view of your OTPs, PINs, and banking apps."
        }
      ]
    },
    {
      id: "sim-arrest",
      title: "Fake CBI 'Digital Arrest' Call",
      channel: "Video Call • 'Crime Branch Officer'",
      tag: "Impersonation",
      message: "An illegal parcel with your Aadhaar was seized at Mumbai Airport. Do not hang up or tell anyone—you are under Digital Arrest. Transfer Rs 40,000 for RBI verification, refundable in 1 hour.",
      clue: "No Indian police or court conducts 'Digital Arrests' on video calls or asks for verification deposits.",
      choices: [
        {
          text: "Stay on the call and transfer Rs 40,000 quickly to prove innocence.",
          safe: false,
          outcome: "Scammed! Once transferred, the fraudsters vanish and may demand even more."
        },
        {
          text: "Hang up immediately, note the caller number, talk to family, and report on cybercrime.gov.in or 1930.",
          safe: true,
          outcome: "Smart move! Disconnecting breaks their psychological pressure. Official agencies never demand verification money."
        },
        {
          text: "Share photos of your Aadhaar and bank balance on video to clear your name.",
          safe: false,
          outcome: "Risky! Sharing IDs and financial details fuels identity theft and further extortion."
        }
      ]
    },
    {
      id: "sim-apk",
      title: "Suspicious APK Wedding Invite",
      channel: "WhatsApp • Unknown Number",
      tag: "Malware",
      message: "Namaste! You are warmly invited to our family wedding on 24th. Open the invitation card attached below:\n📎 Wedding_Card_2026.apk (4.2 MB)",
      clue: "Invitation cards are images or PDFs—never an Android installer (.apk) file.",
      choices: [
        {
          text: "Download and install the .apk file and allow SMS permissions to view the card.",
          safe: false,
          outcome: "Device compromised! Malicious APKs read your SMS OTPs and forward them silently to attackers."
        },
        {
          text: "Do not download or open the .apk file; delete it and warn the sender/group if their account was hacked.",
          safe: true,
          outcome: "Well spotted! Never install .apk files from chat apps. Legitimate invitations are never executable apps."
        },
        {
          text: "Forward the .apk file to a friend to test if it opens on their phone.",
          safe: false,
          outcome: "Bad idea! Forwarding malicious files puts your contacts at risk too."
        }
      ]
    },
    {
      id: "sim-job",
      title: "Telegram Part-Time Task Offer",
      channel: "Telegram • 'HR Priya'",
      tag: "Job Scam",
      message: "Work 20 mins/day rating hotel listings and earn Rs 2,500–6,000 daily! First 3 tasks gave Rs 150 bonus. Now deposit Rs 3,000 to unlock the Rs 8,000 prepaid task batch.",
      clue: "Task scams pay a tiny initial reward to build trust, then trap victims with escalating 'prepaid deposits'.",
      choices: [
        {
          text: "Deposit Rs 3,000 since they already paid Rs 150 earlier.",
          safe: false,
          outcome: "Classic pig-butchering / task scam! Each deposit unlocks a higher 'mandatory' fee until your funds are gone."
        },
        {
          text: "Stop immediately, block the account, and never pay money to earn salary.",
          safe: true,
          outcome: "Excellent! Legitimate employers pay you—you never deposit your own money to unlock work."
        },
        {
          text: "Share your bank login so HR can auto-credit your salary.",
          safe: false,
          outcome: "Never share banking passwords—you only ever share an account number/IFSC or public UPI ID to receive salary."
        }
      ]
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      question: "Should you share your OTP with a caller claiming to be from your bank?",
      options: ["Yes, always", "No, never", "Only if they know my name"],
      answer: 1,
      explanation: "Never share your OTP with anyone. Real bank representatives never ask for your OTP, PIN, or CVV."
    },
    {
      question: "What should you do with an unexpected suspicious link received via SMS?",
      options: ["Click it immediately to check", "Forward it to friends", "Verify it independently via official channels"],
      answer: 2,
      explanation: "Verify unexpected links through the official app or website rather than clicking links in messages."
    },
    {
      question: "A recruiter asks you to pay a registration fee to guarantee a job. What should you do?",
      options: ["Pay immediately", "Refuse payment and verify the employer independently", "Share your ATM PIN"],
      answer: 1,
      explanation: "Genuine employers do not demand money for guaranteed selection. Verify via official company websites."
    },
    {
      question: "What should you do right after noticing financial cyber fraud in India?",
      options: ["Ignore the incident", "Call 1930, contact your bank promptly, and report on cybercrime.gov.in", "Delete all chat messages and alerts"],
      answer: 1,
      explanation: "Contact your bank and call 1930 immediately in India so authorities can attempt to freeze the funds."
    },
    {
      question: "Does HTTPS (the padlock icon) guarantee that a website is trustworthy?",
      options: ["Yes, always", "No, it only encrypts traffic", "Only on mobile browsers"],
      answer: 1,
      explanation: "HTTPS encrypts the connection between you and the server, but phishing sites also use free HTTPS certificates."
    },
    {
      question: "To RECEIVE money on UPI from a buyer, do you need to enter your UPI PIN?",
      options: ["Yes, to confirm receipt", "No, UPI PIN is only for sending money", "Only for amounts above Rs 1,000"],
      answer: 1,
      explanation: "You NEVER enter your UPI PIN or scan a QR code to receive money. Entering a PIN always debits your account."
    },
    {
      question: "Someone on a video call claims you are under 'Digital Arrest' and must transfer money. What is true?",
      options: ["You must pay a refundable deposit", "There is no 'Digital Arrest' in Indian law—it is a scam", "You should stay isolated on video for 24 hours"],
      answer: 1,
      explanation: "Law enforcement does not arrest people over video calls or ask for verification money transfers."
    },
    {
      question: "An unknown WhatsApp contact sends 'Wedding_Invite.apk'. What should you do?",
      options: ["Install it to see the photos", "Do not install it—APK files from chats can steal OTPs", "Enable 'Install unknown apps' first"],
      answer: 1,
      explanation: "Wedding cards are images or PDFs, never Android .apk installer files. Installing unknown APKs risks malware."
    },
    {
      question: "Which URL trick uses 'https://bank.com@fake-site.xyz' to mislead readers?",
      options: ["Userinfo '@' credential prefix before the real host", "Standard subdomain routing", "Browser caching"],
      answer: 0,
      explanation: "In a URL with '@', browsers treat the part before '@' as userinfo and connect to the host AFTER '@' (fake-site.xyz)."
    },
    {
      question: "Why should you preserve screenshots, SMS alerts, and UTR numbers after a scam?",
      options: ["Only for social media", "They serve as vital evidence for your bank and cybercrime.gov.in report", "They automatically refund money"],
      answer: 1,
      explanation: "Transaction IDs (UTR), timestamps, URLs, and screenshots help banks and investigators trace the fraud."
    }
  ];

  const REPORT_CHECKLIST_ITEMS = [
    { id: "chk-bank", label: "Contact your bank or UPI app support immediately to block compromised cards/accounts." },
    { id: "chk-1930", label: "Call the National Cyber Crime Helpline 1930 as soon as possible for financial fraud." },
    { id: "chk-evidence", label: "Save screenshots of chats, scammer phone/UPI IDs, URLs, and transaction UTR numbers." },
    { id: "chk-portal", label: "File a formal complaint at cybercrime.gov.in and note your acknowledgement number." },
    { id: "chk-creds", label: "Change affected banking/email passwords and uninstall any unknown apps or screen-sharing tools." }
  ];

  const DEFAULT_STATE = {
    theme: "light",
    route: "home",
    tipIndex: 0,
    completedLessons: [],
    solvedSimulators: [],
    bestQuizScore: null,
    quizAttempts: [],
    scanHistory: [],
    checklistDone: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        solvedSimulators: Array.isArray(parsed.solvedSimulators) ? parsed.solvedSimulators : [],
        quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
        scanHistory: Array.isArray(parsed.scanHistory) ? parsed.scanHistory : [],
        checklistDone: Array.isArray(parsed.checklistDone) ? parsed.checklistDone : []
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  let state = loadState();
  let toastTimer = null;

  // Ephemeral UI states
  let awarenessFilter = "all";
  let awarenessQuery = "";
  let expandedLessonId = AWARENESS_LESSONS[0].id;
  let activeSimId = SIMULATOR_SCENARIOS[0].id;
  let simSelection = {}; // { [simId]: choiceIndex }
  let simClueVisible = {}; // { [simId]: boolean }

  let quizState = {
    mode: "idle", // idle | active | finished
    timed: false,
    secondsLeft: 20,
    timerId: null,
    questions: [],
    current: 0,
    score: 0,
    answered: false,
    answers: []
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    showToast(state.theme === "dark" ? "Dark mode enabled" : "Light mode enabled");
  }

  // Navigation & Hash Routing
  const VALID_ROUTES = ["home", "awareness", "simulator", "analyzer", "quiz", "report"];

  function navigateTo(route, updateHash = true) {
    const target = VALID_ROUTES.includes(route) ? route : "home";
    state.route = target;
    saveState();

    document.querySelectorAll(".page").forEach((page) => {
      page.classList.toggle("active", page.id === `page-${target}`);
    });

    document.querySelectorAll("[data-route]").forEach((el) => {
      if (el.classList.contains("nav-tab") || el.classList.contains("nav-item")) {
        const active = el.dataset.route === target;
        el.classList.toggle("active", active);
        if (active) {
          el.setAttribute("aria-current", "page");
        } else {
          el.removeAttribute("aria-current");
        }
      }
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
  }

  // Readiness Calculation
  function computeReadiness() {
    const lessonRatio = state.completedLessons.length / AWARENESS_LESSONS.length;
    const simRatio = state.solvedSimulators.length / SIMULATOR_SCENARIOS.length;
    const quizRatio = state.bestQuizScore !== null ? state.bestQuizScore / QUIZ_QUESTIONS.length : 0;
    const percent = Math.round(((lessonRatio * 0.35) + (simRatio * 0.35) + (quizRatio * 0.30)) * 100);
    return Math.min(100, Math.max(0, percent));
  }

  function renderReadiness() {
    const percent = computeReadiness();
    const lessonsCount = state.completedLessons.length;
    const simCount = state.solvedSimulators.length;
    const bestText = state.bestQuizScore !== null ? `${state.bestQuizScore}/${QUIZ_QUESTIONS.length}` : "—";

    const headerScore = document.getElementById("headerScoreText");
    const homePct = document.getElementById("homeReadinessPercent");
    const bar = document.getElementById("readinessBar");
    const fill = document.getElementById("readinessFill");

    if (headerScore) headerScore.textContent = `Readiness: ${percent}%`;
    if (homePct) homePct.textContent = `${percent}%`;
    if (bar) bar.setAttribute("aria-valuenow", String(percent));
    if (fill) fill.style.width = `${percent}%`;

    const statLessons = document.getElementById("statLessons");
    const statSim = document.getElementById("statSim");
    const statQuiz = document.getElementById("statQuiz");
    if (statLessons) statLessons.textContent = `${lessonsCount}/${AWARENESS_LESSONS.length}`;
    if (statSim) statSim.textContent = `${simCount}/${SIMULATOR_SCENARIOS.length}`;
    if (statQuiz) statQuiz.textContent = bestText;

    const metaSim = document.getElementById("cardMetaSim");
    const metaLessons = document.getElementById("cardMetaLessons");
    const metaQuiz = document.getElementById("cardMetaQuiz");
    if (metaSim) metaSim.textContent = `${simCount} of ${SIMULATOR_SCENARIOS.length} solved →`;
    if (metaLessons) metaLessons.textContent = `${lessonsCount} of ${AWARENESS_LESSONS.length} completed →`;
    if (metaQuiz) {
      metaQuiz.textContent = state.bestQuizScore !== null
        ? `Best: ${bestText} • Retake →`
        : "Start 10-question challenge →";
    }
  }

  // Daily Tip
  function renderDailyTip() {
    const el = document.getElementById("dailyTipText");
    if (!el) return;
    const idx = Math.abs(state.tipIndex) % DAILY_TIPS.length;
    el.textContent = DAILY_TIPS[idx];
  }

  // Awareness Academy
  function renderAwareness() {
    const listEl = document.getElementById("awarenessList");
    const badge = document.getElementById("awarenessProgressBadge");
    if (!listEl) return;

    if (badge) {
      badge.textContent = `${state.completedLessons.length} / ${AWARENESS_LESSONS.length} Completed`;
    }

    const q = awarenessQuery.trim().toLowerCase();
    const filtered = AWARENESS_LESSONS.filter((lesson) => {
      const matchesCat = awarenessFilter === "all" || lesson.category === awarenessFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        lesson.title,
        lesson.summary,
        lesson.example,
        ...lesson.redFlags,
        ...lesson.safetySteps
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="panel"><p style="margin:0;">No scam guides match "<strong>${escapeHtml(awarenessQuery)}</strong>". Try clearing the filter or search query.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered.map((lesson) => {
      const isDone = state.completedLessons.includes(lesson.id);
      const isOpen = expandedLessonId === lesson.id;
      return `
        <article class="lesson-card ${isDone ? "completed" : ""}">
          <button type="button" class="lesson-header" data-toggle-lesson="${lesson.id}" aria-expanded="${isOpen}">
            <span class="lesson-header-left">
              <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
              <span>
                <strong>${escapeHtml(lesson.title)}</strong>
                <small>${escapeHtml(lesson.summary)}</small>
              </span>
            </span>
            <span class="lesson-badges">
              <span class="pill-tag ${isDone ? "done" : ""}">${isDone ? "✓ Completed" : escapeHtml(lesson.categoryLabel)}</span>
              <span aria-hidden="true">${isOpen ? "▲" : "▼"}</span>
            </span>
          </button>
          ${isOpen ? `
            <div class="lesson-body">
              <div class="info-box" style="margin-top:12px;">
                <h4>Real-World Example</h4>
                <p style="margin:0; font-style:italic; color:var(--navy);">${escapeHtml(lesson.example)}</p>
              </div>
              <div class="lesson-columns">
                <div class="info-box">
                  <h4>Warning Signs (Red Flags)</h4>
                  <ul>${lesson.redFlags.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                </div>
                <div class="info-box">
                  <h4>How to Stay Safe</h4>
                  <ul>${lesson.safetySteps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                </div>
              </div>
              <div class="lesson-footer">
                <button type="button" class="${isDone ? "secondary" : "primary"} small-btn" data-complete-lesson="${lesson.id}">
                  ${isDone ? "✓ Marked Completed (Undo)" : "Mark Lesson Completed"}
                </button>
                <button type="button" class="ghost-btn small-btn" data-route="simulator">
                  Practice in Simulator →
                </button>
              </div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  }

  // Scam Simulator
  function renderSimulator() {
    const listEl = document.getElementById("simScenarioList");
    const stageEl = document.getElementById("simStage");
    const badge = document.getElementById("simProgressBadge");
    if (!listEl || !stageEl) return;

    if (badge) {
      badge.textContent = `${state.solvedSimulators.length} / ${SIMULATOR_SCENARIOS.length} Solved`;
    }

    listEl.innerHTML = SIMULATOR_SCENARIOS.map((sc) => {
      const isSolved = state.solvedSimulators.includes(sc.id);
      const isActive = activeSimId === sc.id;
      return `
        <button type="button" class="sim-scenario-btn ${isActive ? "active" : ""}" data-sim-id="${sc.id}">
          <span>
            <strong style="display:block; font-size:13.5px;">${escapeHtml(sc.title)}</strong>
            <small style="color:var(--muted); font-size:11.5px;">${escapeHtml(sc.tag)}</small>
          </span>
          <span class="pill-tag ${isSolved ? "done" : ""}">${isSolved ? "✓ Solved" : "Try"}</span>
        </button>
      `;
    }).join("");

    const scenario = SIMULATOR_SCENARIOS.find((s) => s.id === activeSimId) || SIMULATOR_SCENARIOS[0];
    const pickedIdx = simSelection[scenario.id];
    const hasPicked = typeof pickedIdx === "number";
    const clueOpen = Boolean(simClueVisible[scenario.id]);
    const pickedChoice = hasPicked ? scenario.choices[pickedIdx] : null;

    stageEl.innerHTML = `
      <div class="sim-device-bar">
        <div class="sim-sender">
          <strong>${escapeHtml(scenario.title)}</strong>
          <small>${escapeHtml(scenario.channel)}</small>
        </div>
        <button type="button" class="ghost-btn small-btn" id="toggleClueBtn" style="color:#fff; border-color:rgba(255,255,255,0.3);">
          ${clueOpen ? "Hide Clue" : "💡 Inspect Clue"}
        </button>
      </div>

      <div class="sim-chat">
        <div class="chat-bubble">
          <p>${escapeHtml(scenario.message)}</p>
          ${clueOpen ? `<span class="clue-badge">Clue: ${escapeHtml(scenario.clue)}</span>` : ""}
        </div>
      </div>

      <div class="sim-choices">
        <strong style="font-size:13px; color:var(--muted); text-transform:uppercase; letter-spacing:0.5px;">Choose your action:</strong>
        ${scenario.choices.map((choice, idx) => {
          let cls = "choice-btn";
          if (hasPicked) {
            if (choice.safe) cls += " safe-pick";
            else if (idx === pickedIdx) cls += " risky-pick";
          }
          return `
            <button type="button" class="${cls}" data-sim-choice="${idx}" ${hasPicked ? "disabled" : ""}>
              ${escapeHtml(choice.text)}
            </button>
          `;
        }).join("")}
      </div>

      ${hasPicked && pickedChoice ? `
        <div class="sim-feedback ${pickedChoice.safe ? "safe" : "danger"}">
          <strong style="display:block; margin-bottom:4px;">
            ${pickedChoice.safe ? "✅ Safe Response!" : "⚠️ High-Risk Choice!"}
          </strong>
          <p style="margin:0 0 12px; color:var(--navy);">${escapeHtml(pickedChoice.outcome)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="secondary small-btn" id="retrySimBtn">Try This Scenario Again</button>
            <button type="button" class="primary small-btn" id="nextSimBtn">Next Scenario →</button>
          </div>
        </div>
      ` : ""}
    `;
  }

  // Threat Analyzer: URL + Message
  const SHORTENER_HOSTS = new Set([
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "rb.gy", "cutt.ly", "shorturl.at"
  ]);
  const SUSPICIOUS_TLDS = [".tk", ".ml", ".ga", ".cf", ".gq", ".top", ".xyz", ".click", ".buzz"];
  const BRAND_KEYWORDS = ["sbi", "hdfc", "icici", "axis", "paytm", "phonepe", "gpay", "amazon", "flipkart", "rbi", "npci", "uidai", "aadhaar", "epfo"];
  const OFFICIAL_ALLOWLIST = new Set([
    "cybercrime.gov.in", "onlinesbi.sbi", "sbi.co.in", "hdfcbank.com", "icicibank.com",
    "axisbank.com", "paytm.com", "phonepe.com", "uidai.gov.in", "npci.org.in", "rbi.org.in"
  ]);

  function addScanHistory(type, target, riskLabel, riskClass) {
    state.scanHistory.unshift({
      type,
      target: target.length > 72 ? `${target.slice(0, 69)}...` : target,
      riskLabel,
      riskClass,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    state.scanHistory = state.scanHistory.slice(0, 8);
    saveState();
    renderScanHistory();
  }

  function renderScanHistory() {
    const el = document.getElementById("scanHistoryList");
    if (!el) return;
    if (state.scanHistory.length === 0) {
      el.innerHTML = `<p class="status-message" style="margin:0;">No URLs or messages analyzed yet.</p>`;
      return;
    }
    el.innerHTML = state.scanHistory.map((item) => `
      <div class="history-item">
        <div>
          <strong style="font-size:11.5px; text-transform:uppercase; color:var(--muted); margin-right:6px;">${escapeHtml(item.type)}</strong>
          <span class="history-target">${escapeHtml(item.target)}</span>
        </div>
        <span class="risk-badge ${escapeHtml(item.riskClass)}" style="flex-shrink:0;">${escapeHtml(item.riskLabel)}</span>
      </div>
    `).join("");
  }

  let lastQrPayload = null;
  let lastQrDims = null;
  let qrCameraStream = null;
  let qrCameraRaf = null;

  let lastBarcodeData = null; // { payload, format, dims }
  let barcodeCameraStream = null;
  let barcodeCameraRaf = null;

  function switchAnalyzerTab(mode) {
    const targetMode = ["qr", "barcode", "url", "message"].includes(mode) ? mode : "url";
    if (targetMode !== "qr") stopQrCamera();
    if (targetMode !== "barcode") stopBarcodeCamera();
    document.querySelectorAll("[data-analyzer-tab]").forEach((btn) => {
      const active = btn.dataset.analyzerTab === targetMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const qrPane = document.getElementById("analyzerQrPane");
    const barcodePane = document.getElementById("analyzerBarcodePane");
    const urlPane = document.getElementById("analyzerUrlPane");
    const msgPane = document.getElementById("analyzerMsgPane");
    if (qrPane) qrPane.hidden = targetMode !== "qr";
    if (barcodePane) barcodePane.hidden = targetMode !== "barcode";
    if (urlPane) urlPane.hidden = targetMode !== "url";
    if (msgPane) msgPane.hidden = targetMode !== "message";
  }

  function inspectUrlPayload(rawInput) {
    const input = rawInput.trim();
    if (!input) {
      return { valid: false, empty: true };
    }

    let url;
    try {
      url = new URL(/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(input) ? input : `https://${input}`);
    } catch {
      return { valid: false, empty: false };
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return {
        valid: true,
        isHttp: false,
        protocol: url.protocol,
        hostname: url.hostname || "",
        warnings: [`Non-standard protocol (${url.protocol}) instead of HTTP/HTTPS.`],
        score: 4,
        riskLabel: "High Caution",
        riskClass: "risk-high"
      };
    }

    const hostname = url.hostname.toLowerCase();
    const warnings = [];
    let score = 0;

    if (url.protocol === "http:") {
      warnings.push("Uses unencrypted HTTP instead of HTTPS.");
      score += 2;
    }
    if (url.username || url.password) {
      warnings.push("Contains '@' userinfo before the real host—a classic phishing redirect trick.");
      score += 3;
    }
    if (hostname.split(".").some((label) => label.startsWith("xn--"))) {
      warnings.push("Contains Punycode ('xn--') internationalized characters that can spoof trusted brands.");
      score += 3;
    }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
      warnings.push("Uses a raw IPv4 address instead of a registered domain name.");
      score += 3;
    }
    if (hostname.split(".").some((label) => label.length > 40)) {
      warnings.push("Contains an unusually long domain label.");
      score += 1;
    }
    if (hostname.split(".").length >= 4) {
      warnings.push("Contains many subdomains (" + hostname.split(".").length + " labels), sometimes used to hide the true root domain.");
      score += 1;
    }
    if (SHORTENER_HOSTS.has(hostname)) {
      warnings.push("Uses a URL shortener, hiding the final destination website.");
      score += 2;
    }
    if (SUSPICIOUS_TLDS.some((tld) => hostname.endsWith(tld))) {
      warnings.push("Uses a high-abuse top-level domain often seen in temporary phishing campaigns.");
      score += 2;
    }
    if (url.pathname.toLowerCase().endsWith(".apk")) {
      warnings.push("Points directly to an Android .apk installer download.");
      score += 4;
    }

    const isOfficial = OFFICIAL_ALLOWLIST.has(hostname) || Array.from(OFFICIAL_ALLOWLIST).some((d) => hostname.endsWith(`.${d}`));
    if (!isOfficial && BRAND_KEYWORDS.some((kw) => hostname.includes(kw))) {
      warnings.push("Includes a well-known bank/payment/government keyword on an unrecognized domain—possible typosquatting.");
      score += 3;
    }

    let riskLabel = "Low Signals";
    let riskClass = "risk-low";
    if (score >= 4) {
      riskLabel = "High Risk";
      riskClass = "risk-high";
    } else if (score >= 1) {
      riskLabel = "Medium Caution";
      riskClass = "risk-medium";
    }

    return {
      valid: true,
      isHttp: true,
      protocol: url.protocol,
      hostname,
      pathname: url.pathname,
      isOfficial,
      warnings,
      score,
      riskLabel,
      riskClass
    };
  }

  function analyzeUrl(rawInput) {
    const box = document.getElementById("urlResultBox");
    if (!box) return;
    const input = rawInput.trim();
    const res = inspectUrlPayload(input);

    if (!res.valid) {
      box.hidden = false;
      box.innerHTML = res.empty
        ? `<div class="info-box"><p style="margin:0;">Please enter a URL to inspect.</p></div>`
        : `
          <div class="info-box">
            <div class="result-header">
              <h3 style="margin:0;">Invalid Address Format</h3>
              <span class="risk-badge risk-unknown">Invalid</span>
            </div>
            <p style="margin:8px 0 0;">Check the URL format for spaces or malformed characters.</p>
          </div>
        `;
      return;
    }

    if (!res.isHttp) {
      box.hidden = false;
      box.innerHTML = `
        <div class="info-box">
          <div class="result-header">
            <h3 style="margin:0;">Non-Standard Protocol (${escapeHtml(res.protocol)})</h3>
            <span class="risk-badge risk-high">High Caution</span>
          </div>
          <p style="margin:8px 0 0;">This is not a standard HTTP/HTTPS web address.</p>
        </div>
      `;
      addScanHistory("URL", input, "High Caution", "risk-high");
      return;
    }

    box.hidden = false;
    box.innerHTML = `
      <div class="info-box">
        <div class="result-header">
          <div>
            <h3 style="margin:0;">Parsed Host: <code>${escapeHtml(res.hostname)}</code></h3>
            <small style="color:var(--muted);">Protocol: ${escapeHtml(res.protocol.replace(":", "").toUpperCase())}</small>
          </div>
          <span class="risk-badge ${res.riskClass}">${res.riskLabel}</span>
        </div>
        ${res.warnings.length > 0
          ? `<ul class="finding-list">${res.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>`
          : `<p style="margin:10px 0 0;">No structural warning signs detected by this educational check. Always verify the domain independently before entering credentials.</p>`
        }
      </div>
    `;

    addScanHistory("URL", input, res.riskLabel, res.riskClass);
  }

  // Xorlab-Style QR Code Quishing Engine
  function evaluateQrPayload(payload, dims = { width: 260, height: 260 }) {
    const box = document.getElementById("qrResultBox");
    if (!box) return;

    lastQrPayload = payload;
    lastQrDims = dims;
    const reevalBtn = document.getElementById("qrReevalBtn");
    if (reevalBtn) reevalBtn.disabled = false;

    const senderCtx = document.getElementById("qrSenderContext")?.value || "unknown_email";
    const actionCtx = document.getElementById("qrActionContext")?.value || "mfa_login";

    const trimmed = payload.trim();
    const lower = trimmed.toLowerCase();
    const findings = [];
    const contextFindings = [];
    let techScore = 0;
    let behaviorScore = 0;
    let payloadType = "Plain Text";
    let suspectHint = trimmed;

    if (/^upi:\/\/pay/i.test(trimmed)) {
      payloadType = "UPI Payment URI";
      try {
        const upiUrl = new URL(trimmed);
        const pa = upiUrl.searchParams.get("pa") || "unknown";
        const pn = upiUrl.searchParams.get("pn") || "Unverified Payee";
        const am = upiUrl.searchParams.get("am");
        suspectHint = pa;
        findings.push(`Decoded UPI Payee ID (VPA): ${pa} (${pn})${am ? `, preset amount Rs ${am}` : ""}.`);
        findings.push("Scanning a 'upi://pay' QR ALWAYS initiates an outgoing debit—never a refund or incoming payment.");
        techScore += 2;
        if (actionCtx === "receive_money") {
          contextFindings.push("CRITICAL BEHAVIORAL MISMATCH: Sender claims you will receive money/refund, but the QR executes a 'upi://pay' debit.");
          behaviorScore += 4;
        }
      } catch {
        findings.push("Malformed UPI payment URI detected inside QR.");
        techScore += 2;
      }
    } else if (/^https?:\/\//i.test(trimmed) || /^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) {
      payloadType = /^http:\/\//i.test(trimmed) ? "Unencrypted HTTP URL" : "Web URL";
      const urlAnalysis = inspectUrlPayload(trimmed);
      if (urlAnalysis.valid && urlAnalysis.isHttp) {
        suspectHint = urlAnalysis.hostname;
        techScore += urlAnalysis.score;
        findings.push(...urlAnalysis.warnings);
      } else if (urlAnalysis.valid && !urlAnalysis.isHttp) {
        techScore += 4;
        findings.push(...urlAnalysis.warnings);
      }
    } else if (/^(sms:|tel:|smsto:|intent:|javascript:|data:)/i.test(lower)) {
      payloadType = "Executable / Action URI";
      findings.push(`QR triggers a device action URI (${trimmed.split(":")[0]}:), which can initiate calls, SMS, or app intents.`);
      techScore += 3;
    } else if (/^WIFI:/i.test(trimmed)) {
      payloadType = "Wi-Fi Network Config";
      findings.push("QR configures a Wi-Fi connection automatically—verify the SSID owner to avoid rogue hotspot interception.");
      techScore += 1;
    } else {
      findings.push("QR contains non-URL plain text data. Review carefully before acting on instructions.");
    }

    // Xorlab Contextual & Behavioral Evaluation
    if (senderCtx === "impersonated_it") {
      contextFindings.push("Sender impersonates internal IT, HR, or an executive—high Business Email Compromise (BEC) / quishing correlation.");
      behaviorScore += 3;
    } else if (senderCtx === "unknown_email") {
      contextFindings.push("Unsolicited external email using a QR image to bypass text-based link scanners.");
      behaviorScore += 2;
    } else if (senderCtx === "chat_stranger") {
      contextFindings.push("QR sent by an unverified WhatsApp/SMS contact.");
      behaviorScore += 2;
    } else if (senderCtx === "physical_sticker") {
      contextFindings.push("Public QR stickers are vulnerable to physical overlay tampering—verify the merchant/domain matches the poster.");
      behaviorScore += 2;
    }

    if (actionCtx === "mfa_login") {
      contextFindings.push("MFA reset or urgent login requested via QR code—a primary enterprise quishing lure.");
      behaviorScore += 3;
    } else if (actionCtx === "kyc_suspension") {
      contextFindings.push("Urgent KYC/account-suspension hook designed to rush mobile users outside desktop protections.");
      behaviorScore += 3;
    } else if (actionCtx === "install_app") {
      contextFindings.push("Prompts app or file download via QR; verify against official app stores only.");
      behaviorScore += 2;
    } else if (actionCtx === "receive_money" && payloadType !== "UPI Payment URI") {
      contextFindings.push("Promises a refund or payment via QR scan—a common social engineering lure.");
      behaviorScore += 3;
    }

    const totalScore = techScore + behaviorScore;
    let verdictCode = "safe";
    let verdictTitle = "ALLOWED — LOW RISK SIGNALS";
    let riskBadge = "Low Risk";
    let riskClass = "risk-low";
    let recommendation = "No critical quishing indicators were flagged, though you should still confirm the destination domain before entering credentials.";

    if (techScore >= 3 || totalScore >= 5) {
      verdictCode = "block";
      verdictTitle = "BLOCKED — QUISHING / SCAM DETECTED";
      riskBadge = "High Risk";
      riskClass = "risk-high";
      recommendation = "Do NOT open this link or approve the UPI request. Quarantine/delete the message and verify independently via the official website or app.";
    } else if (totalScore >= 2) {
      verdictCode = "warn";
      verdictTitle = "QUARANTINED — SUSPICIOUS ANOMALY";
      riskBadge = "Suspicious";
      riskClass = "risk-medium";
      recommendation = "Treat with caution. Confirm the sender's identity out-of-band (by calling an official number) before scanning or signing in.";
    }

    const stage2Class = techScore >= 3 ? "block" : techScore >= 1 ? "warn" : "pass";
    const stage3Class = behaviorScore >= 3 ? "block" : behaviorScore >= 1 ? "warn" : "pass";

    box.hidden = false;
    box.innerHTML = `
      <div class="pipeline-steps" aria-label="Xorlab-style 4-stage quishing analysis">
        <div class="pipeline-step pass">
          <strong>1. Image Parsed</strong>
          <span>${dims.width}×${dims.height}px QR located</span>
        </div>
        <div class="pipeline-step pass">
          <strong>2. Payload Extracted</strong>
          <span>${escapeHtml(payloadType)}</span>
        </div>
        <div class="pipeline-step ${stage2Class}">
          <strong>3. Payload Inspection</strong>
          <span>${findings.length} technical signal${findings.length === 1 ? "" : "s"}</span>
        </div>
        <div class="pipeline-step ${stage3Class}">
          <strong>4. Behavioral Context</strong>
          <span>${contextFindings.length} context anomaly${contextFindings.length === 1 ? "" : "s"}</span>
        </div>
      </div>

      <div class="verdict-banner ${verdictCode}">
        <div>
          <span class="eyebrow" style="color:inherit;">Autonomous Verdict</span>
          <h3 style="margin:2px 0 0;">${verdictTitle}</h3>
        </div>
        <span class="risk-badge ${riskClass}">${riskBadge} (Score ${totalScore})</span>
      </div>

      <div class="info-box">
        <h4>Decoded QR Payload (Safely Defanged Text)</h4>
        <div class="payload-box" id="qrDecodedText">${escapeHtml(trimmed)}</div>

        <div class="lesson-columns" style="margin-top:12px;">
          <div>
            <h4>Technical URL / Payload Signals</h4>
            ${findings.length
              ? `<ul class="finding-list">${findings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
              : `<p style="margin:6px 0 0; font-size:13.5px;">No malicious URL patterns or dangerous URI schemes matched.</p>`
            }
          </div>
          <div>
            <h4>Contextual &amp; Behavioral Evaluation</h4>
            ${contextFindings.length
              ? `<ul class="finding-list">${contextFindings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
              : `<p style="margin:6px 0 0; font-size:13.5px;">Sender and requested action align with normal communication patterns.</p>`
            }
          </div>
        </div>

        <p style="margin:12px 0 10px; font-size:13.5px;"><strong>Recommended Action:</strong> ${escapeHtml(recommendation)}</p>

        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="secondary small-btn" id="copyQrPayloadBtn">Copy Decoded Text</button>
          <button type="button" class="ghost-btn small-btn" id="sendQrToReportBtn" data-suspect="${escapeHtml(suspectHint)}">
            Prefill Fraud Report →
          </button>
        </div>
      </div>
    `;

    addScanHistory("QR", trimmed, riskBadge, riskClass);
  }

  function drawQrLocator(ctx, loc) {
    if (!loc) return;
    ctx.save();
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(loc.topLeftCorner.x, loc.topLeftCorner.y);
    ctx.lineTo(loc.topRightCorner.x, loc.topRightCorner.y);
    ctx.lineTo(loc.bottomRightCorner.x, loc.bottomRightCorner.y);
    ctx.lineTo(loc.bottomLeftCorner.x, loc.bottomLeftCorner.y);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function decodeCanvasQr(canvas) {
    const statusEl = document.getElementById("qrPreviewStatus");
    const box = document.getElementById("qrResultBox");
    if (!canvas || typeof window.jsQR !== "function") return null;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const decoded = window.jsQR(imgData.data, imgData.width, imgData.height, {
      inversionAttempts: "attemptBoth"
    });

    if (decoded && decoded.data) {
      drawQrLocator(ctx, decoded.location);
      if (statusEl) statusEl.textContent = "QR code decoded successfully. Inspection complete.";
      evaluateQrPayload(decoded.data, { width: canvas.width, height: canvas.height });
      return decoded.data;
    }

    if (statusEl) statusEl.textContent = "No readable QR code found in this image. Try a clearer crop or higher contrast.";
    if (box) {
      box.hidden = false;
      box.innerHTML = `
        <div class="info-box">
          <div class="result-header">
            <h3 style="margin:0;">No QR Code Detected</h3>
            <span class="risk-badge risk-unknown">Unreadable</span>
          </div>
          <p style="margin:8px 0 0;">Ensure the entire QR square (including quiet white border) is visible and unblurred.</p>
        </div>
      `;
    }
    return null;
  }

  function loadImageToCanvas(file, canvasId, maxSide, onReady) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please provide an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        canvas.width = Math.max(120, Math.round(img.width * scale));
        canvas.height = Math.max(120, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        onReady(canvas);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function loadQrImageFile(file) {
    stopQrCamera();
    loadImageToCanvas(file, "qrCanvas", 480, decodeCanvasQr);
  }

  function renderSampleQr(payload, senderCtx, actionCtx) {
    stopQrCamera();
    const senderEl = document.getElementById("qrSenderContext");
    const actionEl = document.getElementById("qrActionContext");
    if (senderEl && senderCtx) senderEl.value = senderCtx;
    if (actionEl && actionCtx) actionEl.value = actionCtx;

    const canvas = document.getElementById("qrCanvas");
    if (!canvas) return;

    if (typeof window.qrcode === "function") {
      const qr = window.qrcode(0, "M");
      qr.addData(payload);
      qr.make();
      const count = qr.getModuleCount();
      const margin = 16;
      const cell = Math.max(4, Math.floor((260 - margin * 2) / count));
      const size = count * cell + margin * 2;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = "#10243b";
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(margin + c * cell, margin + r * cell, cell, cell);
          }
        }
      }
      decodeCanvasQr(canvas);
    } else {
      evaluateQrPayload(payload, { width: 260, height: 260 });
    }
  }

  function stopQrCamera() {
    if (qrCameraRaf) {
      cancelAnimationFrame(qrCameraRaf);
      qrCameraRaf = null;
    }
    if (qrCameraStream) {
      qrCameraStream.getTracks().forEach((t) => t.stop());
      qrCameraStream = null;
    }
    const video = document.getElementById("qrVideo");
    const canvas = document.getElementById("qrCanvas");
    const btn = document.getElementById("qrCameraBtn");
    if (video) {
      video.srcObject = null;
      video.hidden = true;
    }
    if (canvas) canvas.hidden = false;
    if (btn) btn.textContent = "🎥 Scan with Camera";
  }

  async function startQrCamera() {
    if (qrCameraStream) {
      stopQrCamera();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Camera scanning is not supported in this browser");
      return;
    }
    const video = document.getElementById("qrVideo");
    const canvas = document.getElementById("qrCanvas");
    const statusEl = document.getElementById("qrPreviewStatus");
    const btn = document.getElementById("qrCameraBtn");
    try {
      qrCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      video.srcObject = qrCameraStream;
      video.hidden = false;
      canvas.hidden = true;
      if (btn) btn.textContent = "⏹ Stop Camera";
      if (statusEl) statusEl.textContent = "Point your camera at a QR code to inspect it safely...";
      await video.play();

      const scanFrame = () => {
        if (!qrCameraStream) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA && typeof window.jsQR === "function") {
          canvas.width = video.videoWidth || 320;
          canvas.height = video.videoHeight || 240;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const decoded = window.jsQR(imgData.data, imgData.width, imgData.height);
          if (decoded && decoded.data) {
            stopQrCamera();
            drawQrLocator(ctx, decoded.location);
            if (statusEl) statusEl.textContent = "QR code captured from camera and decoded!";
            evaluateQrPayload(decoded.data, { width: canvas.width, height: canvas.height });
            return;
          }
        }
        qrCameraRaf = requestAnimationFrame(scanFrame);
      };
      qrCameraRaf = requestAnimationFrame(scanFrame);
    } catch {
      stopQrCamera();
      showToast("Camera permission denied or unavailable");
    }
  }

  // Xorlab-Style Barcode Scam & GS1 Integrity Engine
  function verifyGs1CheckDigit(code) {
    if (!/^\d+$/.test(code) || ![8, 12, 13, 14].includes(code.length)) return null;
    const digits = code.split("").map(Number);
    const actualCheck = digits[digits.length - 1];
    let sum = 0;
    for (let i = digits.length - 2, pos = 1; i >= 0; i--, pos++) {
      sum += digits[i] * (pos % 2 === 1 ? 3 : 1);
    }
    const expectedCheck = (10 - (sum % 10)) % 10;
    return { valid: actualCheck === expectedCheck, actualCheck, expectedCheck };
  }

  function describeGs1Prefix(code) {
    if (!/^\d{8,14}$/.test(code)) return null;
    const norm = code.length === 12 ? `0${code}` : code;
    const p3 = Number(norm.slice(0, 3));
    if (p3 === 890) return { region: "GS1 India (890)", restricted: false };
    if (p3 >= 200 && p3 <= 299) return { region: "In-Store / Variable-Weight Restricted Prefix (200–299)", restricted: true };
    if (p3 >= 0 && p3 <= 19) return { region: "GS1 US / Canada (000–019)", restricted: false };
    if (p3 >= 30 && p3 <= 139) return { region: "GS1 US / Retail (030–139)", restricted: false };
    if (p3 >= 690 && p3 <= 699) return { region: "GS1 China (690–699)", restricted: false };
    if (p3 >= 977 && p3 <= 979) return { region: "ISSN / ISBN Publication (977–979)", restricted: false };
    return { region: `GS1 Prefix ${norm.slice(0, 3)}`, restricted: false };
  }

  function formatZXingName(formatEnum) {
    const names = {
      0: "AZTEC", 1: "CODABAR", 2: "CODE_39", 3: "CODE_93", 4: "CODE_128",
      5: "DATA_MATRIX", 6: "EAN_8", 7: "EAN_13", 8: "ITF", 9: "MAXICODE",
      10: "PDF_417", 11: "QR_CODE", 12: "RSS_14", 13: "RSS_EXPANDED",
      14: "UPC_A", 15: "UPC_E"
    };
    if (typeof formatEnum === "string") return formatEnum;
    return names[formatEnum] || `FORMAT_${formatEnum}`;
  }

  function decodeBarcodePixels(canvas) {
    const ZX = window.ZXing;
    if (!ZX || !canvas) return null;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const rgba = imgData.data;
    const luminances = new Uint8ClampedArray(canvas.width * canvas.height);
    for (let i = 0, j = 0; i < rgba.length; i += 4, j++) {
      luminances[j] = Math.round(0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2]);
    }
    const hints = new Map();
    if (ZX.DecodeHintType?.TRY_HARDER !== undefined) {
      hints.set(ZX.DecodeHintType.TRY_HARDER, true);
    }
    const reader = new ZX.MultiFormatReader();
    reader.setHints(hints);

    const source = new ZX.RGBLuminanceSource(luminances, canvas.width, canvas.height);
    const candidates = [source];
    if (typeof ZX.InvertedLuminanceSource === "function") {
      candidates.push(new ZX.InvertedLuminanceSource(source));
    }
    for (const src of candidates) {
      try {
        const bitmap = new ZX.BinaryBitmap(new ZX.HybridBinarizer(src));
        const res = reader.decode(bitmap);
        if (res) {
          return {
            text: typeof res.getText === "function" ? res.getText() : res.text,
            format: formatZXingName(typeof res.getBarcodeFormat === "function" ? res.getBarcodeFormat() : res.format)
          };
        }
      } catch {
        // Try next candidate
      }
    }
    return null;
  }

  function evaluateBarcodePayload(payload, formatName, dims = { width: 300, height: 160 }) {
    const box = document.getElementById("barcodeResultBox");
    if (!box) return;

    lastBarcodeData = { payload, format: formatName, dims };
    const reevalBtn = document.getElementById("barcodeReevalBtn");
    if (reevalBtn) reevalBtn.disabled = false;

    const senderCtx = document.getElementById("barcodeSenderContext")?.value || "courier_parcel";
    const actionCtx = document.getElementById("barcodeActionContext")?.value || "pay_fee";

    const trimmed = payload.trim();
    const findings = [];
    const contextFindings = [];
    let techScore = 0;
    let behaviorScore = 0;
    let payloadType = "Alphanumeric / Serial";
    let suspectHint = trimmed;

    if (/^upi:\/\/pay/i.test(trimmed)) {
      payloadType = "UPI Payment URI";
      findings.push("Barcode encodes a 'upi://pay' payment request—scanning it in a payment app initiates an outgoing transfer.");
      techScore += 3;
    } else if (/^https?:\/\//i.test(trimmed) || /^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) {
      payloadType = /^http:\/\//i.test(trimmed) ? "Unencrypted HTTP URL" : "Embedded Web URL";
      const urlAnalysis = inspectUrlPayload(trimmed);
      if (urlAnalysis.valid && urlAnalysis.isHttp) {
        suspectHint = urlAnalysis.hostname;
        techScore += urlAnalysis.score;
        findings.push(...urlAnalysis.warnings);
      } else if (urlAnalysis.valid && !urlAnalysis.isHttp) {
        techScore += 4;
        findings.push(...urlAnalysis.warnings);
      }
    } else if (/^(sms:|tel:|smsto:|intent:|javascript:|\*\d+#)/i.test(trimmed)) {
      payloadType = "Dialer / Action URI";
      findings.push("Barcode encodes a USSD/dialer/intent command that can trigger unintended calls or actions.");
      techScore += 3;
    } else if (/^\d{8,14}$/.test(trimmed)) {
      payloadType = "GS1 Numeric GTIN";
      const check = verifyGs1CheckDigit(trimmed);
      if (check && !check.valid) {
        findings.push(`Invalid GS1 check digit (got ${check.actualCheck}, expected ${check.expectedCheck})—strong sign of counterfeit or tampered barcode.`);
        techScore += 4;
      } else if (check && check.valid) {
        findings.push(`GS1 Modulo-10 check digit verified (${check.actualCheck}).`);
      }
      const prefix = describeGs1Prefix(trimmed);
      if (prefix) {
        findings.push(`Registry prefix: ${prefix.region}.`);
        if (prefix.restricted && senderCtx === "retail_product") {
          findings.push("Branded retail item uses a restricted 200–299 in-store/internal barcode prefix—potential counterfeit or sticker-swap.");
          techScore += 3;
        }
      }
    } else if (/\b(fee|claim|kyc|pay|otp|pin|urgent|apk|bonus|reward)\b/i.test(trimmed)) {
      payloadType = "Suspicious Voucher / Text Code";
      findings.push("Encoded barcode text contains scam-associated keywords (fee, claim, KYC, OTP, or APK).");
      techScore += 3;
    } else {
      findings.push("Standard alphanumeric serial/tracking identifier detected.");
    }

    // Contextual & Behavioral Evaluation
    if (senderCtx === "courier_parcel" && (payloadType.includes("URL") || actionCtx === "pay_fee")) {
      contextFindings.push("Delivery parcel label paired with external payment/URL redirect—common COD/customs courier scam pattern.");
      behaviorScore += 3;
    } else if (senderCtx === "email_invoice" && (payloadType.includes("URL") || actionCtx === "install_app")) {
      contextFindings.push("Email/PDF invoice embedding a barcode link to bypass text-based email filters.");
      behaviorScore += 3;
    } else if (senderCtx === "gift_voucher" && (actionCtx === "pay_fee" || actionCtx === "login_verify")) {
      contextFindings.push("Gift card / cashback voucher requiring a fee or external login—classic voucher fraud indicator.");
      behaviorScore += 3;
    } else if (senderCtx === "retail_product" && actionCtx === "authenticity_check" && techScore >= 3) {
      contextFindings.push("Product authenticity check flagged structural/prefix anomalies on the packaging barcode.");
      behaviorScore += 2;
    }

    if (actionCtx === "pay_fee" && senderCtx !== "trusted_inventory") {
      contextFindings.push("Prompting an upfront fee or COD charge via barcode scan elevates fraud risk.");
      behaviorScore += 2;
    }

    const totalScore = techScore + behaviorScore;
    let verdictCode = "safe";
    let verdictTitle = "ALLOWED — VALID / LOW RISK";
    let riskBadge = "Low Risk";
    let riskClass = "risk-low";
    let recommendation = "No scam or checksum tampering indicators found. Still confirm product/courier details through official channels.";

    if (techScore >= 3 || totalScore >= 5) {
      verdictCode = "block";
      verdictTitle = "BLOCKED — BARCODE SCAM / TAMPERING DETECTED";
      riskBadge = "High Risk";
      riskClass = "risk-high";
      recommendation = "Do NOT open the embedded link, install files, or pay any fee. Report the label or seller if unsolicited.";
    } else if (totalScore >= 2) {
      verdictCode = "warn";
      verdictTitle = "QUARANTINED — SUSPICIOUS ANOMALY";
      riskBadge = "Suspicious";
      riskClass = "risk-medium";
      recommendation = "Verify the tracking number or product directly on the courier or manufacturer's official website.";
    }

    const stage2Class = techScore >= 3 ? "block" : techScore >= 1 ? "warn" : "pass";
    const stage3Class = behaviorScore >= 3 ? "block" : behaviorScore >= 1 ? "warn" : "pass";

    box.hidden = false;
    box.innerHTML = `
      <div class="pipeline-steps" aria-label="Xorlab-style 4-stage barcode analysis">
        <div class="pipeline-step pass">
          <strong>1. Barcode Parsed</strong>
          <span>${escapeHtml(formatName)} (${dims.width}×${dims.height}px)</span>
        </div>
        <div class="pipeline-step pass">
          <strong>2. Data Extracted</strong>
          <span>${escapeHtml(payloadType)}</span>
        </div>
        <div class="pipeline-step ${stage2Class}">
          <strong>3. Technical / GS1</strong>
          <span>${findings.length} signal${findings.length === 1 ? "" : "s"}</span>
        </div>
        <div class="pipeline-step ${stage3Class}">
          <strong>4. Behavioral Context</strong>
          <span>${contextFindings.length} context anomaly${contextFindings.length === 1 ? "" : "s"}</span>
        </div>
      </div>

      <div class="verdict-banner ${verdictCode}">
        <div>
          <span class="eyebrow" style="color:inherit;">Autonomous Verdict</span>
          <h3 style="margin:2px 0 0;">${verdictTitle}</h3>
        </div>
        <span class="risk-badge ${riskClass}">${riskBadge} (Score ${totalScore})</span>
      </div>

      <div class="info-box">
        <h4>Decoded Barcode Value (${escapeHtml(formatName)})</h4>
        <div class="payload-box" id="barcodeDecodedText">${escapeHtml(trimmed)}</div>

        <div class="lesson-columns" style="margin-top:12px;">
          <div>
            <h4>Technical / GS1 Integrity Signals</h4>
            ${findings.length
              ? `<ul class="finding-list">${findings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
              : `<p style="margin:6px 0 0; font-size:13.5px;">No suspicious patterns detected.</p>`
            }
          </div>
          <div>
            <h4>Contextual &amp; Behavioral Evaluation</h4>
            ${contextFindings.length
              ? `<ul class="finding-list">${contextFindings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
              : `<p style="margin:6px 0 0; font-size:13.5px;">Source and requested action align with normal usage.</p>`
            }
          </div>
        </div>

        <p style="margin:12px 0 10px; font-size:13.5px;"><strong>Recommended Action:</strong> ${escapeHtml(recommendation)}</p>

        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="secondary small-btn" id="copyBarcodePayloadBtn">Copy Decoded Text</button>
          <button type="button" class="ghost-btn small-btn" id="sendBarcodeToReportBtn" data-suspect="${escapeHtml(suspectHint)}">
            Prefill Fraud Report →
          </button>
        </div>
      </div>
    `;

    addScanHistory("BARCODE", `${formatName}: ${trimmed}`, riskBadge, riskClass);
  }

  function decodeCanvasBarcode(canvas) {
    const statusEl = document.getElementById("barcodePreviewStatus");
    const box = document.getElementById("barcodeResultBox");
    const decoded = decodeBarcodePixels(canvas);

    if (decoded && decoded.text) {
      if (statusEl) statusEl.textContent = `Decoded ${decoded.format} barcode successfully.`;
      evaluateBarcodePayload(decoded.text, decoded.format, { width: canvas.width, height: canvas.height });
      return decoded;
    }

    if (statusEl) statusEl.textContent = "No readable barcode found. Try a horizontal, well-lit crop with quiet margins.";
    if (box) {
      box.hidden = false;
      box.innerHTML = `
        <div class="info-box">
          <div class="result-header">
            <h3 style="margin:0;">No Barcode Detected</h3>
            <span class="risk-badge risk-unknown">Unreadable</span>
          </div>
          <p style="margin:8px 0 0;">Keep the barcode horizontal, sharp, and include white space on both left and right edges.</p>
        </div>
      `;
    }
    return null;
  }

  function loadBarcodeImageFile(file) {
    stopBarcodeCamera();
    loadImageToCanvas(file, "barcodeCanvas", 520, decodeCanvasBarcode);
  }

  function renderSampleBarcode(format, payload, senderCtx, actionCtx) {
    stopBarcodeCamera();
    const senderEl = document.getElementById("barcodeSenderContext");
    const actionEl = document.getElementById("barcodeActionContext");
    if (senderEl && senderCtx) senderEl.value = senderCtx;
    if (actionEl && actionCtx) actionEl.value = actionCtx;

    const canvas = document.getElementById("barcodeCanvas");
    if (!canvas) return;

    if (typeof window.JsBarcode === "function") {
      try {
        window.JsBarcode(canvas, payload, {
          format: format || "CODE128",
          lineColor: "#10243b",
          background: "#ffffff",
          width: 2,
          height: 88,
          margin: 16,
          displayValue: true,
          fontSize: 13
        });
        decodeCanvasBarcode(canvas);
        return;
      } catch {
        // Fallback if canvas text metrics aren't present in headless mock
      }
    }
    evaluateBarcodePayload(payload, format || "CODE_128", { width: 300, height: 160 });
  }

  function stopBarcodeCamera() {
    if (barcodeCameraRaf) {
      cancelAnimationFrame(barcodeCameraRaf);
      barcodeCameraRaf = null;
    }
    if (barcodeCameraStream) {
      barcodeCameraStream.getTracks().forEach((t) => t.stop());
      barcodeCameraStream = null;
    }
    const video = document.getElementById("barcodeVideo");
    const canvas = document.getElementById("barcodeCanvas");
    const btn = document.getElementById("barcodeCameraBtn");
    if (video) {
      video.srcObject = null;
      video.hidden = true;
    }
    if (canvas) canvas.hidden = false;
    if (btn) btn.textContent = "🎥 Scan with Camera";
  }

  async function startBarcodeCamera() {
    if (barcodeCameraStream) {
      stopBarcodeCamera();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Camera scanning is not supported in this browser");
      return;
    }
    const video = document.getElementById("barcodeVideo");
    const canvas = document.getElementById("barcodeCanvas");
    const statusEl = document.getElementById("barcodePreviewStatus");
    const btn = document.getElementById("barcodeCameraBtn");
    try {
      barcodeCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      video.srcObject = barcodeCameraStream;
      video.hidden = false;
      canvas.hidden = true;
      if (btn) btn.textContent = "⏹ Stop Camera";
      if (statusEl) statusEl.textContent = "Hold the barcode horizontally in front of your camera...";
      await video.play();

      const scanFrame = () => {
        if (!barcodeCameraStream) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth || 420;
          canvas.height = video.videoHeight || 240;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const decoded = decodeBarcodePixels(canvas);
          if (decoded && decoded.text) {
            stopBarcodeCamera();
            if (statusEl) statusEl.textContent = `Captured ${decoded.format} barcode from camera!`;
            evaluateBarcodePayload(decoded.text, decoded.format, { width: canvas.width, height: canvas.height });
            return;
          }
        }
        barcodeCameraRaf = requestAnimationFrame(scanFrame);
      };
      barcodeCameraRaf = requestAnimationFrame(scanFrame);
    } catch {
      stopBarcodeCamera();
      showToast("Camera permission denied or unavailable");
    }
  }

  function analyzeMessage(rawText) {
    const box = document.getElementById("msgResultBox");
    if (!box) return;
    const text = rawText.trim();

    if (!text) {
      box.hidden = false;
      box.innerHTML = `<div class="info-box"><p style="margin:0;">Please paste a message to analyze.</p></div>`;
      return;
    }

    const rules = [
      { pattern: /\b(urgent|immediately|suspended|blocked|within \d+ hours?|last warning|deactivated)\b/i, msg: "Urgency or account-suspension pressure tactic.", weight: 2 },
      { pattern: /\b(otp|upi pin|cvv|atm pin|mpin|password)\b/i, msg: "Mentions sensitive credentials (OTP, PIN, CVV, or password).", weight: 3 },
      { pattern: /\b(digital arrest|cbi|narcotics|crime branch|customs|warrant|parcel seized|aadhaar)\b/i, msg: "Impersonation / legal threat language common in Digital Arrest scams.", weight: 4 },
      { pattern: /\b(won|lottery|lucky draw|congratulations|prize|claim|processing fee|gst fee)\b/i, msg: "Prize/lottery claim or upfront fee trap.", weight: 2 },
      { pattern: /\.apk\b/i, msg: "References an Android .apk file—high malware/OTP-theft risk.", weight: 4 },
      { pattern: /\b(anydesk|teamviewer|quicksupport|rustdesk)\b/i, msg: "Requests remote screen-sharing software.", weight: 4 },
      { pattern: /(https?:\/\/[^\s]+)/i, msg: "Contains an external web link—inspect the domain carefully before tapping.", weight: 1 },
      { pattern: /\b(kyc|pan update|refund|deposit|earn .* daily|part[- ]?time)\b/i, msg: "Matches common KYC update, refund, or task-job scam hooks.", weight: 2 }
    ];

    const hits = [];
    let score = 0;
    rules.forEach((rule) => {
      if (rule.pattern.test(text)) {
        hits.push(rule.msg);
        score += rule.weight;
      }
    });

    let riskLabel = "Low Signals";
    let riskClass = "risk-low";
    if (score >= 4) {
      riskLabel = "High Scam Risk";
      riskClass = "risk-high";
    } else if (score >= 2) {
      riskLabel = "Suspicious";
      riskClass = "risk-medium";
    }

    box.hidden = false;
    box.innerHTML = `
      <div class="info-box">
        <div class="result-header">
          <h3 style="margin:0;">Message Scan Result (${hits.length} indicator${hits.length === 1 ? "" : "s"})</h3>
          <span class="risk-badge ${riskClass}">${riskLabel}</span>
        </div>
        ${hits.length > 0
          ? `<ul class="finding-list">${hits.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
          : `<p style="margin:10px 0 0;">No common scam keywords matched. Still verify the sender through an official channel before sharing money or information.</p>`
        }
      </div>
    `;

    addScanHistory("MSG", text, riskLabel, riskClass);
  }

  // Quiz Engine
  function clearQuizTimer() {
    if (quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  function startQuiz(timedMode) {
    clearQuizTimer();
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    quizState = {
      mode: "active",
      timed: timedMode,
      secondsLeft: 20,
      timerId: null,
      questions: shuffled,
      current: 0,
      score: 0,
      answered: false,
      answers: []
    };
    if (timedMode) startQuestionTimer();
    renderQuiz();
  }

  function startQuestionTimer() {
    clearQuizTimer();
    quizState.secondsLeft = 20;
    quizState.timerId = setInterval(() => {
      if (quizState.mode !== "active" || quizState.answered) {
        clearQuizTimer();
        return;
      }
      quizState.secondsLeft -= 1;
      const timerEl = document.getElementById("quizTimerText");
      if (timerEl) timerEl.textContent = `⏱ ${quizState.secondsLeft}s`;
      if (quizState.secondsLeft <= 0) {
        clearQuizTimer();
        submitQuizAnswer(-1); // Timed out
      }
    }, 1000);
  }

  function submitQuizAnswer(selectedIndex) {
    if (quizState.mode !== "active" || quizState.answered) return;
    clearQuizTimer();
    quizState.answered = true;

    const q = quizState.questions[quizState.current];
    const isCorrect = selectedIndex === q.answer;
    if (isCorrect) quizState.score += 1;

    quizState.answers.push({
      question: q.question,
      selected: selectedIndex,
      correct: q.answer,
      options: q.options,
      explanation: q.explanation,
      isCorrect
    });

    renderQuiz();
  }

  function advanceQuiz() {
    if (!quizState.answered) return;
    quizState.current += 1;
    if (quizState.current < quizState.questions.length) {
      quizState.answered = false;
      if (quizState.timed) startQuestionTimer();
      renderQuiz();
    } else {
      clearQuizTimer();
      quizState.mode = "finished";
      if (state.bestQuizScore === null || quizState.score > state.bestQuizScore) {
        state.bestQuizScore = quizState.score;
      }
      state.quizAttempts.unshift({
        score: quizState.score,
        total: quizState.questions.length,
        timed: quizState.timed,
        date: new Date().toLocaleDateString()
      });
      state.quizAttempts = state.quizAttempts.slice(0, 5);
      saveState();
      renderReadiness();
      renderQuiz();
    }
  }

  function renderQuiz() {
    const container = document.getElementById("quizContainer");
    const bestBadge = document.getElementById("quizBestBadge");
    if (!container) return;

    if (bestBadge) {
      bestBadge.textContent = state.bestQuizScore !== null
        ? `Best Score: ${state.bestQuizScore} / ${QUIZ_QUESTIONS.length}`
        : "Best Score: —";
    }

    if (quizState.mode === "idle") {
      container.innerHTML = `
        <h3 style="margin-top:0;">Ready to Test Your Cyber Instincts?</h3>
        <p>10 randomized questions covering OTP safety, UPI traps, phishing links, malicious APKs, and Digital Arrest scams.</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
          <button type="button" class="primary" id="startPracticeQuizBtn">Start Practice Quiz</button>
          <button type="button" class="secondary" id="startTimedQuizBtn">⏱ Start Timed Challenge (20s/Q)</button>
        </div>
        ${state.quizAttempts.length > 0 ? `
          <div style="margin-top:18px;">
            <strong style="font-size:13px; color:var(--muted);">Recent Attempts</strong>
            <div class="history-list">
              ${state.quizAttempts.map((a) => `
                <div class="history-item">
                  <span>${escapeHtml(a.date)} • ${a.timed ? "Timed" : "Practice"}</span>
                  <strong>${a.score} / ${a.total}</strong>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;
      return;
    }

    if (quizState.mode === "active") {
      const q = quizState.questions[quizState.current];
      const pct = Math.round(((quizState.current + (quizState.answered ? 1 : 0)) / quizState.questions.length) * 100);
      const latestAns = quizState.answered ? quizState.answers[quizState.answers.length - 1] : null;

      container.innerHTML = `
        <div class="quiz-topbar">
          <span class="pill-tag">Question ${quizState.current + 1} of ${quizState.questions.length}</span>
          <span style="display:flex; gap:8px; align-items:center;">
            ${quizState.timed ? `<span class="pill-tag" id="quizTimerText">⏱ ${quizState.secondsLeft}s</span>` : ""}
            <span class="pill-tag done">Score: ${quizState.score}</span>
          </span>
        </div>

        <div class="progress-track light" style="margin-bottom:16px;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>

        <h3 style="margin:0 0 12px;">${escapeHtml(q.question)}</h3>

        <div>
          ${q.options.map((opt, idx) => {
            let cls = "quiz-option";
            let marker = "";
            if (quizState.answered) {
              if (idx === q.answer) {
                cls += " correct";
                marker = "✓";
              } else if (latestAns && idx === latestAns.selected) {
                cls += " incorrect";
                marker = "✕";
              }
            }
            return `
              <button type="button" class="${cls}" data-quiz-option="${idx}" ${quizState.answered ? "disabled" : ""}>
                <span>${escapeHtml(opt)}</span>
                <span>${marker}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${quizState.answered && latestAns ? `
          <div class="quiz-feedback" aria-live="polite">
            <strong style="display:block; margin-bottom:4px;">
              ${latestAns.isCorrect ? "✅ Correct!" : latestAns.selected === -1 ? "⏱ Time's up!" : "❌ Incorrect"}
            </strong>
            <p style="margin:0 0 12px; color:var(--navy);">${escapeHtml(q.explanation)}</p>
            <button type="button" class="primary" id="nextQuizBtn">
              ${quizState.current === quizState.questions.length - 1 ? "View Final Results →" : "Next Question →"}
            </button>
          </div>
        ` : ""}
      `;
      return;
    }

    // Finished
    const total = quizState.questions.length;
    const pct = Math.round((quizState.score / total) * 100);
    const tier = pct >= 80 ? "Cyber Guardian" : pct >= 50 ? "Alert Defender" : "Keep Practicing";

    container.innerHTML = `
      <div class="result-header">
        <div>
          <span class="eyebrow">Quiz Completed</span>
          <h3 style="margin:4px 0; font-size:24px;">Score: ${quizState.score} / ${total} (${pct}%)</h3>
        </div>
        <span class="risk-badge ${pct >= 80 ? "risk-low" : pct >= 50 ? "risk-medium" : "risk-high"}">${tier}</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin:14px 0;">
        <button type="button" class="primary" id="restartPracticeBtn">Retake Practice Quiz</button>
        <button type="button" class="secondary" id="restartTimedBtn">⏱ Try Timed Mode</button>
      </div>

      <h4 style="margin:16px 0 8px;">Answer Review</h4>
      <div class="review-list">
        ${quizState.answers.map((item, idx) => `
          <div class="review-item">
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <strong>Q${idx + 1}. ${escapeHtml(item.question)}</strong>
              <span>${item.isCorrect ? "✅" : "❌"}</span>
            </div>
            <div style="color:var(--muted); font-size:12.5px;">
              Correct answer: <strong style="color:var(--navy);">${escapeHtml(item.options[item.correct])}</strong>
            </div>
            <div style="margin-top:4px;">${escapeHtml(item.explanation)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // Report Checklist & Summary Builder
  function renderChecklist() {
    const container = document.getElementById("reportChecklist");
    const badge = document.getElementById("checklistBadge");
    const fill = document.getElementById("checklistFill");
    if (!container) return;

    const doneCount = state.checklistDone.length;
    const total = REPORT_CHECKLIST_ITEMS.length;
    if (badge) badge.textContent = `${doneCount} / ${total} Done`;
    if (fill) fill.style.width = `${Math.round((doneCount / total) * 100)}%`;

    container.innerHTML = REPORT_CHECKLIST_ITEMS.map((item) => {
      const checked = state.checklistDone.includes(item.id);
      return `
        <label class="checklist-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-checklist-id="${item.id}" ${checked ? "checked" : ""}>
          <span>${escapeHtml(item.label)}</span>
        </label>
      `;
    }).join("");
  }

  function buildReportSummary() {
    const category = document.getElementById("repCategory").value;
    const amount = document.getElementById("repAmount").value.trim() || "Not specified";
    const dateTime = document.getElementById("repDateTime").value.trim() || "Not specified";
    const txnId = document.getElementById("repTxnId").value.trim() || "Not specified";
    const suspect = document.getElementById("repSuspect").value.trim() || "Not specified";
    const notes = document.getElementById("repNotes").value.trim() || "None provided";

    return [
      "=== CYBERCRIME INCIDENT SUMMARY (PERSONAL DRAFT) ===",
      `Generated: ${new Date().toLocaleString()}`,
      `Category: ${category}`,
      `Amount Involved (INR): ${amount}`,
      `Date & Time: ${dateTime}`,
      `Transaction / UTR ID: ${txnId}`,
      `Suspect Details (Phone/UPI/URL): ${suspect}`,
      "",
      "Sequence of Events & Evidence:",
      notes,
      "",
      "Official Reporting Channels (India):",
      "- Helpline: 1930 (Financial Cyber Fraud)",
      "- Portal: https://cybercrime.gov.in/"
    ].join("\n");
  }

  function showReportPreview() {
    const preview = document.getElementById("reportPreview");
    if (!preview) return "";
    const text = buildReportSummary();
    preview.hidden = false;
    preview.textContent = text;
    return text;
  }

  // Global Event Listeners
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const routeEl = e.target.closest("[data-route]");
      if (routeEl) {
        if (routeEl.dataset.route !== "analyzer") {
          stopQrCamera();
          stopBarcodeCamera();
        }
        navigateTo(routeEl.dataset.route);
        if (routeEl.dataset.openTab) {
          switchAnalyzerTab(routeEl.dataset.openTab);
        }
        return;
      }

      const toggleLessonBtn = e.target.closest("[data-toggle-lesson]");
      if (toggleLessonBtn) {
        const id = toggleLessonBtn.dataset.toggleLesson;
        expandedLessonId = expandedLessonId === id ? null : id;
        renderAwareness();
        return;
      }

      const completeLessonBtn = e.target.closest("[data-complete-lesson]");
      if (completeLessonBtn) {
        const id = completeLessonBtn.dataset.completeLesson;
        if (state.completedLessons.includes(id)) {
          state.completedLessons = state.completedLessons.filter((x) => x !== id);
          showToast("Lesson marked incomplete");
        } else {
          state.completedLessons.push(id);
          showToast("Lesson completed! Readiness updated");
        }
        saveState();
        renderReadiness();
        renderAwareness();
        return;
      }

      const filterBtn = e.target.closest("#awarenessFilters [data-filter]");
      if (filterBtn) {
        awarenessFilter = filterBtn.dataset.filter;
        document.querySelectorAll("#awarenessFilters .chip").forEach((c) => {
          c.classList.toggle("active", c === filterBtn);
        });
        renderAwareness();
        return;
      }

      const simItem = e.target.closest("[data-sim-id]");
      if (simItem) {
        activeSimId = simItem.dataset.simId;
        renderSimulator();
        return;
      }

      if (e.target.closest("#toggleClueBtn")) {
        simClueVisible[activeSimId] = !simClueVisible[activeSimId];
        renderSimulator();
        return;
      }

      const simChoice = e.target.closest("[data-sim-choice]");
      if (simChoice) {
        const idx = Number(simChoice.dataset.simChoice);
        simSelection[activeSimId] = idx;
        const scenario = SIMULATOR_SCENARIOS.find((s) => s.id === activeSimId);
        if (scenario && scenario.choices[idx]?.safe && !state.solvedSimulators.includes(activeSimId)) {
          state.solvedSimulators.push(activeSimId);
          saveState();
          renderReadiness();
          showToast("Scenario solved safely!");
        }
        renderSimulator();
        return;
      }

      if (e.target.closest("#retrySimBtn")) {
        delete simSelection[activeSimId];
        renderSimulator();
        return;
      }

      if (e.target.closest("#nextSimBtn")) {
        const idx = SIMULATOR_SCENARIOS.findIndex((s) => s.id === activeSimId);
        activeSimId = SIMULATOR_SCENARIOS[(idx + 1) % SIMULATOR_SCENARIOS.length].id;
        renderSimulator();
        return;
      }

      const analyzerTab = e.target.closest("[data-analyzer-tab]");
      if (analyzerTab) {
        switchAnalyzerTab(analyzerTab.dataset.analyzerTab);
        return;
      }

      const sampleQrBtn = e.target.closest(".sample-qr");
      if (sampleQrBtn) {
        renderSampleQr(
          sampleQrBtn.dataset.qrPayload,
          sampleQrBtn.dataset.sender,
          sampleQrBtn.dataset.action
        );
        return;
      }

      if (e.target.closest("#copyQrPayloadBtn")) {
        const text = document.getElementById("qrDecodedText")?.textContent || "";
        if (text) {
          navigator.clipboard?.writeText(text).catch(() => {});
          showToast("Decoded QR payload copied");
        }
        return;
      }

      const prefillReportBtn = e.target.closest("#sendQrToReportBtn");
      if (prefillReportBtn) {
        const suspectEl = document.getElementById("repSuspect");
        const notesEl = document.getElementById("repNotes");
        if (suspectEl) suspectEl.value = prefillReportBtn.dataset.suspect || "";
        if (notesEl && lastQrPayload) {
          notesEl.value = `Detected suspicious QR code payload:\n${lastQrPayload}`;
        }
        navigateTo("report");
        showToast("Prefilled fraud report with QR findings");
        return;
      }

      const sampleBcBtn = e.target.closest(".sample-barcode");
      if (sampleBcBtn) {
        renderSampleBarcode(
          sampleBcBtn.dataset.bcFormat,
          sampleBcBtn.dataset.bcPayload,
          sampleBcBtn.dataset.sender,
          sampleBcBtn.dataset.action
        );
        return;
      }

      if (e.target.closest("#copyBarcodePayloadBtn")) {
        const text = document.getElementById("barcodeDecodedText")?.textContent || "";
        if (text) {
          navigator.clipboard?.writeText(text).catch(() => {});
          showToast("Decoded barcode value copied");
        }
        return;
      }

      const prefillBcBtn = e.target.closest("#sendBarcodeToReportBtn");
      if (prefillBcBtn) {
        const suspectEl = document.getElementById("repSuspect");
        const notesEl = document.getElementById("repNotes");
        if (suspectEl) suspectEl.value = prefillBcBtn.dataset.suspect || "";
        if (notesEl && lastBarcodeData) {
          notesEl.value = `Detected suspicious ${lastBarcodeData.format} barcode:\n${lastBarcodeData.payload}`;
        }
        navigateTo("report");
        showToast("Prefilled fraud report with barcode findings");
        return;
      }

      const sampleUrlBtn = e.target.closest(".sample-url");
      if (sampleUrlBtn) {
        const input = document.getElementById("urlInput");
        input.value = sampleUrlBtn.dataset.url;
        analyzeUrl(input.value);
        return;
      }

      const sampleMsgBtn = e.target.closest(".sample-msg");
      if (sampleMsgBtn) {
        const input = document.getElementById("msgInput");
        input.value = sampleMsgBtn.dataset.msg;
        analyzeMessage(input.value);
        return;
      }

      if (e.target.closest("#startPracticeQuizBtn") || e.target.closest("#restartPracticeBtn")) {
        startQuiz(false);
        return;
      }
      if (e.target.closest("#startTimedQuizBtn") || e.target.closest("#restartTimedBtn")) {
        startQuiz(true);
        return;
      }

      const quizOpt = e.target.closest("[data-quiz-option]");
      if (quizOpt) {
        submitQuizAnswer(Number(quizOpt.dataset.quizOption));
        return;
      }

      if (e.target.closest("#nextQuizBtn")) {
        advanceQuiz();
      }
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);

    document.getElementById("nextTipBtn")?.addEventListener("click", () => {
      state.tipIndex = (state.tipIndex + 1) % DAILY_TIPS.length;
      saveState();
      renderDailyTip();
    });

    document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
      state = { ...DEFAULT_STATE, theme: state.theme, route: state.route };
      simSelection = {};
      simClueVisible = {};
      saveState();
      renderAll();
      showToast("Progress reset");
    });

    document.getElementById("awarenessSearch")?.addEventListener("input", (e) => {
      awarenessQuery = e.target.value;
      renderAwareness();
    });

    document.getElementById("analyzeUrlBtn")?.addEventListener("click", () => {
      analyzeUrl(document.getElementById("urlInput").value);
    });

    document.getElementById("urlInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        analyzeUrl(e.target.value);
      }
    });

    document.getElementById("analyzeMsgBtn")?.addEventListener("click", () => {
      analyzeMessage(document.getElementById("msgInput").value);
    });

    document.getElementById("clearMsgBtn")?.addEventListener("click", () => {
      document.getElementById("msgInput").value = "";
      document.getElementById("msgResultBox").hidden = true;
    });

    document.getElementById("clearHistoryBtn")?.addEventListener("click", () => {
      state.scanHistory = [];
      saveState();
      renderScanHistory();
      showToast("Scan history cleared");
    });

    function bindDropzone({ dropzoneId, uploadBtnId, fileInputId, onFile }) {
      const dz = document.getElementById(dropzoneId);
      const fi = document.getElementById(fileInputId);
      document.getElementById(uploadBtnId)?.addEventListener("click", () => fi?.click());
      dz?.addEventListener("click", () => fi?.click());
      dz?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fi?.click();
        }
      });
      dz?.addEventListener("dragover", (e) => {
        e.preventDefault();
        dz.classList.add("dragover");
      });
      dz?.addEventListener("dragleave", () => dz.classList.remove("dragover"));
      dz?.addEventListener("drop", (e) => {
        e.preventDefault();
        dz.classList.remove("dragover");
        const file = e.dataTransfer?.files?.[0];
        if (file) onFile(file);
      });
      fi?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (file) onFile(file);
        e.target.value = "";
      });
    }

    // QR & Barcode Scam Detector events
    bindDropzone({
      dropzoneId: "qrDropzone",
      uploadBtnId: "qrUploadBtn",
      fileInputId: "qrFileInput",
      onFile: loadQrImageFile
    });
    bindDropzone({
      dropzoneId: "barcodeDropzone",
      uploadBtnId: "barcodeUploadBtn",
      fileInputId: "barcodeFileInput",
      onFile: loadBarcodeImageFile
    });

    document.getElementById("qrCameraBtn")?.addEventListener("click", startQrCamera);
    document.getElementById("qrReevalBtn")?.addEventListener("click", () => {
      if (lastQrPayload) evaluateQrPayload(lastQrPayload, lastQrDims || undefined);
    });
    document.getElementById("qrSenderContext")?.addEventListener("change", () => {
      if (lastQrPayload) evaluateQrPayload(lastQrPayload, lastQrDims || undefined);
    });
    document.getElementById("qrActionContext")?.addEventListener("change", () => {
      if (lastQrPayload) evaluateQrPayload(lastQrPayload, lastQrDims || undefined);
    });

    document.getElementById("barcodeCameraBtn")?.addEventListener("click", startBarcodeCamera);
    document.getElementById("barcodeReevalBtn")?.addEventListener("click", () => {
      if (lastBarcodeData) evaluateBarcodePayload(lastBarcodeData.payload, lastBarcodeData.format, lastBarcodeData.dims);
    });
    document.getElementById("barcodeSenderContext")?.addEventListener("change", () => {
      if (lastBarcodeData) evaluateBarcodePayload(lastBarcodeData.payload, lastBarcodeData.format, lastBarcodeData.dims);
    });
    document.getElementById("barcodeActionContext")?.addEventListener("change", () => {
      if (lastBarcodeData) evaluateBarcodePayload(lastBarcodeData.payload, lastBarcodeData.format, lastBarcodeData.dims);
    });

    document.addEventListener("paste", (e) => {
      const qrPane = document.getElementById("analyzerQrPane");
      const bcPane = document.getElementById("analyzerBarcodePane");
      const qrActive = qrPane && !qrPane.hidden;
      const bcActive = bcPane && !bcPane.hidden;
      if (!qrActive && !bcActive) return;
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            if (bcActive) loadBarcodeImageFile(file);
            else loadQrImageFile(file);
          }
          break;
        }
      }
    });

    document.getElementById("reportChecklist")?.addEventListener("change", (e) => {
      const id = e.target.dataset.checklistId;
      if (!id) return;
      if (e.target.checked) {
        if (!state.checklistDone.includes(id)) state.checklistDone.push(id);
      } else {
        state.checklistDone = state.checklistDone.filter((x) => x !== id);
      }
      saveState();
      renderChecklist();
    });

    document.getElementById("reportForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      showReportPreview();
      showToast("Incident summary generated");
    });

    document.getElementById("copyReportBtn")?.addEventListener("click", async () => {
      const text = showReportPreview();
      try {
        await navigator.clipboard.writeText(text);
        showToast("Summary copied to clipboard");
      } catch {
        showToast("Summary generated below — select and copy");
      }
    });

    document.getElementById("downloadReportBtn")?.addEventListener("click", () => {
      const text = showReportPreview();
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cybersafe-incident-summary.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded summary (.txt)");
    });

    document.getElementById("clearReportBtn")?.addEventListener("click", () => {
      document.getElementById("reportForm").reset();
      document.getElementById("reportPreview").hidden = true;
      showToast("Form cleared");
    });

    window.addEventListener("hashchange", () => {
      const hashRoute = window.location.hash.replace("#", "");
      if (VALID_ROUTES.includes(hashRoute)) {
        navigateTo(hashRoute, false);
      }
    });
  }

  function renderAll() {
    applyTheme();
    renderReadiness();
    renderDailyTip();
    renderAwareness();
    renderSimulator();
    renderScanHistory();
    renderQuiz();
    renderChecklist();
  }

  // Initialize
  const initialHash = window.location.hash.replace("#", "");
  const initialRoute = VALID_ROUTES.includes(initialHash) ? initialHash : state.route;
  bindEvents();
  renderAll();
  navigateTo(initialRoute, true);
})();
