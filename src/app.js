import 'bootstrap';
import './style.css';

import './assets/img/rigo-baby.jpg';
import './assets/img/4geeks.ico';

const who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
const action = ['ate', 'peed', 'crushed', 'broke'];
const what = ['my homework', 'my phone', 'the car'];
const when = [
    'beferoe the class',
    'when I was sleeping',
    'while I was exercising',
    'during my lunch',
    'while I whas playing',
];

const totalImg = 6;

const getImg = () => {
    return `assets/img/${Math.floor(Math.random() * totalImg + 1)}.jpg`;
};

const generarExcusa = () => {
    return `
        ${who[Math.floor(Math.random() * who.length)]} 
        ${action[Math.floor(Math.random() * action.length)]} 
        ${what[Math.floor(Math.random() * what.length)]} 
        ${when[Math.floor(Math.random() * when.length)]}
    `;
};

window.onload = function () {
    //write your code here
    const excuse = document.getElementById('excuse');
    const btnNewExcuse = document.getElementById('newexcuse');
    const imgExcuse = document.getElementById('img');

    excuse.innerHTML = generarExcusa();
    imgExcuse.src = getImg();

    btnNewExcuse.addEventListener('click', () => {
        excuse.innerHTML = generarExcusa();
        imgExcuse.src = getImg();
    });
};
