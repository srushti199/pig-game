'use strict';

const diceRollBtn = document.querySelector('.btn--roll');
const dice = document.querySelector('.dice');
const holdBtn = document.querySelector('.btn--hold');
const currentScore1 = document.querySelector('#current--0');
const currentScore2 = document.querySelector('#current--1');
const displayScore1 = document.querySelector('#score--0');
const displayScore2= document.querySelector('#score--1');
const player1 = document.querySelector('.player--0');
const player2 = document.querySelector('.player--1');
const newGame = document.querySelector('.btn--new');

let score1 = 0;
let score2 = 0;
let totalScore1 = 0;
let totalScore2 = 0;
let player = 1;
//Choose player
holdBtn.addEventListener('click',function(){
    if(player === 1) {
        player1.classList.remove('player--active');
        player2.classList.add('player--active');
        totalScore1 += score1 ;
        displayScore1.textContent = totalScore1;
        currentScore1.textContent = 0;
        score1 = 0;
        player = 2;
    }
    else{
        player2.classList.remove('player--active');
        player1.classList.add('player--active');
        totalScore2 += score2;
        displayScore2.textContent = totalScore2;
        currentScore2.textContent = 0;
        player = 1;
        score2 = 0;
    }
})

//Roll the dice
diceRollBtn.addEventListener('click',function(){
    const diceNo = Math.trunc(Math.random()*6+1);
    dice.src = `dice-${diceNo}.png`;
    if(player === 1){
        if(diceNo === 1){
            score1 = -1;
            player = 2;
            player1.classList.remove('player--active');
            player2.classList.add('player--active');
        }
        score1 += diceNo;
        currentScore1.textContent = score1;
    }
    else{
        if(diceNo === 1){
            score2 = -1;
            player = 1;
            player2.classList.remove('player--active');
            player1.classList.add('player--active');
        }
        score2 += diceNo;
        currentScore2.textContent = score2;
    }
})

//new game
newGame.addEventListener('click',function(){
    score1 = 0;
    score2 = 0;
    totalScore1 = 0;
    totalScore2 = 0;
    player = 1;
    currentScore1.textContent = score1;
    currentScore2.textContent = score2;
    displayScore1.textContent = totalScore1;
    displayScore2.textContent = totalScore2;
    player2.classList.remove('player--active');
    player1.classList.add('player--active');
})