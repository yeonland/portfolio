$(function() {
    $('.slide:gt(0)').hide()
    setInterval(function(){
        // 사진이 겹쳐 바뀌는 동안 이전 사진 글자는 먼저 숨겨 글자끼리 겹치지 않게
        const $cur = $('.slide:first')
        $cur.find('span').fadeOut(300)
        $cur.fadeOut(2000, function() { $(this).find('span').show() }).next().fadeIn(2000)
        $cur.appendTo('.slide-wrap')
    }, 4000)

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
    
    // TOP 버튼은 PC(1025px~)에만 스타일이 있음.
    // fadeIn이 넣는 인라인 display: block이 CSS의 display: none을 덮어써,
    // 모바일·태블릿에서 스타일 없는 ↑가 본문 사이에 나타나 페이지가 밀리던 문제 → PC에서만 표시
    const pcMq = window.matchMedia('(min-width: 1025px)')
    $(window).scroll(function() {
        const down = $(this).scrollTop() >= 200
        $('.header_outer').toggleClass('fixed', down)
        if (down && pcMq.matches) {
            $('.btn_top').fadeIn(500)
        } else {
            $('.btn_top').fadeOut(500)
        }
    })    // scroll_event
    // PC에서 TOP 버튼이 보이는 상태로 화면을 줄이면 바로 숨김
    pcMq.addEventListener('change', function(e) {
        if (!e.matches) $('.btn_top').stop(true).hide()
    })
    $('.btn_top').click(function(){
        $(window).scrollTo(this.hash || 0, 500)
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

    // 현장공개
    $('.open_img_btn').click(function() {
        // 1. 클릭한 버튼의 인덱스 가져오기
        let index = $(this).data('index');
        
        // 2. 버튼 활성화 상태 표시
        $('.open_img_btn').removeClass('on');
        $(this).addClass('on');

        // 3. 모든 sheet 숨기기 + 선택한 인덱스만 fade 효과로 보여주기
        $('.sheet').removeClass('on').hide().eq(index).addClass('on').fadeIn(300);
    });
    // 공지사항 탭
    const $noticeTab = $('.notice_news_tab .tab');
    const $noticeSheet = $('.notice_news_sheet .tab_sheet');

    $noticeTab.on('click', function () {
        const index = $noticeTab.index(this);

        $noticeTab
            .removeClass('on')
            .attr('aria-selected', 'false');

        $(this)
            .addClass('on')
            .attr('aria-selected', 'true');

        $noticeSheet
            .removeClass('on_sheet')
            .eq(index)
            .addClass('on_sheet');
    });
})    // jqueary

