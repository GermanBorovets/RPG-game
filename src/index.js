/* eslint-env browser */
import './css/style.css';
import alive from './js/game';

const names = alive.map((character) => character.name).join(', ');
document.querySelector('#status').textContent = `Персонажи с положительным здоровьем: ${names}.`;
