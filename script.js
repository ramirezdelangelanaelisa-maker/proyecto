const galeriaData = [
    {
        titulo: "Registro inicial del proyecto ",
        categoria: "recoleccion",
        img: "imagenes/img 1.jpeg",
        descripcion: "Evidencia visual vinculada al proyecto PAEC en el CBTIS No. 5."
    },
    {
        titulo: "Actividad con grupos escolares",
        categoria: "recoleccion",
        img: "imagenes/img 4.jpeg",
        descripcion: "Participación de estudiantes en las dinámicas del plantel."
    },
    {
        titulo: "Clasificación y organización",
        categoria: "recoleccion",
        img: "imagenes/img 14.jpeg",
        descripcion: "Seguimiento de materiales y organización en el CBTIS No. 5."
    },
    {
        titulo: "Trabajo colaborativo ",
        categoria: "recoleccion",
        img: "imagenes/img 5.jpeg",
        descripcion: "Apoyo de la comunidad escolar para avanzar en los objetivos del proyecto."
    },
    {
        titulo: "Mueble de $5,000 ",
        categoria: "mueble",
        img: "imagenes/img 12.jpeg",
        descripcion: "Propuesta de mueble con costo estimado de $5,000, contemplado dentro de los $26,931 reunidos."
    },
    {
        titulo: "Mueble de $5,000",
        categoria: "mueble",
        img: "imagenes/img 11.jpeg",
        descripcion: "Segunda imagen del mueble de $5,000 considerado para acondicionar los espacios de convivencia."
    }
];

const mensajesCuidado = [
    "Mantener limpios y en buen estado los espacios compartidos ayuda a que todos disfruten un plantel más agradable.",
    "Separar y reciclar latas de aluminio permite generar recursos reales, como los $26,931 reunidos en el proyecto.",
    "Cuidar el mobiliario y las áreas comunes refleja el compromiso de cada estudiante con el CBTIS No. 5."
];

const conteoVotos = {
    "Descansar": 0,
    "Leer": 0,
    "Comer": 0,
    "Realizar tareas": 0,
    "Convivir": 0
};

let contadorImportancia = 0;

document.addEventListener("DOMContentLoaded", () => {
    mostrarGaleria("todas");
    renderizarVotos();
});

// Función JS 1: Calculadora de latas recolectadas por grupo
function agregarGrupoFila() {
    const contenedor = document.getElementById("contenedor-grupos");
    const fila = document.createElement("div");
    fila.className = "grupo-fila";
    fila.innerHTML = `
        <input type="text" class="campo-grupo" placeholder="Grupo (ej. 3AM)">
        <input type="number" min="0" class="campo-cantidad" placeholder="Latas">
    `;
    contenedor.appendChild(fila);
}

function sumarLatasGrupos() {
    const cantidades = document.querySelectorAll(".campo-cantidad");
    let suma = 0;

    cantidades.forEach(input => {
        const num = parseInt(input.value, 10);
        if (!isNaN(num) && num > 0) {
            suma += num;
        }
    });

    document.getElementById("salida-total-latas").innerHTML =
        `Suma de latas ingresadas: <strong>${suma}</strong>`;
}

// Función JS 2: Encuesta interactiva de preferencia de espacio
function registrarVoto(opcion) {
    conteoVotos[opcion] += 1;
    renderizarVotos();
}

function renderizarVotos() {
    const panel = document.getElementById("panel-votos");
    panel.innerHTML = Object.entries(conteoVotos)
        .map(([espacio, votos]) => `<span><strong>${espacio}:</strong> ${votos}</span>`)
        .join("  •  ");
}

// Función JS 3: Galería filtrable de evidencias
function mostrarGaleria(categoria) {
    const contenedor = document.getElementById("contenedor-evidencias");
    contenedor.innerHTML = "";

    const lista = categoria === "todas"
        ? galeriaData
        : galeriaData.filter(item => item.categoria === categoria);

    lista.forEach(item => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "evidencia-item";
        tarjeta.innerHTML = `
            <img src="${item.img}" alt="${item.titulo}">
            <div class="evidencia-cuerpo">
                <h3>${item.titulo}</h3>
                <p>${item.descripcion}</p>
            </div>
        `;
        contenedor.appendChild(tarjeta);
    });
}

// Función JS 4: Mensajes sobre el cuidado de los espacios escolares
function cambiarMensajeCuidado() {
    const idx = Math.floor(Math.random() * mensajesCuidado.length);
    document.getElementById("texto-mensaje-cuidado").textContent = mensajesCuidado[idx];
}

// Función JS 5: Contador de personas que consideran importante el proyecto
function incrementarImportancia() {
    contadorImportancia += 1;
    document.getElementById("total-importancia").textContent = contadorImportancia;
}