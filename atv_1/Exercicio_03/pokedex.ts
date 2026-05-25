// ──────────────────────────────────────────────────────────────
// pokedex.ts – CLI para consultar dados de um Pokémon
// Uso: npx ts-node pokedex.ts pikachu
//      npx ts-node pokedex.ts 25
// ──────────────────────────────────────────────────────────────

// Interface que descreve a estrutura retornada pela PokéAPI
// (apenas os campos que vamos usar)
interface PokemonType {
  type: {
    name: string; // ex: "electric", "fire"
  };
}

interface PokemonData {
  name: string;           // nome do Pokémon em minúsculo
  height: number;         // altura em decímetros (÷10 = metros)
  weight: number;         // peso em hectogramas (÷10 = kg)
  types: PokemonType[];   // array com os tipos do Pokémon
}

// Capitaliza a primeira letra de uma string
// ex: "pikachu" → "Pikachu"
const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

// Função principal assíncrona — usa async/await para lidar com
// a requisição à API sem bloquear o processo
async function buscarPokemon(idOrName: string): Promise<void> {
  try {
    // Faz a requisição GET para a PokéAPI com o nome ou ID informado
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${idOrName.toLowerCase()}`
    );

    // Se a resposta não for bem-sucedida (ex: 404), lança um erro tratado
    if (!response.ok) {
      console.error('❌ Pokémon não encontrado!');
      return;
    }

    // Converte o corpo da resposta para JSON e aplica a tipagem
    const pokemon = (await response.json()) as PokemonData;

    // Converte altura: decímetros → metros (ex: 4 → 0.4)
    const alturaMts = (pokemon.height / 10).toFixed(1);

    // Converte peso: hectogramas → quilogramas (ex: 60 → 6)
    const pesoKg = (pokemon.weight / 10).toFixed(0);

    // Extrai os nomes dos tipos e capitaliza cada um
    // ex: [{type:{name:"electric"}}] → "Electric"
    const tipos = pokemon.types
      .map(t => capitalize(t.type.name))
      .join(', ');

    // Exibe o resultado formatado no terminal
    console.log(
      `${capitalize(pokemon.name)} – ${alturaMts} m – ${pesoKg} kg – ${tipos}`
    );
  } catch (error) {
    // Captura erros de rede (sem conexão, timeout, etc.)
    console.error('⚠️ Erro de rede. Tente novamente.');
  }
}

// Lê o argumento passado pelo usuário no terminal
// process.argv = ['node', 'pokedex.ts', 'pikachu']
//                   [0]        [1]          [2]
const argumento = process.argv[2];

// Valida se o usuário passou algum argumento
if (!argumento) {
  console.error('❌ Informe o nome ou ID de um Pokémon.');
  console.error('   Exemplo: npx ts-node pokedex.ts pikachu');
  process.exit(1); // encerra o processo com código de erro
}

// Chama a função principal
buscarPokemon(argumento);