(() => {
  document.documentElement.classList.add('js');
  const topbar = document.querySelector('.topbar');
  const navLinks = [...document.querySelectorAll('.theme-nav a')];
  const sections = [...document.querySelectorAll('.theme')];
  const introBg = document.querySelector('.intro-bg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 스크롤 시 상단바 배경 + 인트로 배경 패럴랙스
  const onScroll = () => {
    const y = window.scrollY;
    topbar.classList.toggle('scrolled', y > 40);
    if (introBg && !reduceMotion && y < window.innerHeight) {
      introBg.style.transform = `scale(1.06) translateY(${y * 0.25}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 등장 애니메이션
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 현재 보고 있는 테마를 메뉴와 상단바 색에 반영
  const setActive = (theme) => {
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.theme === theme));
    if (theme) topbar.dataset.theme = theme;
    else delete topbar.dataset.theme;
  };
  const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.dataset.theme);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => themeObserver.observe(s));

  const intro = document.querySelector('.intro');
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) setActive(null);
  }, { rootMargin: '-45% 0px -50% 0px' }).observe(intro);

  // 이미지가 아직 없을 때 대체 배경 유지
  document.querySelectorAll('.theme-art img').forEach((img) => {
    img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
  });
})();
