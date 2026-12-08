const classes = ["header-nav", " responsive"];

// array with every button... maybe each 
const menuPoints = {
  Hjem: "index",
  Borger: "customer",
  Kliniker: "clinician"
};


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
  
  // --- get every element with class header-nav (we only want the first one... there is only one). the result of .children is an array containing the anchors. ---
  // --- We then make a loop, only of the three first (cause its simpler). for each element in array, take anchor text, look in table menuPoints, read desired link and finally add to href. ---
  let anchors = document.getElementsByClassName(classes[0])[0].children;
  for (let i = 0; i < 3; i++) {
    let text = anchors[i].innerText;
    anchors[i].href = menuPoints[text] + ".html";
    // console.log (anchors[i]);
  };
});




// variable: HeaderDiv
// Datatypes: Strings
// Operations: eg. x.className += " responsive";
// Arrays: classes
// Variable scope: Local
// Object: HeaderDiv (object representing an element in the headerNav in HTML)
// Events: onLoad and onClick
// DOM: getElementById and .className
// Loops: links to pages
// Functions: Anonymous and without parameters



// [
//   {text: "hjem", link: "index.html"},
//   {text: "borger", link: "customer.html"},
//   {text: "kliniker", link: "clinician.html"},
// ];