document.addEventListener("DOMContentLoaded", () => {
    const canReset = localStorage.getItem("canResetPass");
    if (canReset !== "true") {
        // Không cho vào nếu chưa xác thực OTP
        window.location.href = "./forgot-password.html";
    }
});

const btnChange = document.querySelector(".btn-change");
const newPass = document.querySelector("#password-new");

btnChange.addEventListener("click", function (e) {
    e.preventDefault();
    const email = localStorage.getItem("otpEmail");
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const user = userLocal.find(u => u.contactUser === email);

    user.passwordUser = newPass;

    localStorage.setItem("users", JSON.stringify(userLocal));

    if (user) {
        user.passwordUser = newPass.value;
        localStorage.setItem("users", JSON.stringify(userLocal));
        localStorage.removeItem("canResetPass");
        localStorage.removeItem("otpEmail");

        Swal.fire("Thành công", "Mật khẩu đã được đổi.", "success").then(() => {
            window.location.href = "./login.html";
        });
    } else {
        Swal.fire("Lỗi", "Không tìm thấy người dùng.", "error");
    }
});
