const btnSend = document.querySelector(".btn-send");
const account = document.querySelector("#email");

const userLocal = JSON.parse(localStorage.getItem("users"));

btnSend.addEventListener("click", function (e) {
    e.preventDefault();
    const isAccount = userLocal.find(user => user.contactUser === account.value.trim());

    if (!isAccount) {
        Swal.fire({
            icon: 'error',
            title: 'Tài khoản không tồn tại',
            text: 'Vui lòng kiểm tra lại thông tin bạn đã nhập.',
            confirmButtonText: 'OK'
          });
    }else {
        const randomNewOtp = Math.ceil(Math.random() * 999999);
        const newOtp = String(randomNewOtp).padStart(6, '0');
        isAccount.otp = newOtp;
        localStorage.setItem("users", JSON.stringify(userLocal));
        localStorage.setItem("otpEmail", isAccount.contactUser)

        window.location.href = "./otp-forget.html";    
    }
     
});


