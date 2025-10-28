const inputs = document.querySelectorAll(".otp-code");
const btnConfirm = document.querySelector(".confirm-register");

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

btnConfirm.addEventListener("click", function () {
    const inputOtp = Array.from(inputs).map(i => i.value).join("");
    const email = localStorage.getItem("otpEmail");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.contactUser === email);

    if (!user || !user.otp) {
        Swal.fire("Lỗi", "Không tìm thấy người dùng hoặc OTP.", "error");
        return;
    }

    if (user.otp === inputOtp) {
        delete user.otp;
        localStorage.setItem("users", JSON.stringify(users));

        // Gắn cờ để cho phép đổi mật khẩu
        localStorage.setItem("canResetPass", "true");

        Swal.fire({
            icon: 'success',
            title: 'OTP chính xác',
            text: 'Hãy tạo mật khẩu mới.',
            confirmButtonText: 'OK'
        }).then(() => {
            window.location.href = "./new-pass.html";
        });
    } else {
        Swal.fire("Sai mã", "Mã OTP không chính xác.", "error");
    }
});
