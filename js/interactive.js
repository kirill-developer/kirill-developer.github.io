import { PROJECTS } from './data.js';

const TOAST_DURATION_MS = 3200;
const OSLO_TIME_INTERVAL_MS = 30000;

let toastTimeoutId = null;

/**
 * Check whether a URL uses a safe navigable scheme.
 * @param {string} url
 * @returns {boolean}
 */
function isSafeUrl(url) {
  if (typeof url !== 'string') {
    return false;
  }
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./')
  );
}

/**
 * Match a filter token against a whitespace-separated data attribute value.
 * @param {string | undefined} rawValue
 * @param {string} filter
 * @returns {boolean}
 */
function matchesFilterToken(rawValue, filter) {
  if (filter === 'all') {
    return true;
  }
  if (!rawValue) {
    return false;
  }
  return rawValue.trim().split(/\s+/).includes(filter);
}

/**
 * Open a native dialog safely with modal semantics.
 * @param {HTMLDialogElement} dialog
 */
function openModalDialog(dialog) {
  if (dialog.open) {
    return;
  }
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

/**
 * Close a native dialog safely.
 * @param {HTMLDialogElement} dialog
 */
function closeModalDialog(dialog) {
  if (typeof dialog.close === 'function' && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
}

/**
 * Attach backdrop light-dismiss, close button, and focus-restoration behavior.
 * @param {HTMLDialogElement} dialog
 * @param {() => HTMLElement | null} getLastTrigger
 * @param {() => void} clearLastTrigger
 */
function bindDialogLifecycle(dialog, getLastTrigger, clearLastTrigger) {
  const closeButtons = dialog.querySelectorAll('[data-close-dialog]');
  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeModalDialog(dialog);
    });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog || event.detail === 0) {
      return;
    }
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) {
      closeModalDialog(dialog);
    }
  });

  dialog.addEventListener('close', () => {
    const trigger = getLastTrigger();
    clearLastTrigger();
    if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
      trigger.focus();
    }
  });
}

/**
 * Display an accessible live-region toast notification.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) {
    return;
  }

  if (toastTimeoutId !== null) {
    window.clearTimeout(toastTimeoutId);
    toastTimeoutId = null;
  }

  toast.textContent = message;
  toast.hidden = false;

  toastTimeoutId = window.setTimeout(() => {
    toast.hidden = true;
    toast.textContent = '';
    toastTimeoutId = null;
  }, TOAST_DURATION_MS);
}

/**
 * Fallback text copy using a temporary offscreen textarea.
 * @param {string} text
 * @returns {boolean}
 */
function legacyCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

/**
 * Initialize project category filtering (.filter-btn -> .project-card).
 */
export function initProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('.project-card[data-category]');
  if (buttons.length === 0 || cards.length === 0) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';

      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === button));
      });

      cards.forEach((card) => {
        const shouldShow = matchesFilterToken(card.dataset.category, filter);
        card.hidden = !shouldShow;
        if (shouldShow && card.classList.contains('reveal')) {
          card.classList.add('is-visible');
        }
      });
    });
  });
}

/**
 * Initialize experience timeline filtering (.exp-tab -> .timeline-item).
 */
export function initExperienceFilter() {
  const tabs = document.querySelectorAll('.exp-tab[data-exp-filter]');
  const items = document.querySelectorAll('.timeline-item[data-exp-group]');
  if (tabs.length === 0 || items.length === 0) {
    return;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.expFilter || 'all';

      tabs.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === tab));
      });

      items.forEach((entry) => {
        const shouldShow = matchesFilterToken(entry.dataset.expGroup, filter);
        entry.hidden = !shouldShow;
        if (shouldShow && entry.classList.contains('reveal')) {
          entry.classList.add('is-visible');
        }
      });
    });
  });
}

/**
 * Build a labeled case-study section node safely via DOM APIs.
 * @param {string} headingText
 * @param {string} bodyText
 * @returns {HTMLElement}
 */
function createCaseStudySection(headingText, bodyText) {
  const section = document.createElement('section');
  section.className = 'modal-section';

  const heading = document.createElement('h3');
  heading.textContent = headingText;

  const paragraph = document.createElement('p');
  paragraph.textContent = bodyText;

  section.append(heading, paragraph);
  return section;
}

/**
 * Populate and initialize the project case-study <dialog id="project-dialog">.
 */
export function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  if (!(dialog instanceof HTMLDialogElement)) {
    return;
  }

  const badgeEl = document.getElementById('dialog-badge');
  const titleEl = document.getElementById('dialog-title');
  const subtitleEl = document.getElementById('dialog-subtitle');
  const bodyEl = document.getElementById('dialog-body');
  const metricsEl = document.getElementById('dialog-metrics');
  const stackEl = document.getElementById('dialog-stack');
  const linksEl = document.getElementById('dialog-links');

  /** @type {HTMLElement | null} */
  let lastTrigger = null;

  bindDialogLifecycle(
    dialog,
    () => lastTrigger,
    () => {
      lastTrigger = null;
    }
  );

  const triggers = document.querySelectorAll('[data-open-project]');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const slug = trigger.getAttribute('data-open-project');
      const project = slug && Object.prototype.hasOwnProperty.call(PROJECTS, slug)
        ? PROJECTS[slug]
        : null;
      if (!project) {
        return;
      }

      if (badgeEl) {
        badgeEl.textContent = project.badge;
      }
      if (titleEl) {
        titleEl.textContent = project.title;
      }
      if (subtitleEl) {
        subtitleEl.textContent = project.status
          ? `${project.subtitle} · ${project.status}`
          : project.subtitle;
      }

      if (bodyEl) {
        bodyEl.replaceChildren(
          createCaseStudySection('Problem', project.problem),
          createCaseStudySection('Approach', project.approach),
          createCaseStudySection('Impact', project.impact)
        );
      }

      if (metricsEl) {
        const metricNodes = project.metrics.map((metric) => {
          const item = document.createElement('div');
          item.className = 'modal-metric';

          const value = document.createElement('strong');
          value.className = 'modal-metric-value';
          value.textContent = metric.value;

          const label = document.createElement('span');
          label.className = 'modal-metric-label';
          label.textContent = metric.label;

          item.append(value, label);
          return item;
        });
        metricsEl.replaceChildren(...metricNodes);
        metricsEl.hidden = metricNodes.length === 0;
      }

      if (stackEl) {
        const tagName = stackEl.tagName === 'UL' || stackEl.tagName === 'OL' ? 'li' : 'span';
        const stackNodes = project.stack.map((tech) => {
          const tag = document.createElement(tagName);
          tag.className = 'tag';
          tag.textContent = tech;
          return tag;
        });
        stackEl.replaceChildren(...stackNodes);
        stackEl.hidden = stackNodes.length === 0;
      }

      if (linksEl) {
        const linkNodes = project.links
          .filter((link) => isSafeUrl(link.url))
          .map((link, index) => {
            const anchor = document.createElement('a');
            anchor.className = index === 0 ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
            anchor.href = link.url;
            anchor.textContent = link.label;
            if (link.external !== false) {
              anchor.target = '_blank';
              anchor.rel = 'noopener noreferrer';
            }
            return anchor;
          });
        linksEl.replaceChildren(...linkNodes);
        linksEl.hidden = linkNodes.length === 0;
      }

      lastTrigger = trigger instanceof HTMLElement ? trigger : null;
      openModalDialog(dialog);
    });
  });
}

/**
 * Initialize lazy-loaded CV preview <dialog id="cv-dialog">.
 */
export function initCvDialog() {
  const dialog = document.getElementById('cv-dialog');
  if (!(dialog instanceof HTMLDialogElement)) {
    return;
  }

  const frame = document.getElementById('cv-frame');
  /** @type {HTMLElement | null} */
  let lastTrigger = null;

  bindDialogLifecycle(
    dialog,
    () => lastTrigger,
    () => {
      lastTrigger = null;
    }
  );

  const triggers = document.querySelectorAll('[data-open-cv]');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (frame instanceof HTMLIFrameElement) {
        const dataSrc = frame.dataset.src;
        if (dataSrc && !frame.getAttribute('src') && isSafeUrl(dataSrc)) {
          frame.src = dataSrc;
        }
      }

      lastTrigger = trigger instanceof HTMLElement ? trigger : null;
      openModalDialog(dialog);
    });
  });
}

/**
 * Initialize accessible mobile navigation drawer toggle.
 */
export function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) {
    return;
  }

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.dataset.open = String(isOpen);
  };

  setOpen(false);

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  menu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }
    if (toggle.getAttribute('aria-expanded') === 'true') {
      const focusInsideMenu = menu.contains(document.activeElement);
      setOpen(false);
      if (focusInsideMenu) {
        toggle.focus();
      }
    }
  });
}

/**
 * Highlight the active section link in navigation using IntersectionObserver.
 */
export function initScrollSpy() {
  if (typeof IntersectionObserver !== 'function') {
    return;
  }

  const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  if (links.length === 0) {
    return;
  }

  /** @type {Map<string, HTMLAnchorElement[]>} */
  const linkMap = new Map();
  /** @type {HTMLElement[]} */
  const sections = [];

  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') {
      return;
    }
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target || !(link instanceof HTMLAnchorElement)) {
      return;
    }
    if (!linkMap.has(id)) {
      linkMap.set(id, []);
      sections.push(target);
    }
    linkMap.get(id).push(link);
  });

  if (sections.length === 0) {
    return;
  }

  /** @type {Map<string, number>} */
  const visibleRatios = new Map();

  const setActive = (activeId) => {
    linkMap.forEach((anchors, id) => {
      const isActive = id === activeId;
      anchors.forEach((anchor) => {
        anchor.classList.toggle('is-active', isActive);
        if (isActive) {
          anchor.setAttribute('aria-current', 'true');
        } else {
          anchor.removeAttribute('aria-current');
        }
      });
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        } else {
          visibleRatios.delete(entry.target.id);
        }
      });

      if (visibleRatios.size === 0) {
        return;
      }

      let bestId = '';
      let bestRatio = -1;
      visibleRatios.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });

      if (bestId) {
        setActive(bestId);
      }
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.2, 0.5, 0.8]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Reveal elements smoothly as they enter the viewport.
 */
export function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (elements.length === 0) {
    return;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || typeof IntersectionObserver !== 'function') {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -24px 0px'
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Copy email address to clipboard and display confirmation toast.
 */
export function initCopyEmail() {
  const buttons = document.querySelectorAll('[data-copy-email]');
  if (buttons.length === 0) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.getAttribute('data-copy-email') || 'kirill.izmikov@gmail.com';
      let copied = false;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = legacyCopyText(email);
        }
      } else {
        copied = legacyCopyText(email);
      }

      showToast(
        copied
          ? `Email copied: ${email}`
          : `Copy unavailable — email: ${email}`
      );
    });
  });
}

/**
 * Keep Oslo local time indicator fresh in #oslo-time.
 */
export function initOsloTime() {
  const output = document.getElementById('oslo-time');
  if (!output) {
    return;
  }

  let formatter;
  try {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Oslo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short'
    });
  } catch {
    return;
  }

  const update = () => {
    const formatted = formatter.format(new Date()).replace(',', '');
    output.textContent = `Oslo, NO · ${formatted}`;
  };

  update();
  window.setInterval(update, OSLO_TIME_INTERVAL_MS);
}

/**
 * Initialize contact form (#contact-form) with validation, FormSubmit AJAX submission,
 * spam honeypot check, and safe mailto fallback on network error.
 */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  const nameInput = document.getElementById('cf-name');
  const emailInput = document.getElementById('cf-email');
  const topicInput = document.getElementById('cf-topic');
  const messageInput = document.getElementById('cf-message');
  const submitBtn = document.getElementById('cf-submit');
  const statusEl = document.getElementById('form-status');
  const fallbackLink = document.getElementById('cf-mailto-fallback');
  const honeyInput = form.querySelector('input[name="_honey"]');

  const recipient = 'kirill.izmikov@gmail.com';
  const defaultBtnLabel = submitBtn ? submitBtn.textContent : 'Send Message';

  const setStatus = (text, kind) => {
    if (!statusEl) {
      return;
    }
    statusEl.textContent = text;
    statusEl.className = kind ? `form-status is-${kind}` : 'form-status';
    statusEl.hidden = !text;
  };

  const buildMailtoHref = (name, email, topic, message) => {
    const subject = `[kirill-developer.github.io] ${topic || 'Message'} — ${name || 'Visitor'}`;
    const bodyLines = [
      message || '',
      '',
      `— ${name || 'Visitor'}${email ? ` (${email})` : ''}`
    ];
    return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (honeyInput instanceof HTMLInputElement && honeyInput.value.trim() !== '') {
      form.reset();
      setStatus('Thanks — your message was received.', 'success');
      return;
    }

    const name = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
    const email = emailInput instanceof HTMLInputElement ? emailInput.value.trim() : '';
    const topic = topicInput instanceof HTMLSelectElement ? topicInput.value : 'General';
    const message = messageInput instanceof HTMLTextAreaElement ? messageInput.value.trim() : '';

    if (fallbackLink instanceof HTMLAnchorElement) {
      fallbackLink.hidden = true;
    }

    if (!name) {
      setStatus('Please enter your name.', 'error');
      if (nameInput instanceof HTMLElement) nameInput.focus();
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      setStatus('Please enter a valid email address.', 'error');
      if (emailInput instanceof HTMLElement) emailInput.focus();
      return;
    }

    if (!message) {
      setStatus('Please include a short message.', 'error');
      if (messageInput instanceof HTMLElement) messageInput.focus();
      return;
    }

    if (submitBtn instanceof HTMLButtonElement) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }
    setStatus('', '');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          _subject: `[kirill-developer.github.io] ${topic} — ${name}`
        })
      });

      const payload = await response.json().catch(() => ({}));
      const succeeded = response.ok && payload.success !== 'false' && payload.success !== false;

      if (!succeeded) {
        throw new Error('Submission rejected');
      }

      form.reset();
      setStatus('Message sent. Thanks for reaching out — I will reply soon.', 'success');
      showToast('Message sent successfully');
    } catch {
      if (fallbackLink instanceof HTMLAnchorElement) {
        fallbackLink.href = buildMailtoHref(name, email, topic, message);
        fallbackLink.hidden = false;
      }
      setStatus(
        'Could not send directly right now. Use "Open in Email Client" below (your message is prefilled) or reach me on Telegram @innovationitsme.',
        'error'
      );
    } finally {
      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnLabel;
      }
    }
  });
}

/**
 * Initialize all interactive UI enhancements on the page.
 */
export function initInteractive() {
  initProjectFilter();
  initExperienceFilter();
  initProjectDialog();
  initCvDialog();
  initMobileNav();
  initScrollSpy();
  initReveal();
  initCopyEmail();
  initOsloTime();
  initContactForm();
}
