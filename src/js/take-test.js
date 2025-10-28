// local
const exams = JSON.parse(localStorage.getItem("exams") || "[]");
const user = JSON.parse(localStorage.getItem("currentUser") || "[]");
const selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"));
const currentUser = JSON.parse(localStorage.getItem("currentId"))
// ô làm bài thi
const sentenceNumber = document.querySelector(".sentence-number");
const question = document.querySelector(".question");
const answer = document.querySelector(".answer");
const nextQuestion = document.querySelector(".next-question-button");
// ô submit
const countdown = document.querySelector(".countdown");
const title = document.querySelector(".title");
const questionList = document.querySelector(".list");
const submitButton = document.querySelector("#submit-button");
// --------------------
const examIndex = exams.findIndex((element) => element.id === selectedExamId)
const exam = exams[examIndex]?.question || [];
const userIndex = exams[examIndex].user.findIndex((element) => element.id === currentUser )


let index = 0
const temp = examIndex

// --------------------
// Kiểm tra và khởi tạo dữ liệu user trong bài kiểm tra
exams[examIndex].user[userIndex].userAnswer = [];
exams[examIndex].user[userIndex].score = 0;
localStorage.setItem("exams", JSON.stringify(exams));

// render thời gian, tên kỳ thi, số câu hỏi
const renderSubmit = () => {
    if (!exams) {
        return;
    }
    countdown.textContent = ""
    title.innerHTML = `
        <p>${exams[examIndex].name}</p>
        <p>Loại đề: ${exams[examIndex].name}</p>
        <p>Thời gian thi: ${exams[examIndex].duration} phút</p>
    `;
    const htmls = exam.map((_, idx) => {
        const isActive = idx === index ? "active" : "";
        return `<p class="buttonList" onclick="changeQuestion(${idx + 1})">${idx + 1}</p>`;
    });
    questionList.innerHTML = htmls.join("");
    
};
renderSubmit();
const buttonList = document.querySelectorAll(".buttonList")
// render câu hỏi
const renderTakeTest = () => {
    sentenceNumber.innerHTML = "";
    question.innerHTML = "";
    answer.innerHTML = "";
    if (!exams || !exam[index]) {
        return;
    }
    
    sentenceNumber.innerHTML = `Câu số ${index + 1}`;
    question.innerHTML = `<p>${exam[index].content}</p>`;
    const currentUserAnswer = exams[examIndex].user[userIndex].userAnswer.find(a => a.id === exam[index].id) || {};
    
    answer.innerHTML = `
        <div>
            <input type="radio" name="answer" id="answer1" class="answerChoice" onclick="chooseAnswer(${exam[index].id}, 0, '${exam[index].answer[0]}')"
                ${currentUserAnswer.userAnswer === exam[index].answer[0] ? "checked" : ""}>
            <label for="answer1">${exam[index].answer[0]}</label>
        </div>
        <div>
            <input type="radio" name="answer" id="answer2" class="answerChoice" onclick="chooseAnswer(${exam[index].id}, 1, '${exam[index].answer[1]}')"
                ${currentUserAnswer.userAnswer === exam[index].answer[1] ? "checked" : ""}>
            <label for="answer2">${exam[index].answer[1]}</label>
        </div>
        <div>
            <input type="radio" name="answer" id="answer3" class="answerChoice" onclick="chooseAnswer(${exam[index].id}, 2, '${exam[index].answer[2]}')"
                ${currentUserAnswer.userAnswer === exam[index].answer[2] ? "checked" : ""}>
            <label for="answer3">${exam[index].answer[2]}</label>
        </div>
        <div>
            <input type="radio" name="answer" id="answer4" class="answerChoice" onclick="chooseAnswer(${exam[index].id}, 3, '${exam[index].answer[3]}')"
                ${currentUserAnswer.userAnswer === exam[index].answer[3] ? "checked" : ""}>
            <label for="answer4">${exam[index].answer[3]}</label>
        </div>
    `;
    buttonList.forEach(btn => btn.classList.remove("onAnswer")); if (buttonList[index]) { buttonList[index].classList.add("onAnswer"); }
};
renderTakeTest();

// nút chuyển câu tiếp theo
nextQuestion.addEventListener("click", (event) => {
    event.preventDefault();
    index++;
    if (index >= exam.length) {
        index = 0;
    }
    renderTakeTest();
});



// thời gian đếm ngược làm bài thi
const countdownExam = () => {
    let totalSeconds = exams[examIndex].duration * 60
    const timer = setInterval(() => {
        // Calculate hours, minutes, seconds
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        // Format time as HH:MM:SS
        const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        totalSeconds -= 1;
        // Stop timer when time reaches 0
        if (totalSeconds < 0) {
            let timerInterval;
            Swal.fire({
              title: "Đã hết thời gian làm bài!",
              html: "Bạn sẽ được chuyển hướng sang trang kết quả sau <b></b> milliseconds.",
              timer: 2000,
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
            }).then((result) => {
              if (result.dismiss === Swal.DismissReason.timer) {
                window.location.href="../pages/result.html"
              }
            });
            clearInterval(timer);
        }
        renderCountDown(formattedTime)
    }, 1000);
};

// hàm render ra thời gian đếm ngược 
const renderCountDown = (formattedTime) => {
    countdown.textContent = formattedTime
}
countdownExam()

// Chuyển câu hỏi bằng danh sách
const changeQuestion = (value) => {
    index = value - 1;
    renderTakeTest();
};

// Chọn đáp án và lưu vào localStorage
const chooseAnswer = (questionId, index, answer) => {
    const currentExam = exams[temp];
    const question = currentExam.question.find(q => q.id === questionId);
    const currentUser = currentExam.user[userIndex];
    questionListActive(questionId)
    // Tìm hoặc khởi tạo userAnswer cho câu hỏi
    let userAnswerObj = currentUser.userAnswer.find(a => a.id === questionId);
    if (!userAnswerObj) {
        userAnswerObj = { id: questionId, score: 0, userAnswer: null };
        currentUser.userAnswer.push(userAnswerObj);
    }

    // Kiểm tra đáp án đúng
    const isCorrect = question.answer[question.correctAnswer] === answer;
    userAnswerObj.userAnswer = answer;
    userAnswerObj.indexAnswer = index
    userAnswerObj.score = isCorrect ? question.score : 0;

    // Cập nhật điểm tổng của người dùng
    currentUser.score = currentUser.userAnswer.reduce((sum, a) => sum + a.score, 0);

    // Lưu vào localStorage
    localStorage.setItem("exams", JSON.stringify(exams));
    renderTakeTest(); // Cập nhật giao diện để phản ánh đáp án đã chọn
};

let questionIdValue = []
const questionListActive = (id) => {
    if (!questionIdValue.some(element => element == id)) {
        questionIdValue.push(id)
        const index = exam.findIndex(element => element.id === questionIdValue[questionIdValue.length-1])
        buttonList[index].classList.add("active")
    }
}

submitButton.addEventListener("click",(event)=>{
    event.preventDefault()
    Swal.fire({
        title: "Bạn chắc chắn muốn nộp bài chứ?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Có, nộp bài!",
        cancelButtonText: "Không nộp bài!",
      }).then((result) => {
        if (result.isConfirmed) {
            if (exams[examIndex].user[userIndex].userAnswer.length !== exams[examIndex].question.length) {
                let timerInterval;
                Swal.fire({
                title: "Bạn cần hoàn thành hết câu hỏi để nộp bài!",
                timer: 1000,
                timerProgressBar: true,
                didOpen: () => {
                    Swal.showLoading();
                },
                willClose: () => {
                    clearInterval(timerInterval);
                }
                })
                return
            }
            exams[examIndex].user[userIndex].status = true
            localStorage.setItem("exams",JSON.stringify(exams))        
            window.location.href ="../pages/result.html"
        }
      });
})