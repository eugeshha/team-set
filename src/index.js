import Team from './Team.js';
import Character from './Character.js';

// Демонстрация работы класса Team
console.log('Team Demo');

const team = new Team();

// Создаем персонажей
const character1 = new Character('Warrior', 'Swordsman');
const character2 = new Character('Mage', 'Magician');
const character3 = new Character('Archer', 'Bowman');

console.log('Original team members:', team.toArray());

// Добавляем персонажа
team.add(character1);
console.log('After adding character1:', team.toArray());

// Пытаемся добавить того же персонажа (должна быть ошибка)
try {
  team.add(character1);
} catch (error) {
  console.log('Error when adding duplicate character:', error.message);
}

// Добавляем несколько персонажей одновременно
team.addAll(character2, character3);
console.log('After adding multiple characters:', team.toArray());

// Пытаемся добавить уже существующего персонажа через addAll (ошибки не должно быть)
team.addAll(character1, character2);
console.log('After adding existing characters via addAll:', team.toArray());
