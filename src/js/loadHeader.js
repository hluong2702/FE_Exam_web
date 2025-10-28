function loadScript(src) {
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    document.head.appendChild(script);
  }
  
  async function loadHTML(elementId, filePath) {
      try {
        const response = await fetch(filePath);
        const content = await response.text();
        document.getElementById(elementId).innerHTML = content;
        loadScript('../components/navbar/navbar.js');
        loadScript('../js/exam-page.js');
      } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
      }
    }
  
    // Tải navbar và footer
    loadHTML('navbar', '../pages/navbar.html');
    loadHTML('footer', '../pages/footer.html');
    loadHTML('exam-header', '../pages/exam-header.html');