$(function() {
    // main visual: 4초마다 다음 사진으로. 정지·재생 버튼으로 멈출 수 있고,
    // '동작 줄이기'를 켠 사용자에게는 처음부터 멈춘 상태로 보여 줌
    $('.slide:gt(0)').hide()
    let slideTimer = null
    function nextSlide() {
        // 사진이 겹쳐 바뀌는 동안 이전 사진 글자는 먼저 숨겨 글자끼리 겹치지 않게
        const $cur = $('.slide:first')
        $cur.find('span').fadeOut(300)
        $cur.fadeOut(2000, function() { $(this).find('span').show() }).next().fadeIn(2000)
        $cur.appendTo('.slide-wrap')
    }
    const $toggle = $('.slide_toggle')
    const $status = $('.slide_status')
    let statusTimer = null
    function setPlaying(play, announce) {
        clearInterval(slideTimer)
        slideTimer = play ? setInterval(nextSlide, 4000) : null
        const label = play ? '슬라이드 일시정지' : '슬라이드 재생'
        $toggle.attr({'aria-label': label, 'data-tip': label})
        // SVG 요소에는 hidden 프로퍼티가 없어서 속성(attr)으로 바꿈
        $toggle.find(play ? '.icon_play' : '.icon_pause').attr('hidden', '')
        $toggle.find(play ? '.icon_pause' : '.icon_play').removeAttr('hidden')
        $toggle.find('.slide_toggle_txt').text(play ? '정지' : '재생')
        if (announce) {
            // 누른 뒤 상태를 잠깐 보여 줌 (모바일은 화면에, PC는 화면 낭독기에만)
            clearTimeout(statusTimer)
            $status.text(play ? '재생 중' : '정지됨').addClass('show')
            statusTimer = setTimeout(function() { $status.removeClass('show') }, 1500)
        }
    }
    $toggle.on('click', function() { setPlaying(!slideTimer, true) })
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    // mouseEvent_img_change_event_progress
    // 마우스(hover 가능한 기기)에서만 _on 이미지로 교체
    // 휴대폰에서 터치 후 _on 상태로 남아 아이콘이 사라지던 문제 방지
    const $iconBoxes = $('.progress .progress_box, .banner_metapo .metapo .metapo_box')
    function iconOff() {
        $iconBoxes.find('img').each(function() {
            $(this).attr('src', $(this).attr('src').replace('_on', '_off'))
        })
    }
    if (window.matchMedia('(hover: hover)').matches) {
        $iconBoxes.hover(function() {
            const $img = $(this).find('img')
            $img.attr('src', $img.attr('src').replace('_off', '_on'))
        }, function() {
            const $img = $(this).find('img')
            $img.attr('src', $img.attr('src').replace('_on', '_off'))
        })
    }
    // 새 창/뒤로가기로 돌아왔을 때(bfcache) 아이콘 원래대로
    $(window).on('pageshow', iconOff)
    
    // TOP 버튼 스타일(고정 위치)은 모든 화면 공통 → fadeIn의 인라인 display: block과 충돌하지 않음
    $(window).scroll(function() {
        const down = $(this).scrollTop() >= 200
        $('.header_outer').toggleClass('fixed', down)
        if (down) {
            $('.btn_top').fadeIn(500)
        } else {
            $('.btn_top').fadeOut(500)
        }
    })    // scroll_event
    // href="#main"은 JS가 없을 때를 위한 대비. JS가 있으면 맨 위로 부드럽게 이동
    $('.btn_top a').click(function(e){
        e.preventDefault()
        $(window).scrollTo(0, 500)
    }) // btn_top_event
    
    // PC 하위 메뉴: 상단 메뉴 버튼(Enter·Space)으로 열고 닫기, Esc나 메뉴 밖으로 초점이 나가면 닫기
    const $gnbBtn = $('.gnb_pc button')
    const $menuBox = $('.menu_box_pc')
    function setMenu(open) {
        $menuBox.toggleClass('open', open)
        $gnbBtn.attr('aria-expanded', String(open))
    }
    $gnbBtn.on('click', function() {
        setMenu(!$menuBox.hasClass('open'))
    })
    $('.gnb_pc, .menu_box_pc').on('keydown', function(e) {
        if (e.key === 'Escape' && $menuBox.hasClass('open')) {
            setMenu(false)
            $gnbBtn.first().trigger('focus')
        }
    })
    $(document).on('focusin click', function(e) {
        if ($menuBox.hasClass('open') && !$(e.target).closest('.gnb_pc, .menu_box_pc').length) setMenu(false)
    })

    // 현장공개: 썸네일 버튼을 누르면(마우스·Enter·Space) 큰 사진 교체
    const $openBtns = $('.open_img_btn button')
    $openBtns.on('click', function() {
        const index = $(this).data('index')
        $openBtns.attr('aria-pressed', 'false').parent().removeClass('on')
        $(this).attr('aria-pressed', 'true').parent().addClass('on')
        $('.sheet').removeClass('on').hide().eq(index).addClass('on').fadeIn(300)
    })

    // 공지사항·언론보도 탭 (모바일·태블릿)
    // 선택된 탭만 Tab 키로 들어오고(tabindex 0), 탭끼리는 ←→ Home End로 이동하며 바로 전환
    const $noticeTab = $('.notice_news_tab .tab')
    const $noticeSheet = $('.notice_news_sheet .tab_sheet')
    function selectTab(index, focus) {
        $noticeTab.removeClass('on').attr({'aria-selected': 'false', tabindex: '-1'})
        const $tab = $noticeTab.eq(index).addClass('on').attr({'aria-selected': 'true', tabindex: '0'})
        $noticeSheet.removeClass('on_sheet').attr('hidden', '')
            .eq(index).addClass('on_sheet').removeAttr('hidden')
        if (focus) $tab.trigger('focus')
    }
    $noticeTab.on('click', function() { selectTab($noticeTab.index(this)) })
    $noticeTab.on('keydown', function(e) {
        const last = $noticeTab.length - 1
        const cur = $noticeTab.index(this)
        const next = {ArrowRight: cur === last ? 0 : cur + 1, ArrowLeft: cur === 0 ? last : cur - 1, Home: 0, End: last}[e.key]
        if (next === undefined) return
        e.preventDefault()
        selectTab(next, true)
    })
})    // jqueary

