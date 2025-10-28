let exams = JSON.parse(localStorage.getItem("exams"))
let filteredExam = []
const contentElement = document.querySelector(".content")
const buttonElement = document.querySelector("#start")
contentElement.innerHTML =``
const currentUser = JSON.parse(localStorage.getItem("currentId"))
let activePages = JSON.parse(localStorage.getItem("activePages"))
let selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"));
let examIndex = exams.findIndex((element) => element.id == selectedExamId);
const examDate = new Date(exams[examIndex].date)
const examHour = examDate.getHours()
const examDay = examDate.getDate()
const currentDate = new Date()
const currentHour = currentDate.getHours()
const currentDay = currentDate.getDate()
if (activePages === 0) {
    filteredExam = exams.filter((element) => {
        const date = new Date(element.date).getDate()
        const hour = new Date(element.date).getHours()
        return date === examDay && hour < 12
    })
    localStorage.setItem("selectedExamId", JSON.stringify(filteredExam[0].id));
    selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"));
    examIndex = exams.findIndex((element) => element.id === selectedExamId);
    localStorage.setItem("morningIndex",JSON.stringify(examIndex))
}
else if (activePages === 1) {
    filteredExam = exams.filter((element) => {
        const date = new Date(element.date).getDate()
        const hour = new Date(element.date).getHours()
        return date === examDay && hour >= 12
    })
    localStorage.setItem("selectedExamId", JSON.stringify(filteredExam[0].id));
    selectedExamId = JSON.parse(localStorage.getItem("selectedExamId"));
    examIndex = exams.findIndex((element) => element.id === selectedExamId);
    localStorage.setItem("afternoonIndex",JSON.stringify(examIndex))
}

if (!exams[examIndex].user) {
    exams[examIndex].user = []
    exams[examIndex].user.push({ 
        id: currentUser,
        status:false
    });
    localStorage.setItem("exams", JSON.stringify(exams)); 
    console.log(`ok`);
    
}
let userIndex = exams[examIndex].user.findIndex((element) => element.id === currentUser)
if (userIndex === -1) {
    exams[examIndex].user.push({ 
        id: currentUser,
        status:false
    });
    localStorage.setItem("exams", JSON.stringify(exams));  
    exams = JSON.parse(localStorage.getItem("exams"))
    userIndex = exams[examIndex].user.findIndex((element) => element.id === currentUser)
}

// nếu như chưa có đề thi nào thì hiển thị thông báo
if (!exams) {
    contentElement.innerHTML = `
        <h1>Chưa có đề thi nào để làm</h1>
        <p>Nắm chắc thành công ngay từ hôm nay</p>
    `
    buttonElement.textContent = "Về trang chủ!"
}
// nếu đề thi chưa có câu hỏi
else if(exams[examIndex].question.length === 0){
    contentElement.innerHTML = `
        <h1>Chưa có đề thi nào để làm</h1>
        <p>Nắm chắc thành công ngay từ hôm nay</p>
    `
    buttonElement.textContent = "Về trang chủ!"
}
// nếu chưa đến giờ thi
// else if(currentHour < examHour && currentDate != examDate){
//     contentElement.innerHTML = `
//         <h1>Chưa đến thời gian thi, hãy quay lại sau!</h1>
//         <p>Nắm chắc thành công ngay từ hôm nay</p>
//     `
//     buttonElement.textContent = "Về trang chủ!"
// }
// nếu user này đã thi rồi
else if (exams[examIndex].user[userIndex].status) {
    contentElement.innerHTML = `
        <h1>Bạn đã hoàn thành đề thi!</h1>
        <p>Nắm chắc thành công ngay từ hôm nay</p>
    `
    buttonElement.textContent = "Xem lại bài thi!"
}
else{
    contentElement.innerHTML = `
        <h1>Luyện thi FE hiệu quả</h1>
        <p>Nắm chắc thành công ngay từ hôm nay</p>
    `
    buttonElement.style.display = `block`;
}

buttonElement.addEventListener("click",(event)=>{
    event.preventDefault()
    if (!exams || exams[examIndex].question.length === 0) {
        window.location.href="../pages/home.html"
        return
    }
    else if (exams[examIndex].user[userIndex].status) {
        window.location.href="../pages/take-test-result.html"
        return
    }
    Swal.fire({
        title: "Bạn đã sẵn sàng vào thi chưa",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Tôi đã sẵn sàng",
        cancelButtonText:"Tôi chưa sẵn sàng"
      }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Chúc may mắn!",
                icon: "success"
            });

            window.location.href="../pages/take-test.html"
        }
      });
})