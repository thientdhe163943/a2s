(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Menu dịch vụ và menu điện thoại */
  var nutMenu = $('.nut-menu'), menu = $('#menu-dv'), nutMob = $('.nut-mobile'), nav = $('#dieu-huong');
  function moMenu(mo) { nutMenu.setAttribute('aria-expanded', mo); menu.hidden = !mo; }
  function moMob(mo) {
    nutMob.setAttribute('aria-expanded', mo); nav.classList.toggle('mo', mo);
    $('.an', nutMob).textContent = mo ? 'Đóng menu' : 'Mở menu';
    document.documentElement.classList.toggle('khoa', mo); if (!mo) moMenu(false);
  }
  nutMenu.addEventListener('click', function () { moMenu(menu.hidden); });
  nutMob.addEventListener('click', function () { moMob(!nav.classList.contains('mo')); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.co-menu') && !nav.classList.contains('mo')) moMenu(false);
  });
  window.matchMedia('(min-width:1021px)').addEventListener('change', function (m) { if (m.matches) moMob(false); });

  /* Bảng hỗ trợ */
  var htNut = $('.ho-tro-nut'), ht = $('#ho-tro');
  function moHt(mo) { ht.hidden = !mo; htNut.setAttribute('aria-expanded', mo); if (mo) $('a', ht).focus(); else htNut.focus(); }
  htNut.addEventListener('click', function () { moHt(ht.hidden); });
  $('.ho-tro-dong').addEventListener('click', function () { moHt(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!ht.hidden) return moHt(false);
    if (!menu.hidden) { moMenu(false); return nutMenu.focus(); }
    if (nav.classList.contains('mo')) { moMob(false); nutMob.focus(); }
  });

  /* Trang chủ: đổi hình theo dịch vụ đang chọn */
  $$('.chon-ds a').forEach(function (a) {
    function chon() {
      $$('.chon-ds a').forEach(function (x) { x.classList.toggle('dang', x === a); });
      $$('.chon-hinh img').forEach(function (i, n) { i.classList.toggle('dang', n === +a.dataset.hinh); });
    }
    a.addEventListener('mouseenter', chon); a.addEventListener('focus', chon);
  });

  /* Lịch thuế */
  var THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function ngay(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function homNay() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function con(s) { return Math.round((ngay(s) - homNay()) / 864e5); }
  function dm(s) { var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function conChu(n) { return n < 0 ? 'Đã qua' : n === 0 ? 'Hôm nay' : 'Còn ' + n + ' ngày'; }
  function gom(loai) {
    var kq = [];
    (window.LICH || []).filter(function (x) { return x.ai.indexOf(loai) > -1; }).forEach(function (x) {
      var c = kq[kq.length - 1];
      if (c && c.ngay === x.ngay) c.viec.push(x); else kq.push({ ngay: x.ngay, goc: x.goc, viec: [x] });
    });
    return kq;
  }
  $$('[data-han]').forEach(function (o) {
    var ds = gom(o.dataset.han).filter(function (x) { return con(x.ngay) >= 0; }).slice(0, 3);
    if (!ds.length) return;
    o.innerHTML = ds.map(function (x) {
      var n = ngay(x.ngay);
      return '<li><p class="han-ngay"><b>' + ('0' + n.getDate()).slice(-2) + '</b><span>tháng ' + (n.getMonth() + 1) + '<br>' + n.getFullYear() + '</span></p><p class="han-con">' + conChu(con(x.ngay)) + '</p><h3>' + x.viec[0].ten + '</h3><p>' + x.viec[0].ct + '.</p></li>';
    }).join('');
  });
  var lich = $('#lich');
  if (lich) {
    var loai = 'quy', h = location.hash.slice(1), oh = h && $('input[name=loai][value="' + h.replace(/\W/g, '') + '"]');
    if (oh) { oh.checked = true; loai = oh.value; }
    var ve = function () {
      var ke = false, ds = gom(loai);
      lich.innerHTML = ds.map(function (x) {
        var c = con(x.ngay), n = ngay(x.ngay), l = c < 0 ? 'qua' : '';
        if (c >= 0 && !ke) { ke = true; l = 'ke'; }
        return '<li class="' + l + '"><div class="lich-ngay"><b>' + ('0' + n.getDate()).slice(-2) + '</b><span>tháng ' + (n.getMonth() + 1) + '<br>' + THU[n.getDay()] + '</span></div><div>' +
          x.viec.map(function (v) { return '<h2>' + v.ten + '</h2><p>' + v.ct + '.</p>'; }).join('') +
          (x.goc ? '<p class="lich-goc">Hạn gốc ' + dm(x.goc) + ' trùng ngày nghỉ</p>' : '') + '</div><p class="lich-con">' + (l === 'ke' ? 'Hạn kế tiếp<br>' : '') + conChu(c) + '</p></li>';
      }).join('');
      $('#lich-bao').textContent = ds.length + ' hạn trong lịch';
    };
    ve();
    $$('input[name=loai]').forEach(function (i) { i.addEventListener('change', function () { loai = i.value; ve(); }); });
    $('#tai-lich').addEventListener('click', function () {
      var z = function (s) { return s.replace(/-/g, ''); }, tiep = function (s) { var d = ngay(s); d.setDate(d.getDate() + 1); return '' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); };
      var gap = function (s) { var o = '', b = 0; Array.from(s).forEach(function (k) { var n = new TextEncoder().encode(k).length; if (b + n > 73) { o += '\r\n '; b = 1; } o += k; b += n; }); return o; };
      var tx = function (s) { return s.replace(/([,;\\])/g, '\\$1'); };
      var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//A2S//Lich thue 2027//VI', 'CALSCALE:GREGORIAN'];
      gom(loai).forEach(function (x) {
        L.push('BEGIN:VEVENT', 'UID:' + z(x.ngay) + '-' + loai + '@a2s-lich-thue', 'DTSTAMP:20261226T000000Z', 'DTSTART;VALUE=DATE:' + z(x.ngay), 'DTEND;VALUE=DATE:' + tiep(x.ngay),
          'SUMMARY:' + tx('Hạn thuế: ' + x.viec.map(function (v) { return v.ten; }).join('; ')), 'DESCRIPTION:' + tx(x.viec.map(function (v) { return v.ct; }).join('. ')),
          'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hạn thuế sắp tới', 'TRIGGER:-P5D', 'END:VALARM', 'END:VEVENT');
      });
      L.push('END:VCALENDAR');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.map(gap).join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'lich-thue-2027-' + loai + '.ics'; document.body.appendChild(a); a.click(); a.remove();
      var b = this; b.textContent = 'Đã tải lịch'; setTimeout(function () { b.textContent = 'Tải lịch về máy'; }, 2500);
    });
  }

  /* Lọc tin tức */
  var loc = $('#loc');
  if (loc) {
    var bo = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
    var lam = function () {
      var q = bo(loc.q.value.trim()), l = loc.loai.value, n = 0;
      $$('#ds-tin .tin').forEach(function (t) { var ok = (!l || t.dataset.loai === l) && bo(t.dataset.tim).indexOf(q) > -1; t.hidden = !ok; if (ok) n++; });
      $('#dem').textContent = n + ' bài viết'; $('#trong').hidden = n > 0;
    };
    loc.addEventListener('input', lam); loc.addEventListener('submit', function (e) { e.preventDefault(); lam(); });
    loc.addEventListener('reset', function () { setTimeout(lam); });
  }

  /* Biểu mẫu liên hệ */
  var f = $('#bieu-mau');
  if (f) {
    var dv = new URLSearchParams(location.search).get('dich-vu'); if (dv) { f.dv.value = dv; if (f.dv.selectedIndex < 0) f.dv.value = ''; }
    var kt = {
      ten: function (v) { return v ? '' : 'Nhập họ và tên để A2S biết cách xưng hô.'; },
      sdt: function (v) { return /^(\+?84|0)\d{8,10}$/.test(v.replace(/[\s.\-()]/g, '')) ? '' : 'Nhập số điện thoại, ví dụ 0901 234 567.'; },
      em: function (v) { return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Email cần có dạng ten@congty.vn.'; },
      nd: function (v) { return v ? '' : 'Mô tả ngắn việc bạn đang cần.'; }
    };
    var xem = function (k) {
      var loi = kt[k](f[k].value.trim()), o = $('#' + k + '-loi'); o.textContent = loi;
      if (loi) f[k].setAttribute('aria-invalid', 'true'); else f[k].removeAttribute('aria-invalid');
      f[k].setAttribute('aria-describedby', (k === 'nd' ? 'nd-gy ' : '') + k + '-loi'); return !loi;
    };
    Object.keys(kt).forEach(function (k) {
      f[k].addEventListener('blur', function () { if (f[k].value) xem(k); });
      f[k].addEventListener('input', function () { if (f[k].hasAttribute('aria-invalid')) xem(k); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var hong = Object.keys(kt).filter(function (k) { return !xem(k); });
      if (hong.length) return f[hong[0]].focus();
      var v = function (k) { return f[k].value.trim(); }, ten = f.dv.value ? f.dv.options[f.dv.selectedIndex].text : 'Tư vấn chung';
      var chu = ['Họ và tên: ' + v('ten'), 'Số điện thoại: ' + v('sdt'), v('em') && 'Email: ' + v('em'), v('cty') && 'Công ty hoặc cửa hàng: ' + v('cty'), 'Dịch vụ quan tâm: ' + ten].filter(Boolean).join('\n') + '\n\n' + v('nd');
      $('#bn-chu').textContent = chu;
      var m = $('#bn-mail'), z = $('#bn-zalo'), bao = $('#bn-bao');
      m.hidden = !f.dataset.email; z.hidden = !f.dataset.zalo;
      if (f.dataset.email) m.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent('Yêu cầu tư vấn: ' + ten) + '&body=' + encodeURIComponent(chu);
      if (f.dataset.zalo) z.href = 'https://zalo.me/' + f.dataset.zalo;
      bao.textContent = f.dataset.email ? 'Kiểm tra nội dung rồi bấm Gửi trong ứng dụng email của bạn.' : 'Sao chép nội dung và gửi cho A2S qua kênh liên hệ bạn đang dùng.';
      var b = $('#ban-nhap'); b.hidden = false; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'center' });
    });
    $('#bn-chep').addEventListener('click', function () {
      var t = $('#bn-chu'), bao = $('#bn-bao');
      var tay = function () { var r = document.createRange(); r.selectNodeContents(t); var s = getSelection(); s.removeAllRanges(); s.addRange(r); return document.execCommand('copy'); };
      var xong = function (ok) { bao.textContent = ok ? 'Đã sao chép.' : 'Trình duyệt chặn sao chép. Nội dung đã được chọn, hãy nhấn Ctrl+C.'; };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t.textContent).then(function () { xong(true); }, function () { xong(tay()); }); else xong(tay());
    });
  }
})();
