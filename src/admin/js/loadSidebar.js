document.addEventListener("DOMContentLoaded", () => {
  const sidebarContainer = document.getElementById("sidebar-container");
  if (sidebarContainer) {
    fetch("../pages/sidebar.html")
      .then(response => response.text())
      .then(data => {
        sidebarContainer.innerHTML = data;

        // Tải thêm JavaScript của sidebar
        const script = document.createElement("script");
        script.src = "../components/sidebar/sidebar.js"; // Đường dẫn tới file sidebar.js
        script.type = "text/javascript";
        script.defer = true; // Đảm bảo script được tải không đồng bộ
        document.body.appendChild(script); // Thêm script vào cuối body
      })
      .catch(error => console.error("Error loading sidebar:", error));
  }
});