let img,img2,img3;
let variable = img.get() 

//créer une variable pour stocker l'image

async function setup() {
//création du Canvas
createCanvas(windowWidth,windowHeight);
background(0)
// for (let i=0;i<400;i+=20){
//     ellipse(i,50,30)
// }
// for(let i=0;i<400;i+=40){
//     ellipse(i,150,30)
// blendMode(BLEND);
// strokeWeight(30)
//charger l'image
  img = await loadImage("image/plume papier.png")
  img2 = await loadImage("image/plume papier 2.png")
img3= await loadImage("image/pinceauaquarelle.png")
; // renseigner l'URL de l'image entre guillemet
 angleMode(DEGREES);
imageMode(CENTER);
img.resize(6000,5000);
img2.resize(6000,5000);
img3.resize(1000,800);

}

  function mousePressed() {
    background(0,10)
  dessin()
}
 let x = 1000

function draw(){
     stroke(79,45,9)
 strokeWeight(random(30));
 blendMode(ADD)

    tint(0,30,245)
   
    image(img3,random(width),random(height));
   
  let screen = get();
  tint(255,10);
  let x = width/2+random(30,50);
  let y = height/2;
  // blendMode(ADD)
  blendMode(BLEND)
  tint(255,20);
  image(screen,x,y);
   noTint();
  


  // image(img,500,500);
}
//   translate(width/2,height/2)
//   rotate(mouseX);
//   image(img,0,0);
//   image(img2,300,0)

  

  function dessin(){
    tint(random(550),250,10);
 push()
 blendMode(LIGHTEST)
    translate(mouseX,mouseY);
    rotate(random(360));
    image(img,0,0);
    image(img2,0,0);
      pop();
  }

  function dessin2(){
    tint(50+random(80),100,50);
    push()
 blendMode(LIGHTEST)
 translate(mouseX,mouseY);
 rotate(random(360));
 tint(random(550),120,110);
  image(img,0,0);
    image(img2,0,0);
 pop()
  
 



//        translate(width/2,height/2)
// //   rotate(mouseX);
//   image(img,0,0);
//   image(img2,300,0)

//        image(img2, width / 2 - 200, height / 2);
//   let gris = img.get(); // créer une copie de l'image
//   gris.filter(GRAY); // filtrer la copie
//   image(gris, width / 2, height / 2); //dessiner l'image filtrée

//   image(img, width / 2 + 200, height / 2);
  }
  

//   tint(550,120,110,3);
// image(img2,450,500);  





//     function mousePressed() {
//     push()
//     translate(mouseX,mouseY);
//     image(img,0,0);
//     image(img2,0,0);
//       pop();
// }