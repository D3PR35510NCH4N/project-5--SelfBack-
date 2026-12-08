const loopstart = 0;
var acc = [];
acc = document.getElementsByClassName("accordian");
var i;


for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.display === "block")  {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}



var acc = document.getElementsByClassName("accordian");
var i;

for (i = loopstart; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
        panel.style.maxHeight = null && 0;
        } else {
        panel.style.maxHeight = panel.scrollHeight + "10px";
        }
    });
}
