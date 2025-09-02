import Character from './Character.js';

describe('Character', () => {
  test('should create character with correct properties', () => {
    const character = new Character('Warrior', 'Swordsman');
    expect(character.name).toBe('Warrior');
    expect(character.type).toBe('Swordsman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('should create different characters', () => {
    const character1 = new Character('Mage', 'Magician');
    const character2 = new Character('Archer', 'Bowman');
    
    expect(character1.name).toBe('Mage');
    expect(character1.type).toBe('Magician');
    expect(character2.name).toBe('Archer');
    expect(character2.type).toBe('Bowman');
  });
});
