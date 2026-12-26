/* Первый экран: закреплённая сцена с поворотом карты.
   Время на таймлайне — условные единицы от 0 до 9. */
(() => {
  const { gsap, ScrollTrigger, Lenis } = window;
  const hero = document.querySelector('.hero');
  if (!hero || !gsap || !ScrollTrigger) return; // без библиотек экран остаётся статичным

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const $ = (s) => hero.querySelector(s);
  const cell = $('.hero__object'), move = $('.hero__move'), card = $('.card');
  const letters = gsap.utils.toArray('.hero__word span');
  const mid = (letters.length - 1) / 2;

  // Сдвиг до центра экрана. Меряем ячейку сетки: её саму мы не двигаем
  const toCenter = (axis) => () => {
    const h = hero.getBoundingClientRect(), c = cell.getBoundingClientRect();
    return axis === 'x' ? h.left + h.width / 2 - (c.left + c.width / 2) : h.top + h.height / 2 - (c.top + c.height / 2);
  };

  const mm = gsap.matchMedia();
  const calm = '(prefers-reduced-motion: no-preference)';

  const scene = (tilt) => () => {
    const root = document.documentElement;
    root.classList.add('hero-on');

    const tl = gsap.timeline({
      defaults: { ease: 'sine.inOut' },
      scrollTrigger: { trigger: hero, start: 'top top', end: '+=250%', pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });

    tl.fromTo(card, { rotationY: -tilt, scale: 0.86 }, { rotationY: tilt, scale: 1.08, duration: 6, ease: 'power1.inOut' }, 0)
      .fromTo(move, { x: 0, y: 0 }, { x: toCenter('x'), y: toCenter('y'), duration: 3 }, 0)
      .to('.hero__copy', { autoAlpha: 0, y: -40, duration: 1.2, ease: 'power1.in' }, 0.1)
      .fromTo('.card__shine', { xPercent: -160, x: 0 }, { xPercent: 380, duration: 5 }, 0.5)
      .to(letters, { x: (i) => (i - mid) * innerWidth * 0.07, opacity: 0, duration: 5 }, 0.5);

    // Перекрёстная смена вида карты и подсветки
    [[1, 2, 3.2], [2, 3, 5]].forEach(([from, to, at]) => {
      tl.to(`.view--${from}, .hero__glow--${from}`, { opacity: 0, duration: 0.7 }, at)
        .to(`.view--${to}, .hero__glow--${to}`, { opacity: 1, duration: 0.7 }, at);
    });

    tl.to(card, { scale: 0.72, duration: 2, ease: 'power1.in' }, 7)
      .to(move, { y: () => toCenter('y')() + innerHeight * 0.42, opacity: 0, duration: 2, ease: 'power1.in' }, 7)
      .to('.hero__glow--3', { opacity: 0, duration: 2 }, 7);

    return () => root.classList.remove('hero-on');
  };

  mm.add(`(min-width: 861px) and ${calm}`, scene(25));
  mm.add(`(max-width: 860px) and ${calm}`, scene(8));

  // Инерционная прокрутка только на компьютере
  mm.add(`(min-width: 861px) and (pointer: fine) and ${calm}`, () => {
    if (!Lenis) return;
    const lenis = new Lenis({ lerp: 0.1 });
    const raf = (t) => lenis.raf(t * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // Якоря внутри страницы ведём через Lenis, иначе он спорит с браузером
    const anchor = (e) => {
      const a = e.target.closest('a[href^="#"]'), to = a && document.querySelector(a.getAttribute('href'));
      if (!to) return;
      e.preventDefault();
      lenis.scrollTo(to, { offset: -100, duration: 1.4 });
      history.pushState(null, '', a.getAttribute('href'));
      to.focus({ preventScroll: true });
    };
    document.addEventListener('click', anchor);
    return () => { document.removeEventListener('click', anchor); gsap.ticker.remove(raf); lenis.destroy(); };
  });

  // Шрифты меняют высоту текста, значит и путь карты до центра
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
