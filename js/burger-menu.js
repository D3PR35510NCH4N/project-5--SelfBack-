const classes = ["header-nav", " responsive"];

// array with every button... maybe each 
const menuPoints = ["home", "customer", "clinician"]

window.addEventListener("load", function(){
  let burger = document.getElementById("burgerIcon");
  burger.addEventListener("click", function(){
    
    let HeaderDiv = document.getElementById("myHeadernav");
    if (HeaderDiv.className === classes[0]) {
      HeaderDiv.className += classes[1];
    } else {
      HeaderDiv.className = classes[0];
    }
  })
  
  let buttonItem = document.getElementsByClassName(classes[0])
  for (let i = 0; i < 5; i++) {
    location.href = "../html/"[i]".html";
  }
})




// variable: HeaderDiv
// Datatypes: Strings
// Operations: eg. x.className += " responsive";
// Arrays: classes
// Variable scope: Local
// Object: HeaderDiv (object representing an element in the headerNav in HTML)
// Events: onLoad and onClick
// DOM: getElementById and .className
// Loops: --
// Functions: Anonymous and without parameters

