const formLogin = document.querySelector("#form-login");
const account = document.querySelector("#email");
const password = document.querySelector("#password-input");

if (!localStorage.getItem("users")) {
    const defaultAdmin = [
        {
            idUser: 1,
            nameUser: "Admin",
            contactUser: "admin@gmail.com",
            passwordUser: "Admin@123",
            birthday: "23-06-2006",
            position: "Admin",
        }
    ];
    localStorage.setItem("users", JSON.stringify(defaultAdmin));
}

const userLocal = JSON.parse(localStorage.getItem("users"));

function validateAccount() {
    const isValidate = userLocal.find(user => user.contactUser === account.value.trim() && user.passwordUser === password.value.trim());

    if (!isValidate) {
        Swal.fire({
            icon: 'error',
            title: 'Tài khoản hoặc mật khẩu không đúng',
            text: 'Vui lòng kiểm tra lại thông tin bạn đã nhập.',
            confirmButtonText: 'OK'
          });
          
    }else {
        localStorage.setItem("currentId", isValidate.idUser)
        localStorage.setItem("currentUser", JSON.stringify(isValidate));
        typeAccount(isValidate);
    }
    
}
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || [];

    if (currentUser) {
        if (currentUser.position === "Admin") {
            window.location.href = "../admin/pages/admin-manager.html";
        }else if (currentUser.position === "User") {
            window.location.href = "./home.html";
        }
    }else {
        window.location.href = "./login.html";
    }

    const togglePassword = document.getElementById("togglePassword");
    togglePassword.addEventListener("click", () => {
        const isPassword = password.type === "password";
        password.type = isPassword ? "text" : "password";

        togglePassword.src = isPassword
            ? "../assets/icons/icons8-eye-24.png"
            : "../assets/icons/eye/vuesax/outline/eye-slash.png";
    });
});

function typeAccount(user) {
        if (user.position === "Admin") {
            Swal.fire({
                icon: 'success',
                title: 'Xác minh thành công!',
                text: 'Đăng nhập với quyền Admin',
                confirmButtonText: 'Đăng nhập'
            }).then(() => {
                window.location = "../admin/pages/admin-manager.html";
            });    
        }else {
            Swal.fire({
                icon: 'success',
                title: 'Xác minh thành công!',
                text: 'Đăng nhập với quyền người dùng.',
                confirmButtonText: 'Vào trang chủ'
            }).then(() => {
                window.location.href = "../pages/home.html";
            });
        }
    }

formLogin.addEventListener("submit", function (e) {
   e.preventDefault();
   validateAccount();
});