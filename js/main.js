$(document).ready(function() {
    
});
//PANEL BASICO
function mostrarPanelBasico() {
  const panelContainer = document.getElementById("panelExample");

  // Si ya existe un panel dentro, no hacer nada
  if (panelContainer.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
    <div class="panel-body">
      Aquí puedes ver los últimos mensajes recibidos en tu bandeja de entrada. 
      Revisa las notificaciones marcadas y responde a los usuarios pendientes.
    </div>
  `;
  panelContainer.appendChild(panel);

  // Activa la animación solo una vez
  setTimeout(() => panel.classList.add("show"), 50);
}
// ocultar panel basico
function ocultarPanelBasico() {
  const panelContainer = document.getElementById("panelExample");
  const panel = panelContainer.querySelector(".panel");
  if (!panel) return;

  // Agrega clase de salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel al final de la animación
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}
  
//PANEL CON TITULO
function mostrarPanelTitulo() {
  const panelContainer = document.getElementById("panelConTitulo");

  // Si ya hay paneles dentro, no volver a ejecutar
  if (panelContainer.querySelector(".panel")) return;

  // Panel sin título
  const panel1 = document.createElement("div");
  panel1.className = "panel panel-default";
  panel1.innerHTML = `
    <div class="panel-heading">Estado del Servidor</div>
    <div class="panel-body">Este panel muestra información actual sobre el rendimiento del servidor, 
      incluyendo su tiempo de actividad, uso de recursos y disponibilidad de servicios. 
      Permite monitorear el sistema y detectar posibles fallos o sobrecargas.</div>
  `;

  // Panel con título
  const panel2 = document.createElement("div");
  panel2.className = "panel panel-default mt-3";
  panel2.innerHTML = `
    <div class="panel-heading">
      <h3 class="panel-title">Monitoreo del Sistema</h3>
    </div>
    <div class="panel-body">Este panel presenta métricas en tiempo real como el uso de CPU, memoria RAM y ancho de banda de red. 
      Es útil para los administradores que desean supervisar el estado general del sistema o una aplicación específica</div>
  `;

  panelContainer.appendChild(panel1);
  panelContainer.appendChild(panel2);

  // Activa animación solo una vez
  setTimeout(() => {
    panel1.classList.add("show");
    panel2.classList.add("show");
  }, 50);
}

// ocultar panel con titulo
function ocultarPanelTitulo() {
  const panelContainer = document.getElementById("panelConTitulo");
  const panels = panelContainer.querySelectorAll(".panel");
  if (!panels.length) return;

  panels.forEach(panel => {
    // Quita animación de entrada y agrega la de salida
    panel.classList.remove("show");
    panel.classList.add("hide");

    // Elimina cada panel cuando termina su transición
    panel.addEventListener("transitionend", () => {
      panel.remove();
    }, { once: true });
  });
}

//PANEL CON FOOTER
function mostrarPanelFooter() {
  const panelContainer = document.getElementById("panelConFooter");

  // Si ya se ejecutó, no volver a mostrar
  if (panelContainer.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
    <div class="panel-body">El sistema ha completado correctamente la actualización de seguridad. 
      Todos los servicios se encuentran operativos y funcionando con normalidad. 
      Se recomienda realizar una copia de seguridad antes de aplicar nuevas configuraciones.
    </p></div>
    <div class="panel-footer">Última actualización: 10 de noviembre de 2025 — Administrador del sistema</div>
  `;

  panelContainer.appendChild(panel);

  // Animación una sola vez
  setTimeout(() => panel.classList.add("show"), 50);
}
  // Ocultar panel con footer
function ocultarPanelFooter() {
  const panelContainer = document.getElementById("panelConFooter");
  const panel = panelContainer.querySelector(".panel");
  if (!panel) return;

  // Quita la animación de entrada y aplica la salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel cuando termina la transición
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}

//PANELES CONTEXTUALES
function mostrarPanelContextual() {
  const contenedor = document.getElementById("panelContextual");

  // Evita ejecutar dos veces
  if (contenedor.querySelector(".panel")) return;

  const tipos = [
    { clase: "primary", 
      titulo: "Estado del Sistema", 
      texto: "El servidor principal se encuentra operativo y estable. Todos los servicios esenciales, incluyendo la base de datos y las APIs, responden con normalidad. Este panel refleja la información más importante del sistema en tiempo real." },
    { clase: "success", titulo: "Respaldo Completado", texto: "   La copia de seguridad del sistema se realizó correctamente a las 03:00 AM. Todos los archivos y registros críticos fueron almacenados en el servidor de respaldo sin errores detectados. Es recomendable mantener esta rutina diaria." },
    { clase: "info", titulo: "Actualización Disponible", texto: "Se ha liberado una nueva versión del software de gestión. Incluye mejoras en el rendimiento del procesador de datos y una interfaz optimizada para los administradores del sistema." },
    { clase: "warning", titulo: "Alerta de Espacio en Disco", texto: "El almacenamiento del servidor ha alcanzado el 85% de su capacidad. Se recomienda eliminar archivos temporales o ampliar el volumen asignado para evitar interrupciones en el servicio." },
    { clase: "danger", titulo: "Fallo Crítico Detectado", texto: "Se ha producido un error en el módulo de autenticación del sistema. Algunos usuarios podrían experimentar dificultades al iniciar sesión. El equipo técnico ya está trabajando en la restauración del servicio." }
  ];

  tipos.forEach(tipo => {
    const panel = document.createElement("div");
    panel.className = `panel panel-${tipo.clase} mt-3`;
    panel.innerHTML = `
      <div class="panel-heading">${tipo.titulo}</div>
      <div class="panel-body">${tipo.texto}</div>
    `;
    contenedor.appendChild(panel);
    setTimeout(() => panel.classList.add("show"), 50);
  });
}
  // Ocultar paneles contextuales
function ocultarPanelContextual() {
  const contenedor = document.getElementById("panelContextual");
  const panels = contenedor.querySelectorAll(".panel");
  if (!panels.length) return;

  panels.forEach(panel => {
    // Quita animación de entrada y aplica salida
    panel.classList.remove("show");
    panel.classList.add("hide");

    // Elimina cada panel cuando termina la transición
    panel.addEventListener("transitionend", () => {
      panel.remove();
    }, { once: true });
  });
}

//PANEL CON TABLAS
function mostrarPanelTabla() {
  const contenedor = document.getElementById("panelConTabla");

  // Evita múltiples ejecuciones
  if (contenedor.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
  <div class="panel-heading">Lista de Desarrolladores del Sistema</div>
  <div class="panel-body">
    <p>Organizar usuarios según su nombre, apellido y nombre de usuario en plataformas de desarrollo.</p>
  </div>
  <table class="table">
    <thead>
      <tr>
        <th>#</th>
        <th>Nombre</th>
        <th>Apellido</th>
        <th>Nombre de usuario</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Ana</td>
        <td>Pérez</td>
        <td>@aperez_dev</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Carlos</td>
        <td>Jiménez</td>
        <td>@cjimenez_code</td>
      </tr>
      <tr>
        <td>3</td>
        <td>María</td>
        <td>Torres</td>
        <td>@mtorres_ai</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Jorge</td>
        <td>Ramírez</td>
        <td>@jramirez_db</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Lucía</td>
        <td>Morales</td>
        <td>@lmorales_web</td>
      </tr>
    </tbody>
  </table>
`;

  contenedor.appendChild(panel);
  setTimeout(() => panel.classList.add("show"), 50);
}
// === OCULTAR PANEL CON TABLA (con cuerpo) ===
function ocultarPanelTabla() {
  const contenedor = document.getElementById("panelConTabla");
  const panel = contenedor.querySelector(".panel");
  if (!panel) return;

  // Quita la animación de entrada y aplica la de salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel después de la animación
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}

//PANEL CON TABLAS (SIN CUERPO)
function mostrarPanelTablaSimple() {
  const contenedor = document.getElementById("panelConTablaSimple");

  // Evita múltiples ejecuciones
  if (contenedor.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
  <div class="panel-heading">Listado de Proyectos Activos</div>
  <table class="table">
    <thead>
      <tr>
        <th>#</th>
        <th>Proyecto</th>
        <th>Responsable</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Sistema de Inventario</td>
        <td>Carlos Jiménez</td>
        <td>En desarrollo</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Plataforma de Aprendizaje Online</td>
        <td>María Torres</td>
        <td>En pruebas</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Aplicación Móvil de Ventas</td>
        <td>Jorge Ramírez</td>
        <td>En producción</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Sistema de Monitoreo IoT</td>
        <td>Lucía Morales</td>
        <td>Planificación</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Portal de Reportes Financieros</td>
        <td>Ana Pérez</td>
        <td>Completado</td>
      </tr>
    </tbody>
  </table>
`;

  contenedor.appendChild(panel);
  setTimeout(() => panel.classList.add("show"), 50);
}
  // Ocultar panel con tabla sin cuerpo
function ocultarPanelTablaSimple() {
  const contenedor = document.getElementById("panelConTablaSimple");
  const panel = contenedor.querySelector(".panel");
  if (!panel) return;

  // Quita la animación de entrada y aplica la de salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel al finalizar la animación
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}

//PANEL CON LISTAS
function mostrarPanelListGroup() {
  const contenedor = document.getElementById("panelConListGroup");

  // Evita ejecutar más de una vez
  if (contenedor.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
  <div class="panel-heading">Actividad del Sistema</div>
  <div class="panel-body">
    El sistema ha registrado las últimas acciones realizadas por los usuarios. 
    Este panel muestra información general sobre los recursos utilizados, 
    el tráfico de datos y las tareas completadas en el servidor durante la jornada.
  </div>
  <ul class="list-group text-start">
    <li class="list-group-item d-flex justify-content-between align-items-center">
      Conexiones Activas <span class="badge bg-primary rounded-pill">32</span>
    </li>
    <li class="list-group-item d-flex justify-content-between align-items-center">
      Procesos en Ejecución <span class="badge bg-primary rounded-pill">45</span>
    </li>
    <li class="list-group-item d-flex justify-content-between align-items-center">
      Consultas a la Base de Datos <span class="badge bg-primary rounded-pill">120</span>
    </li>
    <li class="list-group-item d-flex justify-content-between align-items-center">
      Notificaciones Enviadas <span class="badge bg-primary rounded-pill">27</span>
    </li>
    <li class="list-group-item d-flex justify-content-between align-items-center">
      Tareas Completadas <span class="badge bg-primary rounded-pill">18</span>
    </li>
  </ul>
`;



  contenedor.appendChild(panel);
  setTimeout(() => panel.classList.add("show"), 50);
}
  // Ocultar panel con lista
function ocultarPanelListGroup() {
  const contenedor = document.getElementById("panelConListGroup");
  const panel = contenedor.querySelector(".panel");
  if (!panel) return;

  // Quita la animación de entrada y aplica la animación de salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel cuando termina la transición
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}


//PANEL EJEMPLO 1
function mostrarPanelEjemplo1() {
  const panelContainer = document.getElementById("panelEjemplo1");

  // Si ya existe un panel dentro, no hacer nada
  if (panelContainer.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
    <div class="panel-body">
      Panel simple con contenido de ejemplo.
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, facilis quam eos
      voluptatibus vel beatae similique sunt tempore cum earum sed reprehenderit molestiae animi
      laboriosam voluptate saepe laudantium pariatur excepturi.
    </div>
  `;
  panelContainer.appendChild(panel);

  // Activa la animación solo una vez
  setTimeout(() => panel.classList.add("show"), 50);
}

// Ocultar panel Ejemplo 1
function ocultarPanelEjemplo1() {
  const panelContainer = document.getElementById("panelEjemplo1");
  const panel = panelContainer.querySelector(".panel");
  if (!panel) return;

  // Agrega clase de salida
  panel.classList.remove("show");
  panel.classList.add("hide");

  // Elimina el panel al final de la animación
  panel.addEventListener("transitionend", () => {
    panel.remove();
  }, { once: true });
}

// === PANEL EJEMPLO 2 ===
function mostrarPanelEjemplo2() {
  const panelContainer = document.getElementById("panelEjemplo2");

  // Si ya existen paneles dentro, no hacer nada
  if (panelContainer.querySelector(".panel")) return;

  // Primer panel: con encabezado simple
  const panel1 = document.createElement("div");
  panel1.className = "panel panel-default";
  panel1.innerHTML = `
    <div class="panel-heading">
      Título del panel con estilo normal
    </div>
    <div class="panel-body">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, facilis quam eos
      voluptatibus vel beatae similique sunt tempore cum earum sed reprehenderit molestiae animi
      laboriosam voluptate saepe laudantium pariatur excepturi.
    </div>
  `;

  // Segundo panel: con título dentro del encabezado
  const panel2 = document.createElement("div");
  panel2.className = "panel panel-default mt-3";
  panel2.innerHTML = `
    <div class="panel-heading">
      <h3 class="panel-title">Título del panel con estilo de título</h3>
    </div>
    <div class="panel-body">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, facilis quam eos
      voluptatibus vel beatae similique sunt tempore cum earum sed reprehenderit molestiae animi
      laboriosam voluptate saepe laudantium pariatur excepturi.
    </div>
  `;

  // Insertar ambos paneles
  panelContainer.appendChild(panel1);
  panelContainer.appendChild(panel2);

  // Animación de entrada
  setTimeout(() => {
    panel1.classList.add("show");
    panel2.classList.add("show");
  }, 50);
}

// === OCULTAR PANEL EJEMPLO 2 ===
function ocultarPanelEjemplo2() {
  const panelContainer = document.getElementById("panelEjemplo2");
  const panels = panelContainer.querySelectorAll(".panel");
  if (!panels.length) return;

  panels.forEach(panel => {
    panel.classList.remove("show");
    panel.classList.add("hide");
    panel.addEventListener("transitionend", () => panel.remove(), { once: true });
  });
}

// === PANEL EJEMPLO 3 ===
function mostrarPanelEjemplo3() {
  const panelContainer = document.getElementById("panelEjemplo3");

  // Si ya existe un panel, no duplicar
  if (panelContainer.querySelector(".panel")) return;

  // Crear el panel según el código de la imagen
  const panel = document.createElement("div");
  panel.className = "panel panel-default";
  panel.innerHTML = `
    <div class="panel-body">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, facilis quam eos
      voluptatibus vel beatae similique sunt tempore cum earum sed reprehenderit molestiae animi
      laboriosam voluptate saepe laudantium pariatur excepturi.
    </div>
    <div class="panel-footer">
      pie de panel
    </div>
  `;

  // Insertar en el contenedor
  panelContainer.appendChild(panel);

  // Animación de entrada
  setTimeout(() => panel.classList.add("show"), 50);
}

// === OCULTAR PANEL EJEMPLO 3 ===
function ocultarPanelEjemplo3() {
  const panelContainer = document.getElementById("panelEjemplo3");
  const panel = panelContainer.querySelector(".panel");
  if (!panel) return;

  panel.classList.remove("show");
  panel.classList.add("hide");

  // Eliminar después de la transición
  panel.addEventListener("transitionend", () => panel.remove(), { once: true });
}

// === PANEL EJEMPLO 4: PANELES CONTEXTUALES ===
function mostrarPanelEjemplo4() {
  const container = document.getElementById("panelEjemplo4");
  if (container.querySelector(".panel")) return;

  const panels = [
    {
      clase: "panel-primary",
      titulo: "Panel Primary",
      texto: "Este panel indica el panel principal o destacado."
    },
    {
      clase: "panel-success",
      titulo: "Panel Success",
      texto: "Este panel indica una acción exitosa o positiva dentro de la interfaz."
    },
    {
      clase: "panel-info",
      titulo: "Panel Info",
      texto: "Proporciona información adicional o neutral con un color azul claro."
    },
    {
      clase: "panel-warning",
      titulo: "Panel Warning",
      texto: "Indica precauciones o advertencias importantes dentro de la interfaz."
    },
    {
      clase: "panel-danger",
      titulo: "Panel Danger",
      texto: "Representa errores, alertas críticas o acciones que requieren atención."
    }
  ];

  // Crear los paneles
  panels.forEach((p, i) => {
    const panel = document.createElement("div");
    panel.className = `panel ${p.clase} mb-3`;
    panel.innerHTML = `
      <div class="panel-heading">${p.titulo}</div>
      <div class="panel-body">${p.texto}</div>
    `;
    container.appendChild(panel);

    // Animación de entrada con pequeño retraso
    setTimeout(() => panel.classList.add("show"), 100 * (i + 1));
  });
}

// === OCULTAR PANEL EJEMPLO 4 ===
function ocultarPanelEjemplo4() {
  const container = document.getElementById("panelEjemplo4");
  const panels = container.querySelectorAll(".panel");
  if (!panels.length) return;

  panels.forEach((panel, i) => {
    panel.classList.remove("show");
    panel.classList.add("hide");

    // Remueve con un pequeño retraso escalonado
    panel.addEventListener("transitionend", () => panel.remove(), { once: true });
  });
}

// === PANEL EJEMPLO 5: PANEL CON TABLAS ===
function mostrarPanelEjemplo5() {
  const container = document.getElementById("panelEjemplo5");
  if (container.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-primary";
  panel.innerHTML = `
    <div class="panel-heading">Título 1</div>
    <div class="panel-body">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
      Amet, optio, non nobis iure rem culpa consequatur ab possimus quibusdam quia. 
      Neque, minima rem labore quod iste tempora sit ipsa libero?
    </div>
    <table class="table table-striped text-center">
      <tr>
        <th>Datos 1</th>
        <th>Datos 2</th>
        <th>Datos 3</th>
        <th>Datos 4</th>
      </tr>
      <tr>
        <td>Valor 1</td><td>Valor 2</td><td>Valor 3</td><td>Valor 4</td>
      </tr>
      <tr>
        <td>Valor 1</td><td>Valor 2</td><td>Valor 3</td><td>Valor 4</td>
      </tr>
    </table>
  `;
  container.appendChild(panel);

  // Animación de entrada
  setTimeout(() => panel.classList.add("show"), 50);
}

// === OCULTAR PANEL EJEMPLO 5 ===
function ocultarPanelEjemplo5() {
  const container = document.getElementById("panelEjemplo5");
  const panel = container.querySelector(".panel");
  if (!panel) return;

  panel.classList.remove("show");
  panel.classList.add("hide");
  panel.addEventListener("transitionend", () => panel.remove(), { once: true });
}

// === PANEL EJEMPLO 6: PANEL CON LISTAS Y BADGES ===
function mostrarPanelEjemplo6() {
  const container = document.getElementById("panelEjemplo6");
  if (container.querySelector(".panel")) return;

  const panel = document.createElement("div");
  panel.className = "panel panel-primary";
  panel.innerHTML = `
    <div class="panel-heading">Título 1</div>
    <div class="panel-body">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
      Amet, optio, non nobis iure rem culpa consequatur ab possimus quibusdam quia. 
      Neque, minima rem labore quod iste tempora sit ipsa libero?
    </div>
    <ul class="list-group text-start">
      <li class="list-group-item d-flex justify-content-between align-items-center">
        Mensajes <span class="badge bg-primary rounded-pill">14</span>
      </li>
      <li class="list-group-item d-flex justify-content-between align-items-center">
        Archivos <span class="badge bg-primary rounded-pill">20</span>
      </li>
      <li class="list-group-item d-flex justify-content-between align-items-center">
        Imágenes <span class="badge bg-primary rounded-pill">15</span>
      </li>
      <li class="list-group-item d-flex justify-content-between align-items-center">
        Música <span class="badge bg-primary rounded-pill">18</span>
      </li>
    </ul>
  `;
  container.appendChild(panel);

  // Animación de entrada
  setTimeout(() => panel.classList.add("show"), 50);
}

// === OCULTAR PANEL EJEMPLO 6 ===
function ocultarPanelEjemplo6() {
  const container = document.getElementById("panelEjemplo6");
  const panel = container.querySelector(".panel");
  if (!panel) return;

  panel.classList.remove("show");
  panel.classList.add("hide");

  panel.addEventListener("transitionend", () => panel.remove(), { once: true });
}


/* ============================
   Ejercicio 4, Panel aplicado a la corrección del examen
   ============================ */
function mostrarEjercicioPanel() {
  const contenedor = document.getElementById('resultadoPanel');
  contenedor.innerHTML = `
    <iframe 
      id="iframePanel"
      src="Grupo02_PRUEBA_Parte II/index.html"
      width="100%"
      height="725"
      style="border:2px solid #ccc; border-radius:8px; opacity:0; transform:translateY(20px); transition:all 0.8s ease;"
      title="Proyecto Grupo 2">
    </iframe>
  `;

  // Animación de entrada (fade + slide)
  const iframe = document.getElementById('iframePanel');
  setTimeout(() => {
    iframe.style.opacity = 1;
    iframe.style.transform = "translateY(0)";
  }, 50);
}

/* === Función para ocultar el iframe (botón Resetear) === */
function ocultarEjercicioPanel() {
  const iframe = document.getElementById('iframePanel');
  if (!iframe) return; // si no hay iframe, no hace nada

  // Animación de salida
  iframe.style.opacity = 0;
  iframe.style.transform = "translateY(20px)";
  
  // Espera a que termine la animación antes de ocultar
  setTimeout(() => {
    iframe.style.display = "none";
  }, 500);
}
/*===============
   Ejercicio 4
================== */


