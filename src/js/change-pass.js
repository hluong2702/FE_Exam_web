const newAccount = document.getElementById("email");
const currentPass = document.getElementById("password-current");
const newPass = document.getElementById("password-new");
const btnChange = document.querySelector(".btn-login");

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

document.addEventListener('DOMContentLoaded', function () {
    const togglePasswordCurrent = document.getElementById("togglePassword-current");
    const togglePasswordNew = document.getElementById("togglePassword-new");
    togglePasswordCurrent.addEventListener("click", () => {
        const isPassword = currentPass.type === "password";
        currentPass.type = isPassword ? "text" : "password";

        togglePasswordCurrent.src = isPassword
            ? "../assets/icons/icons8-eye-24.png"
            : "../assets/icons/eye/vuesax/outline/eye-slash.png";
    });
    togglePasswordNew.addEventListener("click", () => {
        const isPassword = newPass.type === "password";
        newPass.type = isPassword ? "text" : "password";

        togglePasswordNew.src = isPassword
            ? "../assets/icons/icons8-eye-24.png"
            : "../assets/icons/eye/vuesax/outline/eye-slash.png";
    });
})

function validatePass(password) {
    const regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(password);
}

function validatePassword() {
    const passwordValue = newPass.value.trim();

    if (passwordValue === "") {
       Swal.fire({
            icon: 'error',
            title: 'Mật khẩu mới không được để trống',
            text: 'Vui lòng kiểm tra lại thông tin bạn đã nhập.',
            confirmButtonText: 'OK'
          });
        return false;
    }else if (!validatePass(passwordValue)) {
        Swal.fire({
            icon: 'error',
            title: 'Mật khẩu mới không đủ mạnh',
            text: 'Mật khẩu phải có ít nhất 8 ký tự, 1 chữ hoa, 1 số và 1 ký tự đặc biệt.',
            confirmButtonText: 'OK'
        });
        return false;
    }else if (passwordValue === currentPass.value) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Mật khẩu mới không được trùng với mật khẩu cũ',
            confirmButtonText: 'OK'
        });
        return false;
    }
    
    return true;
}

function validateAccount() {
    const isValidate = userLocal.find(user => user.contactUser === newAccount.value.trim() && user.passwordUser === currentPass.value.trim());

    if (!validatePassword()) return;
        
    if (!isValidate) {
        Swal.fire({
            icon: 'error',
            title: 'Tài khoản không đúng hoặc mật khẩu hiện tại',
            text: 'Vui lòng kiểm tra lại thông tin bạn đã nhập.',
            confirmButtonText: 'OK'
          });
    }else {
        isValidate.passwordUser = newPass.value.trim();
        localStorage.setItem("users", JSON.stringify(userLocal));
        Swal.fire({
            icon: 'success',
            title: 'Cập nhật mật khẩu thành công',
            confirmButtonText: 'OK'
        });
    
        // Reset form
        newAccount.value = "";
        currentPass.value = "";
        newPass.value = "";
    }
}

btnChange.addEventListener("click", function (e) {
    e.preventDefault();
    validateAccount();
})