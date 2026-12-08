let img,img2;
let variable = img.get() 

//créer une variable pour stocker l'image

async function setup() {
//création du Canvas
createCanvas(windowWidth,windowHeight);
// blendMode(BLEND);
// strokeWeight(30)
//charger l'image
  img = await loadImage("image/4.png")
  img2 = await loadImage("image/5.png")
  
; // renseigner l'URL de l'image entre guillemet
 angleMode(DEGREES);
imageMode(CENTER);
img.resize(500,300);
img2.resize(250,0);
}

function draw(){
  translate(width/2,height/2)
  rotate(mouseX);
  image(img,0,0);
  image(img2,300,0)
  //  image(img2, width / 2 - 200, height / 2);
  // let gris = img.get(); // créer une copie de l'image
  // gris.filter(GRAY); // filtrer la copie
  // image(gris, width / 2, height / 2); //dessiner l'image filtrée

  // image(img, width / 2 + 200, height / 2);
  // tint(202,100,255,3);
	// image(img,500,500);

  
  // tint(550,120,110,3);
// image(img2,450,500);  

// image(img,80,0);
}