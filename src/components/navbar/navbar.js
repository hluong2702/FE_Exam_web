dropDownButtonElement = document.querySelector(".avatar");
dropdownMenuElement = document.querySelector("#dropdownMenu");
dropDownLanguage = document.querySelector("#dropDownLanguage")
dropDownButton = document.querySelector("#dropDownButton")
languageChange = document.querySelectorAll("#dropDownLanguage div")
countryName = document.querySelector(".countryName")

logo = document.querySelector(".logo img");
logo.addEventListener("click",() => {
  window.location ="../pages/home.html"
})

languageChange.forEach((element,index) => {
  element.addEventListener("click",(event)=>{
    event.stopPropagation()
    if (index === 0) {
      countryName.textContent = "VN"
    }
    else if (index === 1) {
      countryName.textContent = "JP"
    }
    else{
      countryName.textContent = "UK"
    }
  })
});

dropDownButton.addEventListener("click",(e) => {
  e.stopPropagation();
  dropDownLanguage.style.display =
  dropDownLanguage.style.display === "block" ? "none" : "block";
})

dropDownButtonElement.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenuElement.style.display =
    dropdownMenuElement.style.display === "block" ? "none" : "block";
  });
  
  dropdownMenuElement.addEventListener("click", (e) => {
    e.stopPropagation();
    Swal.fire({
        title: "Bạn có chắc chắn muốn đăng xuất không",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Đúng, tôi muốn đăng xuất",
        cancelButtonText:"Không đăng xuất"
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.removeItem("currentUser")
          window.location ="../pages/login.html"
        }
      });
  });
  
  window.addEventListener("click", () => {
    dropdownMenuElement.style.display = "none";
    dropDownLanguage.style.display = "none";
  });

  // reponsive
  menu = document.querySelector(".menu")
  menuList = document.querySelector(".menu-list")
  logOut = document.querySelector(".log-out p")
  
  menu.addEventListener("click", (e) => {
    e.stopPropagation();
    menuList.style.display =
      menuList.style.display === "block" ? "none" : "block";
  });
  
  logOut.addEventListener("click",()=>{
    localStorage.removeItem("currentUser")
    window.location ="../pages/login.html"
  })