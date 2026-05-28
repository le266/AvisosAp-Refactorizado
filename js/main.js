import {
  avisos,
  guardarLocal
} from "./services/storage.js";

import {
  mostrarAvisos
} from "./ui/render.js";

import {
  validarTitulo,
  validarDescripcion,
  validarPrioridad
} from "./utils/validators.js";

import {
  filtrarAvisos
} from "./services/module-service.js";

import {
  Aviso
} from "./models/entity.js";

const filtroCategoria =
document.getElementById(
  "filtroCategoria"
);

const filtroPrioridad =
document.getElementById(
  "filtroPrioridad"
);

const btnAgregar =
document.getElementById(
  "btnAgregar"
);

const modal =
document.getElementById(
  "modal"
);

const modalMensaje =
document.getElementById(
  "modalMensaje"
);

const btnOk =
document.getElementById(
  "btnOk"
);

const btnCancelar =
document.getElementById(
  "btnCancelar"
);

let accionConfirmada = null;

mostrarAvisos(
  avisos,
  eliminarAviso
);

function mostrarModal(
  texto,
  accion = null
){

  modalMensaje.textContent =
  texto;

  modal.style.display =
  "flex";

  accionConfirmada = accion;

  if(accion){

    btnCancelar.style.display =
    "inline-block";

  }

  else{

    btnCancelar.style.display =
    "none";

  }

}

btnOk.addEventListener(
  "click",
  () => {

    modal.style.display =
    "none";

    if(accionConfirmada){

      accionConfirmada();

      accionConfirmada = null;

    }

  }
);

btnCancelar.addEventListener(
  "click",
  () => {

    modal.style.display =
    "none";

    accionConfirmada = null;

  }
);

function eliminarAviso(index){

  mostrarModal(
    "¿Desea eliminar el aviso?",
    () => {

      avisos.splice(index, 1);

      guardarLocal();

      mostrarAvisos(
        avisos,
        eliminarAviso
      );

      mostrarModal(
        "Aviso eliminado correctamente"
      );

    }
  );

}

function aplicarFiltros(){

  const categoria =
  filtroCategoria.value;

  const prioridad =
  filtroPrioridad.value;

  const filtrados =
  filtrarAvisos(
    avisos,
    categoria,
    prioridad
  );

  mostrarAvisos(
    filtrados,
    eliminarAviso
  );

}

filtroCategoria.addEventListener(
  "change",
  aplicarFiltros
);

filtroPrioridad.addEventListener(
  "change",
  aplicarFiltros
);

btnAgregar.addEventListener(
  "click",
  () => {

    const titulo =
    document.getElementById(
      "titulo"
    ).value;

    const descripcion =
    document.getElementById(
      "descripcion"
    ).value;

    const categoria =
    document.getElementById(
      "categoria"
    ).value;

    const prioridad =
    document.getElementById(
      "prioridad"
    ).value;

    if(
      !validarTitulo(titulo)
    ){

      mostrarModal(
        "El título debe tener mínimo 5 caracteres"
      );

      return;

    }

    if(
      !validarDescripcion(
        descripcion
      )
    ){

      mostrarModal(
        "La descripción debe tener mínimo 10 caracteres"
      );

      return;

    }

    if(
      !validarPrioridad(
        prioridad
      )
    ){

      mostrarModal(
        "Seleccione una prioridad"
      );

      return;

    }

    const nuevoAviso =
    new Aviso(
      titulo,
      descripcion,
      categoria,
      prioridad
    );

    avisos.push(nuevoAviso);

    guardarLocal();

    mostrarAvisos(
      avisos,
      eliminarAviso
    );

    mostrarModal(
      "Aviso guardado correctamente"
    );

    document.getElementById(
      "titulo"
    ).value = "";

    document.getElementById(
      "descripcion"
    ).value = "";

  }
);