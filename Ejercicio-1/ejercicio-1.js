let btn = document.getElementById("btn");
let contenedor = document.getElementById("contenedorVacio");

btn.addEventListener('click', apiExterna);

async function apiExterna() {
    let url = "https://jsonplaceholder.typicode.com/photos";
    //Enlace alternativo, para que carguen fotos...
    //let urlPicsum ="https://picsum.photos/v2/list?limit=12";    
    try {
        let respuesta = await fetch(url);
        let datos = await respuesta.json();

        contenedor.innerHTML = ""; // Limpiar contenido previo
        let laInfo = datos.slice(0,10);
            laInfo.forEach((foto) => {
            contenedor.innerHTML += `
                <h3>${foto.albumId}</h3>
                <p><strong>ID:</strong> ${foto.id}</p>
                <p><strong>Title:</strong> ${foto.title}</p>
                <p><strong>URL:</strong> ${foto.url}</p>
                <img src="${foto.url}" width="100"rem>
                <hr>
            `;
        });

        console.log(datos);
    } catch (error) {
        console.error("Error al consultar la API:", error);
    }
}