//-------------------/hàm tính diện tích, chu vi hình chữ nhật/------------------//
/*
input: 
  nhập vào chiều dài (vd: 10) và chiều rộng (vd: 5) 
process:
  1. lấy chiều dài và chiều rộng từ input
  2. tính diện tích = chiều dài * chiều rộng
  3. tính chu vi = (chiều dài + chiều rộng) * 2
  4. hiển thị kết quả
output:
  hiển thị diện tích và chu vi
  (ví dụ: Diện tích: 50, Chu vi: 30)
*/

document.getElementById("btnTinhDienTichChuVi").onclick = () => {
  let idResult = "resultTinhDienTichChuVi";
  let chieuDai = document.getElementById("chieuDai").value * 1;
  let chieuRong = document.getElementById("chieuRong").value * 1;

  if (chieuDai <= 0 || chieuRong <= 0) {
    showResult(idResult, "Chiều dài và chiều rộng phải lớn hơn 0");
    return;
  }

  let dienTich = chieuDai * chieuRong;
  let chuVi = (chieuDai + chieuRong) * 2;

  showResult(idResult, `Diện tích: ${dienTich}, Chu vi: ${chuVi}`);
};
