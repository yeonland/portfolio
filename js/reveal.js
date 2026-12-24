// 내리면 나타나는 효과: 화면에 들어온 요소에 .is-in을 한 번만 붙임
// jQuery 없이 동작하도록 따로 분리 — CDN이 막히거나 늦어도 프로젝트가 안 보이는 일이 없게
(function () {
    document.querySelectorAll('.about-left, .about-right, .skills-title, .skill-category, .design-subtitle, .design-grid, .contact-inner')
        .forEach(function (el) { el.classList.add('reveal'); });

    const reveals = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        reveals.forEach(function (el) { el.classList.add('is-in'); });
        return;
    }

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    reveals.forEach(function (el) { revealObserver.observe(el); });
})();
