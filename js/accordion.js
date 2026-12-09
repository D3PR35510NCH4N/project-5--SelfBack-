const loopstart = 0;
let acc = [];
acc = document.getElementsByClassName("accordian");
let i;


for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    let panel = this.nextElementSibling;
    if (panel.style.display === "block")  {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}





for (i = loopstart; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    let panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
        panel.style.maxHeight = null && 0;
        } else {
        panel.style.maxHeight = panel.scrollHeight + "10px";
        }
    });
}
