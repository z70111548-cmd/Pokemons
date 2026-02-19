const PokemonList = document.getElementById ("list");

pokemons.forEach(obyektlar => {
    
    const newLi = document.createElement("li");

    newLi.className = `w-[300px] transition-transform duration-300 
            hover:scale-105 bg-yellow-500 rounded-lg p-4 flex flex-col items-center gap-5`

    newLi.innerHTML = 
    `
    <img class="w-[200px]" src="${obyektlar.img}"/>
    <h2>Name: ${obyektlar.name}</h2>
    <h2>Number: ${obyektlar.num}</h2>
    <h2>Height: ${obyektlar.height}</h2>
    <h2>Weight: ${obyektlar.weight}</h2>
    <h2>Type: ${obyektlar.spawn_chance}</h2>
    <h2>Candy: ${obyektlar.candy}</h2>
    <h2>Candy_count: ${obyektlar.candy_count}</h2>
    <h2>Egg: ${obyektlar.egg}</h2>
    <h2>Awg_spawns: ${obyektlar.avg_spawns}</h2>
    <h2>Spawn_time: ${obyektlar.spawn_time}</h2>
    <h2>Multipleyers: ${obyektlar.multipliers}</h2>
    <h2>Weaknesses: ${obyektlar.weaknesses}</h2>
    <h1>Next evolution:</h1>
    <h2>Number: ${obyektlar.num}</h2>
    <h2>Name: ${obyektlar.name}</h2>
    <h2>Number: ${obyektlar.num}</h2>
    <h2>Name: ${obyektlar.name}</h2>
    `
    PokemonList.append(newLi)

});