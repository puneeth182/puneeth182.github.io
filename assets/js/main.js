/* ==========================================================================
   N Puneeth — Portfolio Interactive Script
   ========================================================================== */

const PROJECTS = [
  {
    id: 'crop-disease-ai',
    title: 'AI Crop Disease Diagnosis System',
    category: 'deep-learning',
    categoryLabel: 'Deep Learning & CV',
    origin: 'Infosys Springboard',
    subtitle: 'PyTorch ResNet-18 web platform diagnosing 9 rice and pulse leaf conditions with SOLID architecture, chatbot assistance, and automated PDF reports.',
    highlights: ['9 Disease Classes', '80.3% Val Acc (75 Epochs)', 'SOLID + pytest'],
    stack: ['PyTorch', 'ResNet-18', 'Streamlit', 'SQLite', 'bcrypt', 'ReportLab', 'Botpress', 'pytest'],
    repoUrl: 'https://github.com/puneeth182/AI-Crop-Disease-Diagnosis',
    details: [
      'Trained a ResNet-18 Convolutional Neural Network across 75 epochs on 224x224 RGB leaf images, improving validation accuracy to 80.3% (83.7% train accuracy) and cutting validation loss from 2.070 to 0.557.',
      'Classifies 9 crop states: Ascochyta blight, Bacterial Leaf Blight, Brown Spot, Downy Mildew, Healthy Rice Leaf, Leafminer, Leaf Scald, Sheath Blight, and Powdery Mildew.',
      'Refactored using all 5 SOLID principles with DependencyContainer injection, Repository pattern over SQLite + bcrypt auth, composable upload validators, Botpress Crop AI Assistant, and ReportLab PDF diagnostics.'
    ]
  },
  {
    id: 'disease-outbreak-ml',
    title: 'Multi-Disease Outbreak Prediction System',
    category: 'ml-nlp',
    categoryLabel: 'ML & Healthcare',
    origin: 'AICTE-2025 Internship',
    subtitle: 'Preventive healthcare diagnostic suite predicting Diabetes, Heart Disease, and Parkinson’s Disease using SVM, Random Forest, and PCA.',
    highlights: ['3 Clinical Models', 'PCA + SVM / RF', 'Streamlit UI'],
    stack: ['Python', 'Scikit-learn', 'SVM', 'Random Forest', 'PCA', 'Streamlit', 'NumPy'],
    repoUrl: 'https://github.com/puneeth182/Disease_Outbreak_ML_Project',
    details: [
      'Built separate ML inference pipelines for Diabetes (8 physiological metrics), Heart Disease (13 clinical indicators reduced via PCA), and Parkinson’s Disease (22 biomedical voice measurements transformed with PCA).',
      'Integrated trained classifiers and serialized PCA transformers into a unified multi-page Streamlit diagnostic interface with real-time risk screening.',
      'Designed to assist early preventive healthcare screening with clean feature preprocessing and reproducible Jupyter training notebooks.'
    ]
  },
  {
    id: 'cuqa-intel-automation',
    title: 'CuQA Standard Cell Layout Automation & Runtime ML',
    category: 'automation-bi',
    categoryLabel: 'Automation & ML',
    origin: 'Intel Technology India',
    subtitle: 'Multiprocessing verification cockpit validating 22+ standard cell DRC/pin-access checks across N3E–N6 nodes with Neural Network runtime forecasting.',
    highlights: ['22+ QA Checks', 'N3E / N3 / N5 / N6', 'NN Runtime Predictor'],
    stack: ['Python', 'Multiprocessing', 'CalibreDRV', 'Cadence Virtuoso', 'Scikit-learn / NN', 'Excel QA'],
    repoUrl: 'https://github.com/puneeth182/Major-Project',
    details: [
      'Replaced single-flow NetBatch bottlenecks (previously taking 1–1.5 days across multiple machines) with a Python multiprocessing + multithreading CalibreDRV execution engine supporting Library and DP parallel flows.',
      'Authored standalone verification modules including pac_m0, pac_m1 (M0/M1 router pin accessibility), pgt (power/ground track checks), check_vt (VT layer rules), and qa checks (MJ_Prop, M2_Pin, QA1, label extraction).',
      'Generated automated multi-sheet Excel QA dashboards (PASS/FAIL/ABORTED/NA) and trained a Neural Network runtime prediction model using check count, check type, cell count, CPU cores, and memory.'
    ]
  },
  {
    id: 'amazon-sentiment-nlp',
    title: 'Amazon Review Sentiment Analysis',
    category: 'ml-nlp',
    categoryLabel: 'NLP & ML',
    origin: 'M.Tech Dissertation',
    subtitle: 'NLP and machine learning pipeline classifying e-commerce customer reviews into positive/negative sentiment for product insights.',
    highlights: ['M.Tech Dissertation', 'NLP Classification', 'Product Insights'],
    stack: ['Python', 'NLP', 'Transformers', 'Feature Engineering', 'EDA', 'Scikit-learn'],
    repoUrl: null,
    details: [
      'Developed as my M.Tech Data Science dissertation (CGPA 9.13) to automatically classify large volumes of Amazon customer reviews into positive and negative polarity.',
      'Applied text preprocessing, tokenization, feature extraction, and supervised ML evaluation to isolate key drivers of customer satisfaction and product dissatisfaction.',
      'Translated classification outputs into structured customer feedback analytics supporting product recommendation and quality prioritization.'
    ]
  },
  {
    id: 'airline-power-bi',
    title: 'Indian Airline Ticket Price & Route Analytics',
    category: 'automation-bi',
    categoryLabel: 'Business Analytics',
    origin: 'Microsoft Elevate',
    subtitle: 'Interactive Power BI dashboard uncovering fare variations across Economy Class, Business Class, and Indian carrier routes.',
    highlights: ['Power BI (.pbix)', 'Economy & Business', 'Pricing Insights'],
    stack: ['Power BI', 'Data Modeling', 'EDA', 'CSV Datasets', 'Business Analytics'],
    repoUrl: 'https://github.com/puneeth182/Microsoft-Elevate-Power-BI',
    details: [
      'Consolidated Economy Class, Business Class, and Indian Airlines flight datasets into an interactive Power BI analytical workbook.',
      'Analyzed ticket price distributions across airlines, cabin classes, departure windows, and route dynamics to support data-driven fare comparisons.'
    ]
  },
  {
    id: 'sales-estimation',
    title: 'Sales Estimation System with Tkinter GUI',
    category: 'ml-nlp',
    categoryLabel: 'ML & Forecasting',
    origin: 'B.Tech Project',
    subtitle: 'Multiple Linear Regression & gradient descent sales predictor paired with an interactive desktop GUI for marketing spend optimization.',
    highlights: ['Multiple Linear Regression', 'Gradient Descent', 'Tkinter GUI'],
    stack: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Tkinter'],
    repoUrl: 'https://github.com/puneeth182/projects2817',
    details: [
      'Implemented both custom gradient descent optimization and Scikit-learn Multiple Linear Regression on advertising spend across TV, Social Media, and Newspaper channels.',
      'Built an interactive Tkinter desktop GUI enabling marketing teams to adjust channel budgets via sliders and immediately inspect forecasted revenue.'
    ]
  },
  {
    id: 'online-resume-generator',
    title: 'Online Resume Generator',
    category: 'automation-bi',
    categoryLabel: 'Web Application',
    origin: 'B.Tech Project',
    subtitle: 'Intuitive web application enabling users to build formatted professional resumes across multiple templates with instant downloads.',
    highlights: ['Multi-Template UI', 'Instant Download', 'User-Friendly Flow'],
    stack: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'Document Export'],
    repoUrl: null,
    details: [
      'Designed a clean, guided web interface allowing students and job seekers to structure education, experience, and skills without manual formatting friction.',
      'Provided selectable layout templates and downloadable document export for rapid resume generation.'
    ]
  },
  {
    id: 'ml-handwritten-notes',
    title: 'Handwritten Machine Learning Study Notes',
    category: 'deep-learning',
    categoryLabel: 'Knowledge Base',
    origin: 'Open Source Notes',
    subtitle: 'Curated 14-part handwritten visual reference repository covering core supervised, unsupervised, and ensemble ML algorithms.',
    highlights: ['14 Illustrated PDFs', 'Math & Intuition', 'Open Repository'],
    stack: ['Linear Regression', 'Regularization', 'SVM', 'ROC Curve', 'Ensembles', 'Boosting', 'K-Means'],
    repoUrl: 'https://github.com/puneeth182/Machine-Learning-HandWritten-Notes',
    details: [
      'Compiled 14 structured handwritten reference guides spanning Linear Regression, Regularization, Logistic Regression, SVM (Parts 1 & 2), ROC Curves, Decision Trees, Ensemble Techniques, Boosting, K-Means, and Naive Bayes.',
      'Organized as an accessible open-source study companion emphasizing mathematical derivations and geometric intuition.'
    ]
  }
];

(function () {
  'use strict';

  // Enable progressive reveal animations safely
  document.documentElement.classList.add('js-reveal');

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('footer-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme Toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('np-theme', next);
      } catch (e) {}
    });
  }

  // Mobile Menu Drawer
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Copy email buttons
  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  });

  // Print / Save PDF button
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // Render Projects
  const grid = document.getElementById('projects-grid');
  function renderProjects(filter = 'all') {
    if (!grid) return;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card" data-category="${p.category}">
        <div class="project-card-top">
          <span class="mono-label">${p.categoryLabel}</span>
          <span class="project-origin">${p.origin}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.subtitle}</p>
        <div class="project-highlights">
          ${p.highlights.map((h) => `<span class="highlight-badge">${h}</span>`).join('')}
        </div>
        <div class="tag-row">
          ${p.stack.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <button type="button" class="project-btn" data-project-id="${p.id}">Technical Deep Dive &rarr;</button>
          ${
            p.repoUrl
              ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="repo-link">GitHub &nearr;</a>`
              : `<span class="project-origin">Academic / Resume</span>`
          }
        </div>
      </article>
    `
      )
      .join('');
  }

  renderProjects('all');

  // Filter Tabs
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.getAttribute('data-filter') || 'all');
    });
  });

  // Modal Logic
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalDetails = document.getElementById('modal-details');
  const modalStack = document.getElementById('modal-stack');
  const modalActions = document.getElementById('modal-actions');

  let lastFocused = null;

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p || !modal) return;
    lastFocused = document.activeElement;

    modalCategory.textContent = `${p.categoryLabel} // ${p.origin}`;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.subtitle;
    modalMetrics.innerHTML = p.highlights.map((h) => `<span class="highlight-badge">${h}</span>`).join('');
    modalDetails.innerHTML = `<ul>${p.details.map((d) => `<li>${d}</li>`).join('')}</ul>`;
    modalStack.innerHTML = p.stack.map((t) => `<span class="tag">${t}</span>`).join('');
    modalActions.innerHTML = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Repository on GitHub &nearr;</a>`
      : `<a href="#contact" class="btn btn-secondary" id="modal-contact-jump">Request Details via Email</a>`;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();

    const jumpBtn = document.getElementById('modal-contact-jump');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-project-id]');
      if (btn) {
        openProjectModal(btn.getAttribute('data-project-id'));
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  // Scroll Spy + Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const navItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const spyObs = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          navItems.forEach((a) => a.classList.remove('active'));
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navItems.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spyObs.observe(sec));
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 160) {
          navItems.forEach((a) => a.classList.remove('active'));
        }
      },
      { passive: true }
    );
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Real ResNet-18 75-Epoch Training Chart (loaded from assets/data/training_history.json)
  const svgChart = document.getElementById('hero-training-chart');
  const readout = document.getElementById('chart-readout');
  const chartTabs = document.querySelectorAll('.chart-tab');
  let historyData = null;
  let activeMetric = 'acc';

  function renderTrainingChart(metric) {
    if (!svgChart || !historyData) return;
    const trainArr = metric === 'acc' ? historyData.train_acc : historyData.train_loss;
    const valArr = metric === 'acc' ? historyData.val_acc : historyData.val_loss;
    const n = trainArr.length;

    const W = 420;
    const H = 175;
    const padL = 36;
    const padR = 14;
    const padT = 14;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minVal = metric === 'acc' ? 0 : 0;
    const maxVal = metric === 'acc' ? 1.0 : Math.max(...trainArr, ...valArr) * 1.08;

    const xOf = (i) => padL + (i / (n - 1)) * plotW;
    const yOf = (v) => padT + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;

    const toPath = (arr) =>
      arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

    const gridTicks = metric === 'acc' ? [0.25, 0.5, 0.75, 1.0] : [0.5, 1.0, 1.5, 2.0];

    const gridLines = gridTicks
      .map((tick) => {
        const y = yOf(tick).toFixed(1);
        const label = metric === 'acc' ? `${Math.round(tick * 100)}%` : tick.toFixed(1);
        return `
          <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3" />
          <text x="${padL - 6}" y="${Number(y) + 3}" text-anchor="end" font-size="9" fill="currentColor" fill-opacity="0.55" font-family="JetBrains Mono, monospace">${label}</text>
        `;
      })
      .join('');

    const epochTicks = [1, 25, 50, 75]
      .map((ep) => {
        const x = xOf(ep - 1).toFixed(1);
        return `<text x="${x}" y="${H - 7}" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.55" font-family="JetBrains Mono, monospace">E${ep}</text>`;
      })
      .join('');

    svgChart.innerHTML = `
      <defs>
        <linearGradient id="trainFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      ${epochTicks}
      <path d="${toPath(trainArr)} L${xOf(n - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${padL},${(padT + plotH).toFixed(1)} Z" fill="url(#trainFill)" />
      <path d="${toPath(trainArr)}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" />
      <path d="${toPath(valArr)}" fill="none" stroke="var(--accent-2)" stroke-width="2.2" stroke-linecap="round" />
      <line id="chart-cursor" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0" />
      <circle id="dot-train-hover" r="4" fill="var(--accent)" opacity="0" />
      <circle id="dot-val-hover" r="4" fill="var(--accent-2)" opacity="0" />
      <rect id="chart-hitarea" x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor:crosshair" />
    `;

    const hitarea = document.getElementById('chart-hitarea');
    const cursor = document.getElementById('chart-cursor');
    const dotT = document.getElementById('dot-train-hover');
    const dotV = document.getElementById('dot-val-hover');

    if (hitarea && cursor && dotT && dotV) {
      hitarea.addEventListener('mousemove', (evt) => {
        const rect = svgChart.getBoundingClientRect();
        const svgX = ((evt.clientX - rect.left) / rect.width) * W;
        const ratio = Math.max(0, Math.min(1, (svgX - padL) / plotW));
        const idx = Math.round(ratio * (n - 1));
        const cx = xOf(idx).toFixed(1);
        const cyT = yOf(trainArr[idx]).toFixed(1);
        const cyV = yOf(valArr[idx]).toFixed(1);

        cursor.setAttribute('x1', cx);
        cursor.setAttribute('x2', cx);
        cursor.setAttribute('opacity', '0.75');

        dotT.setAttribute('cx', cx);
        dotT.setAttribute('cy', cyT);
        dotT.setAttribute('opacity', '1');

        dotV.setAttribute('cx', cx);
        dotV.setAttribute('cy', cyV);
        dotV.setAttribute('opacity', '1');

        if (readout) {
          const fmt = (v) => (metric === 'acc' ? `${(v * 100).toFixed(1)}%` : v.toFixed(3));
          readout.textContent = `Epoch ${idx + 1}: Train ${fmt(trainArr[idx])} | Val ${fmt(valArr[idx])}`;
        }
      });

      hitarea.addEventListener('mouseleave', () => {
        cursor.setAttribute('opacity', '0');
        dotT.setAttribute('opacity', '0');
        dotV.setAttribute('opacity', '0');
        if (readout) readout.textContent = 'Hover curve to inspect epoch';
      });
    }
  }

  chartTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      chartTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeMetric = tab.getAttribute('data-metric') || 'acc';
      renderTrainingChart(activeMetric);
    });
  });

  fetch('assets/data/training_history.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.train_acc) && data.train_acc.length > 0) {
        historyData = data;
        renderTrainingChart(activeMetric);
      }
    })
    .catch(() => {
      if (readout) readout.textContent = '75-Epoch PyTorch ResNet-18 Summary';
    });
})();
