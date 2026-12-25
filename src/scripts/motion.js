import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Contact form: compose an email, no backend needed.
const form = document.getElementById('brief');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const subject = `Logo project: ${d.get('brand') || d.get('name')}`;
  const body = `${d.get('message')}\n\n${d.get('name')}`;
  location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

if (!reduced) {
  // Smooth, weighted scrolling.
  const lenis = new Lenis({ anchors: true, lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Intro: logo cards stack in the middle, then fly out to their places.
  const cards = gsap.utils.toArray('.scatter li');
  if (cards.length) {
    const toCentre = (i, el) => ({
      x: innerWidth / 2 - el.offsetLeft - el.offsetWidth / 2,
      y: innerHeight / 2 - el.offsetTop - el.offsetHeight / 2,
    });
    const from = cards.map((el, i) => toCentre(i, el));
    gsap.timeline()
      .fromTo(cards, { x: (i) => from[i].x, y: (i) => from[i].y, scale: 0.4, opacity: 0, rotate: 0 },
        { scale: 1, opacity: 1, rotate: (i) => (i - 1.5) * 8, duration: 0.45, stagger: 0.12, ease: 'back.out(1.6)' })
      .to(cards, { x: 0, y: 0, rotate: 0, duration: 1.2, stagger: 0.05, ease: 'expo.inOut' }, '+=0.1');
    // Cards drift apart as the hero scrolls away.
    cards.forEach((el, i) => gsap.to(el.firstElementChild, {
      yPercent: -60 - i * 35, rotate: i % 2 ? 25 : -25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    }));
  }

  // Manifesto: words light up as you read.
  document.querySelectorAll('[data-words]').forEach((el) => {
    const split = new SplitText(el, { type: 'words', aria: 'none' });
    gsap.from(split.words, { opacity: 0.5, yPercent: 30, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: true } });
  });
  gsap.utils.toArray('.drift').forEach((el, i) => gsap.fromTo(el,
    { x: i % 2 ? 260 : -260, y: 200, rotate: i % 2 ? 90 : -90 },
    { x: 0, y: -120, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1 } }));

  // Headlines rise line by line.
  document.querySelectorAll('[data-lines]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true, aria: 'none', linesClass: 'split',
      onSplit: (s) => gsap.from(s.lines, { yPercent: 110, rotate: 4, duration: 1.1, stagger: 0.12, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    });
  });

  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 90, opacity: 0, rotateX: -30, transformPerspective: 900, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 93%', once: true }, clearProps: 'transform,opacity' });
  });

  // Work: pinned sideways gallery on larger screens.
  gsap.matchMedia().add('(min-width: 861px) and (min-height: 600px)', () => {
    const work = document.querySelector('.work');
    if (!work) return;
    work.classList.add('horizontal');
    const track = work.querySelector('.track');
    const distance = () => track.scrollWidth - innerWidth;
    const slide = gsap.to(track, { x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: work, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true, refreshPriority: 1 } });
    gsap.fromTo('.giant', { xPercent: 10 }, { xPercent: -45, ease: 'none',
      scrollTrigger: { trigger: work, start: 'top bottom', end: () => `+=${distance() + innerHeight}`, scrub: true } });
    gsap.from(track.children, { y: 260, rotate: 12, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out',
      scrollTrigger: { trigger: work, start: 'top 65%', once: true } });
    // Keyboard users: bring a focused card into view.
    const onFocus = (e) => {
      const li = e.target.closest('li');
      if (li) lenis.scrollTo(slide.scrollTrigger.start + Math.min(Math.max(li.offsetLeft - 80, 0), distance()), { immediate: true });
    };
    track.addEventListener('focusin', onFocus);
    return () => { work.classList.remove('horizontal'); track.removeEventListener('focusin', onFocus); };
  });

  // Process: each colour panel shrinks back as the next one slides over it.
  const panels = gsap.utils.toArray('.panels li');
  panels.forEach((panel, i) => {
    gsap.from(panel.querySelector('.big'), { yPercent: 60, rotate: 12, ease: 'none',
      scrollTrigger: { trigger: '.panels', start: () => `top+=${(i - 1) * panel.offsetHeight} top`, end: () => `+=${panel.offsetHeight}`, scrub: true } });
    if (i < panels.length - 1) gsap.to(panel.children, { scale: 0.85, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: '.panels', start: () => `top+=${i * panel.offsetHeight} top`, end: () => `+=${panel.offsetHeight}`, scrub: true } });
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

if (fine && !reduced) {
  const cursor = document.querySelector('.cursor');
  const x = gsap.quickTo(cursor, 'x', { duration: 0.25 });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.25 });
  addEventListener('pointermove', (e) => {
    x(e.clientX); y(e.clientY);
    cursor.style.opacity = '1';
    cursor.style.scale = e.target.closest('a,button,summary') ? '1.6' : '0.4';
  });

  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 16}deg) rotateY(${(px - 0.5) * 16}deg)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.3 });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' }));
  });
}

// Load the 3D scene only after the page has painted, so it never delays content.
const canvas = document.getElementById('scene');
if (canvas) {
  const start = () => import('./scene.js').then((m) => m.initScene(canvas, reduced)).catch(() => canvas.remove());
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
}
