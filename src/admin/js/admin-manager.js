const pagination = document.getElementById("pagination");
const formModal = document.getElementById("form-add");
const newName = document.getElementById("new-name");
const newBirthday = document.getElementById("new-date");
const newAccount = document.getElementById("new-account");
const newPassword = document.getElementById("new-password");
const errorName = document.getElementById("error-name");
const errorBirthday = document.getElementById("error-date");
const errorAccount = document.getElementById("error-account");
const errorPassword = document.getElementById("error-password");
const addUser = document.getElementById("btn-add");
const overlay = document.getElementById("overlay-add");
const cancel = document.querySelector(".cancel-icon");
const positionSelect = document.getElementById("position");
const overEdit = document.getElementById("overlay-edit");
const editForm = document.getElementById("form-edit");
const editName = document.getElementById("change-name");
const editBirthday = document.getElementById("change-date");
const editPosition = document.getElementById("change-position");
const btnExit = document.getElementById("exit");
const btnSave = document.getElementById("save-change");
const errorEditName = document.getElementById("error-edit-name");
const errorEditBirthday = document.getElementById("error-edit-date");
const nav = document.getElementById("nav-links");
const all = document.getElementById("all");
const adminFill = document.getElementById("admin-fill");
const userFill = document.getElementById("user-fill");
const search = document.getElementById("search");

document.addEventListener("DOMContentLoaded", function () {
    // Lấy currentUser từ localStorage
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Kiểm tra currentUser
    if (!currentUser) {
        // Nếu currentUser rỗng, chuyển hướng đến trang login
        window.location.href = "../../pages/login.html";
        return; // Dừng thực thi các mã tiếp theo
    } else if (currentUser.position === "User") {
        // Nếu currentUser có position là User, chuyển hướng đến trang home
        window.location.href = "../../pages/home.html";
        return; // Dừng thực thi các mã tiếp theo
    }

    // Nếu currentUser tồn tại và không phải User (ví dụ: Admin), tiếp tục hiển thị trang hiện tại
    const allLinks = document.querySelectorAll(".links");
    allLinks.forEach(link => link.classList.remove("active"));
    all.classList.add("active");

    renderUserList();
    updateUserCounts();
});

function validateName() {
    const nameValue = newName.value.trim();
    if (nameValue === "") {
        errorName.style.display = "block";
        errorName.textContent = "Tên không được để trống";
        newName.placeholder = " ";
        return false
   }
   return true;
}

newName.addEventListener("blur", validateName);

newName.addEventListener("input", () => {
    if (errorName.style.display === "block") {
        errorName.style.display = "none";
        newName.placeholder = "Họ và tên";
    }
});

function validateBirthday() {
    const birthdayValue = newBirthday.value.trim();

    errorBirthday.style.display = "none";
    newBirthday.placeholder = "22/04/2025";

    if(birthdayValue === ""){
        errorBirthday.textContent = "Vui lòng nhập ngày tháng năm";
        errorBirthday.style.display = "block";
        newBirthday.placeholder = "";
        return false;
    }

   const birthdayDate = new Date(birthdayValue);

   const today = new Date();
   today.setHours(0, 0, 0, 0);

    if (birthdayDate > today) {
        errorBirthday.textContent = "Ngày sinh không được lớn hơn ngày hôm nay";
        errorBirthday.style.display = "block";
        return false;
    }

    return true;
}

newBirthday.addEventListener("blur", validateBirthday);

newBirthday.addEventListener("input", ()=> {
    if (errorBirthday.style.display == "block") {
        errorBirthday.style.display = "none";
        newBirthday.placeholder = "21/04/2025";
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
    const emailValue = newAccount.value.trim();
    const isEmailFormat = isValidEmail(emailValue);
    const isPhoneNumberFormat = validatePhoneNumber(emailValue);

    if (emailValue === "") {
        errorAccount.textContent = "Email hoặc số điện thoại không được để trống";
        errorAccount.style.display = "block";
        newAccount.placeholder = "";
        return false;
    }else if (!isEmailFormat && !isPhoneNumberFormat) {
        errorAccount.textContent = "Email hoặc số điện thoại không đúng định dạng";
        errorAccount.style.display = "block";
        newAccount.placeholder = "";
        return false;
    }else {
        const emailExist = userLocal.some(user => user.contactUser === emailValue);
        
        if (emailExist) {
            errorAccount.textContent = "Email hoặc số điện thoại đã tồn tại";
            errorAccount.style.display = "block";
            newAccount.placeholder = "";
            newAccount.textContent = "";
            return false;
        }
    }
    return true;
}

newAccount.addEventListener("blur", validateEmail);

newAccount.addEventListener("input", () => {
    if (errorAccount.style.display == "block") {
        errorAccount.style.display = "none";
        newAccount.placeholder = "you@company.com";
    }
});

function validatePass(password) {
    const regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(password);
}

function validatePassword() {
    const passwordValue = newPassword.value.trim();

    if (passwordValue === "") {
        errorPassword.textContent = "Mật khẩu không được để trống";
        errorPassword.style.display = "block";
        return false;
    }else if (!validatePass(passwordValue)) {
        errorPassword.textContent = "Mật khẩu có ít nhất 8 ký tự và có một ký tự viết hoa, một ký tự đặc biệt, một ký tự số";
        errorPassword.style.display = "block";
        newPassword.placeholder = "";
        return false;
    }
    
    return true;
}

function addUserToLocalStorage() {
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const tempUser = {
        idUser: Math.ceil(Math.random() * 999),
        nameUser: newName.value.trim(),
        birthday: newBirthday.value.trim(),
        contactUser: newAccount.value.trim(),
        passwordUser: newPassword.value.trim(),
        position: positionSelect.value.trim(),
        examStatus: "false",
    };
    userLocal.unshift(tempUser);
    localStorage.setItem("users", JSON.stringify(userLocal));
    overlay.style.display = "none";
    renderUserList();
}

function handleRegister() {
    const isValidateName = validateName();
    const isValidateBirthday = validateBirthday();
    const isEmail = validateEmail();
    const isValidatePassword = validatePassword();

    if (isValidateName && isValidateBirthday && isEmail && isValidatePassword) {
        addUserToLocalStorage();
    }
}

addUser.addEventListener("click", function () {
    overlay.style.display = "flex";
    newName.value = "";
    newBirthday.value = "";
    newAccount.value = "";
    newPassword.value = "";
    errorName.style.display = "none";
    errorBirthday.style.display = "none";
    errorAccount.style.display = "none";
    errorPassword.style.display = "none";
});

cancel.addEventListener("click", function () {
   overlay.style.display = "none"; 
});

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.style.display = "none";
    }
});

formModal.addEventListener("submit", function (e) {
    e.preventDefault();
    handleRegister();
});

let currentPage = 1;
const itemsPerPage = 2;

function renderPagination(list) {
    pagination.innerHTML = "";
    const paginationWrapper = document.createElement("div");
    paginationWrapper.classList.add("paginationWrapper");
    const totalPages = Math.ceil(list.length / itemsPerPage);

    const prevBtn = document.createElement("button");
    prevBtn.classList.add("btn-prv");
    prevBtn.textContent = "Previous";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderUserList(list);
        }
    });
    paginationWrapper.appendChild(prevBtn);
    
    for (let i = 1; i <= totalPages; i++){
        const pageIndicator = document.createElement("button");
        pageIndicator.textContent = i;
        pageIndicator.className = i === currentPage ? "active" :  "";  
        pageIndicator.addEventListener("click", function () {
            currentPage = i;
            renderUserList();
        });
        paginationWrapper.appendChild(pageIndicator);
        pageIndicator.classList.add("btn-number");
    }

    const nextBtn = document.createElement("button");
    nextBtn.classList.add("btn-next");
    nextBtn.textContent = "Next";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener("click", () => {
        currentPage++;
        renderUserList(list);
    });
    paginationWrapper.appendChild(nextBtn);

    pagination.appendChild(paginationWrapper)
}

function renderUserList(list = JSON.parse(localStorage.getItem("users")) || []) {
    const tbody = document.getElementById("body");
    tbody.innerHTML = "";
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedUsers = list.slice(startIndex, endIndex);

    paginatedUsers.forEach(user => {
        let positionClass;
            switch (user.position) {
                case 'Admin':
                    positionClass = 'text-admin';
                    break;
                case 'User':
                    positionClass = 'text-user';
                    break;
            }
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${user.idUser}</td>
            <td>${user.nameUser}</td>
            <td>${user.birthday}</td>
            <td>${user.contactUser}</td>
            <td class ="position ${positionClass}">${user.position}</td>
            <td>
                <div class="action">
                    <div class = "edit" onclick="editRow(${user.idUser})"><img class = "edit"  src="../assets/icons/edit.png" alt=""></div>
                    <div class = "delete" onclick="deleteRow(${user.idUser})"><img class = "delete"  src="../assets/icons/delete.png" alt=""></div>
                </div>
            </td>
        `;
        tbody.appendChild(newRow);
    });
    renderPagination(list);
}

function updateUserCounts() {
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const countAdmin = userLocal.filter(u => u.position === "Admin").length;
    const countUser = userLocal.filter(u => u.position === "User").length;

    document.getElementById("countAdmin").textContent = `(${countAdmin})`;
    document.getElementById("countUser").textContent = `(${countUser})`;
    document.getElementById("totalAccount").textContent = `(${userLocal.length})`;
}

let idDelet;

function deleteRow(artId) {
    idDelet = artId;
    Swal.fire({
        title: "Bạn có chắc chắn?",
        text: "Dữ liệu sẽ bị xoá vĩnh viễn!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Xoá"
    }).then((result) => {
        if (result.isConfirmed) {
            // Xoá người dùng khỏi localStorage
            const userLocal = JSON.parse(localStorage.getItem("users")) || [];
            const newList = userLocal.filter(user => user.idUser !== artId);
            localStorage.setItem("users", JSON.stringify(newList));

            // Cập nhật lại giao diện
            renderUserList();
            updateUserCounts();

            Swal.fire({
                title: "Đã xoá!",
                text: "Người dùng đã bị xoá.",
                icon: "success"
            });
        }
    });
}

function validateEditName() {
    const nameValue = editName.value.trim();
    if (nameValue === "") {
        errorEditName.textContent = "Tên không được để trống";
        errorEditName.style.display = "block";
        return false;
    }
    return true;
}

function validateEditBirthday() {
    const birthdayValue = editBirthday.value.trim();
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = birthdayValue.match(dateRegex);

    if (!match) {
        errorEditBirthday.textContent = "Ngày sinh không đúng định dạng (dd/mm/yyyy)";
        errorEditBirthday.style.display = "block";
        return false;
    }

    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10) - 1;
    const year = parseInt(match[3], 10);
    const date = new Date(year, month, day);
    const now = new Date();

    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
        errorEditBirthday.textContent = "Ngày sinh không hợp lệ";
        errorEditBirthday.style.display = "block";
        return false;
    }

    if (date > now) {
        errorEditBirthday.textContent = "Ngày sinh không được lớn hơn hôm nay";
        errorEditBirthday.style.display = "block";
        return false;
    }

    return true;
}

function validateEditPassword() {
    const passwordValue = editPassword.value.trim();
    const regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    if (passwordValue === "") {
        errorEditPass.textContent = "Mật khẩu không được để trống";
        errorEditPass.style.display = "block";
        return false;
    } else if (!regex.test(passwordValue)) {
        errorEditPass.textContent = "Mật khẩu cần ít nhất 8 ký tự, gồm chữ hoa, số và ký tự đặc biệt";
        errorEditPass.style.display = "block";
        return false;
    }

    return true;
}

let idEdit = null;
function editRow(artId) {
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const user = userLocal.find(user => user.idUser === artId);

    if (user) {
        editName.value = user.nameUser;
        editBirthday.value = user.birthday;
        editPosition.value = user.position;
        
        overEdit.style.display = "flex";
        idEdit = artId;
    }
}

btnExit.addEventListener("click", function () {
    overEdit.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function () {
    
    const allLinks = document.querySelectorAll(".links");
    allLinks.forEach(link => link.classList.remove("active"));
    all.classList.add("active");

    renderUserList();
    updateUserCounts();
});

btnSave.addEventListener("click", function (e) {
    e.preventDefault();
    const isValidName = validateEditName();
    const isValidBirthday = validateEditBirthday();
    const isValidPassword = validateEditPassword();

    if (!isValidName || !isValidBirthday || !isValidPassword) {
        return;
    }
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const user = userLocal.find(user => user.idUser === idEdit);

    if (user) {
        user.nameUser = editName.value.trim();
        user.birthday = editBirthday.value.trim();
        user.passwordUser = editPassword.value.trim();
        user.position = editPosition.value;

        errorEditName.textContent = "";
        errorEditBirthday.textContent = "";
        errorEditPass.textContent = "";

        localStorage.setItem("users", JSON.stringify(userLocal));
        overEdit.style.display = "none";
        renderUserList();
        updateUserCounts();
    }
});


all.addEventListener("click", function (e) {
    e.preventDefault();
    currentPage = 1;
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const allLinks = document.querySelectorAll(".links");
    allLinks.forEach(link => link.classList.remove("active"));
    this.classList.add("active");
    renderUserList(userLocal);
    updateUserCounts();
});

adminFill.addEventListener("click", function (e) {
    e.preventDefault();
    currentPage = 1;
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const filterAdmin = userLocal.filter(user => user.position === "Admin");
    const allLinks = document.querySelectorAll(".links");
    allLinks.forEach(link => link.classList.remove("active"));
    this.classList.add("active");

    renderUserList(filterAdmin);
    updateUserCounts();
});

userFill.addEventListener("click", function (e) {
    e.preventDefault();
    currentPage = 1;
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const filterUser = userLocal.filter(user => user.position === "User");
    const allLinks = document.querySelectorAll(".links");
    allLinks.forEach(link => link.classList.remove("active"));
    this.classList.add("active");

    renderUserList(filterUser);
    updateUserCounts();
});
renderUserList();
updateUserCounts();

search.addEventListener("input", function () {
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const searchValue = search.value.trim().toLowerCase();

    if(searchValue === "") {
        renderUserList(userLocal);    
    }else {
        const searchUser = userLocal.filter(user => user.nameUser.toLowerCase().includes(searchValue));
        renderUserList(searchUser);
    }
});
