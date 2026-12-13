(function () {
  'use strict';

  const SYSTEMS = {
    scrapecraft: {
      badge: 'CHROME EXTENSION',
      price: 'Free / $29 Once',
      title: 'ScrapeCraft',
      desc: 'Turn any webpage, directory, or catalog into CSV, Excel (.xls), JSON, Google Sheets, or Notion Markdown in 1 click — Zero-Key Auto-Detect, 20 templates & $0 token pagination.',
      specs: [
        ['Templates', '20 Built-In + Picker'],
        ['AI Mode', 'Optional BYOK (Page 1)'],
        ['Pagination', '$0 Tokens (Pages 1–500)'],
      ],
      primaryText: 'Install in Chrome \u2192',
      primaryHref: 'https://chromewebstore.google.com/detail/scrapecraft-%E2%80%94-ai-web-scra/hdhhhedhiffkbpobhlobcbmhpahcadnn',
      secondaryText: 'Get Pro ($29)',
      secondaryHref: 'https://shipflow.gumroad.com/l/scrapecraft-pro',
    },
    sideinvoice: {
      badge: 'CHROME EXTENSION',
      price: 'Free / $9.99 Pro',
      title: 'SideInvoice',
      desc: 'Chrome Side-Panel Invoice Studio with Smart Paste v2, 5-language vector PDFs (EN/FR/DE/ES/RTL AR), and Quick Send via Gmail, WhatsApp & Telegram.',
      specs: [
        ['Architecture', '100% Local Storage'],
        ['Languages', 'EN, FR, DE, ES, AR (RTL)'],
        ['Quick Send', 'Gmail, WhatsApp, Telegram'],
      ],
      primaryText: 'Install in Chrome \u2192',
      primaryHref: 'https://chromewebstore.google.com/detail/sideinvoice-%E2%80%94-side-panel/algjjbdelhfbgjilnekodpeeglfbohfj',
      secondaryText: 'Get Pro ($9.99)',
      secondaryHref: 'https://shipflow.gumroad.com/l/sideinvoice-pro',
    },
    ledgermint: {
      badge: 'LOCAL WEB APP',
      price: 'Free / $39 Pro',
      title: 'LedgerMint',
      desc: 'Convert confidential bank statements (PDF, MT940 & camt.053 XML) into clean CSV, multi-sheet Excel, QuickBooks, Xero, Sage, and JSON — 100% in your browser RAM with zero cloud uploads.',
      specs: [
        ['Architecture', '100% Client-Side JS'],
        ['Formats', 'US, CA, EU, UK'],
        ['Languages', 'EN, FR, ES, DE, AR (RTL)'],
      ],
      primaryText: 'Launch Free App \u2192',
      primaryHref: 'https://ledgermint.shipflowlab.com',
      secondaryText: 'Get Pro ($39)',
      secondaryHref: 'https://shipflow.gumroad.com/l/ledgermint-pro',
    },
    einvoicemint: {
      badge: 'LOCAL E-INVOICE APP',
      price: 'Free / $59 Pro',
      title: 'E-Invoice Mint',
      desc: 'Drop 500+ XRechnung, ZUGFeRD, Factur-X & UBL 2.1 e-invoices and export audit-checked Excel spreadsheets — 100% locally in your browser.',
      specs: [
        ['Architecture', '100% Client-Side JS'],
        ['Standards', 'XRechnung, ZUGFeRD, Factur-X, UBL'],
        ['Languages', 'EN, DE, FR, ES, AR (RTL)'],
      ],
      primaryText: 'Launch Free App \u2192',
      primaryHref: 'https://einvoicemint.shipflowlab.com',
      secondaryText: 'Get Pro ($59)',
      secondaryHref: 'https://shipflow.gumroad.com/l/einvoice-mint-pro',
    },
    invoiceflow: {
      badge: 'N8N + SHEETS + NOTION',
      price: 'Free / $69 / $149',
      title: 'InvoiceFlow AI',
      desc: 'Automated B2B Accounts Receivable engine that monitors overdue invoices, drafts polite context-aware follow-ups, and syncs live cashflow aging buckets.',
      specs: [
        ['Stack', 'n8n + Google Sheets'],
        ['Companion', 'Notion AR Workspace'],
        ['Tiers', 'Lite, Pro & Agency'],
      ],
      primaryText: 'Get Pro ($69) \u2192',
      primaryHref: 'https://shipflow.gumroad.com/l/invoiceflow-pro',
      secondaryText: 'Try Free Lite',
      secondaryHref: 'https://shipflow.gumroad.com/l/invoiceflow-lite',
    },
    leadpulse: {
      badge: 'N8N + SHEETS + NOTION',
      price: 'Free / $69 / $149',
      title: 'LeadPulse AI',
      desc: 'Production B2B lead qualification and CRM routing pipeline. Scores inbound prospects automatically, enriches records, and alerts your sales desk in seconds.',
      specs: [
        ['Stack', 'n8n + Google Sheets'],
        ['Companion', 'Notion CRM Template'],
        ['Tiers', 'Lite, Pro & Agency'],
      ],
      primaryText: 'Get Pro ($69) \u2192',
      primaryHref: 'https://shipflow.gumroad.com/l/leadpulse-pro',
      secondaryText: 'Try Free Lite',
      secondaryHref: 'https://shipflow.gumroad.com/l/leadpulse-lite',
    },
  };

  const tabs = document.querySelectorAll('.console-tab');
  const cBadge = document.getElementById('cBadge');
  const cPrice = document.getElementById('cPrice');
  const cTitle = document.getElementById('cTitle');
  const cDesc = document.getElementById('cDesc');
  const cSpecs = document.getElementById('cSpecs');
  const cPrimary = document.getElementById('cPrimary');
  const cSecondary = document.getElementById('cSecondary');
  const cLiveDemo = document.getElementById('cLiveDemo');
  const heroConsole = document.getElementById('heroConsole');

  function selectSystem(key) {
    const sys = SYSTEMS[key];
    if (!sys) return;

    if (heroConsole) heroConsole.setAttribute('data-active', key);

    tabs.forEach((btn) => {
      const active = btn.getAttribute('data-system') === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (cLiveDemo) cLiveDemo.hidden = key !== 'scrapecraft';

    cBadge.textContent = sys.badge;
    cPrice.textContent = sys.price;
    cTitle.textContent = sys.title;
    cDesc.textContent = sys.desc;
    cSpecs.innerHTML = sys.specs
      .map(([label, val]) => `<li><span>${label}</span><strong>${val}</strong></li>`)
      .join('');
    cPrimary.textContent = sys.primaryText;
    cPrimary.href = sys.primaryHref;
    cSecondary.textContent = sys.secondaryText;
    cSecondary.href = sys.secondaryHref;
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectSystem(btn.getAttribute('data-system'));
    });
  });

  // Subtle pointer-reactive ambient glow
  document.addEventListener(
    'pointermove',
    (e) => {
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      document.documentElement.style.setProperty('--glow-x', `${x}%`);
      document.documentElement.style.setProperty('--glow-y', `${y}%`);
    },
    { passive: true }
  );

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
