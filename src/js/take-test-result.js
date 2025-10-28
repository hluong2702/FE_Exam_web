// local
const exams = JSON.parse(localStorage.getItem("exams") || "[]");
const user = JSON.parse(localStorage.getItem("currentUser") || "[]");
const selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"))
// ô làm bài thi
const takeTestContainer = document.querySelector(".take-test-container")
// ô submit
const countdown = document.querySelector(".countdown");
const title = document.querySelector(".title");
const questionList = document.querySelector(".list");
const submitButton = document.querySelector("#submit-button");
// --------------------
const examIndex = exams.findIndex((element) => element.id === selectedExamId)
const exam = exams[examIndex].question
const currentUser = JSON.parse(localStorage.getItem("currentId"))
const userIndex = exams[examIndex].user.findIndex((element) => element.id === currentUser )


const validateAnswer = () => {
    const answer = document.querySelectorAll(".answerContainer")
    console.log(answer);
    
}

// render ra câu hỏi 
// if (user.userAnswer[index].userAnswer == element.answer[element.correctAnswer]) {
//     correct.push(i)
// }
const renderData = () => {
    takeTestContainer.innerHTML=`
    <div class="score-container">
        <h1>Kết quả: <span class="score">80/100</span></h1>
    </div>
    `
    const user = exams[examIndex].user[userIndex]
    const htmls = exams[examIndex].question.map((element,index)=>{  
        return`
        <div class="question-container">
            <div class="sentence-number">Câu số ${index+1}</div>
            <div class="category">
                <p>Front-end</p>
                <p>Lập trình</p>
            </div>
            <div class="question">
                <p>${element.content}</p>
            </div>
            <!-- đáp án -->
            <div class="answer">
                <div class="answerContainer">
                    <label class="answerContent" for="answer1">${element.answer[0]}</label>
                </div>
                <div class="answerContainer">
                    <label class="answerContent" for="answer2">${element.answer[1]}</label>
                </div>
                <div class="answerContainer">
                    <label class="answerContent" for="answer3">${element.answer[2]}</label>
                </div>
                <div class="answerContainer">
                    <label class="answerContent" for="answer4">${element.answer[3]}</label>
                </div>
            </div>
        </div>
        `
    })
    takeTestContainer.innerHTML += htmls.join("")
    const score = document.querySelector(".score")
    score.textContent = `${exams[examIndex].user[0].score}/100`
    const answerContainer = document.querySelectorAll(".answerContainer")
    const answerContent = document.querySelectorAll(".answerContent")
    
    // đáp án đúng/sai
    for (let i = 0; i < exam.length; i++) {
        const userExamIndex = user.userAnswer.findIndex((element)=> element.id === exam[i].id)
        let n = user.userAnswer[userExamIndex].indexAnswer
        const index = (i*4)+n
        if (exam[i].correctAnswer === user.userAnswer[userExamIndex].indexAnswer) {
            answerContainer[index].classList.add("correct")
            answerContent[index].classList.add("correct")
        }
        else{
            answerContainer[index].classList.add("incorrect")
            answerContent[index].classList.add("incorrect")
        }
    }
}
renderData()



const renderSubmit = () => {
    const user = exams[examIndex].user[userIndex]
    title.innerHTML = `
        <p>${exams[examIndex].name}</p>
        <p>Loại đề: ${exams[examIndex].name}</p>
        <p>Thời gian thi: ${exams[examIndex].duration} phút</p>
    `;
    const htmls = exams[examIndex].question.map((_, idx) => {
        return `<p class="buttonList">${idx + 1}</p>`;
    });
    questionList.innerHTML = htmls.join("");
    const button = document.querySelectorAll(".buttonList")
    for (let i = 0; i < exam.length; i++) {
        const userExamIndex = user.userAnswer.findIndex((element)=> element.id === exam[i].id)
        if (exam[i].correctAnswer === user.userAnswer[userExamIndex].indexAnswer) {
            button[i].classList.add("correct")
        }
        else{
            button[i].classList.add("incorrect")
        }
    }
};
renderSubmit();

submitButton.addEventListener("click",()=>{
    window.location.href ="../pages/exam.html"
})