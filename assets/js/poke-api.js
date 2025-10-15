function convertPokeApiDetailToPokemonModel(pokeDetail){
    const pokemon = new Pokemon();
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;
    pokemon.types = pokeDetail.types.map(typeSlot => typeSlot.type.name);
    pokemon.type = pokemon.types[0];
    pokemon.photo = pokeDetail.sprites.other.dream_world.front_default;
    pokemon.species = pokeDetail.species.name;
    pokemon.abilities = pokeDetail.abilities.map(abilitySlot => abilitySlot.ability.name);
    pokemon.height = pokeDetail.height;
    pokemon.weight = pokeDetail.weight;
    pokemon.species = pokeDetail.species.name;
    //Work in progress
    const genderRate = 1; // Placeholder until we fetch species data
    pokemon.genderRatio = {
        male: genderRate,
        female: 1 - genderRate
    };
    pokemon.eggGroups = ["monster", "grass"]; // Placeholder until we fetch species data
    pokemon.baseStats = {
        hp: pokeDetail.stats[0].base_stat,
        attack: pokeDetail.stats[1].base_stat,
        defense: pokeDetail.stats[2].base_stat,
        speed: pokeDetail.stats[5].base_stat
    };
    pokemon.evolutions = []; // Placeholder until we fetch evolution data
    pokemon.moves = pokeDetail.moves.map(moveSlot => moveSlot.move.name);

    return pokemon;
}

const pokeApi = {
    getPokemonDetail:  (pokemon) => {
        return fetch(pokemon.url)
            .then(response => response.json())
            .then((convertPokeApiDetailToPokemonModel))
    },
    getPokemons: (offset = 0, limit = 5) => {
        const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
        return fetch(url)
            .then(response => response.json())
            .then(jsonBody => jsonBody.results)
            .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
            .then((detailRequests) => Promise.all(detailRequests))
            .then(pokemonsDetails => {console.log(pokemonsDetails); return pokemonsDetails})
    }
}