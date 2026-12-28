/**
 * Abid Ali - Software QA Engineer Portfolio
 * High-Performance Interactive Logic & Dynamic Components
 */

// 1. Data Arrays
const expertiseData = [
  {
    category: 'core',
    icon: 'fa-clipboard-check',
    title: 'Manual & Functional Testing',
    desc: 'End-to-end manual validation of software features against business logic, user stories, acceptance criteria, and edge-case behaviors.',
    tags: ['Test Cases', 'Boundary Value', 'Equivalence Partitioning', 'Positive/Negative Paths']
  },
  {
    category: 'ecommerce',
    icon: 'fa-cart-shopping',
    title: 'Ecommerce & POS Workflow Testing',
    desc: 'Testing online ordering journeys through POS order management, including carts, checkout, payments, discounts, inventory, and back-office workflows.',
    tags: ['Online Ordering', 'Cart & Checkout', 'Payments & Discounts', 'Inventory']
  },
  {
    category: 'core',
    icon: 'fa-arrows-rotate',
    title: 'Regression & Smoke Testing',
    desc: 'Systematic regression suites ensuring new code deployments and hotfixes never break existing stable workflows or critical business functions.',
    tags: ['Smoke Runs', 'Sanity Checks', 'Release Sign-Off', 'Impact Analysis']
  },
  {
    category: 'pos',
    icon: 'fa-cash-register',
    title: 'POS Workflow Testing',
    desc: 'Manual QA across restaurant and retail POS systems, covering ordering, checkout, payments, discounts, inventory, and order handling.',
    tags: ['Online Ordering', 'Checkout & Payments', 'Inventory', 'Order Lifecycle']
  },
  {
    category: 'api',
    icon: 'fa-network-wired',
    title: 'API Testing & Debugging',
    desc: 'API testing with Postman, including request and response checks, status code validation, and debugging support.',
    tags: ['Postman', 'Request & Response', 'Status Codes', 'DevTools']
  },
  {
    category: 'api',
    icon: 'fa-gauge-high',
    title: 'Basic Load Testing',
    desc: 'Basic load testing with JMeter and browser network analysis using Chrome DevTools.',
    tags: ['JMeter', 'Basic Load Testing', 'Network Analysis']
  },
  {
    category: 'api',
    icon: 'fa-database',
    title: 'SQL & Backend Data Context',
    desc: 'Use SQL and SQL Server knowledge from backend development to understand application data and support defect investigation.',
    tags: ['SQL', 'SQL Server', 'Backend Context', 'Defect Investigation']
  },
  {
    category: 'platform',
    icon: 'fa-laptop-code',
    title: 'Cross-Platform Validation',
    desc: 'Comprehensive multi-environment testing covering Electron desktop (Windows/macOS), native mobile (iOS/Android), and web platforms.',
    tags: ['Windows & macOS', 'iOS & Android', 'Electron Apps', 'Responsive Testing']
  },
  {
    category: 'platform',
    icon: 'fa-globe',
    title: 'Cross-Browser Compatibility',
    desc: 'Check web applications across browsers and operating systems, using Chrome DevTools to investigate functional and rendering issues.',
    tags: ['Cross-Browser', 'Cross-OS', 'Chrome DevTools', 'Web Applications']
  },
  {
    category: 'process',
    icon: 'fa-bug-slash',
    title: 'Defect Hunting & Triage',
    desc: 'Log, prioritize, and track defects in Redmine and Jira, then work with developers to reproduce, triage, and resolve issues.',
    tags: ['Redmine', 'Jira', 'Root-Cause Analysis', 'Developer Collaboration']
  },
  {
    category: 'process',
    icon: 'fa-file-shield',
    title: 'Test Case Design & Strategy',
    desc: 'Design and execute test cases with requirement analysis, using SDLC/STLC and Agile/Scrum practices.',
    tags: ['Test Case Design', 'Requirement Analysis', 'SDLC/STLC', 'Agile/Scrum']
  },
  {
    category: 'core',
    icon: 'fa-magnifying-glass-chart',
    title: 'Exploratory & UAT Testing',
    desc: 'Unscripted intuitive user-journey exploration to catch unanticipated defects, UX friction points, and edge-case workflow anomalies.',
    tags: ['User Journeys', 'UX Friction', 'Ad-hoc Testing', 'User Acceptance']
  },
  {
    category: 'platform',
    icon: 'fa-mobile-screen-button',
    title: 'Mobile App Testing',
    desc: 'Validate native mobile app workflows on Android and iOS as part of cross-platform testing.',
    tags: ['Android', 'iOS', 'Native Mobile Apps', 'Cross-Platform']
  },
  {
    category: 'core',
    icon: 'fa-code-compare',
    title: 'Developer Mindset QA',
    desc: 'Apply ASP.NET Core development experience to understand application behavior, investigate defects, and collaborate with developers.',
    tags: ['C# / ASP.NET Core', 'Backend Features', 'Root-Cause Analysis', 'Developer Collaboration']
  }
];

const toolsData = [
  { icon: 'fa-paper-plane', name: 'Postman', cat: 'API Testing', desc: 'Request and response checks, status code validation, and API testing' },
  { icon: 'fa-ticket', name: 'Jira', cat: 'Defect Tracking', desc: 'Defect logging, prioritization, and issue tracking' },
  { icon: 'fa-ticket', name: 'Redmine', cat: 'Defect Tracking', desc: 'Defect logging, prioritization, and issue tracking' },
  { icon: 'fa-chrome', name: 'Chrome DevTools', cat: 'Inspection', desc: 'Network analysis, browser inspection, and responsive checks' },
  { icon: 'fa-code', name: 'VS Code Debugger', cat: 'Code Analysis', desc: 'Debug application behavior and help isolate root causes' },
  { icon: 'fa-gauge-high', name: 'JMeter', cat: 'Basic Load Testing', desc: 'Basic load testing and response observation' },
  { icon: 'fa-file-excel', name: 'MS Excel', cat: 'Documentation & Reporting', desc: 'QA notes, test records, and reporting' },
  { icon: 'fa-file-word', name: 'MS Word', cat: 'Documentation & Reporting', desc: 'QA documentation and reporting' },
  { icon: 'fa-database', name: 'SQL / Databases', cat: 'Data Verification', desc: 'SQL and SQL Server knowledge from backend development' },
  { icon: 'fa-cubes', name: 'C# / ASP.NET Core', cat: 'Development', desc: 'Backend architecture, MVC structure, OOP fundamentals' },
  { icon: 'fa-code-branch', name: 'Git & GitHub', cat: 'Version Control', desc: 'Branching, PR reviews, release tracking, commit history' },
  { icon: 'fa-wand-magic-sparkles', name: 'AI-Augmented QA', cat: 'Modern Tools', desc: 'Cursor, Claude, and Codex for test scripting, debugging, and QA documentation' },
  { icon: 'fa-code', name: 'React / TypeScript', cat: 'Web Development', desc: 'React, TypeScript, Vite, Tailwind CSS, Zustand, and Zod' },
  { icon: 'fa-laptop-code', name: 'Web Technologies', cat: 'Development', desc: 'JavaScript, C++, SQL, HTML/CSS, SQL Server, MVC, Bootstrap, and jQuery' }
];

const toolGroupsData = [
  {
    label: 'Testing & Inspection',
    icon: 'fa-magnifying-glass-chart',
    description: 'API checks, browser debugging, and basic load testing.',
    tools: ['Postman', 'Chrome DevTools', 'VS Code Debugger', 'JMeter']
  },
  {
    label: 'Defect Tracking',
    icon: 'fa-bug',
    description: 'Log, prioritize, and follow defects through their lifecycle.',
    tools: ['Jira', 'Redmine']
  },
  {
    label: 'Documentation & Data',
    icon: 'fa-clipboard-list',
    description: 'Keep QA records clear and verify application data.',
    tools: ['MS Excel', 'MS Word', 'SQL / Databases']
  },
  {
    label: 'Development & Workflow',
    icon: 'fa-code',
    description: 'Web and backend technologies, source control, and AI-assisted QA.',
    tools: ['C# / ASP.NET Core', 'Git & GitHub', 'AI-Augmented QA', 'React / TypeScript', 'Web Technologies']
  }
];

const posModulesData = [
  { icon: 'fa-globe', title: 'Online Ordering & Cart', desc: 'Validate customer-facing ordering journeys, customer accounts, cart behavior, and the handoff into POS order management.' },
  { icon: 'fa-credit-card', title: 'Checkout & Payments', desc: 'Test checkout steps and payment behavior as part of complete ecommerce and POS order flows.' },
  { icon: 'fa-tags', title: 'Promotions & Discounts', desc: 'Check promo codes and discounts through cart, checkout, and order handling workflows.' },
  { icon: 'fa-arrows-rotate', title: 'Order Lifecycle', desc: 'Follow an order from online placement through POS management and subsequent handling.' },
  { icon: 'fa-boxes-stacked', title: 'Inventory', desc: 'Validate inventory-related behavior alongside ordering and POS workflows.' },
  { icon: 'fa-cash-register', title: 'Restaurant & Retail POS', desc: 'Perform end-to-end manual QA on live international POS systems for restaurant and retail use.' },
  { icon: 'fa-gear', title: 'Admin & Back Office', desc: 'Test administration and back-office management flows connected to ecommerce and POS operations.' },
  { icon: 'fa-user', title: 'Customer Accounts', desc: 'Include customer account journeys in end-to-end ecommerce testing.' }
];

const processStepsData = [
  {
    num: '01',
    icon: 'fa-magnifying-glass',
    title: 'Understand & Analyze',
    desc: 'Deeply analyze user stories, business logic, system architecture, and acceptance criteria to map all test boundaries.',
    deliv: 'Requirements Coverage & Risk Map'
  },
  {
    num: '02',
    icon: 'fa-compass',
    title: 'Plan & Prioritize',
    desc: 'Establish scope, critical path scenarios, platform matrix (Windows, Mac, iOS, Android), and test execution priority.',
    deliv: 'Test Strategy & Schedule'
  },
  {
    num: '03',
    icon: 'fa-file-circle-check',
    title: 'Design & Prepare Data',
    desc: 'Draft structured test cases with preconditions, actionable test steps, validation points, and reliable test dataset setup.',
    deliv: 'Standardized Test Cases'
  },
  {
    num: '04',
    icon: 'fa-play',
    title: 'Execute & Validate',
    desc: 'Run manual, functional, regression, and exploratory checks across POS, desktop, mobile, and web applications.',
    deliv: 'Execution Logs & Test Matrix'
  },
  {
    num: '05',
    icon: 'fa-bug',
    title: 'Report & Triage',
    desc: 'Document reproducible defect tickets with step-by-step videos, screenshots, network payloads, severity tags, and error logs.',
    deliv: 'Actionable Bug Tickets'
  },
  {
    num: '06',
    icon: 'fa-shield-halved',
    title: 'Verify & Sign-Off',
    desc: 'Retest resolved defects, execute targeted regression cycles to prevent regression bugs, and provide final QA release approval.',
    deliv: 'Release Quality Sign-Off'
  }
];

const experienceData = [
  {
    role: 'Software Test Engineer (QA)',
    company: 'Arkhitech',
    location: 'Lahore, Pakistan',
    duration: 'Sep 2025 - Present',
    summary: 'End-to-end manual QA across live international restaurant and retail POS systems (Electron desktop and native mobile apps), a team-management web application, and a restaurant drink-pairing recommendation engine.',
    highlights: [
      'Test ecommerce flows from customer-facing online ordering websites through POS order management, including cart, checkout, payments, discounts, inventory, and order handling.',
      'Run functional, regression, smoke, sanity, exploratory, UAT, and end-to-end testing across Windows, macOS, Android, and iOS.',
      'Test APIs with Postman and use Chrome DevTools and the VS Code debugger to isolate root causes.',
      'Log, prioritize, and track defects in Redmine and Jira; work with developers to reproduce, triage, and resolve issues, helping reduce turnaround on critical bugs.',
      'Perform cross-browser and cross-OS compatibility testing.',
      'Use Cursor, Claude, and Codex to support QA scripting, debugging, and documentation.'
    ],
    types: ['Functional', 'Regression', 'Smoke', 'Sanity', 'Exploratory', 'UAT', 'E2E', 'Cross-Platform'],
    tools: ['Postman', 'Redmine', 'Jira', 'Chrome DevTools', 'VS Code Debugger', 'Cursor', 'Claude', 'Codex']
  },
  {
    role: 'Software Engineer - ASP.NET Core Developer',
    company: 'SirizApps',
    location: 'Lahore, Pakistan',
    duration: 'Jan 2024 - Jul 2025',
    summary: 'Developed and maintained web applications using ASP.NET Core, MVC, and SQL Server.',
    highlights: [
      'Built and debugged backend features, strengthening root-cause analysis during testing.',
      'Followed structured development and code review practices to support application reliability and quality.'
    ],
    types: ['ASP.NET Core', 'MVC', 'Backend Development', 'SQL Server', 'Code Review'],
    tools: ['C#', 'ASP.NET Core', 'MVC', 'SQL Server']
  },
  {
    role: 'Web Developer',
    company: 'Perfect Solution',
    location: 'Islamabad, Pakistan',
    duration: 'Jun 2023 - Dec 2023',
    summary: 'Developed full-stack web features and tested new functionality before release.',
    highlights: [
      'Built web features using C#, JavaScript, HTML, and Bootstrap.',
      'Tested and validated functionality before release, gaining early experience with QA workflows.'
    ],
    types: ['Web Development', 'Functional Testing', 'C#', 'JavaScript', 'Bootstrap'],
    tools: ['C#', 'JavaScript', 'HTML', 'Bootstrap']
  }
];

const projectCardsData = [
  {
    id: 'moss',
    name: 'MOSS',
    featured: true,
    categories: ['Web Apps', 'Development'],
    role: 'Developer and manual test-suite author',
    platforms: ['Web'],
    testingTypes: ['99-case manual test suite', 'Cart & promo rules', 'Checkout validation', 'Admin workflows', 'Cross-browser', 'Accessibility', 'Performance'],
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Zod', 'React Hook Form'],
    preview: { platforms: 'Web', testing: '99-case manual suite', tools: 'React / TypeScript / Vite' },
    description: 'Built an ecommerce web app with a customer storefront and admin console. The storefront supports product discovery, cart and promo codes, simulated checkout, order tracking, wishlists, and customer accounts.',
    detailSections: [
      {
        title: 'Customer storefront',
        description: 'Product catalog with search, filtering, and sorting; product details; cart and promo codes; delivery options with simulated payments; order tracking; wishlist; and customer accounts.'
      },
      {
        title: 'Admin console',
        description: 'Manage products, categories, orders, inventory, discounts, review moderation, and store settings.'
      },
      {
        title: 'QA coverage',
        description: 'A 99-case manual suite covering cart and promotion rules, checkout validation, and admin workflows, plus cross-browser, accessibility, and performance checks.'
      },
      {
        title: 'Architecture',
        description: 'Includes a service layer designed to be Magento 2-ready.'
      }
    ],
    links: [
      { label: 'Live site', href: 'https://buyfrommoss.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Abid4438/E-comm-Website' }
    ]
  },
  {
    id: 'foodnerd',
    name: 'Foodnerd',
    categories: ['POS Systems', 'Desktop & Mobile'],
    role: 'Software Test Engineer (QA)',
    platforms: ['Electron desktop (Windows/macOS)', 'Android', 'iOS', 'Web'],
    testingTypes: ['Functional', 'Regression', 'Smoke', 'Sanity', 'Exploratory', 'UAT', 'End-to-End', 'Cross-platform / Cross-browser'],
    tools: ['Postman', 'Redmine', 'Chrome DevTools', 'VS Code Debugger'],
    preview: { platforms: 'Desktop / Mobile / Web', testing: 'Functional / Regression / UAT', tools: 'Postman / Redmine / DevTools' },
    description: 'Manual QA of a point-of-sale system across ordering, checkout, payments, inventory, and order management.',
    detailSections: [
      {
        title: 'POS workflows',
        description: 'Validated end-to-end ordering, checkout and payment flows, inventory updates, and order management, including thermal printing and offline sync.'
      },
      {
        title: 'Platforms',
        description: 'Electron desktop on Windows and macOS, Android, iOS, and web.'
      },
      {
        title: 'QA coverage',
        description: 'Functional, regression, smoke, sanity, exploratory, UAT, end-to-end, cross-platform, and cross-browser testing.'
      }
    ],
    links: []
  },
  {
    id: 'howmuch',
    name: 'Howmuch',
    categories: ['POS Systems', 'Desktop & Mobile'],
    role: 'Software Test Engineer (QA)',
    platforms: ['Electron desktop (Windows/macOS)', 'Android', 'iOS', 'Web'],
    testingTypes: ['Functional', 'Regression', 'Smoke', 'Sanity', 'Exploratory', 'UAT', 'End-to-End', 'Cross-platform / Cross-browser'],
    tools: ['Postman', 'Redmine', 'Chrome DevTools', 'VS Code Debugger'],
    preview: { platforms: 'Desktop / Mobile / Web', testing: 'Functional / Regression / UAT', tools: 'Postman / Redmine / DevTools' },
    description: 'Manual QA of a point-of-sale system across ordering, checkout, payments, inventory, and order management.',
    detailSections: [
      {
        title: 'POS workflows',
        description: 'Validated end-to-end ordering, checkout and payment flows, inventory updates, and order management, including thermal printing and offline sync.'
      },
      {
        title: 'Platforms',
        description: 'Electron desktop on Windows and macOS, Android, iOS, and web.'
      },
      {
        title: 'QA coverage',
        description: 'Functional, regression, smoke, sanity, exploratory, UAT, end-to-end, cross-platform, and cross-browser testing.'
      }
    ],
    links: []
  },
  {
    id: 'fruitfull',
    name: 'Fruitfull',
    categories: ['Web Apps'],
    role: 'Software Test Engineer (QA)',
    platforms: ['Web'],
    testingTypes: ['Functional', 'Regression', 'Smoke', 'Sanity', 'Exploratory', 'UAT', 'End-to-End', 'Cross-platform / Cross-browser'],
    tools: ['Postman', 'Redmine', 'Chrome DevTools', 'VS Code Debugger'],
    preview: { platforms: 'Web', testing: 'Functional / Regression / UAT', tools: 'Postman / Redmine / DevTools' },
    description: 'Manual QA of a team-management web application, validating new features and cross-browser behaviour.',
    detailSections: [
      {
        title: 'Product scope',
        description: 'Validated new features and key workflows in a team-management web application.'
      },
      {
        title: 'QA coverage',
        description: 'Functional, regression, smoke, sanity, exploratory, UAT, end-to-end, and cross-browser checks.'
      },
      {
        title: 'Tools',
        description: 'Postman, Redmine, Chrome DevTools, and VS Code Debugger.'
      }
    ],
    links: []
  }
];

const bugTicketsData = [
  {
    id: 'BUG-104',
    title: 'POS Offline Split-Payment Calculation & Sync Discrepancy',
    severity: 'critical',
    severityLabel: 'Critical',
    env: 'Electron Desktop POS v2.4 / Windows 11',
    actual: 'When splitting payment 50/50 between Cash and Card while offline, the sync queue failed to reconcile total amount on reconnect, leading to a balance mismatch in the EOD register.',
    expected: 'Split payment transactions created offline must accurately store both split segments and reconcile correctly upon internet reconnection.',
    steps: '1. Launch POS in Offline Mode.\n2. Create an order with 3 items totaling $100.\n3. Select Split Payment: $50 Cash, $50 Card.\n4. Complete order and re-enable network connection.\n5. Check EOD shift summary report.',
    rootCause: 'JSON transaction payload was overwriting split payment sub-objects when queuing offline storage in IndexedDB.'
  },
  {
    id: 'BUG-102',
    title: 'Thermal Receipt Print Queue Hanging on Special / UTF-8 Characters',
    severity: 'high',
    severityLabel: 'High',
    env: 'EPSON TM-T88VI / USB Thermal Printer',
    actual: 'Receipt printing hung indefinitely when customer names contained non-ASCII characters or emojis, locking subsequent print jobs.',
    expected: 'Printer driver module should sanitize or correctly encode UTF-8 bytes to ESC/POS format without freezing the queue.',
    steps: '1. Place order with special character notes: "Table 5 — Spécial".\n2. Trigger Print Receipt command.\n3. Observe printer status in task manager.',
    rootCause: 'Raw socket byte stream was not handling multi-byte UTF-8 string encoding offsets properly.'
  },
  {
    id: 'BUG-098',
    title: 'API Auth Token Expiration Resulting in Silent Cart Reset',
    severity: 'medium',
    severityLabel: 'Medium',
    env: 'Web Application / Chrome & Safari',
    actual: 'When JWT access token expired during checkout form completion, submitting the form redirected to login and wiped user form state without warning.',
    expected: 'Silent refresh token should seamlessly renew session in background or preserve user draft cart state upon re-login.',
    steps: '1. Add items to cart and wait 15 minutes for token expiry.\n2. Click "Proceed to Checkout".\n3. Observe auth interceptor behavior.',
    rootCause: 'Axios response interceptor lacked automatic 401 refresh token retry logic.'
  }
];

const skillsData = [
  { name: 'Manual & Functional Testing', pct: 95 },
  { name: 'Ecommerce & POS Workflows', pct: 95 },
  { name: 'Regression, Smoke & Sanity Testing', pct: 92 },
  { name: 'Test Case Design & Defect Tracking', pct: 92 },
  { name: 'Cross-Platform & Cross-Browser Testing', pct: 90 },
  { name: 'API Testing with Postman', pct: 85 },
  { name: 'JMeter (Basic Load Testing)', pct: 70 },
  { name: 'ASP.NET Core, C# & SQL Server', pct: 75 }
];

const whyPointsData = [
  {
    icon: 'fa-magnifying-glass-chart',
    title: 'Careful Defect Analysis',
    desc: 'I investigate application behavior, record clear reproduction details, and use developer tools to help isolate root causes.'
  },
  {
    icon: 'fa-code',
    title: 'Developer Background',
    desc: 'My ASP.NET Core and C# experience helps me understand backend features and collaborate with development teams.'
  },
  {
    icon: 'fa-cash-register',
    title: 'End-to-End POS Experience',
    desc: 'I test restaurant and retail POS systems across online ordering, checkout, payments, inventory, and order handling.'
  },
  {
    icon: 'fa-file-circle-check',
    title: 'Structured QA Process',
    desc: 'I design and execute test cases, report defects in Redmine and Jira, and work with developers through triage and resolution.'
  },
  {
    icon: 'fa-arrows-split-up-and-left',
    title: 'Four-Platform Coverage',
    desc: 'My cross-platform QA includes Windows, macOS, Android, and iOS, alongside browser-based workflows.'
  },
  {
    icon: 'fa-bolt',
    title: 'AI-Assisted QA',
    desc: 'I use Cursor, Claude, and Codex to support test scripting, debugging, and QA documentation.'
  }
];

// 2. DOM Builder Functions
function populateExpertiseGrid(containerId, count, filterCategory) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let items = expertiseData;
  if (filterCategory && filterCategory !== 'all') {
    items = items.filter(e => e.category === filterCategory);
  }
  if (count && count > 0) {
    items = items.slice(0, count);
  }

  container.innerHTML = items.map((item, idx) => `
    <div class="col-12 col-md-6 col-lg-4 reveal-up" style="animation-delay: ${idx * 60}ms">
      <article class="glass-card expertise-card">
        <div class="expertise-top">
          <div class="expertise-icon-box">
            <i class="fa-solid ${item.icon}"></i>
          </div>
          <span class="expertise-index">#${String(idx + 1).padStart(2, '0')}</span>
        </div>
        <h3 class="text-white">${item.title}</h3>
        <p>${item.desc}</p>
        <div class="expertise-tags">
          ${item.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
      </article>
    </div>
  `).join('');
}

function populateToolsGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = toolGroupsData.map((group, idx) => {
    const groupTools = group.tools
      .map(name => toolsData.find(tool => tool.name === name))
      .filter(Boolean);

    return `
      <article class="tool-directory-group reveal-up" style="animation-delay: ${idx * 70}ms">
        <header class="tool-directory-header">
          <div class="tool-directory-icon"><i class="fa-solid ${group.icon}" aria-hidden="true"></i></div>
          <div class="tool-directory-heading">
            <span>AREA ${String(idx + 1).padStart(2, '0')}</span>
            <h3>${group.label}</h3>
          </div>
          <span class="tool-directory-count">${String(groupTools.length).padStart(2, '0')} tools</span>
        </header>
        <p class="tool-directory-description">${group.description}</p>
        <ul class="tool-directory-list">
          ${groupTools.map(tool => `
            <li class="tool-directory-item">
              <span class="tool-directory-entry-icon"><i class="fa-solid ${tool.icon}" aria-hidden="true"></i></span>
              <div class="tool-directory-entry-copy">
                <div class="tool-directory-entry-heading">
                  <h4>${tool.name}</h4>
                  <span class="tool-directory-label">${tool.cat}</span>
                </div>
                <p>${tool.desc}</p>
              </div>
            </li>
          `).join('')}
        </ul>
      </article>
    `;
  }).join('');
}

function populatePosGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const carousel = initializeHorizontalCarousel({
    viewportId: 'posViewport', previousId: 'posPrev', nextId: 'posNext',
    currentId: 'posCurrent', totalId: 'posTotal', progressId: 'posProgress'
  });

  container.innerHTML = posModulesData.map((pos, idx) => `
    <article class="glass-card pos-card horizontal-carousel-slide reveal-up" style="animation-delay: ${idx * 60}ms" aria-roledescription="slide" aria-label="${idx + 1} of ${posModulesData.length}: ${pos.title}">
        <div class="pos-card-index"><span>POS DOMAIN / QA</span><strong>${String(idx + 1).padStart(2, '0')}</strong></div>
        <div class="pos-icon-header">
          <div class="pos-icon"><i class="fa-solid ${pos.icon}" aria-hidden="true"></i></div>
          <h4 class="text-white">${pos.title}</h4>
        </div>
        <p>${pos.desc}</p>
        <div class="pos-card-footer">
          <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
          <span>Production Verified</span>
        </div>
    </article>
  `).join('');

  carousel?.update();
  initScrollAnimations();
}

function populateProcessGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = processStepsData.map((step, idx) => `
    <div class="workflow-step reveal-up" style="animation-delay: ${idx * 70}ms">
      <div class="workflow-step-marker" aria-hidden="true">${step.num}</div>
      <article class="workflow-card" aria-label="Phase ${step.num}: ${step.title}">
        <div class="workflow-card-main">
          <div class="workflow-card-heading">
            <span class="workflow-card-icon" aria-hidden="true"><i class="fa-solid ${step.icon}"></i></span>
            <h3>${step.title}</h3>
          </div>
          <p>${step.desc}</p>
        </div>
        <div class="workflow-card-output">
          <span class="workflow-output-label">Output</span>
          <strong>${step.deliv}</strong>
        </div>
      </article>
    </div>
  `).join('');
}

function populateExperienceGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = experienceData.map((proj, idx) => `
    <div class="career-entry reveal-up" style="animation-delay: ${idx * 100}ms">
      <div class="career-marker" aria-hidden="true"><i class="fa-solid fa-briefcase"></i></div>
      <article class="career-card" data-current="${proj.duration.includes('Present')}">
        <header class="career-card-header">
          <div class="career-card-title">
            <span class="career-role">${proj.role.replace('â€”', '—')}</span>
            <h3>${proj.company}</h3>
          </div>
          <div class="career-meta">
            <span><i class="fa-regular fa-calendar-days" aria-hidden="true"></i>${proj.duration}</span>
            <span><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${proj.location}</span>
          </div>
        </header>
        <p class="career-summary">${proj.summary}</p>
        <ul class="career-highlights">
          ${proj.highlights.map(highlight => `
            <li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${highlight}</span></li>
          `).join('')}
        </ul>
        <div class="career-tag-groups">
          <div class="career-tag-group">
            <span class="career-tag-label">Focus</span>
            <div>${proj.types.map(type => `<span>${type}</span>`).join('')}</div>
          </div>
          <div class="career-tag-group">
            <span class="career-tag-label">Tools</span>
            <div>${proj.tools.map(tool => `<span>${tool}</span>`).join('')}</div>
          </div>
        </div>
      </article>
    </div>
  `).join('');
}

const projectFilterOrder = ['POS Systems', 'Web Apps', 'Desktop & Mobile', 'Development'];

function populateProjectsGrid(containerId) {
  const container = document.getElementById(containerId);
  const filters = document.getElementById('projectFilters');
  if (!container) return;
  const carousel = initializeHorizontalCarousel({
    viewportId: 'projectsViewport', previousId: 'projectsPrev', nextId: 'projectsNext',
    currentId: 'projectsCurrent', totalId: 'projectsTotal', progressId: 'projectsProgress'
  });

  const availableCategories = projectFilterOrder.filter(category =>
    projectCardsData.some(project => project.categories.includes(category))
  );

  if (filters) {
    filters.innerHTML = ['All', ...availableCategories].map((category, idx) => `
      <button class="filter-tab-btn project-filter-btn${idx === 0 ? ' active' : ''}"
        type="button" data-project-filter="${category}" aria-pressed="${idx === 0}">
        ${category}
      </button>
    `).join('');

    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-project-filter]');
      if (!button) return;

      filters.querySelectorAll('[data-project-filter]').forEach(tab => {
        const isActive = tab === button;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-pressed', isActive.toString());
      });
      renderProjectCards(button.dataset.projectFilter);
    });
  }

  function renderProjectCards(activeCategory = 'All') {
    const visibleProjects = activeCategory === 'All'
      ? projectCardsData
      : projectCardsData.filter(project => project.categories.includes(activeCategory));

    container.innerHTML = visibleProjects.map((project, idx) => `
      <article class="glass-card portfolio-project-card horizontal-carousel-slide reveal-up${project.featured ? ' is-featured' : ''}" style="animation-delay: ${idx * 70}ms" aria-roledescription="slide" aria-label="${idx + 1} of ${visibleProjects.length}: ${project.name}${project.featured ? ', featured project' : ''}">
          <div class="portfolio-project-top">
            <div class="portfolio-project-icon"><i class="fa-solid ${project.featured ? 'fa-star' : 'fa-cubes-stacked'}"></i></div>
            <div class="portfolio-project-categories">
              ${project.categories.map(category => `<span>${category}</span>`).join('')}
            </div>
          </div>
          <h3 class="text-white">${project.name}</h3>
          <p class="portfolio-project-summary">${project.description}</p>
          <div class="portfolio-project-role">
            <span>My role</span>
            <strong>${project.role}</strong>
          </div>
          <div class="portfolio-project-details">
            <div class="portfolio-project-detail">
              <span>Platforms</span>
              <small title="${project.platforms.join(', ')}">${project.preview.platforms}</small>
            </div>
            <div class="portfolio-project-detail">
              <span>Testing</span>
              <small title="${project.testingTypes.join(', ')}">${project.preview.testing}</small>
            </div>
            <div class="portfolio-project-detail">
              <span>Tools</span>
              <small title="${project.tools.join(', ')}">${project.preview.tools}</small>
            </div>
          </div>
          <button class="portfolio-project-open-details" type="button" data-project-details="${project.id}" aria-label="View details for ${project.name}">
            View project details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
      </article>
    `).join('');

    if (carousel) {
      carousel.viewport.scrollLeft = 0;
      carousel.update();
    }
    initScrollAnimations();
  }

  const dialog = document.getElementById('projectDetailsDialog');
  if (dialog) {
    const closeButton = dialog.querySelector('[data-project-dialog-close]');
    const dialogSections = dialog.querySelector('[data-project-dialog-sections]');
    const dialogLinks = dialog.querySelector('[data-project-dialog-links]');

    container.addEventListener('click', event => {
      const trigger = event.target.closest('[data-project-details]');
      if (!trigger) return;

      const project = projectCardsData.find(item => item.id === trigger.dataset.projectDetails);
      if (!project) return;

      dialog.querySelector('[data-project-dialog-category]').textContent = project.categories.join(' / ');
      dialog.querySelector('[data-project-dialog-title]').textContent = project.name;
      dialog.querySelector('[data-project-dialog-summary]').textContent = project.description;
      dialog.querySelector('[data-project-dialog-role]').textContent = project.role;
      dialog.querySelector('[data-project-dialog-platforms]').textContent = project.platforms.join(', ');
      dialog.querySelector('[data-project-dialog-testing]').textContent = project.testingTypes.join(', ');
      dialog.querySelector('[data-project-dialog-tools]').textContent = project.tools.join(', ');
      dialogSections.innerHTML = project.detailSections.map(section => `
        <div>
          <h4>${section.title}</h4>
          <p>${section.description}</p>
        </div>
      `).join('');
      dialogLinks.innerHTML = project.links.map(link => `
        <a href="${link.href}" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>${link.label}
        </a>
      `).join('');

      dialog.showModal();
    });

    closeButton?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  renderProjectCards();
}

function initializeHorizontalCarousel({ viewportId, previousId, nextId, currentId, totalId, progressId }) {
  const viewport = document.getElementById(viewportId);
  const previousButton = document.getElementById(previousId);
  const nextButton = document.getElementById(nextId);
  const currentCount = document.getElementById(currentId);
  const totalCount = document.getElementById(totalId);
  const progressBar = document.getElementById(progressId);
  if (!viewport) return null;

  const track = viewport.querySelector('.horizontal-carousel-track');
  const getSlides = () => [...track.querySelectorAll('.horizontal-carousel-slide')];

  function update() {
    const slides = getSlides();
    const total = slides.length;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const scrollProgress = maxScroll ? Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll)) : 0;
    const current = total ? Math.min(total, Math.round(scrollProgress * Math.max(0, total - 1)) + 1) : 0;
    const viewportBounds = viewport.getBoundingClientRect();
    const viewportCenter = viewportBounds.left + viewportBounds.width / 2;
    let closestDistance = Infinity;
    let activeSlide = null;

    slides.forEach((slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const distance = (bounds.left + bounds.width / 2 - viewportCenter) / Math.max(bounds.width, 1);
      const limitedDistance = Math.max(-2.2, Math.min(2.2, distance));
      const distanceFromCenter = Math.abs(limitedDistance);
      const yaw = Math.max(-15, Math.min(15, -limitedDistance * 10));
      const depth = Math.round(28 - Math.min(distanceFromCenter, 2) * 34);
      const scale = Math.max(0.91, 1 - Math.min(distanceFromCenter, 2) * 0.035);

      slide.style.setProperty('--carousel-yaw', `${yaw.toFixed(1)}deg`);
      slide.style.setProperty('--carousel-depth', `${depth}px`);
      slide.style.setProperty('--carousel-scale', scale.toFixed(3));
      slide.style.setProperty('--carousel-opacity', Math.max(0.58, 1 - distanceFromCenter * 0.16).toFixed(2));
      if (distanceFromCenter < closestDistance) {
        closestDistance = distanceFromCenter;
        activeSlide = slide;
      }
    });
    slides.forEach(slide => slide.classList.toggle('is-active', slide === activeSlide));

    if (currentCount) currentCount.textContent = String(current).padStart(2, '0');
    if (totalCount) totalCount.textContent = String(total).padStart(2, '0');
    if (progressBar) progressBar.style.transform = `scaleX(${total > 1 ? Math.max(0.12, scrollProgress) : 1})`;
    if (previousButton) previousButton.disabled = viewport.scrollLeft <= 2;
    if (nextButton) nextButton.disabled = viewport.scrollLeft >= maxScroll - 2;
  }

  function move(direction) {
    const slide = getSlides()[0];
    if (!slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    if (!reduceMotion) {
      viewport.classList.remove('is-moving-forward', 'is-moving-backward');
      void viewport.offsetWidth;
      viewport.classList.add(direction > 0 ? 'is-moving-forward' : 'is-moving-backward');
      window.clearTimeout(viewport.carouselMotionTimer);
      viewport.carouselMotionTimer = window.setTimeout(() => {
        viewport.classList.remove('is-moving-forward', 'is-moving-backward');
      }, 600);
    }
    viewport.scrollBy({ left: direction * (slide.getBoundingClientRect().width + gap), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  if (!viewport.dataset.carouselReady) {
    viewport.addEventListener('scroll', update, { passive: true });
    viewport.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });

    let dragStartX = 0;
    let dragStartScroll = 0;
    viewport.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('a, button')) return;
      dragStartX = event.clientX;
      dragStartScroll = viewport.scrollLeft;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener('pointermove', event => {
      if (viewport.classList.contains('is-dragging')) {
        viewport.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
      }
    });
    const stopDragging = () => viewport.classList.remove('is-dragging');
    viewport.addEventListener('pointerup', stopDragging);
    viewport.addEventListener('pointercancel', stopDragging);
    viewport.addEventListener('lostpointercapture', stopDragging);
    window.addEventListener('resize', update);
    viewport.dataset.carouselReady = 'true';
  }

  if (previousButton && !previousButton.dataset.carouselReady) {
    previousButton.addEventListener('click', () => move(-1));
    previousButton.dataset.carouselReady = 'true';
  }
  if (nextButton && !nextButton.dataset.carouselReady) {
    nextButton.addEventListener('click', () => move(1));
    nextButton.dataset.carouselReady = 'true';
  }

  update();
  return { viewport, update };
}

function populateBugTickets(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = bugTicketsData.map((bug, idx) => `
    <article class="bug-ticket-card reveal-up" data-bug-id="${bug.id}" data-bug-severity="${bug.severity}" style="animation-delay: ${idx * 90}ms">
      <button class="bug-ticket-header" type="button" onclick="toggleBugTicket(this)" aria-expanded="false" aria-controls="bug-details-${bug.id}">
        <span class="bug-ticket-topline">
          <span class="bug-id-tag">${bug.id}</span>
          <span class="severity-pill severity-${bug.severity}">${bug.severityLabel}</span>
        </span>
        <span class="bug-ticket-heading">${bug.title}</span>
        <span class="bug-ticket-summary">${bug.actual}</span>
        <span class="bug-ticket-environment"><i class="fa-solid ${bug.env.toLowerCase().includes('web') ? 'fa-globe' : 'fa-desktop'}" aria-hidden="true"></i>${bug.env}</span>
        <span class="bug-ticket-action"><span class="bug-ticket-action-label">View full report</span><span class="bug-chevron-icon"><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></span></span>
      </button>
      <div class="bug-ticket-body" id="bug-details-${bug.id}" aria-hidden="true">
        <div class="bug-detail-grid">
          <div class="bug-detail-box bug-detail-actual">
            <h4><i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> Actual result</h4>
            <p>${bug.actual}</p>
          </div>
          <div class="bug-detail-box bug-detail-expected">
            <h4><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Expected result</h4>
            <p>${bug.expected}</p>
          </div>
        </div>
        <div class="bug-steps-box">
          <div class="bug-detail-section-heading"><h4>Reproduction steps</h4><span>${bug.steps.split('\n').length} steps</span></div>
          <ol>${bug.steps.split('\n').map(step => `<li>${step.replace(/^\d+\.\s*/, '')}</li>`).join('')}</ol>
        </div>
        <div class="bug-root-cause"><span class="bug-root-icon"><i class="fa-solid fa-lightbulb" aria-hidden="true"></i></span><div><span>QA root-cause note</span><p>${bug.rootCause}</p></div></div>
      </div>
    </article>
  `).join('');
}

function toggleBugTicket(btn) {
  const card = btn.closest('.bug-ticket-card');
  const isOpen = card.classList.contains('open');
  card.classList.toggle('open');
  btn.setAttribute('aria-expanded', (!isOpen).toString());
  card.querySelector('.bug-ticket-body')?.setAttribute('aria-hidden', isOpen.toString());
  const actionLabel = btn.querySelector('.bug-ticket-action-label');
  if (actionLabel) actionLabel.textContent = isOpen ? 'View full report' : 'Close report';
}

function populateSkills(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = skillsData.map((s, idx) => `
    <article class="skill-entry" role="listitem">
      <div class="skill-entry-heading">
        <span class="skill-index" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
        <h3 class="skill-name">${s.name}</h3>
        <span class="skill-percent" aria-label="${s.pct}% self-assessed">${s.pct}<small>%</small></span>
      </div>
      <div class="skill-track" role="progressbar" aria-label="${s.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.pct}">
        <div class="skill-progress" data-width="${s.pct}%"></div>
      </div>
    </article>
  `).join('');
}

function populateWhyGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = whyPointsData.map((item, idx) => `
    <div class="col-12 col-lg-6 reveal-up" style="animation-delay: ${idx * 60}ms">
      <article class="value-item">
        <span class="value-item-number">${String(idx + 1).padStart(2, '0')}</span>
        <div class="value-item-content">
          <div class="value-item-heading">
            <span class="value-item-icon" aria-hidden="true"><i class="fa-solid ${item.icon}"></i></span>
            <h3>${item.title}</h3>
          </div>
          <p>${item.desc}</p>
        </div>
      </article>
    </div>
  `).join('');
}

// 3. Page Initialization
document.addEventListener('DOMContentLoaded', () => {
  populateExpertiseGrid('expertGrid', 6, 'all');
  populateToolsGrid('toolsGrid');
  populatePosGrid('posGrid');
  populateProcessGrid('processGrid');
  populateProjectsGrid('projectsGrid');
  populateExperienceGrid('experienceGrid');
  populateBugTickets('bugGrid');
  populateSkills('skillsContainer');
  populateWhyGrid('whyGrid');

  // If on full expertise page
  populateExpertiseGrid('allExpertGrid', null, 'all');

  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter') || 'all';
      populateExpertiseGrid('allExpertGrid', null, cat);
      initScrollAnimations();
    });
  });

  const nav = document.getElementById('mainNav');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Auto-close mobile navbar on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('show') && typeof bootstrap !== 'undefined') {
        const bsCollapse = bootstrap.Collapse.getInstance(navMenu) || new bootstrap.Collapse(navMenu, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  window.addEventListener('scroll', () => {
    if (nav) {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

  initCursorEffects();
  initThemeHoverEffects();

  initScrollAnimations();
  initSkillObserver();
  initContactForms();
  initProjectIntakeForm();

  // Home page tag nav scroll
  document.querySelectorAll('.tag-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('href');
      if (target && target.startsWith('#')) {
        const el = document.querySelector(target);
        if (el) {
          const navH = document.getElementById('mainNav')?.offsetHeight || 80;
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' });
        }
      }
    });
  });
});

function initCursorEffects() {
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!supportsHover || document.body.dataset.cursorEffects === 'true') return;
  document.body.dataset.cursorEffects = 'true';

  document.body.classList.add('has-custom-cursor');

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(glow, ring);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;
  let lastTrail = 0;

  const moveCursor = (event) => {
    targetX = event.clientX;
    targetY = event.clientY;

    glow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

    const now = performance.now();
    if (now - lastTrail > 42) {
      lastTrail = now;
      const trail = document.createElement('span');
      trail.className = 'cursor-trail';
      trail.style.left = `${targetX}px`;
      trail.style.top = `${targetY}px`;
      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 420);
    }

    const target = event.target instanceof Element
      ? event.target.closest('a, button, input, textarea, select, [role="button"]')
      : null;
    ring.classList.toggle('cursor-hover', Boolean(target));
  };

  window.addEventListener('pointermove', moveCursor, { passive: true });
  window.addEventListener('mousemove', moveCursor, { passive: true });

  function animateCursor() {
    ringX += (targetX - ringX) * 0.48;
    ringY += (targetY - ringY) * 0.48;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('pointerdown', (event) => {
    const blast = document.createElement('span');
    blast.className = 'click-blast';
    blast.style.left = `${event.clientX}px`;
    blast.style.top = `${event.clientY}px`;

    for (let i = 0; i < 18; i++) {
      const particle = document.createElement('i');
      const angle = (360 / 18) * i + (Math.random() * 8 - 4);
      const distance = 24 + Math.random() * 34;
      particle.style.setProperty('--angle', `${angle}deg`);
      particle.style.setProperty('--distance', `${distance}px`);
      particle.style.width = `${3 + Math.random() * 3}px`;
      particle.style.height = particle.style.width;
      particle.style.animationDelay = `${Math.random() * 55}ms`;
      blast.appendChild(particle);
    }

    document.body.appendChild(blast);
    setTimeout(() => blast.remove(), 760);

    ring.classList.add('cursor-click');
    setTimeout(() => ring.classList.remove('cursor-click'), 180);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    glow.classList.add('cursor-hidden');
    ring.classList.add('cursor-hidden');
  });
  window.addEventListener('pointerenter', () => {
    glow.classList.remove('cursor-hidden');
    ring.classList.remove('cursor-hidden');
  });
}

function initThemeHoverEffects() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cards = document.querySelectorAll(
    '.glass-card, .card-custom, .tool-directory-group, .pos-card, .project-card, .expertise-card, .process-card, .coverage-item-card, .contact-info-card, .intake-section-card'
  );

  cards.forEach(card => {
    card.classList.add('theme-spotlight-card');

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-y * 2.2).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 2.2).toFixed(2)}deg`);
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });

  const buttons = document.querySelectorAll('.btn, button, .tag-nav-btn, .filter-tab-btn');
  buttons.forEach(button => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.setProperty('--mag-x', `${(x * 0.08).toFixed(2)}px`);
      button.style.setProperty('--mag-y', `${(y * 0.10).toFixed(2)}px`);
    }, { passive: true });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--mag-x', '0px');
      button.style.setProperty('--mag-y', '0px');
    });
  });
}

function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.08 });

  reveals.forEach(el => observer.observe(el));
}

function initSkillObserver() {
  const container = document.getElementById('skillsContainer');
  if (!container) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = container.querySelectorAll('.skill-progress');
        bars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width');
        });
      }
    });
  }, { threshold: 0.2 });

  observer.observe(container);
}

function initContactForms() {
  const forms = ['contactPageForm', 'feedbackPageForm'];
  forms.forEach(formId => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[type="text"]');
      const emailInput = form.querySelector('input[type="email"]');
      const msgInput = form.querySelector('textarea');

      if (!nameInput || !nameInput.value.trim()) {
        showToast('Please provide your name.', 'warning');
        return;
      }
      if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        showToast('Please provide a valid email address.', 'warning');
        return;
      }
      if (!msgInput || !msgInput.value.trim()) {
        showToast(formId === 'feedbackPageForm' ? 'Please enter your feedback.' : 'Please enter your project message.', 'warning');
        return;
      }

      // All client-side validation passed — send via Netlify serverless function
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';
        submitBtn.setAttribute('aria-busy', 'true');
      }

      const allTextInputs = form.querySelectorAll('input[type="text"]');
      const subjectInput = allTextInputs.length > 1 ? allTextInputs[1] : null;

      // For feedback form, prepend the feedback type to the subject
      let finalSubject = subjectInput ? subjectInput.value.trim() : '';
      if (formId === 'feedbackPageForm') {
        const fbTypeSelect = form.querySelector('select');
        const fbType = fbTypeSelect ? fbTypeSelect.value : '';
        finalSubject = fbType ? `[Feedback: ${fbType}] ${finalSubject}` : finalSubject;
      }

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: finalSubject,
        message: msgInput.value.trim(),
      };

      fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then(async res => {
          const data = await res.json();
          if (!res.ok || !data?.success) {
            throw new Error(data?.error || 'The message could not be sent.');
          }
          return data;
        })
        .then(() => {
          showToast(`Thank you, ${payload.name}! Your message has been received. I will respond within 24 hours.`, 'success');
          form.reset();
        })
        .catch(() => {
          showToast('Your message could not be sent. Please try again; your entries are still here.', 'warning');
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
            submitBtn.removeAttribute('aria-busy');
          }
        });
    });
  });
}

function initProjectIntakeForm() {
  const form = document.getElementById('projectIntakeForm');
  if (!form) return;

  const stepCards = Array.from(form.querySelectorAll('[data-intake-step]'));
  const submitPanel = document.getElementById('projectSubmitPanel');
  const progressTrack = document.getElementById('projectIntakeProgress');
  const progressFill = progressTrack?.querySelector('span');
  const stepStatus = document.getElementById('projectStepStatus');
  const stepPercent = document.getElementById('projectStepPercent');
  const stepItems = Array.from(form.querySelectorAll('[data-intake-label]'));
  const stepNames = ['Contact', 'Project', 'Technical details', 'QA needs', 'Timeline'];
  let activeStep = 0;
  let goToIntakeStep = () => {};

  if (stepCards.length === stepNames.length && submitPanel && progressTrack) {
    const validateStep = (step) => {
      const nameInput = document.getElementById('clientName');
      const emailInput = document.getElementById('clientEmail');
      const projectNameInput = document.getElementById('projectName');
      const projectGoalInput = document.getElementById('projectGoal');
      const selectedCategories = form.querySelectorAll('input[name="projectType"]:checked');
      const selectedQAServices = form.querySelectorAll('input[name="qaServices"]:checked');

      if (step === 0) {
        if (!nameInput?.value.trim()) {
          showToast('Please enter your full name.', 'warning');
          nameInput?.focus();
          return false;
        }
        if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
          showToast('Please enter a valid email address.', 'warning');
          emailInput?.focus();
          return false;
        }
      }

      if (step === 1) {
        if (!projectNameInput?.value.trim()) {
          showToast('Please enter your project name.', 'warning');
          projectNameInput?.focus();
          return false;
        }
        if (selectedCategories.length === 0) {
          showToast('Please select at least one project category.', 'warning');
          form.querySelector('input[name="projectType"]')?.focus();
          return false;
        }
        if (!projectGoalInput?.value.trim()) {
          showToast('Please describe your project and its main goal.', 'warning');
          projectGoalInput?.focus();
          return false;
        }
      }

      if (step === 3 && selectedQAServices.length === 0) {
        showToast('Please select at least one QA service.', 'warning');
        form.querySelector('input[name="qaServices"]')?.focus();
        return false;
      }

      return true;
    };

    goToIntakeStep = (step, shouldScroll = true) => {
      activeStep = Math.max(0, Math.min(stepCards.length - 1, step));
      const percent = Math.round(((activeStep + 1) / stepCards.length) * 100);

      stepCards.forEach((card, index) => {
        card.hidden = index !== activeStep;
        card.setAttribute('aria-hidden', String(index !== activeStep));
      });
      submitPanel.hidden = activeStep !== stepCards.length - 1;
      if (progressFill) progressFill.style.width = `${percent}%`;
      progressTrack.setAttribute('aria-valuenow', String(percent));
      if (stepStatus) stepStatus.textContent = `Step ${activeStep + 1} of ${stepCards.length}: ${stepNames[activeStep]}`;
      if (stepPercent) stepPercent.textContent = `${percent}%`;
      stepItems.forEach((item, index) => {
        if (index === activeStep) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
        item.classList.toggle('is-current', index === activeStep);
        item.classList.toggle('is-complete', index < activeStep);
      });

      if (shouldScroll) {
        stepCards[activeStep].scrollIntoView({ behavior: 'smooth', block: 'start' });
        const heading = stepCards[activeStep].querySelector('.intake-section-header h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
    };

    stepCards.forEach((card, index) => {
      const actions = document.createElement('div');
      actions.className = `intake-step-actions${index === 0 ? ' intake-step-actions-next-only' : ''}`;

      if (index > 0) {
        const backButton = document.createElement('button');
        backButton.type = 'button';
        backButton.className = 'btn btn-glass rounded-pill px-4';
        backButton.textContent = 'Back';
        backButton.addEventListener('click', () => goToIntakeStep(activeStep - 1));
        actions.appendChild(backButton);
      }

      if (index < stepCards.length - 1) {
        const nextButton = document.createElement('button');
        nextButton.type = 'button';
        nextButton.className = 'btn btn-primary-glow rounded-pill px-4';
        nextButton.textContent = index === 2 ? 'Skip technical details' : 'Continue';
        nextButton.addEventListener('click', () => {
          if (validateStep(activeStep)) goToIntakeStep(activeStep + 1);
        });
        actions.appendChild(nextButton);
      }

      card.appendChild(actions);
    });

    form.classList.add('is-stepped');
    goToIntakeStep(0, false);
    form.addEventListener('reset', () => window.setTimeout(() => goToIntakeStep(0, false), 0));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('clientName');
    const emailInput = document.getElementById('clientEmail');
    const phoneInput = document.getElementById('clientPhone');
    const projectNameInput = document.getElementById('projectName');
    const projectGoalInput = document.getElementById('projectGoal');

    if (!nameInput || !nameInput.value.trim()) {
      goToIntakeStep(0);
      showToast('Please enter your full name.', 'warning');
      nameInput?.focus();
      return;
    }
    if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      goToIntakeStep(0);
      showToast('Please enter a valid email address.', 'warning');
      emailInput?.focus();
      return;
    }
    if (!projectNameInput || !projectNameInput.value.trim()) {
      goToIntakeStep(1);
      showToast('Please enter your project name.', 'warning');
      projectNameInput?.focus();
      return;
    }

    const selectedCategories = Array.from(form.querySelectorAll('input[name="projectType"]:checked')).map(el => el.value);
    if (selectedCategories.length === 0) {
      goToIntakeStep(1);
      showToast('Please select at least one Project Category / Type.', 'warning');
      return;
    }

    if (!projectGoalInput || !projectGoalInput.value.trim()) {
      goToIntakeStep(1);
      showToast('Please describe your primary business goal and product overview.', 'warning');
      projectGoalInput?.focus();
      return;
    }

    const selectedQAServices = Array.from(form.querySelectorAll('input[name="qaServices"]:checked')).map(el => el.value);
    if (selectedQAServices.length === 0) {
      goToIntakeStep(3);
      showToast('Please select at least one QA Service / Testing Type.', 'warning');
      return;
    }

    const submitBtn = document.getElementById('intakeSubmitBtn');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Submitting Blueprint...';
      submitBtn.setAttribute('aria-busy', 'true');
    }

    const payload = {
      name: nameInput.value.trim(),
      company: document.getElementById('companyName')?.value.trim() || 'N/A',
      email: emailInput.value.trim(),
      phone: phoneInput?.value.trim() || 'Not provided',
      location: document.getElementById('clientLocation')?.value.trim() || 'N/A',
      preferredCommunication: document.getElementById('prefComm')?.value || 'Email',
      projectName: projectNameInput.value.trim(),
      projectCategories: selectedCategories,
      industryDomain: document.getElementById('projectDomain')?.value || 'Not specified',
      projectStage: document.getElementById('projectStage')?.value || 'Not specified',
      projectOverview: projectGoalInput.value.trim(),
      frontendStack: Array.from(form.querySelectorAll('input[name="frontendStack"]:checked')).map(el => el.value),
      backendStack: Array.from(form.querySelectorAll('input[name="backendStack"]:checked')).map(el => el.value),
      databaseStack: Array.from(form.querySelectorAll('input[name="dbStack"]:checked')).map(el => el.value),
      hardwareStack: Array.from(form.querySelectorAll('input[name="hardwareStack"]:checked')).map(el => el.value),
      qaServices: selectedQAServices,
      targetMatrix: Array.from(form.querySelectorAll('input[name="targetMatrix"]:checked')).map(el => el.value),
      knownPainPoints: document.getElementById('knownIssues')?.value.trim() || 'None mentioned',
      targetTimeline: document.getElementById('urgencyLevel')?.value || 'Not specified',
      targetDeadline: document.getElementById('targetDeadline')?.value.trim() || 'Flexible',
      engagementModel: document.getElementById('engagementModel')?.value || 'Not specified',
      estimatedBudget: document.getElementById('budgetRange')?.value || 'Not specified',
      assetLinks: document.getElementById('projectLinks')?.value.trim() || 'None provided',
      additionalNotes: document.getElementById('extraNotes')?.value.trim() || 'None',
    };

    // Format message summary for backend dispatch
    const formattedSummary = `
--- NEW PROJECT INTAKE BLUEPRINT ---
Client: ${payload.name} (${payload.company})
Email: ${payload.email} | Phone: ${payload.phone}
Location: ${payload.location} | Comm: ${payload.preferredCommunication}

Project: ${payload.projectName}
Domain: ${payload.industryDomain} | Stage: ${payload.projectStage}
Categories: ${payload.projectCategories.join(', ')}

Overview & Goals:
${payload.projectOverview}

Tech Stack:
- Frontend: ${payload.frontendStack.join(', ') || 'N/A'}
- Backend: ${payload.backendStack.join(', ') || 'N/A'}
- Database: ${payload.databaseStack.join(', ') || 'N/A'}
- Hardware: ${payload.hardwareStack.join(', ') || 'N/A'}

QA Scope & Matrix:
- Services: ${payload.qaServices.join(', ')}
- Devices: ${payload.targetMatrix.join(', ')}
- Pain Points: ${payload.knownPainPoints}

Timeline & Budget:
- Urgency: ${payload.targetTimeline} | Deadline: ${payload.targetDeadline}
- Model: ${payload.engagementModel} | Budget: ${payload.estimatedBudget}

Asset Links:
${payload.assetLinks}

Extra Notes:
${payload.additionalNotes}
    `.trim();

    const requestBody = {
      name: payload.name,
      email: payload.email,
      subject: `[Project Blueprint] ${payload.projectName} — ${payload.name}`,
      message: formattedSummary,
      isBlueprint: true,
      blueprint: payload,
    };

    fetch('/.netlify/functions/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data?.success) {
          throw new Error(data?.error || 'The request could not be sent.');
        }
        return data;
      })
      .then(data => {
        showToast(`Blueprint submitted successfully! Thank you, ${payload.name}. You will receive a structured scope review within 24 hours.`, 'success');
        form.reset();
      })
      .catch(() => {
        showToast('Your project details could not be sent. Please try again; your entries are still here.', 'warning');
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
          submitBtn.removeAttribute('aria-busy');
        }
      });
  });
}

function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '9999';
    document.body.appendChild(toastContainer);
  }

  const toastId = 'toast_' + Date.now();
  const bgClass = type === 'success' ? 'bg-success text-white' : 'bg-warning text-dark';
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation';

  const toastHtml = `
    <div id="${toastId}" class="toast align-items-center ${bgClass} border-0 show shadow-lg mb-2" role="alert" aria-live="assertive" aria-atomic="true" style="border-radius: 0.85rem;">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="fa-solid ${icon} fs-5"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" onclick="this.closest('.toast').remove()"></button>
      </div>
    </div>
  `;

  toastContainer.insertAdjacentHTML('beforeend', toastHtml);
  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) el.remove();
  }, 5000);
}
