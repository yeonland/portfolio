// 다른 프로젝트(작은 카드)를 누르면 자세히 보기 창을 염 (jQuery 없이 동작)
// 대표 프로젝트는 설명과 버튼이 카드에 바로 보여서 창을 쓰지 않음
(function () {
    const modal = document.getElementById('projectModal');
    const cards = document.querySelectorAll('.project-card:not(.is-featured)');
    if (!modal || !cards.length) return;

    const title = modal.querySelector('#projectModalTitle');
    const body = modal.querySelector('.project-modal-body');
    const closeBtn = modal.querySelector('.design-modal-close');
    let lastTrigger = null;

    function open(card) {
        const thumb = card.querySelector('.project-card-thumb img');
        const badge = card.querySelector('.project-badge');

        title.textContent = card.querySelector('.project-open').textContent + (badge ? ' (' + badge.textContent + ')' : '');
        body.innerHTML = '';

        const thumbWrap = document.createElement('div');
        thumbWrap.className = 'project-modal-thumb';
        thumbWrap.appendChild(thumb.cloneNode(true));
        body.appendChild(thumbWrap);

        ['.project-card-desc', '.project-tags', '.project-detail'].forEach(function (sel) {
            const el = card.querySelector(sel);
            if (el) body.appendChild(el.cloneNode(true));
        });

        // GA: 어떤 프로젝트 창을 열었는지 기록
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'project_open', { project_name: card.querySelector('.project-open').textContent });
        }

        lastTrigger = card.querySelector('.project-open');
        modal.hidden = false;
        document.body.classList.add('modal-open');
        body.scrollTop = 0;
        closeBtn.focus();
    }

    function close() {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (lastTrigger) lastTrigger.focus();
    }

    cards.forEach(function (card) {
        card.querySelector('.project-open').addEventListener('click', function () { open(card); });
    });

    closeBtn.addEventListener('click', close);

    // 바깥 어두운 영역을 누르면 닫기
    modal.addEventListener('click', function (e) {
        if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
        if (modal.hidden) return;
        if (e.key === 'Escape') { close(); return; }

        // Tab으로 창 밖으로 나가지 않게 처음 ↔ 끝을 이어 줌
        if (e.key === 'Tab') {
            const focusables = modal.querySelectorAll('button, a[href]');
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    document.documentElement.classList.add('project-modal-ready');
})();
