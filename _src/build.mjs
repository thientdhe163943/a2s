// Dựng toàn bộ trang web: node _src/build.mjs (chạy trong thư mục website)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import C from './config.mjs';
import DV from './dichvu.mjs';
import LICH from './lichthue.mjs';
import TIN from './tintuc.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NGAY = '26/12/2026';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cho = '<span class="chua-co">Đang cập nhật</span>';
const tel = C.dienThoai.replace(/\D/g, '');
const lienhe = {
  dt: C.dienThoai ? `<a href="tel:${tel}">${esc(C.dienThoai)}</a>` : cho,
  email: C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : cho,
  zalo: C.zalo ? `<a href="https://zalo.me/${C.zalo.replace(/\D/g, '')}">${esc(C.zalo)}</a>` : cho,
  diaChi: C.diaChi ? esc(C.diaChi) : cho, mst: C.maSoThue ? esc(C.maSoThue) : cho,
  gio: C.gioLamViec ? esc(C.gioLamViec) : cho, ten: esc(C.tenPhapLy || C.ten),
};
const chev = '<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrow = '<svg class="arr" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="m2 2 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const img = (r, n, alt, w, h, extra = 'loading="lazy"') => `<img src="${r}assets/img/${n}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${extra} decoding="async">`;

const NAV = [['index', 'Trang chủ'], ['ve-chung-toi', 'Về chúng tôi'], ['dich-vu', 'Dịch vụ'], ['lich-thue', 'Lịch thuế'], ['tin-tuc', 'Tin tức'], ['tuyen-dung', 'Tuyển dụng']];

function header(r, muc) {
  const item = ([k, t]) => {
    const cur = muc === k ? ' aria-current="page"' : '';
    if (k !== 'dich-vu') return `<li><a href="${r}${k}.html"${cur}>${t}</a></li>`;
    return `<li class="co-menu"><button type="button" class="nut-menu" aria-expanded="false" aria-controls="menu-dv"${muc === k ? ' data-current' : ''}>${t} ${chev}</button>
<div class="menu-dv" id="menu-dv" hidden><div class="menu-dau"><p>Chọn việc bạn đang cần</p><a href="${r}dich-vu.html">Xem tất cả dịch vụ</a></div>
<ul>${DV.map(d => `<li><a href="${r}dich-vu/${d.slug}.html"><span class="dau">${img(r, d.head, '', 176, 176)}</span><span><strong>${d.ten}</strong><span>${d.cho}</span></span></a></li>`).join('')}</ul></div></li>`;
  };
  return `<a class="bo-qua" href="#noi-dung">Đến nội dung</a>
<header class="dau-trang"><div class="khung dau-trong"><a class="logo" href="${r}index.html" aria-label="${esc(C.ten)}, trang chủ">${img(r, 'logo-ngang', C.ten, 1000, 176, '')}</a>
<nav class="dieu-huong" id="dieu-huong" aria-label="Điều hướng chính"><ul class="cap1">${NAV.map(item).join('')}<li class="chi-mobile"><a href="${r}lien-he.html"${muc === 'lien-he' ? ' aria-current="page"' : ''}>Liên hệ</a></li></ul></nav>
<a class="nut nut-xanh nut-nho nut-lien-he" href="${r}lien-he.html">Liên hệ</a>
<button type="button" class="nut-mobile" aria-expanded="false" aria-controls="dieu-huong"><span class="an">Mở menu</span><i></i><i></i><i></i></button></div></header>`;
}

function footer(r) {
  return `<footer class="chan"><div class="khung"><div class="chan-luoi">
<div class="chan-gt">${img(r, 'logo-mau', C.ten, 1100, 760)}<p>Dịch vụ kế toán, thuế và thành lập doanh nghiệp cho công ty nhỏ, công ty mới và hộ kinh doanh.</p><a class="nut nut-xanh" href="${r}lien-he.html">Liên hệ tư vấn ${arrow}</a></div>
<div><h2>Khám phá</h2><ul><li><a href="${r}ve-chung-toi.html">Về chúng tôi</a></li><li><a href="${r}lich-thue.html">Lịch thuế 2027</a></li><li><a href="${r}tin-tuc.html">Tin tức</a></li><li><a href="${r}tuyen-dung.html">Tuyển dụng</a></li></ul></div>
<div><h2>Dịch vụ</h2><ul>${DV.map(d => `<li><a href="${r}dich-vu/${d.slug}.html">${d.ten}</a></li>`).join('')}</ul></div>
<div><h2>Liên hệ</h2><dl><dt>Điện thoại</dt><dd>${lienhe.dt}</dd><dt>Email</dt><dd>${lienhe.email}</dd><dt>Địa chỉ</dt><dd>${lienhe.diaChi}</dd></dl></div></div>
<div class="chan-duoi"><div><p>© 2026 ${lienhe.ten}</p><p>Mã số thuế: ${lienhe.mst}</p></div><ul><li><a href="${r}chinh-sach-du-lieu.html">Chính sách dữ liệu</a></li><li><a href="#dau">Về đầu trang</a></li></ul></div></div></footer>
<div class="ho-tro"><section class="ho-tro-bang" id="ho-tro" hidden aria-labelledby="ht-ten"><div class="ho-tro-dau"><h2 id="ht-ten">Bạn cần hỗ trợ gì?</h2><button type="button" class="ho-tro-dong" aria-label="Đóng bảng hỗ trợ">×</button></div>
<ul><li><a href="${r}lien-he.html"><strong>Gửi yêu cầu tư vấn</strong><span>Mô tả việc bạn cần, A2S xem và phản hồi</span></a></li><li><a href="${r}lich-thue.html"><strong>Xem hạn nộp thuế</strong><span>Lịch năm 2027 theo loại hình của bạn</span></a></li><li><a href="${r}dich-vu.html"><strong>Tìm dịch vụ phù hợp</strong><span>Sáu nhóm việc A2S nhận làm</span></a></li></ul>
<p>Điện thoại: ${lienhe.dt}<br>Zalo: ${lienhe.zalo}</p></section>
<button type="button" class="ho-tro-nut" aria-expanded="false" aria-controls="ho-tro"><span>Hỗ trợ</span>${img(r, 'h-luong', '', 176, 176)}</button></div>`;
}

function trang(file, { ten, mota, muc, than, js = '', anh = 'chia-se.jpg' }) {
  const r = '../'.repeat(file.split('/').length - 1);
  const goc = C.tenMien.replace(/\/$/, '');
  const tieude = file === 'index.html' ? `${C.ten} | ${ten}` : `${ten} | ${C.ten}`;
  const ld = file === 'index.html' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'AccountingService', name: C.tenPhapLy || C.ten, alternateName: C.tenNgan, ...(goc && { url: goc }), ...(C.dienThoai && { telephone: C.dienThoai }), ...(C.email && { email: C.email }), ...(C.diaChi && { address: C.diaChi }) })}</script>` : '';
  const html = `<!DOCTYPE html>
<html lang="vi" id="dau"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tieude)}</title><meta name="description" content="${esc(mota)}">
<meta property="og:title" content="${esc(tieude)}"><meta property="og:description" content="${esc(mota)}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN">${goc ? `<meta property="og:image" content="${goc}/assets/img/${anh}"><link rel="canonical" href="${goc}/${file === 'index.html' ? '' : file}">` : ''}
<meta name="theme-color" content="#ffffff"><link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${r}assets/fonts/signika-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}assets/css/style.css">${ld}</head>
<body>${header(r, muc)}
<main id="noi-dung">${than(r)}</main>
${footer(r)}
${js.includes('lich') ? `<script src="${r}assets/js/lich-du-lieu.js"></script>` : ''}<script src="${r}assets/js/main.js"></script></body></html>`;
  const p = join(OUT, file); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, html.replaceAll('{{root}}', r)); return file;
}
const vet = (r, ...a) => `<nav class="vet" aria-label="Vị trí trang"><ol><li><a href="${r}index.html">Trang chủ</a></li>${a.map(x => Array.isArray(x) ? `<li><a href="${r}${x[1]}">${x[0]}</a></li>` : `<li aria-current="page">${x}</li>`).join('')}</ol></nav>`;
const theTin = (r, t, h = 'h3') => `<article class="tin" data-loai="${t.loai}" data-tim="${esc((t.ten + ' ' + t.tom).toLowerCase())}"><a href="${r}tin-tuc/${t.slug}.html"><span class="tin-anh nen-${t.nen}">${img(r, t.img, '', 960, 600)}</span><span class="tin-loai">${t.loai}</span><${h}>${t.ten}</${h}></a><p>${t.tom}</p></article>`;
const files = [];

files.push(trang('index.html', {
  ten: 'Dịch vụ kế toán, thuế và thành lập doanh nghiệp', mota: 'Asia Accounting Service nhận làm kế toán trọn gói, khai thuế, quyết toán, tiền lương và thành lập doanh nghiệp cho công ty nhỏ và hộ kinh doanh.', muc: 'index', js: 'lich',
  than: r => `<section class="hero" aria-labelledby="h1"><div class="hero-trong"><div class="hero-chu"><img class="hero-logo" src="${r}assets/img/logo-trang.webp" alt="${esc(C.ten)}. Trung thực, tận tâm, chính xác" width="1100" height="760" fetchpriority="high">
<h1 id="h1">Sổ sách rõ ràng. Thuế đúng hạn.</h1><div class="hero-nut"><a class="nut nut-trang" href="${r}lien-he.html">Liên hệ tư vấn ${arrow}</a><a class="lien-trang" href="${r}dich-vu.html">Xem dịch vụ</a></div></div>
<div class="hero-hinh"><img class="hero-doi" src="${r}assets/img/hero-1760.webp" srcset="${r}assets/img/hero-960.webp 960w, ${r}assets/img/hero-1760.webp 1760w" sizes="(max-width:960px) 96vw, 60vw" alt="Đội năm robot kế toán của A2S mặc đồ công sở, đứng trước biểu tượng công ty: robot trưởng nhóm đội mũ, mặc vest nâng đồng xu, các robot còn lại cầm con dấu, bút, sổ kèm hóa đơn và kính lúp" width="1760" height="997" fetchpriority="high">
${[['calc', 5, 27, 9, 5.2, -.6], ['inv', 14, 7, 8.5, 6.1, -2.1], ['cal', 26, -6, 8, 5.7, -3.4], ['pct', 65, -6, 8, 6.3, -4], ['shield', 77, 7, 8.5, 5.6, -1.2], ['bars', 86, 27, 9, 6.4, -3]].map(([k, x, y, w, t, d]) => `<img class="bay" src="${r}assets/img/t-${k}.webp" alt="" width="260" height="260" style="left:${x}%;top:${y}%;width:${w}%;--t:${t}s;--d:${d}s">`).join('')}</div></div></section>

<section class="muc" aria-labelledby="chon"><div class="khung"><h2 id="chon">Bạn đang cần làm việc gì?</h2>
<div class="chon"><ul class="chon-ds">${DV.map((d, i) => `<li><a href="${r}dich-vu/${d.slug}.html" data-hinh="${i}"${i ? '' : ' class="dang"'}><span class="dau">${img(r, d.head, '', 176, 176)}</span><span><strong>${d.ten}</strong><span>${d.ngan}</span></span>${arrow}</a></li>`).join('')}</ul>
<div class="chon-hinh" aria-hidden="true">${DV.map((d, i) => img(r, d.img, '', 1100, 825, `loading="lazy"${i ? '' : ' class="dang"'}`)).join('')}</div></div></div></section>

<section class="muc han" aria-labelledby="han"><div class="khung"><div class="dau-muc"><div><h2 id="han">Hạn thuế sắp tới</h2><p>Dành cho công ty khai thuế theo quý. Hạn đã tính lùi khi trùng ngày nghỉ.</p></div><a class="lien" href="${r}lich-thue.html">Xem lịch cả năm</a></div>
<ol class="han-ds" data-han="quy"><li class="han-cho">Lịch hiện ở trang <a href="${r}lich-thue.html">Lịch thuế</a>.</li></ol></div></section>

<section class="muc" aria-labelledby="buoc"><div class="khung"><h2 id="buoc">Bắt đầu làm việc cùng A2S</h2><ol class="buoc"><li><h3>Gửi thông tin</h3><p>Cho biết loại hình, số hóa đơn mỗi tháng và việc đang vướng.</p></li><li><h3>Xem hồ sơ</h3><p>A2S kiểm tra tình trạng thuế và sổ sách hiện có trước khi báo phí.</p></li><li><h3>Thống nhất việc</h3><p>Hợp đồng ghi rõ ai làm gì, gửi chứng từ ngày nào, nhận báo cáo ngày nào.</p></li><li><h3>Làm theo kỳ</h3><p>Mỗi kỳ bạn duyệt số thuế trước khi A2S nộp tờ khai.</p></li></ol></div></section>

<section class="muc nen" aria-labelledby="tin"><div class="khung"><div class="dau-muc"><h2 id="tin">Tin thuế và kế toán</h2><a class="lien" href="${r}tin-tuc.html">Xem tất cả tin</a></div><div class="tin-luoi">${TIN.slice(0, 3).map(t => theTin(r, t)).join('')}</div></div></section>`,
}));

files.push(trang('ve-chung-toi.html', {
  ten: 'Về chúng tôi', mota: 'Asia Accounting Service làm kế toán theo ba nguyên tắc: trung thực, tận tâm, chính xác.', muc: 've-chung-toi',
  than: r => `<section class="muc thu"><div class="khung hai-cot"><div class="khung-hinh">${img(r, 'about', 'Linh vật kế toán của A2S ngồi làm việc cùng sổ sách, máy tính và lịch hạn thuế', 1200, 1080, 'fetchpriority="high"')}</div><div class="van"><h1>Thư gửi khách hàng</h1><p class="chao">Kính gửi Quý khách hàng và Quý đối tác,</p><p>Người mở công ty hay cửa hàng thường giỏi việc bán hàng, làm sản phẩm, chăm khách. Sổ sách và thuế lại là phần dễ bị để đến cuối cùng, trong khi trễ một hạn nộp cũng có thể bị phạt.</p><p>Asia Accounting Service nhận phần việc đó. Chúng tôi ghi sổ, lập tờ khai và giải thích số liệu bằng lời dễ hiểu, để Quý vị biết công ty mình đang ở đâu và cần chuẩn bị gì cho kỳ tới.</p><p>Quý vị luôn được xem số thuế trước khi nộp, và luôn giữ bản lưu của mọi hồ sơ đã gửi đi.</p><p class="ky">Trân trọng,<strong>${lienhe.ten}</strong></p></div></div></section>
<section class="muc nen"><div class="khung"><h2>Ba nguyên tắc làm việc</h2><div class="ba"><div><h3>Trung thực</h3><p>Số liệu sai thì báo sai, kể cả khi lỗi thuộc về chúng tôi. Rủi ro thuế được nói rõ trước khi bạn quyết định.</p></div><div><h3>Tận tâm</h3><p>Nhắc hạn trước khi đến hạn. Câu hỏi về thuế được trả lời bằng ví dụ từ chính hồ sơ của bạn.</p></div><div><h3>Chính xác</h3><p>Sổ kế toán được đối chiếu với ngân hàng, hóa đơn và tờ khai trước khi khóa kỳ.</p></div></div></div></section>
<section class="muc"><div class="khung"><h2>Thông tin công ty</h2><dl class="tt"><div><dt>Tên công ty</dt><dd>${lienhe.ten}</dd></div><div><dt>Mã số thuế</dt><dd>${lienhe.mst}</dd></div><div><dt>Trụ sở</dt><dd>${lienhe.diaChi}</dd></div><div><dt>Giờ làm việc</dt><dd>${lienhe.gio}</dd></div><div><dt>Điện thoại</dt><dd>${lienhe.dt}</dd></div><div><dt>Email</dt><dd>${lienhe.email}</dd></div></dl></div></section>`,
}));

files.push(trang('dich-vu.html', {
  ten: 'Dịch vụ kế toán và thuế', mota: 'Sáu nhóm dịch vụ: kế toán trọn gói, khai thuế, thành lập doanh nghiệp, tiền lương và bảo hiểm, rà soát sổ sách, hộ kinh doanh.', muc: 'dich-vu',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Dịch vụ')}<h1>Dịch vụ kế toán và thuế</h1><p class="dan">Chọn trọn gói hoặc chỉ một phần việc. Phí được báo sau khi A2S xem số lượng chứng từ và tình trạng hồ sơ của bạn.</p></div></section>
<section class="muc nen"><div class="khung"><div class="dv-luoi">${DV.map(d => `<article class="dv" id="${d.slug}"><div class="dv-hinh">${img(r, d.img, '', 1100, 825)}</div><div class="dv-chu"><h2>${d.ten}</h2><p class="dv-cho">${d.cho}</p><p>${d.ngan}</p><a class="lien" href="${r}dich-vu/${d.slug}.html">Xem chi tiết<span class="an"> ${d.ten}</span></a><details><summary>Việc A2S làm</summary><ul>${d.viec.slice(0, 4).map(v => `<li>${v}</li>`).join('')}</ul></details></div></article>`).join('')}</div></div></section>`,
}));

for (const d of DV) files.push(trang(`dich-vu/${d.slug}.html`, {
  ten: d.ten, mota: d.ngan, muc: 'dich-vu',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, ['Dịch vụ', 'dich-vu.html'], d.ten)}<div class="hai-cot giua"><div><h1>${d.ten}</h1><p class="dan">${d.mo}</p><div class="hang-nut"><a class="nut nut-xanh" href="${r}lien-he.html?dich-vu=${d.slug}">Liên hệ tư vấn ${arrow}</a>${d.slug === 'khai-thue-quyet-toan' || d.slug === 'ho-kinh-doanh' ? `<a class="lien" href="${r}lich-thue.html${d.slug === 'ho-kinh-doanh' ? '#hkd' : ''}">Xem hạn nộp thuế</a>` : ''}</div></div><div class="khung-hinh">${img(r, d.img, `Linh vật A2S minh họa dịch vụ ${d.ten.toLowerCase()}`, 1100, 825, 'fetchpriority="high"')}</div></div></div></section>
<section class="muc nen"><div class="khung hai-cot lech"><div><h2>Việc A2S làm</h2><ul class="tich">${d.viec.map(v => `<li>${v}</li>`).join('')}</ul></div><div class="ben"><h2>Bạn chuẩn bị</h2><ul>${d.chuanbi.map(v => `<li>${v}</li>`).join('')}</ul><h2>Bạn nhận được</h2><ul>${d.nhan.map(v => `<li>${v}</li>`).join('')}</ul></div></div></section>
<section class="muc"><div class="khung hep"><h2>Câu hỏi thường gặp</h2>${d.hoi.map(([q, a]) => `<details class="hoi"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="muc khac"><div class="khung"><h2>Dịch vụ khác</h2><ul>${DV.filter(x => x !== d).map(x => `<li><a href="${r}dich-vu/${x.slug}.html"><span class="dau">${img(r, x.head, '', 176, 176)}</span>${x.ten}</a></li>`).join('')}</ul></div></section>`,
}));

files.push(trang('lich-thue.html', {
  ten: 'Lịch thuế năm 2027', mota: 'Tra hạn nộp tờ khai thuế, quyết toán và báo cáo tài chính năm 2027 theo loại hình, tải lịch về điện thoại.', muc: 'lich-thue', js: 'lich',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Lịch thuế')}<h1>Lịch thuế năm 2027</h1><p class="dan">Chọn loại hình để xem các hạn cần nộp. Hạn trùng cuối tuần hoặc ngày lễ đã được tính sang ngày làm việc kế tiếp.</p></div></section>
<section class="muc nen"><div class="khung"><div class="lich-dk"><fieldset class="loai"><legend>Bạn là</legend>${[['quy', 'Công ty khai theo quý'], ['thang', 'Công ty khai theo tháng'], ['hkd', 'Hộ kinh doanh'], ['cn', 'Cá nhân']].map(([k, t], i) => `<label><input type="radio" name="loai" value="${k}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset><button type="button" class="nut nut-vien" id="tai-lich">Tải lịch về máy</button></div><p class="an" role="status" id="lich-bao"></p>
<ol class="lich" id="lich"></ol><noscript><p>Trang này cần JavaScript để hiện lịch. Bạn có thể xem bảng hạn trong bài <a href="${r}tin-tuc/lich-khai-thue-2027.html">Lịch khai thuế năm 2027</a>.</p></noscript>
<div class="ghi-chu"><p>Lịch áp dụng cho công ty có năm tài chính trùng năm dương lịch, lập theo Nghị định 252/2026/NĐ-CP và cập nhật ngày ${NGAY}. Quy định có thể thay đổi, hãy đối chiếu với thông báo của cơ quan thuế trước khi nộp.</p><p>Chưa rõ công ty khai theo tháng hay theo quý? <a href="${r}lien-he.html?dich-vu=khai-thue-quyet-toan">Hỏi A2S</a>.</p></div></div></section>`,
}));

files.push(trang('tin-tuc.html', {
  ten: 'Tin tức thuế và kế toán', mota: 'Thay đổi về thuế, kế toán và việc cần làm cho công ty nhỏ, hộ kinh doanh.', muc: 'tin-tuc',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Tin tức')}<h1>Tin tức thuế và kế toán</h1><p class="dan">Thay đổi về chính sách và việc cần làm, viết cho người không chuyên kế toán.</p></div></section>
<section class="muc sat"><div class="khung"><article class="noi-bat"><a class="tin-anh nen-${TIN[0].nen}" href="${r}tin-tuc/${TIN[0].slug}.html" tabindex="-1" aria-hidden="true">${img(r, TIN[0].img, '', 960, 600, '')}</a><div><h2><a href="${r}tin-tuc/${TIN[0].slug}.html">${TIN[0].ten}</a></h2><p>${TIN[0].tom}</p><a class="nut nut-xanh" href="${r}tin-tuc/${TIN[0].slug}.html">Đọc bài viết ${arrow}</a></div></article>
<form class="loc" id="loc" role="search"><label>Tìm trong bài viết<input type="search" name="q" autocomplete="off"></label><label>Chuyên mục<select name="loai"><option value="">Tất cả</option>${[...new Set(TIN.map(t => t.loai))].map(l => `<option>${l}</option>`).join('')}</select></label><button type="reset" class="lien">Đặt lại</button></form><p class="dem" role="status" id="dem">${TIN.length} bài viết</p>
<div class="tin-luoi" id="ds-tin">${TIN.map(t => theTin(r, t, 'h2')).join('')}</div><p class="trong" id="trong" hidden>Không có bài nào khớp. Thử từ khóa ngắn hơn hoặc bấm Đặt lại.</p></div></section>`,
}));

for (const t of TIN) files.push(trang(`tin-tuc/${t.slug}.html`, {
  ten: t.ten, mota: t.tom, muc: 'tin-tuc', js: '',
  than: r => `<article class="bai"><div class="khung hep">${vet(r, ['Tin tức', 'tin-tuc.html'], t.loai)}<h1>${t.ten}</h1><p class="dan">${t.tom}</p><p class="ngay">Cập nhật ngày ${NGAY}</p></div><div class="khung vua"><div class="tin-anh lon nen-${t.nen}">${img(r, t.img, '', 960, 600, 'fetchpriority="high"')}</div></div><div class="khung hep chu">${t.than}<aside class="nguon"><h2>Nguồn tham khảo</h2><ul>${t.nguon.map(([a, b]) => `<li><a href="${b}" rel="noopener" target="_blank">${a}</a></li>`).join('')}</ul><p>Bài viết cung cấp thông tin chung. Trường hợp cụ thể của bạn cần được kiểm tra theo hồ sơ và văn bản đang có hiệu lực.</p></aside><p><a class="nut nut-xanh" href="${r}lien-he.html">Hỏi A2S về trường hợp của bạn ${arrow}</a></p></div></article>
<section class="muc nen"><div class="khung"><h2>Bài viết khác</h2><div class="tin-luoi">${TIN.filter(x => x !== t).slice(0, 3).map(x => theTin(r, x)).join('')}</div></div></section>`,
}));

const VT = C.viTriTuyenDung;
files.push(trang('tuyen-dung.html', {
  ten: 'Tuyển dụng', mota: 'Vị trí đang tuyển và cách ứng tuyển tại Asia Accounting Service.', muc: 'tuyen-dung',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Tuyển dụng')}<div class="hai-cot giua"><div><h1>Làm kế toán cùng A2S</h1><p class="dan">Công việc cần người cẩn thận với con số và nói chuyện dễ hiểu với khách hàng.</p></div><div class="khung-hinh">${img(r, 's-ra-soat', 'Linh vật A2S cầm kính lúp bên chồng hồ sơ', 1100, 825, 'fetchpriority="high"')}</div></div></div></section>
<section class="muc nen"><div class="khung hep"><h2>Vị trí đang tuyển</h2>${VT.length ? VT.map(v => `<details class="hoi"><summary>${esc(v.ten)}<small>${esc([v.noi, v.hinhThuc].filter(Boolean).join(', '))}</small></summary><ul>${(v.moTa || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul></details>`).join('') : `<div class="rong"><p><strong>Hiện chưa có vị trí nào được đăng.</strong></p><p>Bạn vẫn có thể gửi hồ sơ. A2S lưu lại và liên hệ khi có vị trí phù hợp.</p></div>`}</div></section>
<section class="muc"><div class="khung"><h2>Quy trình ứng tuyển</h2><ol class="buoc"><li><h3>Gửi hồ sơ</h3><p>Gửi CV tới email ${lienhe.email}, tiêu đề ghi vị trí và họ tên.</p></li><li><h3>Trao đổi</h3><p>Hai bên nói về kinh nghiệm, phạm vi công việc và chế độ.</p></li><li><h3>Bài thử</h3><p>Xử lý một bộ chứng từ mẫu để xem cách bạn làm việc.</p></li><li><h3>Nhận việc</h3><p>Bắt đầu với một nhóm khách hàng nhỏ, có người hướng dẫn.</p></li></ol></div></section>`,
}));

files.push(trang('lien-he.html', {
  ten: 'Liên hệ', mota: 'Gửi yêu cầu tư vấn kế toán, thuế và thành lập doanh nghiệp tới Asia Accounting Service.', muc: 'lien-he',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Liên hệ')}<h1>Liên hệ A2S</h1><p class="dan">Cho biết bạn đang cần làm việc gì. Biểu mẫu sẽ soạn sẵn nội dung để bạn kiểm tra rồi gửi.</p></div></section>
<section class="muc sat"><div class="khung hai-cot lech"><div><h2>Bạn cần tư vấn gì?</h2><p class="nho">Các ô có dấu * cần điền.</p>
<form id="bieu-mau" novalidate data-email="${esc(C.email)}" data-zalo="${esc(C.zalo.replace(/\D/g, ''))}"><div class="doi"><div class="o"><label for="ten">Họ và tên *</label><input id="ten" name="ten" autocomplete="name" required><p class="loi" id="ten-loi"></p></div><div class="o"><label for="sdt">Số điện thoại *</label><input id="sdt" name="sdt" type="tel" inputmode="tel" autocomplete="tel" required><p class="loi" id="sdt-loi"></p></div></div>
<div class="doi"><div class="o"><label for="em">Email</label><input id="em" name="em" type="email" autocomplete="email"><p class="loi" id="em-loi"></p></div><div class="o"><label for="cty">Tên công ty hoặc cửa hàng</label><input id="cty" name="cty" autocomplete="organization"></div></div>
<div class="o"><label for="dv">Dịch vụ bạn quan tâm</label><select id="dv" name="dv"><option value="">Chưa xác định</option>${DV.map(d => `<option value="${d.slug}">${d.ten}</option>`).join('')}</select></div>
<div class="o"><label for="nd">Nội dung *</label><p class="nho" id="nd-gy">Ví dụ: loại hình, số hóa đơn mỗi tháng và việc đang vướng.</p><textarea id="nd" name="nd" rows="5" required aria-describedby="nd-gy"></textarea><p class="loi" id="nd-loi"></p></div>
<button class="nut nut-xanh" type="submit">Soạn nội dung ${arrow}</button><p class="nho">Trang web không lưu thông tin bạn nhập. Xem <a href="${r}chinh-sach-du-lieu.html">Chính sách dữ liệu</a>.</p></form>
<section class="ban-nhap" id="ban-nhap" hidden tabindex="-1" aria-labelledby="bn-ten"><h3 id="bn-ten">Nội dung đã soạn</h3><pre id="bn-chu"></pre><div class="hang-nut"><a class="nut nut-xanh" id="bn-mail" hidden>Mở ứng dụng email</a><a class="nut nut-vien" id="bn-zalo" hidden target="_blank" rel="noopener">Mở Zalo</a><button type="button" class="nut nut-vien" id="bn-chep">Sao chép nội dung</button></div><p class="nho" role="status" id="bn-bao"></p></section></div>
<div><div class="ben"><h2>Liên hệ trực tiếp</h2><dl><dt>Điện thoại</dt><dd>${lienhe.dt}</dd><dt>Zalo</dt><dd>${lienhe.zalo}</dd><dt>Email</dt><dd>${lienhe.email}</dd><dt>Địa chỉ</dt><dd>${lienhe.diaChi}</dd><dt>Giờ làm việc</dt><dd>${lienhe.gio}</dd></dl></div>
<h2 class="nho-h">Sau khi bạn gửi</h2><ol class="so"><li>A2S đọc yêu cầu và gọi lại để hỏi thêm về hồ sơ.</li><li>Bạn gửi một phần chứng từ để A2S xem tình trạng sổ sách.</li><li>A2S báo phạm vi công việc, phí và ngày bắt đầu.</li></ol></div></div></section>`,
}));

files.push(trang('chinh-sach-du-lieu.html', {
  ten: 'Chính sách dữ liệu', mota: 'Trang web Asia Accounting Service xử lý thông tin bạn nhập như thế nào.', muc: '',
  than: r => `<article class="bai"><div class="khung hep chu">${vet(r, 'Chính sách dữ liệu')}<h1>Chính sách dữ liệu</h1><p class="ngay">Cập nhật ngày ${NGAY}</p><h2>Thông tin bạn nhập vào biểu mẫu</h2><p>Biểu mẫu liên hệ chỉ soạn nội dung ngay trên trình duyệt của bạn. Trang web không gửi và không lưu nội dung này. A2S chỉ nhận được khi bạn tự gửi qua email hoặc Zalo.</p><h2>Sau khi A2S nhận được yêu cầu</h2><p>Thông tin liên hệ được dùng để trả lời yêu cầu của bạn. Chứng từ, sổ sách được dùng để thực hiện công việc hai bên đã thống nhất.</p><h2>Cookie và theo dõi</h2><p>Trang web không dùng cookie quảng cáo và không cài công cụ theo dõi người truy cập.</p><h2>Yêu cầu xem hoặc xóa dữ liệu</h2><p>Liên hệ A2S qua thông tin ở trang <a href="${r}lien-he.html">Liên hệ</a>. Một số chứng từ kế toán phải lưu giữ theo quy định của pháp luật nên không thể xóa ngay.</p></div></article>`,
}));

writeFileSync(join(OUT, 'assets/js/lich-du-lieu.js'), 'window.LICH=' + JSON.stringify(LICH) + ';');
if (C.tenMien) writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${files.map(f => `<url><loc>${C.tenMien.replace(/\/$/, '')}/${f === 'index.html' ? '' : f}</loc></url>`).join('')}</urlset>`);
console.log(`Đã dựng ${files.length} trang.`);
