let y = 0;
let x = 0;
let rgb
async function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255);
  // frameRate(3);

  fill(170,0,0,70);
  noStroke();
 
}

function draw() {
  let aleatoire = random(1);
print(aleatoire);
if (aleatoire <0.02){
    //carmin
    fill(255,0,0,70)
  }

    if (aleatoire >=0.02 &&aleatoire <0.1) {
      fill(150,0,24,70)
    //carmi
  }

  if (aleatoire >= 
    0.1 &&aleatoire < 0.8) {
   //sepia
   fill(112,66,20,70)
  }

  if (aleatoire >=0.8&&aleatoire < 1.0) {
  //outre me
  fill(27, 1, 155,70)
  }

 rect(x+ random(-10,10),y,150,20);
y = y+1;

y = y+30+random(-5,5);
if (y > height) { /// si y dépasse la hauteur
    x = x + 250; // on se décale vers la droite
    y = 0;
}// y est réinitialisé
     if (x > width) {
   noLoop()
    x = 0;
    y = 0;
  }
  print(x);
  }



