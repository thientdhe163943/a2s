// Hạn đã tính lùi sang ngày làm việc kế tiếp khi trùng ngày nghỉ. goc = hạn gốc trước khi lùi.
// ai: quy = công ty khai theo quý, thang = công ty khai theo tháng, hkd = hộ kinh doanh, cn = cá nhân
const thang=[['2027-01-20','12/2026'],['2027-02-22','01/2027','2027-02-20'],['2027-03-22','02/2027','2027-03-20'],['2027-04-20','03/2027'],['2027-05-20','04/2027'],['2027-06-21','05/2027','2027-06-20'],['2027-07-20','06/2027'],['2027-08-20','07/2027'],['2027-09-20','08/2027'],['2027-10-20','09/2027'],['2027-11-22','10/2027','2027-11-20'],['2027-12-20','11/2027']];
const quy=[['2027-02-01','IV/2026','2027-01-31'],['2027-05-04','I/2027','2027-04-30'],['2027-08-02','II/2027','2027-07-31'],['2027-11-01','III/2027','2027-10-31']];
export default [
 ...thang.map(([n,k,g])=>({ngay:n,goc:g,ten:`Tờ khai thuế tháng ${k}`,ct:'Thuế GTGT và các loại thuế khai theo tháng',ai:['thang']})),
 ...quy.flatMap(([n,k,g])=>[
  {ngay:n,goc:g,ten:`Tờ khai thuế quý ${k}`,ct:'Thuế GTGT, thuế TNCN từ tiền lương. Tạm nộp thuế TNDN của quý',ai:['quy']},
  {ngay:n,goc:g,ten:`Tạm nộp thuế TNDN quý ${k}`,ct:'Kèm tờ khai các loại thuế công ty đang khai theo quý',ai:['thang']},
  {ngay:n,goc:g,ten:`Tờ khai thuế quý ${k}`,ct:'Áp dụng cho hộ kinh doanh thuộc diện khai thuế theo quý',ai:['hkd']}]),
 {ngay:'2027-02-01',goc:'2027-01-31',ten:'Thông báo doanh thu năm 2026',ct:'Hộ có doanh thu từ 1 tỷ đồng trở xuống vẫn phải thông báo',ai:['hkd']},
 {ngay:'2027-03-31',ten:'Quyết toán thuế và báo cáo tài chính năm 2026',ct:'Quyết toán thuế TNDN, quyết toán thuế TNCN của người lao động, báo cáo tài chính. Áp dụng khi năm tài chính trùng năm dương lịch',ai:['quy','thang']},
 {ngay:'2027-03-31',ten:'Quyết toán thuế TNCN năm 2026',ct:'Áp dụng cho hộ kinh doanh thuộc diện quyết toán',ai:['hkd']},
 {ngay:'2027-05-04',goc:'2027-04-30',ten:'Cá nhân tự quyết toán thuế TNCN năm 2026',ct:'Người có thu nhập từ tiền lương quyết toán trực tiếp với cơ quan thuế',ai:['cn']},
 {ngay:'2027-08-02',goc:'2027-07-31',ten:'Cá nhân cho thuê nhà khai thuế lần 1 năm 2027',ct:'Áp dụng cho cá nhân cho thuê bất động sản',ai:['cn']},
].sort((a,b)=>a.ngay.localeCompare(b.ngay));
