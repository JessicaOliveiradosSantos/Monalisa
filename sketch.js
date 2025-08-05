function setup() {
  createCanvas(400, 400);
}

function draw() {
  background('rgb(255,98,125)');
  fill('rgb(252,232,235)') 
  circle(200,200,300); //rosto 
  fill('#FFFFFF')
  circle(150,150,60); //olho esquerdo 
  circle(250,150,60);//olho direito
  line(150,270,250,270);//boca
  fill('pink')
  triangle(200,170,170,200,220,200);//nariz
  line(123,115,178,113);//sobrancelha direita 
  line(225,116,279,106);//sobrancelha esquerda 
  fill('#89CBE9')
//  circle(150,150,10);//pupila esquerda
//  circle(250,150,10);//pupila direita
  
  olhoX = map(mouseX,0,400,130,170);
  olhoY = map(mouseY,0,400,130,170);
  
  circle(olhoX,olhoY,10); //nova pupila esquerda
  circle(olhoX+100,olhoY,10); //nova pupila direita 
  
  if(mouseIsPressed){
    console.log(mouseX,mouseY);
      }
}
