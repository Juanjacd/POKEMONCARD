
const nombrePokemon = document.getElementById("nombrePokemon");
const imagenPokemon = document.getElementById("imagenPokemon");
const descripcionElemento = document.querySelector(".descripcion"); 
const inputPokemon = document.getElementById("inputPokemon");
const btn = document.querySelector(".btnClase"); 
const form = document.querySelector(".formClase"); 


const peticionApi = async (e) => {
   
    e.preventDefault(); 
    
    const pokemonBuscado = inputPokemon.value.toLowerCase();

    try {
        const peticionGet = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonBuscado}`);
        
        if (!peticionGet.ok) {
            throw new Error('Pokémon no encontrado');
        }

        const datos = await peticionGet.json();
        
        const imagenPoke = datos.sprites.other.dream_world.front_default;
        const nombre = datos.name;
        
        const abilities = datos.abilities.map(habilidad => habilidad.ability.name).join(', ');

        nombrePokemon.textContent = nombre;
        imagenPokemon.src = imagenPoke;
        descripcionElemento.textContent = `Habilidades: ${abilities}`;

    } catch (error) {
        nombrePokemon.textContent = "Oops!";
        imagenPokemon.src = ""; 
        descripcionElemento.textContent = "No pudimos encontrar ese Pokémon. ¡Intenta de nuevo!";
        console.error(error);
    }
};

form.addEventListener('submit', peticionApi);