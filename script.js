let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let player = {
    x: 100,
    y: 250,
    size: 30,
    speed: 5,
    hp: 100,
    attackRange: 40,
    attacking: false
};

let enemy = {
    x: 600,
    y: 250,
    size: 30,
    speed: 2,
    hp: 100,
    alive: true
};

let keys = {};

document.addEventListener("keydown", function(e){
    keys[e.key] = true;

    if(e.code === "Space"){
        player.attacking = true;
        attack();
    }
});

document.addEventListener("keyup", function(e){
    keys[e.key] = false;
    if(e.code === "Space"){
        player.attacking = false;
    }
});

function update(){

    // PLAYER HARAKATI
    if(keys["ArrowUp"]) player.y -= player.speed;
    if(keys["ArrowDown"]) player.y += player.speed;
    if(keys["ArrowLeft"]) player.x -= player.speed;
    if(keys["ArrowRight"]) player.x += player.speed;

    // ENEMY QUVARADI
    if(enemy.alive){
        if(player.x > enemy.x) enemy.x += enemy.speed;
        if(player.x < enemy.x) enemy.x -= enemy.speed;
        if(player.y > enemy.y) enemy.y += enemy.speed;
        if(player.y < enemy.y) enemy.y -= enemy.speed;
    }

    // ENEMY URADI
    if(enemy.alive && collision(player, enemy)){
        player.hp -= 0.5;
    }
}

function attack(){
    if(enemy.alive && distance(player, enemy) < player.attackRange){
        enemy.hp -= 20;
        if(enemy.hp <= 0){
            enemy.alive = false;
        }
    }
}

function collision(a, b){
    return a.x < b.x + b.size &&
           a.x + a.size > b.x &&
           a.y < b.y + b.size &&
           a.y + a.size > b.y;
}

function distance(a, b){
    let dx = a.x - b.x;
    let dy = a.y - b.y;
    return Math.sqrt(dx*dx + dy*dy);
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // PLAYER
    ctx.fillStyle = player.attacking ? "orange" : "red";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // ENEMY
    if(enemy.alive){
        ctx.fillStyle = "blue";
        ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);
    }

    // HP
    ctx.fillStyle = "white";
    ctx.fillText("Player HP: " + Math.floor(player.hp), 20, 20);
    ctx.fillText("Enemy HP: " + Math.max(0, Math.floor(enemy.hp)), 20, 40);

    if(player.hp <= 0){
        ctx.fillStyle = "yellow";
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER", 300, 250);
    }

    if(!enemy.alive){
        ctx.fillStyle = "lime";
        ctx.font = "40px Arial";
        ctx.fillText("YOU WIN!", 300, 250);
    }
}

function gameLoop(){
    if(player.hp > 0 && enemy.alive){
        update();
        draw();
        requestAnimationFrame(gameLoop);
    } else {
        draw();
    }
}

gameLoop();

function update(){

    if(keys["ArrowUp"]) dot.y -= dot.speed;
    if(keys["ArrowDown"]) dot.y += dot.speed;
    if(keys["ArrowLeft"]) dot.x -= dot.speed;
    if(keys["ArrowRight"]) dot.x += dot.speed;

    // 🚧 CHEGARALAR
    if(dot.x - dot.size < 0){
        dot.x = dot.size;
    }

    if(dot.x + dot.size > canvas.width){
        dot.x = canvas.width - dot.size;
    }

    if(dot.y - dot.size < 0){
        dot.y = dot.size;
    }

    if(dot.y + dot.size > canvas.height){
        dot.y = canvas.height - dot.size;
    }
}