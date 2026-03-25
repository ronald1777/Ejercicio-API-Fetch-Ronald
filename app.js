// Roanld Catún 19789

// Guardo la URL base de la API en una constante
const baseURL = "https://pokeapi.co/api/v2/pokemon";

// Selecciono los elementos del DOM que voy a usar
const inputPokemon = document.getElementById("inputPokemon");
const btnBuscar = document.getElementById("btnBuscar");

const divCargando = document.getElementById("cargando");
const divError = document.getElementById("error");
const divTarjeta = document.getElementById("tarjeta");

// Función para ocultar todos los paneles
const ocultarTodo = () => {
    divCargando.classList.add("oculto");
    divError.classList.add("oculto");
    divTarjeta.classList.add("oculto");
};

// Función principal que busca el pokemon en la API
const buscarPokemon = async () => {
    const nombre = inputPokemon.value.trim().toLowerCase();

    // Si el input está vacío no hago nada
    if (nombre === "") {
        alert("Por favor escribe un nombre o ID");
        return;
    }

    // Oculto todo y muestro el estado de carga
    ocultarTodo();
    divCargando.classList.remove("oculto");

    try {
        // Hago la petición a la API con fetch y async/await
        const respuesta = await fetch(`${baseURL}/${nombre}`);

        // Si el servidor responde con error (ej: 404) lanzo un error
        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }

        // Convierto la respuesta a JSON
        const datos = await respuesta.json();

        // Llamo a la función que muestra los datos en pantalla
        mostrarPokemon(datos);

    } catch (error) {
        // Si algo falla, muestro el mensaje de error
        ocultarTodo();
        divError.classList.remove("oculto");
        console.error("Error al buscar:", error);
    }
};

// Función que toma los datos del JSON y los pone en el DOM
const mostrarPokemon = (datos) => {
    // Oculto el estado de carga
    ocultarTodo();

    // Campo 1: Imagen
    document.getElementById("pokemonImagen").src = datos.sprites.front_default;

    // Campo 2: Nombre
    document.getElementById("pokemonNombre").textContent = datos.name;

    // Campo 3: ID
    document.getElementById("pokemonId").textContent = datos.id;

    // Campo 4: Altura
    document.getElementById("pokemonAltura").textContent = datos.height;

    // Campo 5: Peso
    document.getElementById("pokemonPeso").textContent = datos.weight;

    // Campo 6: Tipos (puede tener más de uno)
    const tipos = datos.types.map(t => t.type.name).join(", ");
    document.getElementById("pokemonTipos").textContent = tipos;

    // Campo 7: Habilidades
    const habilidades = datos.abilities.map(a => a.ability.name).join(", ");
    document.getElementById("pokemonHabilidades").textContent = habilidades;

    // Muestro la tarjeta
    divTarjeta.classList.remove("oculto");
};

// Evento del botón buscar
btnBuscar.addEventListener("click", buscarPokemon);

// También buscar si el usuario presiona Enter en el input
inputPokemon.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        buscarPokemon();
    }
});
