function cargarRecetas(listaRecetas) {
 const container = document.getElementById('recetas-container');
 container.innerHTML = '';

 listaRecetas.forEach(receta => {
 const div = document.createElement('div');
 div.className = 'receta';
 div.innerHTML = `
 <h3>${receta.nombre}</h3>
 <p><strong>Ingredientes:</strong> ${receta.ingredientes.join(', ')}</p>
 <div class="valoracion">
 <span class="estrella" data-valor="1"> </span> ★
 <span class="estrella" data-valor="2"> </span> ★
 <span class="estrella" data-valor="3"> </span> ★
 <span class="estrella" data-valor="4"> </span> ★
 <span class="estrella" data-valor="5"> </span> ★
 <span class="puntuacion">0/5</span>
 </div>
 `;
 container.appendChild(div);
 });

 // Añadir event listeners para estrellas
 document.querySelectorAll('.estrella').forEach(estrella => {
 estrella.addEventListener('click', function() {
 const valor = this.getAttribute('data-valor');
 alert(`Valoraste con ${valor} estrellas!`);
 });
 });
}
<span class="estrella" data-valor="4"> </span> ★
 <span class="estrella" data-valor="5"> </span> ★
 <span class="puntuacion">0/5</span>
 </div>
 `;
 container.appendChild(div);
 });

 // Añadir event listeners para estrellas
 document.querySelectorAll('.estrella').forEach(estrella => {
 estrella.addEventListener('click', function() {
 const valor = this.getAttribute('data-valor');
 alert(`Valoraste con ${valor} estrellas!`);
 });
 });
}

document.addEventListener('DOMContentLoaded', function() {

  const recetas = [

{ nombre: "Paella de Marisco", ingredientes: ["arroz", "gambas", "mejillones"] },
    { nombre: "Tortilla de patatas", ingredientes: ["huevos", "patatas", "cebolla"] },
    { nombre: "Gazpacho", ingredientes: ["tomate", "pepino", "pimiento"] }
  ];

});

