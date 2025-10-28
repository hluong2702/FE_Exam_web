const exams = JSON.parse(localStorage.getItem("exams"))
const result = document.querySelector(".result")
const score = document.querySelector("#score")
const noResult = document.querySelector(".no-result")
const startButton = document.querySelectorAll(".startButton")
const selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"))
const examIndex = exams.findIndex((element) => element.id === selectedExamId)
const currentUser = JSON.parse(localStorage.getItem("currentId"))
const userIndex = exams[examIndex].user.findIndex((element) => element.id === currentUser )
const user = exams[examIndex].user[userIndex]
let activePages = JSON.parse(localStorage.getItem("activePages"))
score.textContent = ""
window.addEventListener("DOMContentLoaded",()=>{
    if (!exams[examIndex] || !user.userAnswer || !user.score) {
        result.style.display = "none"
        noResult.style.display = "flex"
    }
    else{
        result.style.display = "flex"
        noResult.style.display = "none"
        score.textContent = `${user.score}/100`
    }
})
startButton.forEach(element => {
    element.addEventListener("click",()=>{
        if (!exams[examIndex] || !user.userAnswer) {
            window.location.href = "./exam.html"; 
            activePages = 0
            localStorage.setItem("activePages",JSON.stringify(activePages))
            return
        }
        window.location.href = "./take-test-result.html"; 
    })    
});