// Dựng toàn bộ trang web: node _src/build.mjs (chạy trong thư mục website)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import C from './config.mjs';
import DV from './dichvu.mjs';
import LICH from './lichthue.mjs';
import TIN, { CM, CHUDE } from './tintuc.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NGAY = '26/12/2026';      // ngày kiểm tra lịch thuế và các bài cũ
const NGAYND = '29/12/2026';    // ngày rà soát nội dung dịch vụ
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cho = C.hienCho ? '<span class="chua-co">[CẦN BỔ SUNG]</span>' : '<span class="chua-co">Đang cập nhật</span>';
const tel = C.dienThoai.replace(/\D/g, '');
const lienhe = {
  dt: C.dienThoai ? `<a href="tel:${tel}">${esc(C.dienThoai)}</a>` : cho,
  email: C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : cho,
  zalo: C.zalo ? `<a href="https://zalo.me/${C.zalo.replace(/\D/g, '')}">${esc(C.zalo)}</a>` : cho,
  diaChi: C.diaChi ? esc(C.diaChi) : cho, mst: C.maSoThue ? esc(C.maSoThue) : cho,
  gio: C.gioLamViec ? esc(C.gioLamViec) : cho, ten: esc(C.tenPhapLy || C.ten),
};
// Dòng liên hệ: ẩn khi chưa có dữ liệu, trừ lúc rà soát (hienCho)
const dong = (nhan, k, v) => C[k] || C.hienCho ? `<dt>${nhan}</dt><dd>${v}</dd>` : '';
const dongTT = (nhan, k, v) => C[k] || C.hienCho ? `<div>${dong(nhan, k, v)}</div>` : '';
const chev = '<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrow = '<svg class="arr" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="m2 2 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const img = (r, n, alt, w, h, extra = 'loading="lazy"') => `<img src="${r}assets/img/${n}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${extra} decoding="async">`;

const NAV = [['index', 'Trang chủ'], ['ve-chung-toi', 'Giới thiệu'], ['dich-vu', 'Dịch vụ'], ['lich-thue', 'Lịch thuế'], ['tin-tuc', 'Kiến thức'], ['tuyen-dung', 'Tuyển dụng']];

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
<div class="chan-gt">${img(r, 'logo-mau', C.ten, 1100, 760)}<p>Dịch vụ kế toán, thuế và tư vấn tài chính cho doanh nghiệp nhỏ và vừa, công ty mới và hộ kinh doanh.</p><a class="nut nut-xanh" href="${r}lien-he.html">Đặt lịch tư vấn ${arrow}</a></div>
<div><h2>Khám phá</h2><ul><li><a href="${r}ve-chung-toi.html">Giới thiệu</a></li><li><a href="${r}lich-thue.html">Lịch thuế 2027</a></li><li><a href="${r}tin-tuc.html">Kiến thức</a></li><li><a href="${r}tuyen-dung.html">Tuyển dụng</a></li></ul></div>
<div><h2>Dịch vụ</h2><ul>${DV.map(d => `<li><a href="${r}dich-vu/${d.slug}.html">${d.ten}</a></li>`).join('')}</ul></div>
<div><h2>Liên hệ</h2><dl>${dong('Điện thoại', 'dienThoai', lienhe.dt)}${dong('Email', 'email', lienhe.email)}${dong('Địa chỉ', 'diaChi', lienhe.diaChi)}</dl></div></div>
<div class="chan-duoi"><div><p>© 2026 ${lienhe.ten}</p><p>Mã số thuế: ${lienhe.mst}</p></div><ul><li><a href="${r}chinh-sach-du-lieu.html">Chính sách dữ liệu</a></li><li><a href="#dau">Về đầu trang</a></li></ul></div></div></footer>
<div class="ho-tro"><section class="ho-tro-bang" id="ho-tro" hidden aria-labelledby="ht-ten"><div class="ho-tro-dau"><h2 id="ht-ten">Bạn cần hỗ trợ gì?</h2><button type="button" class="ho-tro-dong" aria-label="Đóng bảng hỗ trợ">×</button></div>
<ul><li><a href="${r}lien-he.html"><strong>Gửi yêu cầu tư vấn</strong><span>Mô tả việc đang vướng để A2S xem trước</span></a></li><li><a href="${r}lich-thue.html"><strong>Xem hạn nộp thuế</strong><span>Lịch năm 2027 theo loại hình của bạn</span></a></li><li><a href="${r}dich-vu.html"><strong>Tìm dịch vụ phù hợp</strong><span>So sánh phạm vi các dịch vụ của A2S</span></a></li></ul>
<p>Điện thoại: ${lienhe.dt}<br>Zalo: ${lienhe.zalo}</p></section>
<button type="button" class="ho-tro-nut" aria-expanded="false" aria-controls="ho-tro"><span>Hỗ trợ</span>${img(r, 'h-luong', '', 176, 176)}</button></div>`;
}

function trang(file, { ten, mota, muc, than, js = '', anh = 'chia-se.jpg', duoi = ` | ${C.ten}` }) {
  const r = '../'.repeat(file.split('/').length - 1);
  const goc = C.tenMien.replace(/\/$/, '');
  const tieude = file === 'index.html' ? `${C.ten} | ${ten}` : `${ten}${duoi}`;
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
const keu = (r, h, p, q = '', n = 'Đặt lịch tư vấn') => `<section class="muc keu"><div class="khung"><div><h2>${h}</h2><p>${p}</p></div><a class="nut nut-trang" href="${r}lien-he.html${q}">${n} ${arrow}</a></div></section>`;
const buoc = ds => `<ol class="buoc">${ds.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>`;
const cap = ds => `<div class="cap">${ds.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;
const NB = DV.filter(d => d.noiBat);
// Số thật trong config đứng trước; còn thiếu thì bù bằng số đếm từ nội dung trang
const SO = [
  ...C.conSo.filter(x => x.so),
  { so: DV.length, nhan: 'Dịch vụ kế toán, thuế và tài chính' },
  { so: LICH.length, nhan: 'Mốc hạn trong lịch thuế năm 2027' },
  { so: TIN.length, nhan: 'Bài viết kiến thức thuế và kế toán' },
].slice(0, 4);
const files = [];

files.push(trang('index.html', {
  ten: 'Dịch vụ kế toán, tư vấn thuế', mota: 'Dịch vụ kế toán trọn gói, kế toán thuế, báo cáo tài chính, quyết toán và tư vấn thuế cho doanh nghiệp tại Việt Nam. Bạn duyệt số liệu trước khi nộp.', muc: 'index', js: 'lich',
  than: r => `<section class="hero" aria-labelledby="h1"><div class="hero-trong"><div class="hero-chu"><img class="hero-logo" src="${r}assets/img/logo-trang.webp" alt="${esc(C.ten)}. Trung thực, tận tâm, chính xác" width="1100" height="760" fetchpriority="high">
<h1 id="h1"><span>Sổ sách rõ ràng.</span> <span>Thuế đúng hạn.</span> <span>Quyết định có số liệu.</span></h1><p class="hero-phu">Dịch vụ kế toán, thuế và tư vấn tài chính cho doanh nghiệp. Bạn luôn biết công ty lãi hay lỗ, phải nộp gì và nộp khi nào.</p><div class="hero-nut"><a class="nut nut-trang" href="${r}lien-he.html">Đặt lịch tư vấn ${arrow}</a><a class="lien-trang" href="${r}dich-vu.html">Xem các dịch vụ</a></div></div>
<div class="hero-hinh"><img class="hero-doi" src="${r}assets/img/hero-1760.webp" srcset="${r}assets/img/hero-960.webp 960w, ${r}assets/img/hero-1760.webp 1760w" sizes="(max-width:960px) 96vw, 60vw" alt="Đội năm robot kế toán của A2S mặc đồ công sở, đứng trước biểu tượng công ty: robot trưởng nhóm đội mũ, mặc vest nâng đồng xu, các robot còn lại cầm con dấu, bút, sổ kèm hóa đơn và kính lúp" width="1760" height="997" fetchpriority="high">
${[['calc', 5, 27, 9, 5.2, -.6], ['inv', 14, 7, 8.5, 6.1, -2.1], ['cal', 26, -6, 8, 5.7, -3.4], ['pct', 65, -6, 8, 6.3, -4], ['shield', 77, 7, 8.5, 5.6, -1.2], ['bars', 86, 27, 9, 6.4, -3]].map(([k, x, y, w, t, d]) => `<img class="bay" src="${r}assets/img/t-${k}.webp" alt="" width="260" height="260" style="left:${x}%;top:${y}%;width:${w}%;--t:${t}s;--d:${d}s">`).join('')}</div></div></section>

<section class="muc" aria-labelledby="gt"><div class="khung hai-cot"><h2 id="gt">Một đầu mối cho kế toán, thuế và tài chính doanh nghiệp</h2><div class="gt"><p>${esc(C.ten)} (A2S) đảm nhận phần việc kế toán mà chủ doanh nghiệp khó dành đủ thời gian: kiểm tra chứng từ, ghi sổ, khai thuế, lập báo cáo và giải thích con số.</p><p>Khi sổ kế toán, tờ khai và báo cáo cùng đi từ một nguồn, bạn bớt thời gian đối chiếu và phát hiện sai lệch sớm hơn.</p><a class="lien" href="${r}ve-chung-toi.html">Tìm hiểu về A2S</a></div></div></section>

<section class="muc sat" aria-labelledby="chon"><div class="khung"><div class="dau-muc"><h2 id="chon">Bạn đang cần làm việc gì?</h2><a class="lien" href="${r}dich-vu.html">Xem tất cả ${DV.length} dịch vụ</a></div>
<div class="chon"><ul class="chon-ds">${NB.map((d, i) => `<li><a href="${r}dich-vu/${d.slug}.html" data-hinh="${i}"${i ? '' : ' class="dang"'}><span class="dau">${img(r, d.head, '', 176, 176)}</span><span><strong>${d.ten}</strong><span>${d.ngan}</span></span>${arrow}</a></li>`).join('')}</ul>
<div class="chon-hinh" aria-hidden="true">${NB.map((d, i) => img(r, d.img, '', 1100, 825, `loading="lazy"${i ? '' : ' class="dang"'}`)).join('')}</div></div></div></section>

<section class="muc nen" aria-labelledby="vs"><div class="khung"><div class="dau-muc"><div><h2 id="vs">Bốn điều bạn kiểm chứng được khi làm việc cùng A2S</h2><p>Mỗi điều dưới đây đều được ghi vào hợp đồng hoặc hồ sơ bàn giao.</p></div></div>
${cap([['Bạn duyệt trước khi nộp', 'Tờ khai chỉ được gửi đi sau khi bạn xem bảng tính và xác nhận số thuế.'], ['Phạm vi viết thành danh sách', 'Hợp đồng nêu việc đã gồm, việc không gồm và ngày bàn giao từng phần.'], ['Hồ sơ thuộc về bạn', 'Dữ liệu, sổ, tờ khai và thông báo tiếp nhận được gửi lại sau mỗi kỳ.'], ['Rủi ro được nói trước', 'Khoản chi thiếu căn cứ được báo ngay khi nhận chứng từ, kèm cách bổ sung.']])}</div></section>
${SO.length ? `
<section class="muc" aria-labelledby="so"><div class="khung"><h2 id="so">A2S qua những con số</h2><dl class="so-lieu">${SO.map(x => `<div><dd>${x.so ? esc(x.so) : cho}</dd><dt>${esc(x.nhan)}</dt></div>`).join('')}</dl></div></section>
` : ''}
<section class="muc han" aria-labelledby="han"><div class="khung"><div class="dau-muc"><div><h2 id="han">Hạn thuế sắp tới</h2><p>Dành cho công ty khai thuế theo quý. Hạn đã tính lùi khi trùng ngày nghỉ.</p></div><a class="lien" href="${r}lich-thue.html">Xem lịch cả năm</a></div>
<ol class="han-ds" data-han="quy"><li class="han-cho">Lịch hiện ở trang <a href="${r}lich-thue.html">Lịch thuế</a>.</li></ol></div></section>

<section class="muc" aria-labelledby="ai"><div class="khung"><h2 id="ai">A2S phù hợp với ai?</h2><ul class="khach">${[['Công ty mới thành lập', 'Cần thiết lập thuế, hóa đơn và thói quen lưu chứng từ ngay từ tháng đầu.', 'thanh-lap-doanh-nghiep', 'Thành lập doanh nghiệp'], ['Doanh nghiệp nhỏ và vừa', 'Cần kế toán ổn định mà chưa muốn xây cả một phòng kế toán.', 'ke-toan-tron-goi', 'Kế toán trọn gói'], ['Công ty đã có kế toán', 'Cần thêm người kiểm tra lại số liệu, lập báo cáo hoặc chuẩn bị quyết toán.', 'ra-soat-so-sach', 'Rà soát sổ sách'], ['Hộ kinh doanh', 'Cần tự ghi doanh thu và khai thuế sau khi không còn thuế khoán.', 'ho-kinh-doanh', 'Kế toán hộ kinh doanh']].map(([a, b, s, t]) => `<li><h3>${a}</h3><p>${b}</p><a class="lien" href="${r}dich-vu/${s}.html">${t}</a></li>`).join('')}</ul></div></section>

<section class="muc nen" aria-labelledby="buoc"><div class="khung"><h2 id="buoc">Bắt đầu trong bốn bước</h2>${buoc([['Trao đổi nhu cầu', 'Bạn nêu loại hình, số hóa đơn mỗi tháng và việc đang vướng.'], ['Xem hiện trạng', 'A2S kiểm tra một phần hồ sơ để biết khối lượng và mức rủi ro.'], ['Nhận đề xuất', 'Bạn có phạm vi công việc, phí và lịch bàn giao bằng văn bản.'], ['Triển khai', 'Hai bên chốt số dư, giao nhận hồ sơ và bắt đầu kỳ đầu tiên.']])}</div></section>
${C.danhGia.length || C.hienCho ? `
<section class="muc" aria-labelledby="dg"><div class="khung"><h2 id="dg">Khách hàng nói về A2S</h2>${C.danhGia.length ? `<div class="danh-gia">${C.danhGia.map(d => `<figure><blockquote>${esc(d.loi)}</blockquote><figcaption><strong>${esc(d.ten)}</strong>${esc(d.chucDanh)}</figcaption></figure>`).join('')}</div>` : `<div class="rong"><p>${cho}</p><p>Đánh giá thật, có họ tên, chức danh và được khách hàng đồng ý đăng.</p></div>`}</div></section>
` : ''}
<section class="muc${C.danhGia.length || C.hienCho ? ' sat' : ''}" aria-labelledby="tin"><div class="khung"><div class="dau-muc"><h2 id="tin">Kiến thức thuế và kế toán</h2><a class="lien" href="${r}tin-tuc.html">Xem tất cả bài viết</a></div><div class="tin-luoi">${['thue-gtgt-2027', 'lich-khai-thue-2027', 'chon-dich-vu-ke-toan'].map(s => theTin(r, TIN.find(t => t.slug === s))).join('')}</div></div></section>
${keu(r, 'Bắt đầu bằng một cuộc trao đổi về hồ sơ của bạn', 'Kể ngắn gọn tình trạng hiện tại. A2S cho biết nên xử lý việc nào trước và cần chuẩn bị giấy tờ gì.')}`,
}));

files.push(trang('ve-chung-toi.html', {
  ten: 'Giới thiệu công ty dịch vụ kế toán A2S', duoi: ' | A2S', mota: 'Asia Accounting Service (A2S) cung cấp dịch vụ kế toán, thuế và tư vấn tài chính theo ba giá trị: trung thực, tận tâm, chính xác.', muc: 've-chung-toi',
  than: r => `<section class="muc thu"><div class="khung hai-cot"><div class="khung-hinh">${img(r, 'about', 'Robot kế toán của A2S ngồi làm việc cùng sổ sách, máy tính và lịch hạn thuế', 1200, 1080, 'fetchpriority="high"')}</div><div class="van"><h1>Kế toán để người điều hành hiểu và dùng được</h1><p class="dan">A2S cung cấp dịch vụ kế toán, thuế và tư vấn tài chính, giúp doanh nghiệp giữ sổ sách đúng quy định và dùng được số liệu khi điều hành.</p></div></div></section>
<section class="muc nen"><div class="khung hai-cot"><h2>Câu chuyện hình thành</h2><div class="gt">${C.nguoiSangLap || C.hienCho ? `<p>A2S được thành lập năm ${C.namThanhLap ? esc(C.namThanhLap) : cho}, người sáng lập: ${C.nguoiSangLap ? esc(C.nguoiSangLap) : cho}.</p>` : ''}${C.cauChuyen ? `<p>${esc(C.cauChuyen)}</p>` : C.hienCho ? `<p>Lý do bắt đầu, theo lời người sáng lập: ${cho}</p>` : ''}<p>Người mở công ty thường giỏi bán hàng, làm sản phẩm và chăm sóc khách. Sổ sách dễ bị để lại cuối cùng, rồi trở thành gánh nặng khi đến hạn nộp thuế hoặc cần vay vốn.</p><p>A2S tập trung vào khoảng trống đó: làm kế toán đều đặn trong năm, để cuối năm không phải bắt đầu lại từ đầu.</p></div></div></section>
<section class="muc"><div class="khung hai-cot tn"><div><h2>Tầm nhìn</h2><p>Trở thành đơn vị kế toán mà doanh nghiệp nhỏ và vừa tìm đến trước khi ra quyết định, không chỉ khi đến hạn nộp tờ khai.</p></div><div><h2>Sứ mệnh</h2><p>Giúp chủ doanh nghiệp tuân thủ quy định với ít thời gian hơn, và hiểu tình hình tài chính của mình bằng ngôn ngữ dễ tiếp cận.</p></div></div></section>
<section class="muc nen"><div class="khung"><h2>Giá trị cốt lõi</h2><div class="ba"><div><h3>Trung thực</h3><p>Số liệu sai thì báo sai, kể cả khi lỗi thuộc về A2S. Không ghi nhận giao dịch không có thật.</p></div><div><h3>Tận tâm</h3><p>Hỏi đến khi hiểu đúng nghiệp vụ. Trả lời câu hỏi bằng ví dụ từ chính hồ sơ của bạn.</p></div><div><h3>Chính xác</h3><p>Sổ kế toán được đối chiếu với ngân hàng, hóa đơn và tờ khai trước khi khóa kỳ.</p></div></div></div></section>
<section class="muc"><div class="khung"><h2>Triết lý hoạt động</h2>${cap([['Phòng sai sót từ khâu chứng từ', 'Sửa một hóa đơn trong tháng nhẹ hơn nhiều so với giải trình sau vài năm.'], ['Nói rõ điều chưa chắc chắn', 'Quy định còn nhiều cách hiểu thì nêu từng cách, căn cứ và mức rủi ro.'], ['Ghi lại để người khác tiếp nối được', 'Mỗi bút toán điều chỉnh đều có lý do và người xác nhận.'], ['Báo cáo ngắn, đúng câu hỏi', 'Ưu tiên vài chỉ số bạn cần cho quyết định sắp tới.']])}</div></section>
${C.doiNgu.length || C.nangLuc || C.hienCho ? `<section class="muc nen"><div class="khung"><h2>Đội ngũ chuyên gia</h2><p class="dan duoi">Mỗi hồ sơ có người thực hiện và người kiểm tra lại, để không ai tự duyệt số liệu do chính mình lập.</p>${C.doiNgu.length || C.hienCho ? `<ul class="khach">${(C.doiNgu.length ? C.doiNgu : ['Kế toán trưởng', 'Phụ trách thuế', 'Phụ trách báo cáo tài chính', 'Phụ trách khách hàng'].map(v => ({ viTri: v }))).map(n => `<li><h3>${n.ten ? esc(n.ten) : cho}</h3><p><strong>${esc(n.viTri)}</strong></p><p>Chứng chỉ, chuyên môn: ${n.chungChi ? esc(n.chungChi) : cho}</p>${n.phuTrach ? `<p>${esc(n.phuTrach)}</p>` : ''}</li>`).join('')}</ul>` : ''}${C.nangLuc || C.hienCho ? `<p class="duoi">Hồ sơ năng lực hành nghề của công ty: ${C.nangLuc ? esc(C.nangLuc) : cho}</p>` : ''}</div></section>` : ''}
<section class="muc"><div class="khung hai-cot"><div><h2>A2S cam kết</h2><ul class="tich"><li>Không nộp tờ khai khi bạn chưa xác nhận số liệu</li><li>Báo trước mọi khoản phí phát sinh ngoài hợp đồng</li><li>Chỉ dùng hồ sơ của bạn cho công việc đã thỏa thuận</li><li>Bàn giao đầy đủ dữ liệu khi kết thúc hợp tác</li></ul></div><div><h2>A2S không hứa</h2><ul class="cheo"><li>Giảm thuế bằng hóa đơn hoặc chi phí không có thật</li><li>Bảo đảm doanh nghiệp không bị kiểm tra hay truy thu</li><li>Bảo đảm kết quả thuộc quyền quyết định của cơ quan nhà nước, ngân hàng</li></ul></div></div></section>
<section class="muc nen"><div class="khung"><h2>Thông tin công ty</h2><dl class="tt"><div><dt>Tên pháp lý</dt><dd>${C.tenPhapLy ? esc(C.tenPhapLy) : cho}</dd></div><div><dt>Mã số thuế</dt><dd>${lienhe.mst}</dd></div><div><dt>Trụ sở</dt><dd>${lienhe.diaChi}</dd></div><div><dt>Giờ làm việc</dt><dd>${lienhe.gio}</dd></div><div><dt>Điện thoại</dt><dd>${lienhe.dt}</dd></div>${dongTT('Email', 'email', lienhe.email)}</dl></div></section>
${keu(r, 'Gặp người sẽ phụ trách hồ sơ của bạn', 'Trao đổi trực tiếp về cách làm việc trước khi quyết định hợp tác.', '', 'Hẹn buổi trao đổi')}`,
}));

files.push(trang('dich-vu.html', {
  ten: 'Dịch vụ kế toán, thuế, tài chính doanh nghiệp', duoi: ' | A2S', mota: 'Các dịch vụ của A2S: kế toán trọn gói, kế toán thuế, báo cáo tài chính, quyết toán thuế, tư vấn thuế, thành lập doanh nghiệp, tư vấn tài chính, rà soát sổ sách.', muc: 'dich-vu',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Dịch vụ')}<h1>Dịch vụ kế toán, thuế và tài chính doanh nghiệp</h1><p class="dan">Thuê trọn gói hoặc chọn đúng phần việc đang thiếu. A2S báo phí sau khi xem số lượng chứng từ và tình trạng hồ sơ.</p></div></section>
<section class="muc nen"><div class="khung"><div class="dv-luoi">${DV.map(d => `<article class="dv" id="${d.slug}"><div class="dv-hinh">${img(r, d.img, '', 1100, 825)}</div><div class="dv-chu"><h2>${d.ten}</h2><p class="dv-cho">${d.cho}</p><p>${d.ngan}</p><a class="lien" href="${r}dich-vu/${d.slug}.html">Xem phạm vi và quy trình<span class="an"> dịch vụ ${d.ten}</span></a><details><summary>Việc A2S làm</summary><ul>${d.viec.slice(0, 4).map(v => `<li>${v}</li>`).join('')}</ul></details></div></article>`).join('')}</div></div></section>
<section class="muc"><div class="khung hep"><h2>Chưa biết nên chọn dịch vụ nào?</h2><dl class="goi-y">${[['Công ty chưa có ai làm kế toán', 'ke-toan-tron-goi'], ['Đã có sổ, chỉ cần người lo tờ khai hằng kỳ', 'ke-toan-thue'], ['Số liệu các năm trước không khớp', 'ra-soat-so-sach'], ['Vừa nhận thông báo kiểm tra thuế', 'quyet-toan-thue'], ['Sắp ký một hợp đồng lớn', 'tu-van-thue'], ['Có lãi mà vẫn thiếu tiền', 'tu-van-tai-chinh']].map(([a, s]) => `<div><dt>${a}</dt><dd><a href="${r}dich-vu/${s}.html">${DV.find(d => d.slug === s).ten}</a></dd></div>`).join('')}</dl></div></section>
${keu(r, 'Để A2S giúp bạn khoanh đúng phạm vi', 'Mô tả tình trạng hồ sơ, bạn sẽ nhận gợi ý về phần việc nên làm trước.', '', 'Gửi mô tả nhu cầu')}`,
}));

for (const d of DV) files.push(trang(`dich-vu/${d.slug}.html`, {
  ten: d.title, duoi: ' | A2S', mota: d.mota, muc: 'dich-vu',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, ['Dịch vụ', 'dich-vu.html'], d.ten)}<div class="hai-cot giua"><div><h1>${d.h1}</h1><p class="dan">${d.mo}</p><div class="hang-nut"><a class="nut nut-xanh" href="${r}lien-he.html?dich-vu=${d.slug}">Nhận tư vấn ${arrow}</a>${['ke-toan-thue', 'quyet-toan-thue', 'ho-kinh-doanh'].includes(d.slug) ? `<a class="lien" href="${r}lich-thue.html${d.slug === 'ho-kinh-doanh' ? '#hkd' : ''}">Xem hạn nộp thuế</a>` : ''}</div></div><div class="khung-hinh">${img(r, d.img, `Robot kế toán A2S minh họa dịch vụ ${d.ten.toLowerCase()}`, 1100, 825, 'fetchpriority="high"')}</div></div></div></section>
<section class="muc nen"><div class="khung hai-cot lech"><div><h2>Khi nào nên dùng dịch vụ này?</h2><ul class="tich">${d.ai.map(v => `<li>${v}</li>`).join('')}</ul></div><div class="ben"><h2>Bạn cần chuẩn bị</h2><ul>${d.chuanbi.map(v => `<li>${v}</li>`).join('')}</ul></div></div></section>
<section class="muc"><div class="khung hai-cot"><div><h2>Công việc A2S thực hiện</h2><ul class="tich">${d.viec.map(v => `<li>${v}</li>`).join('')}</ul></div><div><h2>Lợi ích bạn nhận được</h2><div class="loi-ich">${d.loi.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></div></div></section>
<section class="muc nen"><div class="khung"><h2>Quy trình triển khai</h2>${buoc(d.buoc)}</div></section>
<section class="muc"><div class="khung"><h2>Rủi ro thường gặp và cách hạn chế</h2><dl class="rui">${d.rui.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="muc sat"><div class="khung hep"><h2>Câu hỏi thường gặp</h2>${d.hoi.map(([q, a]) => `<details class="hoi"><summary>${q}</summary><p>${a}</p></details>`).join('')}<p class="luu-y">Trang này giới thiệu dịch vụ. Thông tin về quy định chỉ để tham khảo, cập nhật ngày ${NGAYND}, và không thay cho tư vấn dựa trên hồ sơ cụ thể.</p>
<h2 class="nho-h">Đọc thêm</h2><ul class="doc">${d.bai.map(s => TIN.find(t => t.slug === s)).map(t => `<li><a href="${r}tin-tuc/${t.slug}.html">${t.ten}</a></li>`).join('')}</ul></div></section>
${keu(r, d.keu[0], d.keu[1], `?dich-vu=${d.slug}`, 'Gửi yêu cầu tư vấn')}
<section class="muc"><div class="khung khac"><h2>Dịch vụ khác</h2><ul>${DV.filter(x => x !== d).slice(0, 10).map(x => `<li><a href="${r}dich-vu/${x.slug}.html">${x.ten}</a></li>`).join('')}</ul></div></section>`,
}));

files.push(trang('lich-thue.html', {
  ten: 'Lịch nộp thuế, hạn khai thuế năm 2027', duoi: ' | A2S', mota: 'Tra hạn nộp tờ khai thuế, quyết toán và báo cáo tài chính năm 2027 theo loại hình, tải lịch về điện thoại.', muc: 'lich-thue', js: 'lich',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Lịch thuế')}<h1>Lịch thuế năm 2027</h1><p class="dan">Chọn loại hình để xem các hạn cần nộp. Hạn trùng cuối tuần hoặc ngày lễ đã được tính sang ngày làm việc kế tiếp.</p></div></section>
<section class="muc nen"><div class="khung"><div class="lich-dk"><fieldset class="loai"><legend>Bạn là</legend>${[['quy', 'Công ty khai theo quý'], ['thang', 'Công ty khai theo tháng'], ['hkd', 'Hộ kinh doanh'], ['cn', 'Cá nhân']].map(([k, t], i) => `<label><input type="radio" name="loai" value="${k}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset><button type="button" class="nut nut-vien" id="tai-lich">Tải lịch về máy</button></div><p class="an" role="status" id="lich-bao"></p>
<ol class="lich" id="lich"></ol><noscript><p>Trang này cần JavaScript để hiện lịch. Bạn có thể xem bảng hạn trong bài <a href="${r}tin-tuc/lich-khai-thue-2027.html">Lịch khai thuế năm 2027</a>.</p></noscript>
<div class="ghi-chu"><p>Lịch áp dụng cho công ty có năm tài chính trùng năm dương lịch, lập theo Nghị định 252/2026/NĐ-CP và cập nhật ngày ${NGAY}. Quy định có thể thay đổi, hãy đối chiếu với thông báo của cơ quan thuế trước khi nộp.</p><p>Chưa rõ công ty khai theo tháng hay theo quý? <a href="${r}lien-he.html?dich-vu=ke-toan-thue">Hỏi A2S</a>.</p></div></div></section>`,
}));

files.push(trang('tin-tuc.html', {
  ten: 'Kiến thức kế toán, thuế và tài chính', duoi: ' | A2S', mota: 'Kiến thức kế toán, chính sách thuế mới, hướng dẫn kê khai, quyết toán và phân tích tài chính dành cho chủ doanh nghiệp.', muc: 'tin-tuc',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Kiến thức')}<h1>Kiến thức kế toán, thuế và tài chính doanh nghiệp</h1><p class="dan">Mỗi bài trả lời một câu hỏi thực tế, có nguồn khi nhắc đến quy định và viết cho người không chuyên kế toán.</p></div></section>
<section class="muc sat"><div class="khung"><article class="noi-bat"><a class="tin-anh nen-${TIN[0].nen}" href="${r}tin-tuc/${TIN[0].slug}.html" tabindex="-1" aria-hidden="true">${img(r, TIN[0].img, '', 960, 600, '')}</a><div><h2><a href="${r}tin-tuc/${TIN[0].slug}.html">${TIN[0].ten}</a></h2><p>${TIN[0].tom}</p><a class="nut nut-xanh" href="${r}tin-tuc/${TIN[0].slug}.html">Đọc bài viết ${arrow}</a></div></article>
<form class="loc" id="loc" role="search"><label>Tìm trong bài viết<input type="search" name="q" autocomplete="off"></label><label>Chuyên mục<select name="loai"><option value="">Tất cả</option>${CM.map(([l]) => `<option>${l}</option>`).join('')}</select></label><button type="reset" class="lien">Đặt lại</button></form><p class="dem" role="status" id="dem">${TIN.length} bài viết</p>
<div class="tin-luoi" id="ds-tin">${TIN.map(t => theTin(r, t, 'h2')).join('')}</div><p class="trong" id="trong" hidden>Không có bài nào khớp. Thử từ khóa ngắn hơn hoặc bấm Đặt lại.</p></div></section>
<section class="muc nen"><div class="khung"><h2>Sáu chuyên mục</h2><div class="cap">${CM.map(([a, p]) => `<div><h3>${a}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="muc"><div class="khung hep"><h2>Bài viết đang chuẩn bị</h2><ol class="chu-de">${CHUDE.map(([l, a, p]) => `<li><span class="tin-loai">${l}</span><h3>${a}</h3><p>${p}</p></li>`).join('')}</ol></div></section>
${keu(r, 'Câu hỏi của bạn chưa có trong các bài viết?', 'Gửi câu hỏi kèm loại hình doanh nghiệp để A2S xem trường hợp cụ thể.', '', 'Gửi câu hỏi')}`,
}));

for (const t of TIN) files.push(trang(`tin-tuc/${t.slug}.html`, {
  ten: t.ten, duoi: ' | A2S', mota: t.tom, muc: 'tin-tuc',
  than: r => `<article class="bai"><div class="khung hep">${vet(r, ['Kiến thức', 'tin-tuc.html'], t.loai)}<h1>${t.ten}</h1><p class="dan">${t.tom}</p><p class="ngay">Cập nhật ngày ${t.ngay || NGAY}</p></div><div class="khung vua"><div class="tin-anh lon nen-${t.nen}">${img(r, t.img, '', 960, 600, 'fetchpriority="high"')}</div></div><div class="khung hep chu">${t.than}<aside class="nguon">${t.nguon.length ? `<h2>Nguồn tham khảo</h2><ul>${t.nguon.map(([a, b]) => `<li><a href="${b}" rel="noopener" target="_blank">${a}</a></li>`).join('')}</ul>` : '<h2>Lưu ý khi áp dụng</h2>'}<p>Bài viết cung cấp kiến thức chung, không phải ý kiến tư vấn cho một hồ sơ cụ thể. Hãy kiểm tra văn bản đang có hiệu lực trước khi áp dụng.</p></aside><p><a class="nut nut-xanh" href="${r}lien-he.html">Hỏi A2S về trường hợp của bạn ${arrow}</a></p></div></article>
<section class="muc nen"><div class="khung"><h2>Bài viết khác</h2><div class="tin-luoi">${TIN.filter(x => x !== t).slice(0, 3).map(x => theTin(r, x)).join('')}</div></div></section>`,
}));

const VT = C.viTriTuyenDung;
files.push(trang('tuyen-dung.html', {
  ten: 'Tuyển dụng', mota: 'Vị trí đang tuyển và cách ứng tuyển tại Asia Accounting Service.', muc: 'tuyen-dung',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Tuyển dụng')}<div class="hai-cot giua"><div><h1>Làm kế toán cùng A2S</h1><p class="dan">Công việc cần người cẩn thận với con số và nói chuyện dễ hiểu với khách hàng.</p></div><div class="khung-hinh">${img(r, 's-ra-soat', 'Linh vật A2S cầm kính lúp bên chồng hồ sơ', 1100, 825, 'fetchpriority="high"')}</div></div></div></section>
<section class="muc nen"><div class="khung hep"><h2>Vị trí đang tuyển</h2>${VT.length ? VT.map(v => `<details class="hoi"><summary>${esc(v.ten)}<small>${esc([v.noi, v.hinhThuc].filter(Boolean).join(', '))}</small></summary><ul>${(v.moTa || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul></details>`).join('') : `<div class="rong"><p><strong>Hiện chưa có vị trí nào được đăng.</strong></p><p>Bạn vẫn có thể gửi hồ sơ. A2S lưu lại và liên hệ khi có vị trí phù hợp.</p></div>`}</div></section>
<section class="muc"><div class="khung"><h2>Quy trình ứng tuyển</h2><ol class="buoc"><li><h3>Gửi hồ sơ</h3><p>${C.email || C.hienCho ? `Gửi CV tới email ${lienhe.email}, tiêu đề ghi vị trí và họ tên.` : `Gửi CV qua Zalo ${lienhe.zalo}, ghi rõ vị trí và họ tên.`}</p></li><li><h3>Trao đổi</h3><p>Hai bên nói về kinh nghiệm, phạm vi công việc và chế độ.</p></li><li><h3>Bài thử</h3><p>Xử lý một bộ chứng từ mẫu để xem cách bạn làm việc.</p></li><li><h3>Nhận việc</h3><p>Bắt đầu với một nhóm khách hàng nhỏ, có người hướng dẫn.</p></li></ol></div></section>`,
}));

files.push(trang('lien-he.html', {
  ten: 'Liên hệ tư vấn kế toán, thuế', duoi: ' | A2S', mota: 'Gửi yêu cầu tư vấn kế toán, thuế, báo cáo tài chính hoặc thành lập doanh nghiệp tới A2S. Xem quy trình tiếp nhận và thông tin cần chuẩn bị.', muc: 'lien-he',
  than: r => `<section class="mo-dau"><div class="khung">${vet(r, 'Liên hệ')}<h1>Kể cho A2S việc bạn đang vướng</h1><p class="dan">Bạn không cần dùng đúng thuật ngữ kế toán. Vài dòng về công ty và vấn đề đang gặp là đủ để bắt đầu buổi tư vấn.</p></div></section>
<section class="muc sat"><div class="khung hai-cot lech"><div><h2>Yêu cầu tư vấn</h2><p class="nho">Các ô có dấu * cần điền. Biểu mẫu soạn sẵn nội dung để bạn xem lại rồi gửi qua ${C.email ? 'email hoặc Zalo' : 'Zalo'}.</p>
<form id="bieu-mau" novalidate data-email="${esc(C.email)}" data-zalo="${esc(C.zalo.replace(/\D/g, ''))}"><div class="doi"><div class="o"><label for="ten">Họ và tên *</label><input id="ten" name="ten" autocomplete="name" required><p class="loi" id="ten-loi"></p></div><div class="o"><label for="sdt">Số điện thoại *</label><input id="sdt" name="sdt" type="tel" inputmode="tel" autocomplete="tel" required><p class="loi" id="sdt-loi"></p></div></div>
<div class="doi"><div class="o"><label for="em">Email</label><input id="em" name="em" type="email" autocomplete="email"><p class="loi" id="em-loi"></p></div><div class="o"><label for="cty">Tên công ty hoặc cửa hàng</label><input id="cty" name="cty" autocomplete="organization"></div></div>
<div class="o"><label for="dv">Bạn cần hỗ trợ việc gì?</label><select id="dv" name="dv"><option value="">Tôi chưa rõ, cần tư vấn</option>${DV.map(d => `<option value="${d.slug}">${d.ten}</option>`).join('')}</select></div>
<div class="o"><label for="nd">Tình trạng hiện tại *</label><p class="nho" id="nd-gy">Ví dụ: công ty TNHH, khoảng 30 hóa đơn mỗi tháng, chưa lập báo cáo tài chính năm 2025. Không gửi mật khẩu hoặc mã chữ ký số.</p><textarea id="nd" name="nd" rows="5" required aria-describedby="nd-gy"></textarea><p class="loi" id="nd-loi"></p></div>
<button class="nut nut-xanh" type="submit">Soạn yêu cầu tư vấn ${arrow}</button><p class="nho">Trang web không lưu thông tin bạn nhập. Xem <a href="${r}chinh-sach-du-lieu.html">Chính sách dữ liệu</a>.</p></form>
<section class="ban-nhap" id="ban-nhap" hidden tabindex="-1" aria-labelledby="bn-ten"><h3 id="bn-ten">Nội dung đã soạn</h3><pre id="bn-chu"></pre><div class="hang-nut"><a class="nut nut-xanh" id="bn-mail" hidden>Mở ứng dụng email</a><a class="nut nut-vien" id="bn-zalo" hidden target="_blank" rel="noopener">Mở Zalo</a><button type="button" class="nut nut-vien" id="bn-chep">Sao chép nội dung</button></div><p class="nho" role="status" id="bn-bao"></p></section></div>
<div><div class="ben"><h2>Liên hệ trực tiếp</h2><dl><dt>Điện thoại</dt><dd>${lienhe.dt}</dd>${dong('Zalo', 'zalo', lienhe.zalo)}${dong('Email', 'email', lienhe.email)}<dt>Địa chỉ</dt><dd>${lienhe.diaChi}</dd><dt>Giờ làm việc</dt><dd>${lienhe.gio}</dd></dl></div>
<h2 class="nho-h">Yêu cầu của bạn được xử lý thế nào?</h2><ol class="so"><li><strong>Tiếp nhận.</strong> A2S đọc yêu cầu và liên hệ lại${C.thoiGianPhanHoi || C.hienCho ? ' ' + (C.thoiGianPhanHoi ? esc(C.thoiGianPhanHoi) : cho) : ''}.</li><li><strong>Hỏi thêm.</strong> Hai bên làm rõ loại hình, khối lượng chứng từ và thời hạn gần nhất.</li><li><strong>Xem hồ sơ mẫu.</strong> Bạn gửi một phần chứng từ, đã che thông tin không cần thiết.</li><li><strong>Nhận đề xuất.</strong> Phạm vi, phí và ngày bắt đầu được gửi bằng văn bản để bạn cân nhắc.</li></ol></div></div></section>`,
}));

files.push(trang('chinh-sach-du-lieu.html', {
  ten: 'Chính sách dữ liệu', mota: 'Trang web Asia Accounting Service xử lý thông tin bạn nhập như thế nào.', muc: '',
  than: r => `<article class="bai"><div class="khung hep chu">${vet(r, 'Chính sách dữ liệu')}<h1>Chính sách dữ liệu</h1><p class="ngay">Cập nhật ngày ${NGAY}</p><h2>Thông tin bạn nhập vào biểu mẫu</h2><p>Biểu mẫu liên hệ chỉ soạn nội dung ngay trên trình duyệt của bạn. Trang web không gửi và không lưu nội dung này. A2S chỉ nhận được khi bạn tự gửi qua email hoặc Zalo.</p><h2>Sau khi A2S nhận được yêu cầu</h2><p>Thông tin liên hệ được dùng để trả lời yêu cầu của bạn. Chứng từ, sổ sách được dùng để thực hiện công việc hai bên đã thống nhất.</p><h2>Cookie và theo dõi</h2><p>Trang web không dùng cookie quảng cáo và không cài công cụ theo dõi người truy cập.</p><h2>Yêu cầu xem hoặc xóa dữ liệu</h2><p>Liên hệ A2S qua thông tin ở trang <a href="${r}lien-he.html">Liên hệ</a>. Một số chứng từ kế toán phải lưu giữ theo quy định của pháp luật nên không thể xóa ngay.</p></div></article>`,
}));

writeFileSync(join(OUT, 'assets/js/lich-du-lieu.js'), 'window.LICH=' + JSON.stringify(LICH) + ';');
if (C.tenMien) writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${files.map(f => `<url><loc>${C.tenMien.replace(/\/$/, '')}/${f === 'index.html' ? '' : f}</loc></url>`).join('')}</urlset>`);
console.log(`Đã dựng ${files.length} trang.`);
