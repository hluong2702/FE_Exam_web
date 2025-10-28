const inputs = document.querySelectorAll(".otp-code");
const btnConfirm = document.querySelector(".confirm-register");
const userLocal = JSON.parse(localStorage.getItem("users"));

console.log(sessionStorage.getItem("tempUser"));

inputs.forEach((otp, index) => {
    otp.addEventListener("input", () =>{
        if (otp.value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });

    otp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !otp.value && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

function validateOtp() {
    const inputOtp = Array.from(inputs).map(otp => otp.value).join("");
    const tempUser = JSON.parse(sessionStorage.getItem("tempUser"));
    if (!tempUser) {
        Swal.fire("Lỗi", "Không tìm thấy người dùng đang đăng ký", "error");
        return;
    }
    
    const correctOtp = tempUser.otp;

    if (inputOtp === correctOtp) {
        let userLocal = JSON.parse(localStorage.getItem("users")) || [];
        userLocal.unshift(tempUser);
        localStorage.setItem("users", JSON.stringify(userLocal));
        sessionStorage.removeItem("tempUser");

        Swal.fire({
            icon: 'success',
            title: 'Xác minh thành công!',
            text: 'Tài khoản đã được tạo.',
            confirmButtonText: 'Đăng nhập'
        }).then(() => {
            window.location.href = "../pages/login.html";
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Mã OTP không đúng',
            text: 'Vui lòng kiểm tra lại mã OTP bạn đã nhập.',
            confirmButtonText: 'OK'
        });
    }

    inputs.forEach(input => input.value = "");
    inputs[0].focus();
}

btnConfirm.addEventListener("click", validateOtp);