// 연락 폼: 페이지를 떠나지 않고 보내고, 결과를 폼 아래에 한국어로 알려 줌 (jQuery 없이 동작)
// 스크립트가 없으면 원래처럼 Formspree 페이지로 넘어가며 전송됨
(function () {
    const form = document.querySelector('.contact-form');
    if (!form || !window.fetch) return;

    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const buttonText = button.textContent;
    const EMAIL = 'yeonisle@gmail.com';

    function show(type, html) {
        status.className = 'form-status' + (type ? ' is-' + type : '');
        status.innerHTML = html;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        button.disabled = true;
        button.textContent = '보내는 중…';
        show('', '');

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        })
            .then(function (res) {
                if (!res.ok) throw new Error(res.status);
                form.reset();
                show('success', '메시지를 보냈어요. 확인 후 남겨 주신 이메일로 연락드릴게요.');
                if (typeof window.gtag === 'function') window.gtag('event', 'contact_submit');
            })
            .catch(function () {
                show('error', '전송에 실패했어요. 잠시 후 다시 시도하시거나 이메일(<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>)로 직접 연락해 주세요.');
            })
            .finally(function () {
                button.disabled = false;
                button.textContent = buttonText;
            });
    });
})();
