const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMoreButton');
let isModalOpen = false;
const limit = 10;
let offset = 0;
const maxRecords = 151;
const pokemonsList = [];

function convertPokemonToLi(pokemon){
    return `<li class="pokemon ${pokemon.type}">
                    <span class="number">
                        #${pokemon.number}
                    </span>
                    <span class="name">${pokemon.name}</span>
                    <div class="detail">
                        <ol class="types">
                            ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                        </ol>

                        <img src="${pokemon.photo}" alt="${pokemon.name}">
                    </div>              
                </li>  `
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        pokemonList.innerHTML += pokemons.map(convertPokemonToLi).join('');
        pokemonsList.push(...pokemons);
    });
}



function showPokemonDetails(pokemon) {
    return `<div id="topoModalOptions">
                <button class="material-symbols-outlined closeBTN">
                        close
                </button>
                <button class="material-symbols-outlined heartBTN">
                        heart_plus
                </button>
            </div>
            <div id="pokemonGeneralInfo" class="${pokemon.types[0]}">
                <div class="generalInfo">
                    <h2>${pokemon.name}</h2>
                    <p class="number">#${pokemon.number}</p>
                    <ol class="types">
                        ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                    </ol>
                </div>
                <img src="${pokemon.photo}" alt="${pokemon.name}">
            </div>
            <div id="pokemonData">
                <ol class="infotabs">
                    <li class="tab active">About</li>
                    <li class="tab">Base Stats</li>
                    <li class="tab">Evolution</li>
                    <li class="tab">Moves</li>
                </ol>
                <div class="tabcontent">
                    <h3>Pokédex Data</h3>
                    <p>Species: ${pokemon.species}</p>
                    <p>Height: ${pokemon.height} m</p>
                    <p>Weight: ${pokemon.weight} kg</p>
                    <p>Abilities: ${pokemon.abilities.join(', ')}</p>
                    <h3>Breeding</h3>
                    <p>Gender: ${pokemon.genderRatio.male} / ${pokemon.genderRatio.female}</p>
                    <p>Egg Groups: ${pokemon.eggGroups.join(', ')}</p>
                    <p>Egg Cycles: ${pokemon.eggCycles}</p>

                    
                </div>
            </div>`;
}

function loadPokemonModal (pokemon) {
    if (isModalOpen) 
        closeModalFunction(pokemon);
    const modal = document.getElementById('pokeinfo-modal');
    modal.innerHTML = showPokemonDetails(pokemon);
    modal.classList.remove('hidden');
    modal.classList.add(`${pokemon.type}`);
    isModalOpen = true;

}

loadPokemonItens(offset, limit);



loadMoreButton.addEventListener('click', () => {
    offset += limit;

    const qtdRecordNextPage = offset + limit;

    if (qtdRecordNextPage >= maxRecords) {
        const newLimit = maxRecords - offset;
        loadPokemonItens(offset, newLimit);
        loadMoreButton.parentElement.removeChild(loadMoreButton);
    }
    else {
        loadPokemonItens(offset, limit);
    }
});


pokemonList.addEventListener('click', function(event) {
    console.log("Clicked", event);
    let li = event.target.closest('li');
    if (!li) return;
    if(!li.querySelector('.number')) 
        li = li.parentElement.parentElement.parentElement;
    const id = li.querySelector('.number').innerText.replace('#', '');
    const SelectedPokemon = pokemonsList.find(p => p.number == id);
    loadPokemonModal(SelectedPokemon);
    closeModal(SelectedPokemon);
    
});

function closeModal(pokemon) {
    const closeBTN = document.querySelector('.closeBTN');
    if (closeBTN) {
        closeBTN.addEventListener('click', function() {
            closeModalFunction(pokemon);
        });
    }
}

function closeModalFunction(pokemon) {
    const modal = document.getElementById('pokeinfo-modal');
    modal.classList.add('hidden');
    modal.className = `pokeinfo-modal hidden`;
    modal.innerHTML = '';
}