const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {
    console.log('loop')

    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
   
    console.log(marioPosition);
  
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = 'img/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        // Animação estilo Mario World: primeiro pula e depois cai
        mario.style.transition = 'bottom 0.3s ease-out';
        mario.style.bottom = '150px'; // Mario sobe um pouco ao morrer

        setTimeout(() => {
            mario.style.transition = 'bottom 0.5s ease-in';
            mario.style.bottom = '-100px'; // Depois cai para fora da tela
        }, 300);

        clearInterval(loop);
    }
}, 10);

document.addEventListener('keydown', jump);
