
'use strict';
globalThis.CapriMotion = Object.freeze({
  position(x, y) {
    const bounded = v => Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : .5;
    x = bounded(x); y = bounded(y);
    return {x: x * 100, y: y * 100, rx: (0.5 - y) * 4, ry: (x - 0.5) * 4};
  }
});
if (typeof document !== 'undefined') {
  const visual = document.getElementById('demo');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reset = () => ['--px','--py','--rx','--ry'].forEach(key => visual.style.removeProperty(key));
  visual.addEventListener('pointermove', event => {
    if (reduced.matches || !fine.matches || event.pointerType !== 'mouse') return;
    const rect = visual.getBoundingClientRect();
    const p = CapriMotion.position((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
    visual.style.setProperty('--px', p.x + '%');
    visual.style.setProperty('--py', p.y + '%');
    visual.style.setProperty('--rx', p.rx + 'deg');
    visual.style.setProperty('--ry', p.ry + 'deg');
  });
  visual.addEventListener('pointerleave', reset);
  visual.addEventListener('focusin', reset);
  reduced.addEventListener('change', reset);
  fine.addEventListener('change', reset);
}

globalThis.WebStudio = Object.freeze({
  buildBrief(data) {
    const type = String(data.projectType || 'Help defining the scope').trim();
    const website = String(data.website || '').trim();
    const notes = String(data.notes || '').trim();
    if (notes.length < 12 || notes.length > 1000) throw new Error('Describe the change in 12 to 1000 characters.');
    if (website) {
      let parsed;
      try { parsed = new URL(website); } catch { throw new Error('Use a public HTTP or HTTPS URL, or leave the website blank.'); }
      if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) {
        throw new Error('Use a public HTTP or HTTPS URL without login details.');
      }
    }
    return ['PROJECT STARTING BRIEF', '', 'Project: ' + type,
      'Public website: ' + (website || 'Not provided'), '', 'What I would like to change:', notes,
      '', 'To confirm together: scope, platform, owner authority, access, backup, price and timing.',
      '', 'Created locally in the private Capri CodeWorks preview. Nothing has been sent.',
      'Not a quote, booking, acceptance or agreement.'].join('\n');
  },
  mailtoLink(brief, projectType) {
    const subject = 'Project brief: ' + String(projectType || 'Help defining the scope').trim();
    return 'mailto:capricodeworks@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(String(brief));
  }
});
if (typeof document !== 'undefined') {
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('navigation');
  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
  });
}
if (typeof document !== 'undefined') {
  let after = false;
  let destination = false;
  const beforeButton = document.getElementById('demo-before');
  const afterButton = document.getElementById('demo-after');
  const cta = document.getElementById('demo-cta');
  const heading = document.getElementById('demo-heading');
  const description = document.getElementById('demo-description');
  const status = document.getElementById('demo-status');
  const setDemo = next => {
    after = next; destination = false;
    beforeButton.setAttribute('aria-pressed', String(!after));
    afterButton.setAttribute('aria-pressed', String(after));
    heading.textContent = after ? 'Good service. A clearer next step.' : 'Good service. One confusing button.';
    description.textContent = after ? 'Clear wording makes the next step easier to understand.' : 'An empty button leaves visitors in the same place.';
    cta.textContent = after ? 'Plan my project →' : 'Click here';
    status.textContent = after ? 'Try the button: its local demo route now opens a clear next-step panel.' : 'Select “After” to see a clearer label and a working local route.';
  };
  beforeButton.addEventListener('click', () => setDemo(false));
  afterButton.addEventListener('click', () => setDemo(true));
  cta.addEventListener('click', () => {
    if (!after) { status.textContent = 'The original demo button has no destination. Nothing changed.'; return; }
    if (destination) { setDemo(true); return; }
    destination = true;
    heading.textContent = 'Your next step, clearly.';
    description.textContent = 'An approved enquiry route belongs here. This local example sends nothing.';
    cta.textContent = 'Back to the example';
    status.textContent = 'Demo route reached. No request or enquiry was sent.';
  });
}
if (typeof document !== 'undefined') {
  const form = document.getElementById('brief-form');
  const notes = document.getElementById('project-notes');
  const website = document.getElementById('website-url');
  const result = document.getElementById('brief-result');
  const error = document.getElementById('form-error');
  const output = document.getElementById('brief-output');
  form.addEventListener('submit', event => {
    event.preventDefault();
    notes.removeAttribute('aria-invalid');
    website.removeAttribute('aria-invalid');
    error.hidden = true;
    result.hidden = true;
    document.getElementById('brief-status').textContent = '';
    try {
      output.value = WebStudio.buildBrief({
        projectType: document.getElementById('project-type').value,
        website: website.value,
        notes: notes.value
      });
      result.hidden = false;
      output.focus();
    } catch (problem) {
      output.value = '';
      error.textContent = problem.message;
      error.hidden = false;
      const field = /12 to 1000/.test(problem.message) ? notes : website;
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
  });
}
if (typeof document !== 'undefined') {
  // When hosted as a Claude artifact, saving goes through the downloads capability.
  let hostedDownloads = null;
  if (globalThis.claude && typeof globalThis.claude.use === 'function') {
    globalThis.claude.use('downloads').then(ns => { hostedDownloads = ns; }).catch(() => {});
  }
  document.getElementById('download-brief').addEventListener('click', async () => {
    const content = document.getElementById('brief-output').value;
    if (!content) return;
    if (hostedDownloads) {
      try {
        await hostedDownloads.save({filename: 'website-project-brief.txt', data: content});
        document.getElementById('brief-status').textContent = 'Download requested. Nothing was sent.';
      } catch {
        document.getElementById('brief-status').textContent = 'The download was not saved. Use Copy brief instead.';
      }
      return;
    }
    const url = URL.createObjectURL(new Blob([content], {type: 'text/plain;charset=utf-8'}));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'website-project-brief.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    document.getElementById('brief-status').textContent = 'Download requested. Check your browser downloads; nothing was sent.';
  });
}
if (typeof document !== 'undefined') {
  document.getElementById('email-brief').addEventListener('click', () => {
    const content = document.getElementById('brief-output').value;
    if (!content) return;
    const status = document.getElementById('brief-status');
    status.textContent = 'Opening your email app. Nothing is sent until you press send there. If nothing opens, copy the brief and email capricodeworks@gmail.com.';
    window.location.href = WebStudio.mailtoLink(content, document.getElementById('project-type').value);
  });
  document.getElementById('copy-brief').addEventListener('click', async () => {
    const output = document.getElementById('brief-output');
    const status = document.getElementById('brief-status');
    if (!output.value) return;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Brief copied to your clipboard. Nothing has been sent.';
    } catch {
      output.focus();
      output.select();
      status.textContent = 'Clipboard access is unavailable. The brief is selected: use your device’s Copy command, or download the .txt file.';
    }
  });
}

// Original, dependency-free interpretations of scroll-reveal/stack patterns.
globalThis.CapriScroll = Object.freeze({
  progress(top, viewport) {
    if (!Number.isFinite(top) || !Number.isFinite(viewport) || viewport <= 0) return 1;
    return Math.max(0, Math.min(1, (viewport * .85 - top) / (viewport * .55)));
  },
  wordOpacity(progress, index, count) {
    const part = Math.max(0, Math.min(1, progress * count - index));
    return .65 + .35 * part;
  },
  stackProgress(nextTop, stickyTop) {
    return Math.max(0, Math.min(1, (stickyTop + 260 - nextTop) / 260));
  }
});
if (typeof document !== 'undefined' && 'IntersectionObserver' in globalThis && typeof Element.prototype.animate === 'function') {
  const reducedScrollMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const heading = document.getElementById('story-title');
  const words = [...heading.querySelectorAll('.scroll-word')];
  const entries = [...document.querySelectorAll('.on-light .section-head, .process .section-head, .tile, .study-card, .step, .scope-inner, .faq-list, .project-intro, .brief-form')];
  const animations = new Map();
  entries.forEach((node, index) => {
    node.classList.add('scroll-entry');
    node.dataset.scrollState = 'waiting';
    const staggered = node.matches('.tile, .study-card, .step');
    node.dataset.scrollDelay = String(staggered ? [...node.parentElement.children].indexOf(node) * 90 : 0);
  });
  const observer = new IntersectionObserver(changes => {
    for (const change of changes) {
      if (!change.isIntersecting) continue;
      const node = change.target;
      node.dataset.scrollState = 'revealed';
      observer.unobserve(node);
      if (reducedScrollMotion.matches || node.contains(document.activeElement)) continue;
      const animation = node.animate([
        {opacity: .25, transform: 'translateY(24px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 680, delay: Number(node.dataset.scrollDelay), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards'});
      animations.set(node, animation);
      animation.onfinish = () => animations.delete(node);
      animation.oncancel = () => animations.delete(node);
    }
  }, {threshold: .08, rootMargin: '0px 0px -36px 0px'});
  entries.forEach(node => observer.observe(node));
  let pendingFrame = 0;
  const renderScroll = () => {
    pendingFrame = 0;
    if (reducedScrollMotion.matches) {
      words.forEach(word => {word.style.removeProperty('--word-opacity');word.style.removeProperty('--word-offset');});
      animations.forEach(animation => animation.cancel());
      return;
    }
    const progress = CapriScroll.progress(heading.getBoundingClientRect().top, innerHeight);
    words.forEach((word, index) => {
      word.style.setProperty('--word-opacity', String(CapriScroll.wordOpacity(progress, index, words.length)));
      word.style.setProperty('--word-offset', ((1 - progress) * 4) + 'px');
    });
  };
  const requestScrollRender = () => {if (!pendingFrame) pendingFrame = requestAnimationFrame(renderScroll);};
  document.addEventListener('focusin', event => {
    animations.forEach((animation, node) => {if (node.contains(event.target)) animation.cancel();});
  });
  addEventListener('scroll', requestScrollRender, {passive: true});
  addEventListener('resize', requestScrollRender, {passive: true});
  reducedScrollMotion.addEventListener('change', requestScrollRender);
  document.documentElement.classList.add('scroll-enhanced');
  renderScroll();
}


if (typeof document !== 'undefined') {
  const studyDialog = document.getElementById('study-dialog');
  const preview = document.getElementById('study-preview');
  const close = document.getElementById('study-close');
  let studyOpener = null;
  document.querySelectorAll('[data-study]').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.study-card');
      const image = card.querySelector('img');
      studyOpener = button;
      document.getElementById('study-title').textContent = card.dataset.title;
      preview.style.backgroundImage = 'url("' + image.src + '")';
      preview.setAttribute('aria-label', image.alt);
      studyDialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => studyDialog.close());
  studyDialog.addEventListener('close', () => {if (studyOpener) studyOpener.focus({preventScroll: true});});
  studyDialog.addEventListener('click', event => {
    if (event.target !== studyDialog) return;
    const r = studyDialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) studyDialog.close();
  });
  document.querySelectorAll('[data-project-type]').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById('project-type').value = button.dataset.projectType;
      location.hash = 'project';
      document.getElementById('project-notes').focus();
    });
  });
}


// Library-inspired effects, rebuilt dependency-free:
// Flip Words (Aceternity) / Rotating Text (React Bits), Blur Text (React Bits),
// Card Spotlight + Glowing Effect (Aceternity), Click Spark (React Bits), Text Hover Effect (Aceternity).
if (typeof document !== 'undefined') {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  // Rotating hero word
  const words = [...document.querySelectorAll('.flip-word')];
  if (words.length > 1) {
    let index = 0;
    setInterval(() => {
      if (reduce.matches || document.hidden) return;
      const current = words[index];
      index = (index + 1) % words.length;
      current.classList.remove('is-on'); current.classList.add('is-out');
      words[index].classList.remove('is-out'); words[index].classList.add('is-on');
      setTimeout(() => current.classList.remove('is-out'), 650);
    }, 2600);
  }

  // Blur-in headings: wrap each word, keep <em>/<br> structure
  if ('IntersectionObserver' in globalThis) {
    const split = (node, counter) => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const span = document.createElement('span');
            span.className = 'w'; span.textContent = part;
            span.style.setProperty('--i', counter.n++);
            frag.appendChild(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') split(child, counter);
      });
    };
    const headings = [...document.querySelectorAll('[data-blur]')];
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    }), {threshold: .3});
    headings.forEach(h => { split(h, {n: 0}); h.classList.add('blur-ready'); io.observe(h); });
  }

  // Spotlight that follows the pointer on cards
  document.querySelectorAll('.spot').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (!finePointer.matches) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - r.left) + 'px');
      card.style.setProperty('--my', (event.clientY - r.top) + 'px');
    });
  });

  // Footer wordmark reveal
  const mark = document.querySelector('.reveal-text');
  if (mark) {
    mark.addEventListener('pointermove', event => {
      if (reduce.matches || !finePointer.matches) return;
      const r = mark.getBoundingClientRect();
      mark.style.setProperty('--mx', (event.clientX - r.left) + 'px');
      mark.style.setProperty('--my', (event.clientY - r.top) + 'px');
    });
    mark.addEventListener('pointerleave', () => { mark.style.setProperty('--mx', '-500px'); mark.style.setProperty('--my', '-500px'); });
  }

  // Click spark on primary buttons
  document.addEventListener('click', event => {
    const target = event.target.closest('.button, .service-pick, .demo-cta');
    if (!target || reduce.matches || typeof Element.prototype.animate !== 'function' || event.detail === 0) return;
    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      spark.style.left = event.clientX + 'px'; spark.style.top = event.clientY + 'px';
      document.body.appendChild(spark);
      const angle = i * 45;
      spark.animate([
        {transform: `rotate(${angle}deg) translateY(4px) scaleY(1)`, opacity: 1},
        {transform: `rotate(${angle}deg) translateY(26px) scaleY(.2)`, opacity: 0}
      ], {duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)'}).onfinish = () => spark.remove();
    }
  });
}

// Phone: sticky "Plan your project" bar, shown after the hero and hidden near the brief form
if (typeof document !== 'undefined' && 'IntersectionObserver' in globalThis) {
  const bar = document.querySelector('.mobile-cta');
  const hero = document.querySelector('.hero-section');
  const project = document.getElementById('project');
  const footer = document.querySelector('.footer');
  if (bar && hero && project) {
    const seen = new Map();
    const update = () => {
      const show = !seen.get(hero) && !seen.get(project) && !seen.get(footer);
      bar.classList.toggle('show', show);
      if (show) { bar.removeAttribute('aria-hidden'); bar.removeAttribute('tabindex'); }
      else { bar.setAttribute('aria-hidden', 'true'); bar.setAttribute('tabindex', '-1'); }
    };
    const io = new IntersectionObserver(entries => { entries.forEach(e => seen.set(e.target, e.isIntersecting)); update(); });
    [hero, project, footer].forEach(n => n && io.observe(n));
  }
}
