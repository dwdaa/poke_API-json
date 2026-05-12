import { fetchPokemon, isReadyForBattle } from './pokemon.js';

const iniciarMissao = async () => {
  console.log("🚀 Buscando Herói na Central PokeAPI...");
  try {
    const hero = await fetchPokemon(4); // 4 é o Charmander
    const status = isReadyForBattle(hero) ? "✅ PRONTO PARA A BATALHA" : "❌ AINDA EM TREINAMENTO";
    
    console.log(`---------------------------------`);
    console.log(`Herói: ${hero.name.toUpperCase()}`);
    console.log(`XP Base: ${hero.base_experience}`);
    console.log(`Status: ${status}`);
    console.log(`---------------------------------`);
  } catch (error) {
    console.error("Erro na missão:", error);
  }
};

iniciarMissao();