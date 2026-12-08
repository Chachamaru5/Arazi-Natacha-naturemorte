let img,img2,img3;
let angle = 0;


async function setup() {

createCanvas(windowWidth,windowHeight);
background(255,255,0)

  img = await loadImage("image/plume brouillon.png")
  img2 = await loadImage("image/plume brouillon 2.png")
img3= await loadImage("image/pinceau6.png")
; 
 angleMode(DEGREES);
imageMode(CENTER);
img.resize(2700,2400,);
img2.resize(2700,1800);
img3.resize(200,0);


}

  function mousePressed(){
    angle+= 15
    ;

     push();
    blendMode(OVERLAY)
    tint(255,120)
       translate(width/2,height/2)
  rotate(angle);
  image(img,0,0);
  image(img2,0,0)
  pop();




  }


 let x = 1000
function draw(){
   
   blendMode(MULTIPLY)
   stroke(79,45,9)
   for (let i = 0; i<10; i+=1){
    tint(255)
    strokeWeight(random(30));
    image(img3,random(width),random(height));
    
   } 
    
   noTint()
  
}


  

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



  }
  

