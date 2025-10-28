const exams = JSON.parse(localStorage.getItem("exams") || "[]");
const user = JSON.parse(localStorage.getItem("currentUser") || "[]");
const morningIndex = JSON.parse(localStorage.getItem("morningIndex"))
const afternoonIndex = JSON.parse(localStorage.getItem("afternoonIndex"))
const progressBar = document.querySelectorAll('.progress-circle-bar');
const percentageText = document.querySelectorAll('.totalScore');
const circumference = 2 * Math.PI * 90;
const selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"))
const examIndex = exams.findIndex((element) => element.id === selectedExamId)
const restartButton = document.querySelector("#restart")
const completeButton = document.querySelector("#complete")
const currentUser = JSON.parse(localStorage.getItem("currentId"))
const userIndex2 = exams[afternoonIndex].user.findIndex((element) => element.id === currentUser)
const userIndex1 = exams[morningIndex].user.findIndex((element)=>element.id === currentUser)
let score1 = exams[morningIndex].user[userIndex1].score
let score2 = exams[afternoonIndex].user[userIndex2].score
const titleProgress = document.querySelector(".title")
const statusProgress = document.querySelector(".status")
if (!exams[morningIndex].user[userIndex1].status && !exams[afternoonIndex].user[userIndex2].status) {
    window.location.href = "../pages/result.html"
}
if (!score1) {
    score1 = 0
}
if (!score2) {
    score2 = 0
}
console.log(score1);
console.log(score2);

if (score1 == 100 && score2 < 100) {
    statusProgress.innerHTML = `
    <h1>Bạn đã hoàn thành đề thi ca sáng!</h1>
    <p>Hãy chuẩn bị để tiếp tục chinh phục</p>
    `
}
else if (score1 < 100 && score2 == 100) {
    statusProgress.innerHTML = `
    <h1>Bạn đã hoàn thành đề thi ca chiều!</h1>
    <p>Hãy chuẩn bị để tiếp tục chinh phục</p>
    `
}
else if (score1 < 100 && score2 < 100) {
    statusProgress.innerHTML = `
    <h1>Bạn chưa hoàn thành bài thi!</h1>
    <p>Hãy chuẩn bị để tiếp tục chinh phục</p>
    `
}
else{
    statusProgress.innerHTML = `
        <h1>Chúc mừng bạn đã hoàn thành bài thi!</h1>
        <p>Hãy xem kết quả và tiếp tục cải thiện để đạt mục tiêu FE của bạn.</p>
    `
}



progressBar.forEach((element,index) => {
    element.style.strokeDasharray = `${circumference} ${circumference}`;
    element.style.strokeDashoffset = circumference;
    if (index === 0) {
        setProgress(score1,index);
    }
    if (index === 1) {
        setProgress(score2,index);
    }
});

function setProgress(percent,index) {
    const offset = circumference - (percent / 100) * circumference;
    progressBar[index].style.strokeDashoffset = offset;
    percentageText[index].textContent = `${percent}/100`;
}

completeButton.addEventListener("click",()=>{
    window.location.href = "../pages/home.html"
})
