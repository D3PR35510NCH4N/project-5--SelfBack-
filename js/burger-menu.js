function burgermenuToggle() {
  var x = document.getElementById("myHeadernav");
  if (x.className === "header-nav") {
    x.className += " responsive";
  } else {
    x.className = "header-nav";
  }
}