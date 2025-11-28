import { createPage } from '../pages/utils.js'

export function createPlantasListPage(plantas) {
  let html = "<ul>"
  plantas.forEach(planta => {
    html += `<li>${planta.nombre} - ${planta.categoria} -  <a href="/plantas/${planta._id}">Ver</a> | <a href="/plantas/editar/${planta._id}">Editar</a> | <a href="/plantas/borrar/${planta._id}">borrar</a>
        </li>`
  });
  html += "</ul>"
  return createPage("Plantas", html);
}


export function createDetailPage(planta) {
  let html = "";
  html += "<ul>"
  html += `<li>Imagen: <img src="/img/${planta.imagen}" alt="imagen de una ${planta.nombre}">
</li>`
  html += `<li>Nombre: ${planta.nombre}</li>`
  html += `<li>Tipo: ${planta.tipo}</li>`
  html += `<li>Categoria: ${planta.categoria}</li>`

  html += `<li>Descripción: ${planta.descripcion}</li>`

  html += `<li>Más información: ${planta.link}</li>`
  html += "</ul>"
  html += `<a href="/plantas">Volver</a>`
  return createPage(planta.nombre, html);
}

export function errorPage() {
  let html = "";
  html += "<h2>No se encontró la planta buscado</h2>"
  html += `<a href="/plantas">Volver</a>`
  res.send(createPage("404", html))
}

export function formularioNuevaPlanta() {
  let html = "<form action='/plantas/nuevo' method='post'>";
  html += "<div><input type='text' name='nombre' placeholder='nombre'/></div>";
  html += "<div><input type='text' name='categoria' placeholder='categoria'/></div>";
  html += "<div><input type='text' name='informacion' placeholder='informacion'/></div>";
  html += "<div><input type='submit' value='Guardar'/></div>";
  html += "</form>";
  html += `<a href="/plantas">Volver</a>`;
  return createPage("Nueva planta", html);
}

export function formularioEditarPlanta(planta) {
  let html = `<form action="/plantas/editar/${planta._id}" method="post">`;

  html += `<div>
    <label>Nombre:</label>
    <input type="text" name="nombre" value="${planta.nombre}" />
  </div>`;

  html += `<div>
    <label>Tipo:</label>
    <input type="text" name="tipo" value="${planta.tipo || ""}" />
  </div>`;

  html += `<div>
    <label>Categoria:</label>
    <input type="text" name="categoria" value="${planta.categoria}" />
  </div>`;

  html += `<div>
    <label>Descripción:</label>
    <textarea name="descripcion">${planta.descripcion || ""}</textarea>
  </div>`;

  html += `<div>
    <label>Link (más información):</label>
    <input type="text" name="link" value="${planta.link || ""}" />
  </div>`;

  html += `<div>
            <p>Imagen actual:</p>
            <img src="/img/${planta.imagen}" alt="Imagen de ${planta.nombre}" width="150" />
          </div>`;
  html += `<div>
    <label>Imagen:</label>
    <input type="text" name="imagen" value="${planta.imagen}" />
  </div>`;

  html += `<div><input type="submit" value="Editar" /></div>`;
  html += `</form>`;

  html += `<a href="/plantas">Volver</a>`;

  return createPage("Editar planta", html);
}



export function formularioBorrarPlanta(planta) {
  let html = `<form action='/plantas/borrar/${planta._id}' method='post'>`;
  html += `<div><img src="/img/${planta.imagen}" alt="Una ${planta.nombre}"></div>`;
  html += `<div>${planta.nombre}</div>`;
  html += `<div>Planta de ${planta.tipo}</div>`
  html += `<div>${planta.categoria}</div>`;
  html += `<div>${planta.descripcion}</div>`;
  html += `<div><input type='submit' value='Borrar'/></div>`;
  html += `</form>`;
  html += `<a href="/plantas">Volver</a>`;
  return createPage("Borrar planta", html);
}

export function borrarExito(_id) {
  let html = ""
  html += "<p>Planta borrada correctamente</p>"
  html += `<a href="/plantas">Volver</a>`;
  return createPage("Planta borrada correctamente", html)
}