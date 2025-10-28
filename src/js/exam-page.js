firstPageElement = document.querySelector('.first-page');
examPageElements = document.querySelectorAll('.exam-pages');
titleHeader = document.querySelector(".title")
pages = document.querySelector(".pages")
pages.textContent = `${exams[examIndex].name}`
titleHeader.innerHTML = `<h1>${exams[examIndex].name}</h1>`
// Quay lại trang chủ
firstPageElement.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem('activePages'); // Xóa trạng thái active
    window.location.href = "./home.html"; // Điều chỉnh đường dẫn nếu cần
});
activeIndex = localStorage.getItem('activePages');

if (activeIndex !== null){
    examPageElements.forEach((element,index) =>{
        element.classList.remove('active');
        if (index == activeIndex) {
            element.classList.add('active');
        }
    })
}

activePages = localStorage.getItem('activePages');
for (let i = 0; i < 3; i++) {
    if (activePages === i) {
        examPageElements[i].classList.add("active");
    }
}

// Chuyển qua các đề hoặc trang kết quả
examPageElements.forEach((element, index) => {
    element.addEventListener("click", (event) => {
        event.preventDefault();
        if (window.location.pathname.includes("/src/pages/take-test.html")) {
            let timerInterval;
            Swal.fire({
              title: "Bạn không thể chuyển trang trong quá trình làm bài thi",
              timer: 1000,
              timerProgressBar: true,
              didOpen: () => {
                Swal.showLoading();
                const timer = Swal.getPopup().querySelector("b");
                timerInterval = setInterval(() => {
                  timer.textContent = `${Swal.getTimerLeft()}`;
                }, 100);
              },
              willClose: () => {
                clearInterval(timerInterval);
              }
            })
            return
        }
        // Xóa lớp active khỏi tất cả các phần tử
        examPageElements.forEach(el => el.classList.remove('active'));
        // Thêm lớp active cho phần tử được nhấp
        element.classList.add('active');
        // Lưu chỉ số của phần tử vào localStorage
        localStorage.setItem('activePages', index);
        // Chuyển hướng đến trang khác
        if (index === 0 || index === 1) {
            window.location.href = "./exam.html";    
        }
        else if (index === 2) {
            window.location.href = "./score-progess.html";    
        }
    });
});
