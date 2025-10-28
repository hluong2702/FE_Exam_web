const questionContent = document.querySelector("#questionContent")
const examSelected = document.querySelector("#exam-selected")
const answer1 = document.querySelector("#answer-1")
const answer2 = document.querySelector("#answer-2")
const answer3 = document.querySelector("#answer-3")
const answer4 = document.querySelector("#answer-4")
const correctAnswer = document.querySelectorAll(".correctAnswer")
const questionContentError = document.querySelector("#questionContentError")
const answerError = document.querySelectorAll(".answerError")

const searchBar = document.querySelector("#search-bar")
const filter = document.querySelector("#filter")
const tableBody = document.querySelector("#tableBody")
const submitBtn = document.querySelector(".submit-btn")
const modalTitle = document.querySelector("#modalTitle")
let editIndex = false
var editId = null
const exams = JSON.parse(localStorage.getItem('exams')) || [];
let currentPage = 1;
const rowsPerPage = 5;


document.addEventListener("DOMContentLoaded",()=>{
  window.openAddExamModal = function() {
    document.getElementById('addExamModal').style.display = 'block';
    modalTitle.textContent = "Thêm câu hỏi mới"
    submitBtn.textContent = "Thêm"
    questionContentError.style.display = `none`
    answerError.forEach(element => {
      element.style.display = 'none';
    });
    if (editIndex) {
      modalTitle.textContent = "Sửa câu hỏi"
      submitBtn.textContent = "Sửa"
    }
  }
  
  window.closeAddExamModal = function() {
    document.getElementById('addExamModal').style.display = 'none';
    questionContent.value = ``;
    answer1.value = ``;
    answer2.value = ``;
    answer3.value = ``;
    answer4.value = ``;
    questionContentError.style.display = `none`
    answerError.forEach(element => {
      element.style.display = 'none';
    });
  }

  // Render exam options for adding questions
  const renderOption = () => {
    examSelected.innerHTML = `<option selected>Chọn kì thi</option>`
    const htmls = exams.map((element,index)=> {
      return`
      <option value="${element.name}">${element.name}</option>
      `
    })
    examSelected.innerHTML = htmls.join("")
  }

  // Render filter options
  const renderFilterOptions = () => {
    filter.innerHTML = `
    <option value="all">Tất cả kì thi</option>
    `
    const htmls = exams.map((element) => {
      return `<option value="${element.name}">${element.name}</option>`
    })
    filter.innerHTML += htmls.join("")
  }

  renderOption()
  renderFilterOptions()

  // Search and filter event listeners
  searchBar.addEventListener('input', () => {
    renderData()
  })
  renderData()
  filter.addEventListener('change', () => {
    renderData()
  })
})

// Add question
const addQuestion = () => {
  const selectedValue = examSelected.value.trim();
  const examIndex = exams.findIndex(element => element.name === selectedValue);
  let value = null;

  correctAnswer.forEach(element => {
    if (element.checked) {
      value = element.value;
    }
  });

  if (validateValue(questionContent.value.trim(), answer1.value, answer2.value, answer3.value, answer4.value, value)) {
    return;
  }

  if (editIndex) {
    const exam = exams[examIndex];
    const question = exam.question.find((element) => element.id === editId);
    exam.name = examSelected.value;
    question.content = questionContent.value;
    question.answer[0] = answer1.value;
    question.answer[1] = answer2.value;
    question.answer[2] = answer3.value;
    question.answer[3] = answer4.value;
    question.correctAnswer = value - 1;
    editIndex = false;
    Swal.fire({
      title: "Sửa câu hỏi thành công",
      icon: "success"
    });
    localStorage.setItem("exams", JSON.stringify(exams));
    renderData();
    closeAddExamModal();
    return;
  }

  const exam = exams[examIndex].question;
  const newQuestion = {
    id: Math.ceil(Math.random() * 999),
    content: questionContent.value.trim(),
    score: 0,
    answer: [answer1.value, answer2.value, answer3.value, answer4.value],
    correctAnswer: value - 1
  };

  exams[examIndex].question.push(newQuestion);
  const updatedScore = 100 / exams[examIndex].question.length;
  exams[examIndex].question.forEach(q => {
    q.score = parseFloat(updatedScore.toFixed(2));
  });

  localStorage.setItem("exams", JSON.stringify(exams));
  Swal.fire({
    title: "Thêm câu hỏi thành công",
    icon: "success"
  });

  questionContent.value = "";
  answer1.value = "";
  answer2.value = "";
  answer3.value = "";
  answer4.value = "";
  correctAnswer.forEach(element => {
    element.checked = false;
  });

  renderData();
};

const renderPaginationButtons = (totalPages) => {
  const paginationButtons = document.querySelector(".pagination-buttons");
  paginationButtons.innerHTML = '';

  const createButton = (label, page) => {
    const button = document.createElement('button');
    button.textContent = label;
    if (currentPage === page) button.classList.add('active');
    button.addEventListener('click', () => {
      currentPage = page;
      renderData();
    });
    return button;
  };

  if (currentPage > 1) {
    const prev = createButton("Previous", currentPage - 1);
    paginationButtons.appendChild(prev);
  }

  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = createButton(i, i);
    paginationButtons.appendChild(pageBtn);
  }

  if (currentPage < totalPages) {
    const next = createButton("Next", currentPage + 1);
    paginationButtons.appendChild(next);
  }
};


// Render data with search and filter
const renderData = () => {
  const searchText = searchBar.value.toLowerCase().trim();
  const selectedExam = filter.value;
  let filteredQuestions = [];

  exams.forEach((exam, examIndex) => {
    if (!exam.question) return;
    if (selectedExam !== 'all' && exam.name !== selectedExam) return;

    exam.question.forEach((question) => {
      if (question.content.toLowerCase().includes(searchText)) {
        filteredQuestions.push({ ...question, examName: exam.name, examIndex });
      }
    });
  });

  const totalPages = Math.ceil(filteredQuestions.length / rowsPerPage);
  if (currentPage > totalPages) currentPage = totalPages || 1;

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const pageQuestions = filteredQuestions.slice(start, end);

  let html = '';
  pageQuestions.forEach((q, index) => {
    html += `
      <tr>
        <td>${start + index + 1}</td>
        <td>${q.id}</td>
        <td>${q.examName}</td>
        <td>${q.content}</td>
        <td>${q.score}</td>
        <td>
          <img height="14px" src="../../assets/icons/edit.png" alt="Chỉnh sửa" onclick="editExam(${q.examIndex}, ${q.id})" style="cursor: pointer;">
          <img height="14px" width="12.25px" src="../../assets/icons/delete.png" alt="Xóa" onclick="deleteExam(${q.examIndex}, ${q.id})" style="cursor: pointer;">
        </td>
      </tr>
    `;
  });

  tableBody.innerHTML = html;
  renderPaginationButtons(totalPages);
};


renderData()

// Validate input
const validateValue = (contentValue,answer1,answer2,answer3,answer4,value) =>{
  let error = false
  questionContentError.textContent = ""
  questionContentError.style.display = "none"
  answerError.forEach((element) => {
    element.textContent=""
    element.style.display = "none"
  })
  if (!contentValue) {
    questionContentError.textContent = "Bạn không được bỏ trống nội dung câu hỏi!"
    questionContentError.style.display = "block"
    error = true
  }
  if (!answer1) {
    answerError[0].textContent = "Đáp án không hợp lệ!"
    answerError[0].style.display = "block"
    error = true
  }
  if (!answer2) {
    answerError[1].textContent = "Đáp án không hợp lệ!"
    answerError[1].style.display = "block"
    error = true
  }
  if (!answer3) {
    answerError[2].textContent = "Đáp án không hợp lệ!"
    answerError[2].style.display = "block"
    error = true
  }
  if (!answer4) {
    answerError[3].textContent = "Đáp án không hợp lệ!"
    answerError[3].style.display = "block"
    error = true
  }
  if (answer1 === answer2 || answer1 === answer3 || answer1 === answer4) {
    answerError[0].textContent = "Đáp án không được trùng nhau!"
    answerError[0].style.display = "block"
    error = true
  }
  else if (answer2 === answer3 || answer2 === answer4) {
    answerError[1].textContent = "Đáp án không được trùng nhau!"
    answerError[1].style.display = "block"
    error = true
  }
  else if (answer3 === answer4) {
    answerError[2].textContent = "Đáp án không được trùng nhau!"
    answerError[2].style.display = "block"
    error = true
  }
  if (!value) {
    Swal.fire({
      title: "Bạn cần chọn ít nhất 1 câu hỏi đúng",
      icon: "warning"
    });
    error = true
  }
  return error
}

const editExam = (examIndex,id) => {
  editIndex = true
  editId = id
  const exam = exams[examIndex]
  const question = exam.question.find((element) => element.id === id)
  examSelected.value = exam.name
  questionContent.value = question.content
  answer1.value = question.answer[0];
  answer2.value = question.answer[1];
  answer3.value = question.answer[2];
  answer4.value = question.answer[3];
  correctAnswer.forEach((element) => {
    element.checked = element.value == (question.correctAnswer + 1).toString();
  });
  openAddExamModal()
}

const deleteExam = (examIndex,id) => {
  Swal.fire({
    title: "Bạn có chắc chắn muốn xoá câu hỏi này?",
    text: "Bạn không thể hoàn tác lại hành động này!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Đúng, xoá câu hỏi!",
    cancelButtonText: "Không xoá câu hỏi!",
  }).then((result) => {
    if (result.isConfirmed) {
      const exam = exams[examIndex]
      const questionIndex = exam.question.findIndex((element) => element.id === id)
      exams[examIndex].question.splice(questionIndex,1)
      const updatedScore = exams[examIndex].question.length > 0 ? 100 / exams[examIndex].question.length : 0;
      exams[examIndex].question.forEach(q => {
        q.score = parseFloat(updatedScore.toFixed(2));
      });
      localStorage.setItem("exams",JSON.stringify(exams))
      renderData()
      Swal.fire({
        title: "Xoá câu hỏi thành công",
        icon: "success"
      });
    }
  });
}

correctAnswer.forEach(function(element) {
  element.addEventListener("change", function() {
    if (this.checked) {
      correctAnswer.forEach(function(cb) {
        if (cb !== this) cb.checked = false;
      }, this);
    }
  });
});