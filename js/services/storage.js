import {
  datosSemilla
} from "../data/seed.js";

export let avisos = JSON.parse(
  localStorage.getItem("avisos")
);

if(!avisos){

  avisos = datosSemilla;

  localStorage.setItem(
    "avisos",
    JSON.stringify(avisos)
  );

}

export function guardarLocal(){

  localStorage.setItem(
    "avisos",
    JSON.stringify(avisos)
  );

}