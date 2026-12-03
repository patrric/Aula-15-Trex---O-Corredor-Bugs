var path,boy,cash,diamonds,jewelry,sword;
var pathImg,boyImg,cashImg,diamondsImg,jewelryImg,swordImg,endImg;
var treasureCollection = 0;
var cashG,diamondsG,jewelryG,swordGroup;
var edges;

// Estados do jogo
var PLAY = 1;
var END = 0;
var gameState = 1;

function preload(){
  pathImg = loadImage("Road.png");
  boyImg = loadAnimation("Runner-1.png","Runner-2.png");
  cashImg = loadImage("cash.png");
  diamondsImg = loadImage("diamonds.png");
  jewelryImg = loadImage("jwell.png");
  swordImg = loadImage("sword.png");
  endImg = loadAnimation("fimdeJogo.png");
}

function setup(){
  createCanvas(400,600);

  // Movendo fundo
  path = createSprite(200,200);
  path.addImage(pathImg);
  path.velocityY = 4;

  // Criando menino correndo
  boy = createSprite(70,580,20,20);
  boy.addAnimation("SahilRunning",boyImg);
  boy.addAnimation("fim",endImg);
  boy.scale = 0.08;

  edges = createEdgeSprites();

  cashG = new Group();
  diamondsG = new Group();
  jewelryG = new Group();
  swordGroup = new Group();
}

function draw(){
  background(0);

  if(gameState === PLAY){

    boy.x = World.mouseX;
    boy.collide(edges);

    // Reiniciar o fundo
    if(path.y > 400){
      path.y = height/2;
    }

    createCash();
    createDiamonds();
    createjewelry();
    createSword();

    if(cashG.isTouching(boy)){
      cashG.destroyEach();
      treasureCollection = treasureCollection + 50;
    }
    else if(diamondsG.isTouching(boy)){
      diamondsG.destroyEach();
      treasureCollection = treasureCollection + 100;
    }
    else if(jewelryG.isTouching(boy)){
      jewelryG.destroyEach();
      treasureCollection = treasureCollection + 150;
    }
    else if(swordGroup.isTouching(boy)){
      gameState = END;

      boy.changeAnimation("fim");

      boy.x = 200;
      boy.y = 300;
      boy.scale = 0.6;

      path.velocityY = 0;

      cashG.destroyEach();
      diamondsG.destroyEach();
      jewelryG.destroyEach();
      swordGroup.destroyEach();

      cashG.setVelocityYEach(0);
      diamondsG.setVelocityYEach(0);
      jewelryG.setVelocityYEach(0);
      swordGroup.setVelocityYEach(0);
    }
  }

  drawSprites();
  textSize(20);
  fill(255);
  text("Tesouro: " + treasureCollection,10,30);
}

function createCash(){
  if(World.frameCount % 200 == 0){
    var cash = createSprite(Math.round(random(50,350)),40,10,10);
    cash.addImage(cashImg);
    cash.scale = 0.12;
    cash.velocityY = 3;
    cash.lifetime = 220;
    cashG.add(cash);
  }
}

function createDiamonds(){
  if(World.frameCount % 320 == 0){
    var diamonds = createSprite(Math.round(random(50,350)),40,10,10);
    diamonds.addImage(diamondsImg);
    diamonds.scale = 0.03;
    diamonds.velocityY = 3;
    diamonds.lifetime = 220;
    diamondsG.add(diamonds);
  }
}

function createjewelry(){
  if(World.frameCount % 410 == 0){
    var jewelry = createSprite(Math.round(random(50,350)),40,10,10);
    jewelry.addImage(jewelryImg);
    jewelry.scale = 0.13;
    jewelry.velocityY = 3;
    jewelry.lifetime = 220;
    jewelryG.add(jewelry);
  }
}

function createSword(){
  if(World.frameCount % 530 == 0){
    var sword = createSprite(Math.round(random(50,350)),40,10,10);
    sword.addImage(swordImg);
    sword.scale = 0.1;
    sword.velocityY = 3;
    sword.lifetime = 220;
    swordGroup.add(sword);
  }
}