let indiceEditar = -1;
let productos = JSON.parse(localStorage.getItem("productos")) || [];

mostrarProductos();

function agregarProducto() {

    let nombre = document.getElementById("nombre").value.trim();
    let categoria = document.getElementById("categoria").value.trim();
    let precio = document.getElementById("precio").value;
    let stock = document.getElementById("stock").value;

    if (nombre === "" || categoria === "" || precio === "" || stock === "") {
        alert("Completa todos los campos.");
        return;
    }

    if (indiceEditar >= 0) {

        productos[indiceEditar] = {
            nombre,
            categoria,
            precio,
            stock
        };

        indiceEditar = -1;

    } else {

        productos.push({
            nombre,
            categoria,
            precio,
            stock
        });

    }

    guardarProductos();
    mostrarProductos();
    limpiarFormulario();
}

function mostrarProductos() {

    let tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";

    productos.forEach((producto, index) => {

        tabla.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>$${producto.precio}</td>
            <td>${producto.stock}</td>
            <td>
                <button class="btn btn-warning btn-sm me-2" onclick="editarProducto(${index})">
                    ✏️ Editar
                </button>

                <button class="btn btn-danger btn-sm" onclick="eliminarProducto(${index})">
                    🗑️ Eliminar
                </button>
            </td>
        </tr>
        `;

    });

}

function editarProducto(index) {

    let producto = productos[index];

    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("stock").value = producto.stock;

    indiceEditar = index;

}

function eliminarProducto(index) {

    if (confirm("¿Eliminar este producto?")) {

        productos.splice(index, 1);

        guardarProductos();
        mostrarProductos();

    }

}

function guardarProductos() {

    localStorage.setItem("productos", JSON.stringify(productos));

}

function limpiarFormulario() {

    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";

}