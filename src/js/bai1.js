//---------/hàm tính lương nhân viên/-------------------//
/*
input: 
  lương 1 ngày =100.000 VNĐ
  nhập số ngày làm việc (vd: 20 ngày)
process:
  1. lấy lương 1 ngày từ input
  2. lấy số ngày làm việc từ input
  3. tính lương nhân viên = lương 1 ngày * số ngày làm việc
  4. hiển thị kết quả
output: 
  hiển thị lương nhân viên
  (ví dụ: Lương nhân viên: 20.000.000 VNĐ)
*/
document.getElementById("btnTinhLuong").onclick = () => {
  let idResult = "resultTinhLuong";
  let luong1Ngay = document.getElementById("luong1Ngay").value * 1;
  if (luong1Ngay <= 0) {
    showResult(idResult, "Lương 1 ngày phải lớn hơn 0");
    return;
  }

  let soNgayLamViec = document.getElementById("soNgayLamViec").value * 1;
  if (soNgayLamViec <= 0) {
    showResult(idResult, "Số ngày làm việc phải lớn hơn 0");
    return;
  }

  let luongNhanVien = luong1Ngay * soNgayLamViec;

  showResult(
    idResult,
    `Lương nhân viên: ${luongNhanVien.toLocaleString()} VNĐ`
  );
};
