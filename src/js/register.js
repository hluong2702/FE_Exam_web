const formRegister = document.querySelector("#form-register");
const inputName = document.getElementById("name");
const inputBirthday = document.getElementById("time");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const errorName = document.getElementById("error-name");
const errorBirthday = document.getElementById("error-date");
const errorEmail = document.getElementById("error-email");
const errorPassword = document.getElementById("error-password");
const errorConfirmPass = document.getElementById("error-confirm");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");
const checkBox = document.getElementById("check");
const errorPolicy = document.getElementById("error-check");
const btnLogin = document.getElementById("btn-login");

function validateName() {
    const nameValue = inputName.value.trim();
    if (nameValue === "") {
        errorName.style.display = "block";
        errorName.textContent = "Tên không được để trống";
        inputName.placeholder = " ";
        return false
   }
   return true;
}

inputName.addEventListener("blur", validateName);

inputName.addEventListener("input", () => {
    if (errorName.style.display === "block") {
        errorName.style.display = "none";
        inputName.placeholder = "Họ và tên";
    }
});

function validateBirthday() {
    const birthdayValue = inputBirthday.value;

    errorBirthday.style.display = "none";

    if (birthdayValue === "") {
        errorBirthday.textContent = "Vui lòng nhập ngày sinh";
        errorBirthday.style.display = "block";
        return false;
    }

    // Chuyển chuỗi yyyy-mm-dd thành đối tượng Date
    const birthdayDate = new Date(birthdayValue);

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Xóa giờ phút giây để so sánh chính xác

    if (birthdayDate > today) {
        errorBirthday.textContent = "Ngày sinh không được lớn hơn ngày hôm nay";
        errorBirthday.style.display = "block";
        return false;
    }

    return true;
}

inputBirthday.addEventListener("blur", validateBirthday);

inputBirthday.addEventListener("input", ()=> {
    if (errorBirthday.style.display == "block") {
        errorBirthday.style.display = "none";
        inputBirthday.placeholder = "21/04/2025";
    }
});

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}  

function validatePhoneNumber(number) {
    const regex = /^0\d{9}$/;
    return regex.test(number);
}

function validateEmail() {
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const emailValue = inputEmail.value.trim();
    const isEmailFormat = isValidEmail(emailValue);
    const isPhoneNumberFormat = validatePhoneNumber(emailValue);

    if (emailValue === "") {
        errorEmail.textContent = "Email hoặc số điện thoại không được để trống";
        errorEmail.style.display = "block";
        inputEmail.placeholder = "";
        return false;
    }else if (!isEmailFormat && !isPhoneNumberFormat) {
        errorEmail.textContent = "Email hoặc số điện thoại không đúng định dạng";
        errorEmail.style.display = "block";
        inputEmail.placeholder = "";
        return false;
    }else {
        const emailExist = userLocal.some(user => user.contactUser === emailValue);
        
        if (emailExist) {
            errorEmail.textContent = "Email hoặc số điện thoại đã tồn tại";
            errorEmail.style.display = "block";
            inputEmail.placeholder = "";
            inputEmail.textContent = "";
            return false;
        }
    }
    return true;
}

inputEmail.addEventListener("blur", validateEmail);

inputEmail.addEventListener("input", () => {
    if (errorEmail.style.display == "block") {
        errorEmail.style.display = "none";
        inputEmail.placeholder = "you@company.com";
    }
});

document.addEventListener('DOMContentLoaded', function() {

    togglePassword.addEventListener("click", () => {
        const isPassword = inputPassword.type === "password";
        inputPassword.type = isPassword ? "text" : "password";

        togglePassword.src = isPassword
            ? "../assets/icons/icons8-eye-24.png"
            : "../assets/icons/eye/vuesax/outline/eye-slash.png";
    });

    toggleConfirm.addEventListener("click", () => {
        const isConfirm= confirmPassword.type === "password";
        confirmPassword.type = isConfirm ? "text" : "password";
        toggleConfirm.src = isConfirm
        ? "../assets/icons/icons8-eye-24.png"
        : "../assets/icons/eye/vuesax/outline/eye-slash.png";
    });
});

function validatePass(password) {
    const regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(password);
}

function validatePassword() {
    const passwordValue = inputPassword.value.trim();

    if (passwordValue === "") {
        errorPassword.textContent = "Mật khẩu không được để trống";
        errorPassword.style.display = "block";
        return false;
    }else if (!validatePass(passwordValue)) {
        errorPassword.textContent = "Mật khẩu có ít nhất 8 ký tự và có một ký tự viết hoa, một ký tự đặc biệt, một ký tự số";
        errorPassword.style.display = "block";
        inputPassword.placeholder = "";
        return false;
    }
    
    return true;
}

function validateConfirm() {
    const confirmPasswordValue = confirmPassword.value.trim();
    if (confirmPasswordValue === "") {
        errorConfirmPass.textContent = "Mật khẩu xác nhận không được để trống";
        errorConfirmPass.style.display = "block";
        return false;
    }else if (confirmPasswordValue !== inputPassword.value.trim()){
        errorConfirmPass.textContent = "Mật khẩu không trùng khớp";
        errorConfirmPass.style.display = "block";
        return false;
    }
    return true;
}

function addUserToLocalStorage() {
    const randomOtp = Math.floor(Math.random() * 1000000); // 0 - 999999
    const otpString = String(randomOtp).padStart(6, '0'); // luôn 6 chữ số

    const tempUser = {
        idUser: Math.ceil(Math.random() * 999),
        nameUser: inputName.value.trim(),
        birthday: inputBirthday.value.trim(),
        contactUser: inputEmail.value.trim(),
        passwordUser: inputPassword.value.trim(),
        position: "User",
        otp: otpString,
        examStatus: "false",
    };

    sessionStorage.setItem("tempUser", JSON.stringify(tempUser));
    console.log(sessionStorage.getItem("tempUser"));
    window.location.href = "../pages/otp.html";

    inputName.value = "";
    inputBirthday.value = "";
    inputEmail.value = "";
    inputPassword.value = "";
    confirmPassword.value = "";
}

function handleRegister() {
    const isValidateName = validateName();
    const isValidateBirthday = validateBirthday();
    const isEmail = validateEmail();
    const isValidatePassword = validatePassword();
    const isValidateConfirm = validateConfirm();

    if (!checkBox.checked) {
        errorPolicy.textContent = "Bạn phải đồng ý với điều khoản sử dụng";
        errorPolicy.style.display = "block";
        return;
    } else {
        errorPolicy.style.display = "none";
    }

    if (isValidateName && isValidateBirthday && isEmail && isValidatePassword && isValidateConfirm) {
        addUserToLocalStorage();
    }
}

formRegister.addEventListener("submit", function (e) {
   e.preventDefault();
   handleRegister();
});
