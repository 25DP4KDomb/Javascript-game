// Atrodam canvas elementu HTML dokumentā
const c = document.getElementById("game");

// Iegūstam 2D zīmēšanas rīku
const ctx = c.getContext("2d");

// Uzstādām spēles laukuma platumu
c.width = 600;

// Uzstādām spēles laukuma augstumu
c.height = 400;

// Viena grīdas bloka izmērs pikseļos
let size = 40;

// Mainīgais spēlētāja datiem
let player;

// Objekts, kurā glabāsies nospiestie taustiņi
let keys = {};

// Masīvs visiem grīdas blokiem
let blocks = [];

// Nosaka vai spēle pašlaik darbojas
let running = false;

// Atrodam Start pogu
const startBtn = document.getElementById("startBtn");

// Kad nospiež Start pogu
startBtn.onclick = function(){

    // Palaiž spēli
    startGame();

};

// Funkcija spēles sākšanai
function startGame(){

    // Izveidojam spēlētāju
    player = {

        // X koordināta
        x: 20,

        // Y koordināta
        y: 20,

        // Spēlētāja izmērs
        s: 25

    };

    // Iztukšojam bloku masīvu
    blocks = [];

    // Cikls rindām
    for(let y = 0; y < 10; y++){

        // Cikls kolonnām
        for(let x = 0; x < 15; x++){

            // Pievienojam jaunu bloku masīvam
            blocks.push({

                // Bloka horizontālā pozīcija
                x: x * size,

                // Bloka vertikālā pozīcija
                y: y * size,

                // Bloka dzīvība
                life: 100

            });

        }

    }

    // Ieslēdz spēli
    running = true;

    // Paslēpj Start pogu
    startBtn.style.display = "none";

    // Sāk galveno spēles ciklu
    gameLoop();

}

// Kad nospiež tastatūras pogu
document.addEventListener("keydown", function(event){

    // Saglabā nospiesto taustiņu
    keys[event.key] = true;

});

// Kad atlaiž taustiņu
document.addEventListener("keyup", function(event){

    // Atzīmē ka taustiņš vairs nav nospiests
    keys[event.key] = false;

});

// Funkcija kas neļauj iziet ārpus laukuma
function clampPlayer(){

    // Kreisā mala
    if(player.x < 0){

        player.x = 0;

    }

    // Augšējā mala
    if(player.y < 0){

        player.y = 0;

    }

    // Labā mala
    if(player.x + player.s > c.width){

        player.x = c.width - player.s;

    }

    // Apakšējā mala
    if(player.y + player.s > c.height){

        player.y = c.height - player.s;

    }

}

// Galvenā spēles funkcija
function gameLoop(){

    // Ja spēle neiet, pārtrauc funkciju
    if(!running){

        return;

    }

    // Notīra visu ekrānu
    ctx.clearRect(0, 0, c.width, c.height);

    // Kustība pa labi
    if(keys["ArrowRight"]){

        player.x += 4;

    }

    // Kustība pa kreisi
    if(keys["ArrowLeft"]){

        player.x -= 4;

    }

    // Kustība uz augšu
    if(keys["ArrowUp"]){

        player.y -= 4;

    }

    // Kustība uz leju
    if(keys["ArrowDown"]){

        player.y += 4;

    }

    // Pārbauda robežas
    clampPlayer();

    // Mainīgais pārbaudei vai spēlētājs stāv uz bloka
    let standing = false;

    // Pārbauda visus blokus
    for(let i = 0; i < blocks.length; i++){

        // Paņem konkrēto bloku
        let b = blocks[i];

        // Sadursmes pārbaude
        let hit =
        player.x + player.s > b.x &&
        player.x < b.x + size &&
        player.y + player.s > b.y &&
        player.y < b.y + size;

        // Ja spēlētājs pieskaras blokam
        if(hit){

            // Samazina bloka dzīvību
            b.life -= 0.5;

            // Ja bloks vēl eksistē
            if(b.life > 0){

                standing = true;

            }

        }

        // Zīmē tikai dzīvos blokus
        if(b.life > 0){

            // Bloka krāsa kļūst tumšāka
            ctx.fillStyle =
            `rgb(${b.life*2},${b.life*2},255)`;

            // Uzzīmē bloku
            ctx.fillRect(
                b.x,
                b.y,
                size - 2,
                size - 2
            );

        }

    }

    // Uzstāda spēlētāja krāsu
    ctx.fillStyle = "red";

    // Uzzīmē spēlētāju
    ctx.fillRect(
        player.x,
        player.y,
        player.s,
        player.s
    );

    // Ja zem spēlētāja nav neviena bloka
    if(!standing){

        // Teksta krāsa
        ctx.fillStyle = "white";

        // Teksta izmērs
        ctx.font = "50px Arial";

        // Parāda Game Over
        ctx.fillText(
            "GAME OVER",
            130,
            200
        );

        // Aptur spēli
        running = false;

        // Atkal parāda Start pogu
        startBtn.style.display = "block";

        return;

    }

    // Izsauc nākamo kadru
    requestAnimationFrame(gameLoop);

}