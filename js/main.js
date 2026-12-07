/* Interactive controls for JavaScript-Labs Portfolio */
document.addEventListener("DOMContentLoaded", function () {
  var tabButtons = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".knowledge-panel");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = this.getAttribute("data-target");

      tabButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      panels.forEach(function (p) {
        p.style.display = "none";
      });

      this.classList.add("active");
      var targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.style.display = "block";
      }
    });
  });

  // Count words in self-assessment paragraph
  var reflectionPara = document.getElementById("reflection-text");
  var wordCountEl = document.getElementById("reflection-word-count");
  if (reflectionPara && wordCountEl) {
    var words = reflectionPara.textContent.trim().split(/\s+/).filter(Boolean);
    wordCountEl.textContent = "Độ dài: " + words.length + " từ";
  }
});
