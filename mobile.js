
//når den først startes op
const startimg = 0;
let slideIndex = startimg;                                                //Laver en variabel som er sat til 1
let slides = [];                                                          //Opret array
let dots = [];                                                            //Opret array
showSlides(slideIndex);                                                   //Kalder på funktionen med parametered slideIndex

//Når der klikkes på pilene
function moveSlides(n) {                                                  //Kalder funktionen ved tryk af pilene med parametered 1 eller -1
  showSlides(slideIndex += n);
}

//Når man klikker dots
function currentSlide(n) {                                                //kalder funtkionen ved tryk af dots med parameterne på det nummer slide man er
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;         //Laver variablen i
  slides = document.getElementsByClassName("mySlides");                   //slides indeholder alle individuelle slides
  dots = document.getElementsByClassName("dot");                          //dots indeholder alle individuelle dots
  if (n >= slides.length || n < 0) {                                      //Logical operators or (||)
      if (n >= slides.length) {slideIndex = 0}                            //Slide showet skal køre forfra
      else {slideIndex = slides.length-1}                                 //Hvis kører baglens vil det starte forfra fra det andet led
  }
  for (i = 0; i < slides.length; i++) {                                   //For loop
    slides[i].style.display = "none";                                     //hidder alle billeder
  }
  for (i = 0; i < dots.length; i++) {                                     //for loop
    dots[i].className = dots[i].className.replace(" active", "");         //gør alle dots inaktiv
  }
  slides[slideIndex].style.display = "block";                             //Den viser det element som slide index peger på
  dots[slideIndex].className += " active";                                //Sætter dotten man peger på aktiv
}












// //når den først startes op
// const startimg = 0;
// let slideIndex = startimg;                                              //Laver en variabel som er sat til 1
// showSlides(slideIndex);                                                 //Kalder på funktionen med parametered slideIndex

// //Når der klikkes på pilene
// function moveSlides(n) {                                                //Kalder funktionen ved tryk af pilene med parametered 1 eller -1 
//   showSlides(slideIndex += n);
// }

// //Når man klikker dots
// function currentSlide(n) {                                              //kalder funtkionen ved tryk af dots med parameterne på det nummer slide man er
//   showSlides(slideIndex = n);
// }

// function showSlides(n) {
//   let i;                                                                //Laver variablen i
//   let slides = document.getElementsByClassName("mySlides");             //Laver variablen slides som indeholder alle individuelle slides
//   let dots = document.getElementsByClassName("dot");                    //Laver variablen dots so indeholder alle individuelle dots
//   if (n >= slides.length) {slideIndex = 0}                              //Slide showet skal køre forfra
//   if (n < 0) {slideIndex = slides.length}                               //Hvis kører baglens vil det starte forfra fra det andet led
//   for (i = 0; i < slides.length; i++) {                                 //For loop    
//     slides[i].style.display = "none";                                   //hidder alle billeder 
//   }
//   for (i = 0; i < dots.length; i++) {                                   //for loop
//     dots[i].className = dots[i].className.replace(" active", "");       //gør alle dots inaktiv
//   }
//   slides[slideIndex].style.display = "block";                           //Den viser det element som slide index peger på
//   dots[slideIndex].className += " active";                              //Sætter dotten man peger på aktiv
// }