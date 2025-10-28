const logOut = document.querySelector(".log-out")
const logoChangePage = document.querySelector(".logo img")

logoChangePage.addEventListener("click",()=>{
  Swal.fire({
    title: "Bạn có chắc chắn muốn sang trang chủ!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Đúng, tôi muốn chuyển sang trang chủ!",
    cancelButtonText:"Không!"
  }).then((result) => {
    if (result.isConfirmed) {
      window.location ="../../pages/home.html"
    }
  });
})

logOut.addEventListener("click",(event) => {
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
          window.location ="../../pages/login.html"
        }
      });
})
