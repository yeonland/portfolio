// 자료실 > 발간보고서: JSON 목록 불러오기 · 지역/연도/검색어 필터 · 페이지 나누기 · CSV 다운로드
$(function() {
    const PER_PAGE = 10
    const $form = $('.report_search')
    const $region = $('#report_region')
    const $year = $('#report_year')
    const $keyword = $('#report_keyword')
    const $count = $('.report_count')
    const $tbody = $('.report_table tbody')
    const $paging = $('.report_paging')
    const $download = $('.btn_download')

    let reports = []
    let filtered = []
    let page = 1

    // 지역 '경남 창원시' → 시도 '경남'
    function sido(region) {
        return region.split(' ')[0]
    }

    // 주소창 값(?region=경남&year=2024&keyword=김해&page=2)으로 상태 복원
    function readUrl() {
        const q = new URLSearchParams(location.search)
        $region.val(q.get('region') || '')
        $year.val(q.get('year') || '')
        $keyword.val(q.get('keyword') || '')
        page = Math.max(1, parseInt(q.get('page'), 10) || 1)
    }
    function writeUrl() {
        const q = new URLSearchParams()
        if ($region.val()) q.set('region', $region.val())
        if ($year.val()) q.set('year', $year.val())
        if ($keyword.val().trim()) q.set('keyword', $keyword.val().trim())
        if (page > 1) q.set('page', page)
        const qs = q.toString()
        history.replaceState(null, '', qs ? '?' + qs : location.pathname)
    }

    // 중복 없는 값 목록 (jQuery.unique는 DOM 요소용이라 문자열에는 쓰지 않음)
    function uniq(values) {
        return $.grep(values, function(v, i) { return $.inArray(v, values) === i })
    }

    function fillSelect($select, values) {
        $.each(values, function(_, v) {
            $('<option>').val(v).text(v).appendTo($select)
        })
    }

    function applyFilter() {
        const region = $region.val()
        const year = $year.val()
        const keyword = $keyword.val().trim().toLowerCase()
        filtered = $.grep(reports, function(r) {
            if (region && sido(r.region) !== region) return false
            if (year && r.date.slice(0, 4) !== year) return false
            if (keyword && (r.title + ' ' + r.site + ' ' + r.permit).toLowerCase().indexOf(keyword) === -1) return false
            return true
        })
    }

    function renderList() {
        const total = filtered.length
        const pages = Math.max(1, Math.ceil(total / PER_PAGE))
        page = Math.min(page, pages)
        const start = (page - 1) * PER_PAGE

        $count.html(total
            ? '전체 <strong>' + total + '</strong>건 · ' + page + '/' + pages + '쪽'
            : '검색 결과가 없습니다.')
        $download.prop('disabled', total === 0)

        $tbody.empty()
        if (!total) {
            $('<tr class="empty">').append(
                $('<td colspan="5">').text('조건에 맞는 보고서가 없습니다. 검색어나 지역·연도를 바꿔 보세요.')
            ).appendTo($tbody)
        }
        $.each(filtered.slice(start, start + PER_PAGE), function(i, r) {
            $('<tr>').append(
                $('<td class="col_no" data-label="번호">').text(total - start - i),
                $('<td class="col_title">').append(
                    $('<strong class="title">').text(r.title),
                    $('<span class="site">').append($('<span class="blind">').text('유적명: '), document.createTextNode(r.site))
                ),
                $('<td class="col_region" data-label="지역">').text(r.region),
                $('<td class="col_permit" data-label="허가번호">').text(r.permit),
                $('<td class="col_date" data-label="제출일">').append($('<time>').attr('datetime', r.date).text(r.date.replace(/-/g, '.')))
            ).appendTo($tbody)
        })
        renderPaging(pages)
        writeUrl()
    }

    function renderPaging(pages) {
        $paging.empty()
        if (pages <= 1) return
        const $ul = $('<ul>')
        function add(label, target, opts) {
            const $btn = $('<button type="button">').text(label).attr('data-page', target)
            if (opts && opts.aria) $btn.attr('aria-label', opts.aria)
            if (opts && opts.current) $btn.attr('aria-current', 'page')
            if (opts && opts.disabled) $btn.prop('disabled', true)
            $('<li>').append($btn).appendTo($ul)
        }
        add('이전', page - 1, {aria: '이전 페이지', disabled: page === 1})
        for (let p = 1; p <= pages; p++) {
            add(String(p), p, {aria: p + '페이지', current: p === page})
        }
        add('다음', page + 1, {aria: '다음 페이지', disabled: page === pages})
        $paging.append($ul)
    }

    // 쪽을 넘기면 목록 위로 이동하고, 화면 읽기 프로그램이 바뀐 건수를 읽도록 초점을 옮김
    $paging.on('click', 'button', function() {
        page = Number($(this).attr('data-page'))
        renderList()
        $count.attr('tabindex', '-1').trigger('focus')
    })

    $form.on('submit', function(e) {
        e.preventDefault()
        page = 1
        applyFilter()
        renderList()
    })
    $region.add($year).on('change', function() {
        $form.trigger('submit')
    })
    // reset은 입력값을 지운 뒤 목록을 다시 그림
    $form.on('reset', function() {
        setTimeout(function() { $form.trigger('submit') }, 0)
    })

    // 파일 이름은 영문: 한글 이름은 일부 환경에서 'download'로 바뀌어 받아짐
    // CSV: 엑셀에서 한글이 깨지지 않도록 맨 앞에 BOM(\uFEFF)을 붙임. 현재 검색 결과 전체를 내려받음
    $download.on('click', function() {
        function cell(v) {
            return '"' + String(v).replace(/"/g, '""') + '"'
        }
        const lines = [['번호', '허가번호', '보고서명', '유적명(사업명)', '지역', '제출일'].map(cell).join(',')]
        $.each(filtered, function(i, r) {
            lines.push([filtered.length - i, r.permit, r.title, r.site, r.region, r.date].map(cell).join(','))
        })
        const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {type: 'text/csv;charset=utf-8'})
        const today = new Date().toISOString().slice(0, 10).replace(/-/g, '')
        const $a = $('<a>').attr({href: URL.createObjectURL(blob), download: 'hanhwa_reports_' + today + '.csv'})
        $a.appendTo('body')[0].click()
        // 바로 해제하면 일부 브라우저에서 파일 이름 없이 받아지므로 잠시 뒤 해제
        setTimeout(function() { URL.revokeObjectURL($a.attr('href')); $a.remove() }, 1000)
    })

    $.getJSON('../data/reports.json')
        .done(function(data) {
            // 제출일 최신순
            reports = data.sort(function(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0 })

            const regions = uniq($.map(reports, function(r) { return sido(r.region) })).sort(function(a, b) {
                if (a === '기타') return 1
                if (b === '기타') return -1
                return a.localeCompare(b, 'ko')
            })
            const years = uniq($.map(reports, function(r) { return r.date.slice(0, 4) })).sort().reverse()
            fillSelect($region, regions)
            fillSelect($year, years)

            readUrl()
            applyFilter()
            renderList()
        })
        .fail(function() {
            $count.text('목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
        })
})
