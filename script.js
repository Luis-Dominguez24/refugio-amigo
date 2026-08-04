// 1. Seleccionamos el modal y sus componentes internos
const modal = document.getElementById('modal-perfil');
const btnCerrar = document.querySelector('.modal__close');
const botonesVerPerfil = document.querySelectorAll('.mascota__link');

const modalImg = modal.querySelector('.modal__img');
const modalName = modal.querySelector('.modal__name');
const modalStory = modal.querySelector('.modal__story');

// Seleccionamos las celdas específicas de la columna derecha de la tabla (las respuestas)
const celdas = modal.querySelectorAll('.modal__table td');

// 2. Lógica para abrir el modal e inyectar datos dinámicos
botonesVerPerfil.forEach(boton => {
  boton.addEventListener('click', (e) => {
    e.preventDefault(); // Evita que la página salte
    
    // Extraemos la información desde los data-attributes del enlace
    const nombre = boton.getAttribute('data-nombre');
    const edad = boton.getAttribute('data-edad');
    const raza = boton.getAttribute('data-raza');
    const tamano = boton.getAttribute('data-tamano');
    const caracter = boton.getAttribute('data-caracter');
    const historia = boton.getAttribute('data-historia');
    const imagen = boton.getAttribute('data-imagen');
    
    // Inyectamos los datos principales en el modal
    modalName.textContent = nombre;
    modalStory.textContent = historia;
    modalImg.setAttribute('src', imagen);
    modalImg.setAttribute('alt', `Foto de ${nombre}`);
    
    // Inyectamos con precisión en las celdas correspondientes
    // En la estructura de la tabla:
    // celdas[0] = "Edad:", celdas[1] = valor edad
    // celdas[2] = "Raza:", celdas[3] = valor raza
    // celdas[4] = "Tamaño:", celdas[5] = valor tamaño
    // celdas[6] = "Carácter:", celdas[7] = valor carácter
    celdas[1].textContent = edad;
    celdas[3].textContent = raza;
    celdas[5].textContent = tamano;
    celdas[7].textContent = caracter;
    
    // Mostramos el modal
    modal.style.display = 'flex';
  });
});

// 3. Cerrar modal con la (X)
btnCerrar.addEventListener('click', () => {
  modal.style.display = 'none';
});

// 4. Cerrar modal al hacer clic fuera del recuadro blanco
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    
    modal.style.display = 'none';
  }
});

// Agrega la redirección al hacer clic en el botón del modal
const btnAdoptarModal = document.querySelector('.modal .btn-adoptar'); // Ajusta la clase de tu botón

btnAdoptarModal.addEventListener('click', () => {
  window.location.href = 'requisitos.html';
});