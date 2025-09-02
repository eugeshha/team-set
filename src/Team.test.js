import Team from './Team.js';
import Character from './Character.js';

describe('Team', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = new Character('Warrior', 'Swordsman');
    character2 = new Character('Mage', 'Magician');
    character3 = new Character('Archer', 'Bowman');
  });

  test('should create empty team', () => {
    expect(team.members).toBeInstanceOf(Set);
    expect(team.members.size).toBe(0);
  });

  test('should add character to team', () => {
    team.add(character1);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('should throw error when adding duplicate character', () => {
    team.add(character1);
    expect(() => team.add(character1)).toThrow('Character already exists in team');
  });

  test('should add multiple characters with addAll', () => {
    team.addAll(character1, character2, character3);
    expect(team.members.size).toBe(3);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.has(character2)).toBe(true);
    expect(team.members.has(character3)).toBe(true);
  });

  test('should not throw error when adding existing characters with addAll', () => {
    team.add(character1);
    expect(() => team.addAll(character1, character2)).not.toThrow();
    expect(team.members.size).toBe(2);
  });

  test('should convert Set to array with toArray', () => {
    team.addAll(character1, character2, character3);
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array).toHaveLength(3);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
    expect(array).toContain(character3);
  });

  test('should return empty array when team is empty', () => {
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array).toHaveLength(0);
  });

  test('should handle addAll with no parameters', () => {
    expect(() => team.addAll()).not.toThrow();
    expect(team.members.size).toBe(0);
  });

  test('should handle addAll with single parameter', () => {
    team.addAll(character1);
    expect(team.members.size).toBe(1);
    expect(team.members.has(character1)).toBe(true);
  });

  test('should maintain Set uniqueness with addAll', () => {
    team.addAll(character1, character1, character1);
    expect(team.members.size).toBe(1);
    expect(team.members.has(character1)).toBe(true);
  });
});
