document.getElementById("btnTinh").onclick = function () {

    var canNang = Number(document.getElementById("canNang").value);
    var chieuCao = Number(document.getElementById("chieuCao").value);
    var result = document.getElementById("result");
    if (isNaN(canNang) || isNaN(chieuCao) || canNang <= 0 || chieuCao <= 0) {
        result.innerHTML = "Vui lòng nhập số hợp lệ!";
        return;
    }
    var bmi = canNang / (chieuCao * chieuCao);
    var phanLoai = "";

    if (bmi < 18.5) {
        phanLoai = "Thiếu cân";
    } else if (bmi < 25) {
        phanLoai = "Bình thường";
    } else if (bmi < 30) {
        phanLoai = "Thừa cân";
    } else {
        phanLoai = "Béo phì";
    }
    result.innerHTML = "BMI: " + bmi.toFixed(2) + " - " + phanLoai;
};