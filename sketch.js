let img1, img2, img3, img4;
let particles = [];
function preload() {
  img1 = loadImage('fish.png');
  img2 = loadImage('clown.svg');
  img3 = loadImage('coral.png');
  img4 = loadImage('jelly.gif');
  
}

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(155,205,215);

 if(mouseIsPressed) {
    particles.push(new Particle(mouseX, mouseY))
  }

  for(let i = 0; i < particles.length; i++) {
    particles[i].display();
    particles[i].update();
  }

  // cap particles to avoid unbounded growth
  if (particles.length > 500) {
    particles.splice(0, particles.length - 500);
  }
  


    image(img1, 100, 100, 200, 200);
    
    image(img2, 300, 500, 100, 100);
    image(img2, 370, 550, 100, 100);

    //coral
    image(img3, 0, 500, 200, 200);
    image(img3, 100, 500, 200, 200);
    image(img3, 700, 500, 200, 200);

    fill (355, 208, 180);
    noStroke();
    rect(0, 700, 800, 150);

    image(img4, 550, 50, 200, 200);

    
}

class Particle {
  // bubble
  constructor(tx, ty){
    this.tx = tx;
    this.ty = ty;
  }

  display() {
    fill (100, 155, 200);
    ellipse(this.tx, this.ty, 50)
  }

  update() {
  
  this.ty -= 2;
  this.tx += random(-1, 1);
  }

}


