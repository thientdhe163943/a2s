// THÔNG TIN CÔNG TY: sửa ở đây rồi chạy  node _src/build.mjs
// Ô nào để trống '' thì trang web tự ẩn dòng đó. Đổi hienCho thành true để hiện [CẦN BỔ SUNG] khi rà soát.
export default {
  hienCho: false,
  ten: 'Asia Accounting Service',
  tenNgan: 'A2S',
  tenPhapLy: 'Công ty TNHH Dịch vụ Kế toán Á Châu A2S',        // tên đầy đủ trên giấy đăng ký doanh nghiệp
  dienThoai: '058 749 6666',        // ví dụ '0901 234 567'
  zalo: '058 749 6666',             // số Zalo, ví dụ '0901234567'
  email: '',            // email nhận yêu cầu tư vấn
  diaChi: 'Asia Group Building 3F, Lô 787 khu đô thị Nam Vĩnh Yên, phường Vĩnh Yên, tỉnh Phú Thọ',
  maSoThue: '2500723970',
  gioLamViec: 'Thứ Hai đến thứ Bảy, 8:00 đến 17:00',       // ví dụ 'Thứ Hai đến thứ Sáu, 8:00 đến 17:30'
  tenMien: '',          // ví dụ 'https://tenmien.vn', dùng cho SEO
  thoiGianPhanHoi: '',  // cam kết phản hồi yêu cầu, ví dụ 'trong 1 ngày làm việc'
  namThanhLap: '2024',      // ví dụ '2020'
  nguoiSangLap: '',     // họ tên, chức danh
  cauChuyen: 'Công ty bắt đầu hoạt động từ tháng 8 năm 2024 tại Vĩnh Yên, trong hệ sinh thái Asia Group.',        // lý do thành lập, 2 đến 3 câu do người sáng lập kể
  nangLuc: '',          // chứng chỉ, đăng ký hành nghề (nếu có), ghi đúng số và ngày cấp
  // Ô trống được thay bằng số đếm từ nội dung trang (số dịch vụ, bài viết...).
  // Chỉ điền số liệu có thể chứng minh. so: con số, nhan: ý nghĩa của con số
  conSo: [
    { so: '20 năm', nhan: 'Kinh nghiệm của đội ngũ' },
    { so: '20+', nhan: 'Doanh nghiệp đang đồng hành' },
    { so: '', nhan: 'Nhân sự kế toán, thuế' },
    { so: '', nhan: 'Tỷ lệ hồ sơ nộp đúng hạn' },
  ],
  // Đánh giá thật, đã được khách hàng đồng ý đăng
  danhGia: [
    // { loi: '...', ten: 'Nguyễn Văn A', chucDanh: 'Giám đốc, Công ty B' },
  ],
  doiNgu: [
    // { ten: 'Trần Thị C', viTri: 'Kế toán trưởng', chungChi: '...', phuTrach: '...' },
  ],
  viTriTuyenDung: [
    // { ten: 'Kế toán tổng hợp', noi: 'Hà Nội', hinhThuc: 'Toàn thời gian', moTa: ['...', '...'] },
  ],
};
