import { it, expect, describe } from 'vitest'; 
import { isReadyForBattle, Pokemon } from './pokemon.js'; 

describe('Validação de Recrutamento', () => { 
  
  it('Deve aprovar um Pokémon de Fogo forte', () => { 
    const charizard: Pokemon = { 
      name: 'Charizard', 
      base_experience: 200, 
      types: [{ type: { name: 'fire' } }]     };
    expect(isReadyForBattle(charizard)).toBe(true); 
  });

  it('Deve rejeitar um Pokémon de Fogo fraco', () => {
    const charmander: Pokemon = {
      name: 'Charmander',
      base_experience: 50,
      types: [{ type: { name: 'fire' } }]
    };
    expect(isReadyForBattle(charmander)).toBe(false);
  });

  // --- NOVOS TESTES ADICIONADOS ---

  it('Deve aprovar um Pokémon de Água com XP suficiente', () => {
    const blastoise: Pokemon = {
      name: 'Blastoise',
      base_experience: 150,
      types: [{ type: { name: 'water' } }]
    };
    // Como não é fogo, 150 >= 50 é true
    expect(isReadyForBattle(blastoise)).toBe(true);
  });

  it('Deve aprovar um Pokémon de Água no limite mínimo de XP', () => {
    const squirtle: Pokemon = {
      name: 'Squirtle',
      base_experience: 50,
      types: [{ type: { name: 'water' } }]
    };
    // Como não é fogo, exatamente 50 deve ser aprovado
    expect(isReadyForBattle(squirtle)).toBe(true);
  });

  it('Deve rejeitar um Pokémon de Água com XP insuficiente', () => {
    const psyduck: Pokemon = {
      name: 'Psyduck',
      base_experience: 40,
      types: [{ type: { name: 'water' } }]
    };
    // Como não é fogo, 40 < 50 deve ser reprovado
    expect(isReadyForBattle(psyduck)).toBe(false);
  });
});