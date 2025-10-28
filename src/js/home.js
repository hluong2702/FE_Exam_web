document.querySelectorAll('.contentNew').forEach(item => {
  item.addEventListener('click', () => {
    const url = item.getAttribute('data-url');
    if (url) {
      window.location.href = url; 
    } else {
      console.error('Không tìm thấy URL cho bài viết này');
    }
  });
});

document.querySelectorAll('.container-right img').forEach(img => {
  img.addEventListener('click', () => {
    const url = img.getAttribute('data-url');
    if (url) {
      window.location.href = url;
    } else {
      console.error('Không tìm thấy URL cho ảnh này');
    }
  });
});

// const btnTestExamElement = document.querySelector("#btnTestExam");

// btnTestExamElement.addEventListener("click" , function(){

//     window.location = "./exam.html"
// })

document.addEventListener('DOMContentLoaded', () => {
  // Kiểm tra trạng thái đăng nhập ban đầu
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) {
    window.location.href = '../pages/login.html';
    return;
  }

  // Kiểm tra định kỳ trạng thái đăng nhập
  setInterval(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
      console.log('localStorage bị xóa, chuyển hướng về login.html');
      window.location.href = '../pages/login.html';
    }
  }, 1000); 

  // Gắn sự kiện cho các bài viết
  document.querySelectorAll('.contentNew').forEach(item => {
    item.addEventListener('click', () => {
      const url = item.getAttribute('data-url');
      if (url) {
        window.location.href = url;
      } else {
        console.error('Không tìm thấy URL cho bài viết này');
      }
    });
  });

  // Gắn sự kiện cho các ảnh trong container-right
  document.querySelectorAll('.container-right img').forEach(img => {
    img.addEventListener('click', () => {
      const url = img.getAttribute('data-url');
      if (url) {
        window.location.href = url;
      } 
    });
  });

  // Hàm render danh sách đề thi
  function renderExams(searchTerm = '') {
    const examList = document.getElementById('examList');
    const exams = JSON.parse(localStorage.getItem('exams')) || [];

    // Lọc các đề thi trùng ngày/tháng/năm, giữ đề đầu tiên
    const uniqueExams = [];
    const dateMap = new Map();

    exams.forEach(exam => {
      const date = new Date(exam.date);
      const dateKey = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
      
      // Chỉ giữ đề thi đầu tiên cho mỗi ngày/tháng/năm
      if (!dateMap.has(dateKey)) {
        dateMap.set(dateKey, exam);
      }
    });

    uniqueExams.push(...dateMap.values());

    // Lọc đề thi theo từ khóa tìm kiếm
    const filteredExams = uniqueExams.filter(exam =>
      exam.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Xóa nội dung hiện tại
    examList.innerHTML = '';

    // Nếu không có đề thi khớp, hiển thị thông báo
    if (filteredExams.length === 0) {
      examList.innerHTML = '<p> Hiện chưa có đề thi !</p>';
      return;
    }

    // Render từng đề thi
    filteredExams.forEach(exam => {
      const examElement = document.createElement('div');
      examElement.className = 'exam';

      // số bài thi, số câu hỏi, số học viên
      const numTests = 1; // Có thể thay đổi
      const numQuestions = exam.question?.length || "0"; 
      const numStudents = 1024; // Có thể thay đổi

      examElement.innerHTML = `
        <h3>${exam.name}</h3>
        <div class="top">
          <div class="fix">
            <img src="../assets/icons/clock.png" alt="" />${exam.duration || 'Chưa đặt'} phút
          </div>
          <div class="line"></div>
          <div class="fix">
            <img src="../assets/icons/book.png" alt="" />${numTests} bài thi
          </div>
        </div>
        <div class="bottom">
          <div class="fix">
            <img src="../assets/icons/messages.png" alt="" />${numQuestions} câu hỏi
          </div>
          <div class="line"></div>
          <div class="fix">
            <img src="../assets/icons/profile-2user.png" alt="" />${numStudents} học viên
          </div>
        </div>
        <button class="btnTestExam" data-exam-id="${exam.id}">Làm bài</button>
      `;

      examList.appendChild(examElement);
    });

    // Gắn sự kiện cho nút "Làm bài"
    document.querySelectorAll('.btnTestExam').forEach(button => {
      button.addEventListener('click', () => {
        const examId = button.getAttribute('data-exam-id');
        const exams = JSON.parse(localStorage.getItem('exams')) || [];
        const exam = exams.find(ex => ex.id === parseInt(examId));
        
        if (!exam) {
          Swal.fire({
            title: 'Lỗi!',
            text: 'Không tìm thấy kỳ thi!',
            icon: 'error',
            confirmButtonText: 'OK'
          });
          return;
        }

        Swal.fire({
          title: 'Bắt đầu làm bài?',
          text: `Bạn muốn làm đề thi với ID: ${examId} ?`,
          icon: 'question',
          showCancelButton: true,
          confirmButtonText: 'Có',
          cancelButtonText: 'Không'
        }).then(result => {
          if (result.isConfirmed) {
            // Lấy thời gian từ exam.date
            const date = new Date(exam.date);
            const examTime = {
              hours: date.getHours(),
              minutes: date.getMinutes(),
              day: date.getDate(),
              month: date.getMonth() + 1, // getMonth() trả về 0-11, cộng 1 để thành 1-12
              year: date.getFullYear()
            };
           
            // Lưu thời gian vào localStorage
            localStorage.setItem('selectedExamTime', JSON.stringify(examTime));
            localStorage.setItem('selectedExamId', JSON.stringify(examId))
            window.location.href = `../pages/exam.html`;
          }
        });
      });
    });
  }

  // Gắn sự kiện tìm kiếm
  const searchInput = document.querySelector('.search-container-left input');
  const searchButton = document.querySelector('.search-container-left button');

  // Tìm kiếm khi nhập từ khóa
  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.trim();
    renderExams(searchTerm);
  });

  // Tìm kiếm khi nhấn nút
  searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    renderExams(searchTerm);
  });

  // Gọi hàm render khi trang tải
  renderExams();
});

const activePages = 0;
localStorage.setItem("activePages", JSON.stringify(activePages));