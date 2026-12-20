/* eslint-env browser */
import Archer from './characters/Archer';
import Warrior from './characters/Warrior';
import Mage from './characters/Mage';
import Dwart from './characters/Dwart';
import Crossbowman from './characters/Crossbowman';
import Demourge from './characters/Demourge';

const characters = [
  Archer,
  Warrior,
  Mage,
  Dwart,
  Crossbowman,
  Demourge,
];

export default function play() {
  document.querySelector('#status').textContent = `Загружено классов персонажей: ${characters.length}.`;
}
