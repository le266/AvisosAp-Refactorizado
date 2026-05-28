const listaAvisos =
document.getElementById(
  "listaAvisos"
);

const contador =
document.getElementById(
  "contador"
);

export function mostrarAvisos(
  lista,
  eliminarAviso
){

  listaAvisos.innerHTML = "";

  contador.textContent =
  `Total de avisos: ${lista.length}`;

  if(lista.length === 0){

    listaAvisos.innerHTML = `

      <div class="estado-vacio">

        <h3>
          No existen avisos
        </h3>

        <p>
          Agrega un nuevo aviso
        </p>

      </div>

    `;

    return;

  }

  lista.forEach((aviso, index) => {

    const card =
    document.createElement("div");

    card.classList.add("card");

    let clasePrioridad = "";

    if(aviso.prioridad === "Alta"){

      clasePrioridad = "alta";

    }

    else if(
      aviso.prioridad === "Media"
    ){

      clasePrioridad = "media";

    }

    else{

      clasePrioridad = "baja";

    }

    card.innerHTML = `

      <h3>${aviso.titulo}</h3>

      <p>${aviso.descripcion}</p>

      <p>
        <strong>Categoría:</strong>
        ${aviso.categoria}
      </p>

      <p class="${clasePrioridad}">
        <strong>Prioridad:</strong>
        ${aviso.prioridad}
      </p>

      <p>
        <strong>Estado:</strong>
        ${aviso.estado}
      </p>

      <button class="btnEliminar">
        Eliminar
      </button>

    `;

    const btnEliminar =
    card.querySelector(
      ".btnEliminar"
    );

    btnEliminar.addEventListener(
      "click",
      () => eliminarAviso(index)
    );

    listaAvisos.appendChild(card);

  });

}