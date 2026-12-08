let img,img2,img3,img4;
let angle = 0;

//créer une variable pour stocker l'image

async function setup() {
//création du Canvas
createCanvas(windowWidth,windowHeight);
background(255,255,0)
// for (let i=0;i<400;i+=20){
//     ellipse(i,50,30)
// }
// for(let i=0;i<400;i+=40){
//     ellipse(i,150,30)
// blendMode(BLEND);
// strokeWeight(30)
//charger l'image
  img = await loadImage("image/plume brouillon.png")
  img2 = await loadImage("image/plume brouillon 2.png")
img3= await loadImage("image/pinceau6.png")

; // renseigner l'URL de l'image entre guillemet
 angleMode(DEGREES);
imageMode(CENTER);
img.resize(2700,2400,);
img2.resize(2700,1800);
img3.resize(200,0);
//noLoop();

}

  function mousePressed(){
    angle+= 15
    //redraw();

     push();
    blendMode(OVERLAY)
    tint(255,120)
       translate(width/2,height/2)
  rotate(angle);
  image(img,0,0);
  image(img2,0,0)
  pop();



//   let aleatoire = random(4)
//   print(aleatoire)
//   if(aleatoire<1){
//     blendMode(BLEND)
//      image(img2,random(1200,600),random(600,1000),random(1000,900),random(1200,400))
   
  }
//   let aleatoire = random(2)
//     if(aleatoire<1){
// dessin()
//     }
//   if(aleatoire>=1){
// dessin2()
//   }

 let x = 1000
function draw(){
   
   blendMode(MULTIPLY)
   stroke(79,45,9)
   for (let i = 0; i<10; i+=1){
    tint(255)
    strokeWeight(random(30));
    image(img3,random(width),random(height));
    // blendMode(MULTIPLY)
   
   } 
   //blendMode(BLEND)  
   noTint()
  // image(img,500,500);
}
//   translate(width/2,height/2)
//   rotate(mouseX);
//   image(img,0,0);
//   image(img2,300,0)

  

  function dessin(){
    tint(random(550),120,110);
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
  


  function keyPressed(){
    console.log(key)
    if(key=='ArrowRight'){
        blendMode(BLEND)
    background(255,0,0) 
  
}

    if(key=='ArrowLeft'){
        blendMode(BLEND)
    background(0,0,255) 
  
}
 if(key=='ArrowUp'){
        blendMode(BLEND)
    background(255,255,0) 
  
}
  }