import { API_BASE_URL } from './config.js';
import "./componentes/notificaciones.js";
import { verificarToken } from "./componentes/verificarToken.js";
import { cerrarSesion } from "./componentes/cerrarSesion.js";
import { actualizarFechaHoraParaguay } from "./componentes/Fechahora.js";
import { mostrarConfiguracion,showDialog } from "./componentes/modales.js";
import { mostrarGestionUsuario } from "./com_admin/usuario.js";
import { mostrarModalCrearUsuario, cerrarModalCrearUsuario, cerrarModalEditarUsuario, mostrarModalCrearMarca, cerrarModalCrearMarca } from "./com_admin/modales_admin.js";
import { mostrarGestionCategorias } from "./com_admin/categorias.js";
import { mostrarGestionMarcas } from "./com_admin/marcas.js";
import { mostrarGestionMetas } from "./com_admin/metas.js";
import {mostrarGestionImport} from "./com_admin/importacion.js";
import{svg_importar} from "./../src/svg/svg.js";
import {mostrarMenuBackup} from './com_admin/backup.js';
import { mascaraFecha, fechaValida, primerDiaMesFormateado, hoyFormateado } from "./componentes/mascaraFecha.js";
import { mostrarAsistenciasGlobales } from "./com_admin/asistencias_global.js";
import { mostrarGestionNotificaciones } from "./com_admin/notificaciones.js";

window.mascaraFecha = mascaraFecha;


/**
 * admin.js
 * Código de inicialización del panel de administración.
 * - configura listeners globales
 * - proporciona helpers para mostrar dashboards y datos
 * - exporta algunas funciones al objeto global `window` para acceso desde HTML
 */

// Exponer funciones principales al scope global (usado desde atributos HTML/onClick en templates)
window.mostrarGestionUsuario = mostrarGestionUsuario;
window.mostrarGestionCategorias = mostrarGestionCategorias;
window.mostrarGestionMarcas = mostrarGestionMarcas;
window.mostrarGestionMetas = mostrarGestionMetas;
window.mostrarGestionImport = mostrarGestionImport;
window.mostrarMenuBackup = mostrarMenuBackup;
window.mostrarAsistenciasGlobales = mostrarAsistenciasGlobales;
window.mostrarGestionNotificaciones = mostrarGestionNotificaciones;

window.cerrarSesion = cerrarSesion;
window.svg_importar = svg_importar;
window.API_BASE_URL = API_BASE_URL;
// Modales (exportados desde com_admin/modales_admin.js)
window.cerrarModalCrearUsuario = cerrarModalCrearUsuario;
window.mostrarModalCrearUsuario = mostrarModalCrearUsuario;
window.cerrarModalEditarUsuario = cerrarModalEditarUsuario;
window.mostrarModalCrearMarca = mostrarModalCrearMarca;
window.cerrarModalCrearMarca = cerrarModalCrearMarca;

window.showDialog = showDialog;

// Event listeners
document.getElementById('usuario-icono').addEventListener('click', () => {
  mostrarConfiguracion();
});
document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/login.html";
  } else {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload.rol === "supervisor" || payload.rol === "Supervisor") {
        window.location.href = "/supervisores.html";
      } else if (payload.rol === "asesor" || payload.rol === "Asesor") {
        window.location.href = "/asesores.html";
      } else if (payload.rol === "gerente") {
        window.location.href = "/gerente.html";
      } else if (payload.rol === "administrativa") {
        window.location.href = "/administrativa.html";
      }
    } catch (e) {
      console.error("Token inválido", e);
      window.location.href = "/login.html";
    }
  }
});

// ✅ AGREGAR FUNCIÓN PARA EL BOTÓN "mostrarInicio"
window.mostrarInicio = function () {
  const contenedor = document.getElementById('contenido');
  if (contenedor) {
    contenedor.innerHTML = '';
  }
  document.getElementById('contenido').innerHTML = `
    <div class="header">
        <h1>Bienvenido al panel de administración</h1>
        <h4>Aquí puedes gestionar usuarios, categorías y marcas.</h4>
        ${/* esta es la zona de /balance se envia fecha al backend*/ ''}
       <div id="fecha-balance" style="
        margin-top:1rem;
        padding:12px 16px;
        background:#1e1e2f;
        border:1px solid #2c2c3e;
        border-radius:12px;
        display:inline-flex;
        align-items:center;
        gap:12px;
        font-size:14px;
        color:#e4e4e7;
        box-shadow:0 4px 10px rgba(0,0,0,0.3);
      ">

        <label for="mes-year-input" style="
          font-weight:500;
          color:#c7c7d1;
        ">
          📅 Fecha:
        </label>

        <input 
          type="month" 
          id="mes-year-input"
          value="${new Date().toISOString().slice(0,7)}"
          style="
            padding:6px 10px;
            border-radius:8px;
            border:1px solid #3a3a4f;
            background:#2a2a3d;
            color:#fff;
            cursor:pointer;
            outline:none;
          "
        >

      </div>

        <div style="display: flex; justify-content: space-between; gap: 1.5rem; margin-top:2.0rem;" >
          <div class="resumen" style="background-color: #E6FCEE; color:#14532D;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <h4>Total Ingresos:</h4>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up h-4 w-4 text-green-600 dark:text-green-400" data-lov-id="src/pages/Finanzas.tsx:78:14" data-lov-name="TrendingUp" data-component-path="src/pages/Finanzas.tsx" data-component-line="78" data-component-file="Finanzas.tsx" data-component-name="TrendingUp" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20text-green-600%20dark%3Atext-green-400%22%7D"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
              </div>
              <div>
                <h3 id="total-ingresos">Gs. 0</h3>
                
              </div>
          </div>
          <div class="resumen" style="background-color: #FEEBEB; color:#7F1D1D;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                  <h4>Total egresos:</h4>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-down h-4 w-4 text-red-600 dark:text-red-400" data-lov-id="src/pages/Finanzas.tsx:92:14" data-lov-name="TrendingDown" data-component-path="src/pages/Finanzas.tsx" data-component-line="92" data-component-file="Finanzas.tsx" data-component-name="TrendingDown" data-component-content="%7B%22className%22%3A%22h-4%20w-4%20text-red-600%20dark%3Atext-red-400%22%7D"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"></polyline><polyline points="16 17 22 17 22 11"></polyline></svg>
                  
              </div>
              <div st>
                  <h3 id="total-gastos">Gs. 0</h3>
              </div>
          </div>
          <div class="resumen" style="background-color: #DFECFE; color:#1E3A8A;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                  <h4>Balance:</h4>
                  <span>₲</span>
              </div>
              <div>
                  <h3 id="total-balance">Gs. 0</h3>
              </div>
          </div>
        </div>

        <div style="display:flex; gap: 12px;">
          <div class="card" style="margin:20px 0; height: auto;">
            <p class="usuarios-conectados-titulo">Usuarios conectados:</p>
            <ul id="lista-usuarios-conectados" class="lista-usuarios"></ul>
          </div>

          <div class="card" style="margin:20px 0; width: 300px;">
            <h4>Mensaje Motivacional</h4>
            <form id="mensaje-motivacional-form" >
              <div class="form-group">
                <textarea placeholder="Escribe tu mensaje aquí"></textarea>
              </div>
              <button type="submit">Enviar</button>
            </form>
          </div>
        </div>
    </div>
    `;
  obtenerUsuariosConectados();
  mostrarDashboardIngresos()
  mostrarDatosbalance()
  setupMensajeMotivacianalForm();
  const inputFecha = document.getElementById("mes-year-input");

  if (inputFecha) {
    console.log("Listener agregado correctamente");
    inputFecha.addEventListener("change", mostrarDatosbalance);
  }
};

// Inicialización
actualizarFechaHoraParaguay();
verificarToken();

// ✅ CARGAR USUARIOS AL INICIAR LA PÁGINA
document.addEventListener('DOMContentLoaded', async () => {
  await verificarToken(); // Esperar id_usuario, nombre_usuario, url_imagen
  await mostrarInicio(); // Mostrar la pantalla de inicio al cargar la página
});

const botones = document.querySelectorAll('.nav-btn');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    // Quitar clase activa de todos
    botones.forEach(b => b.classList.remove('active'));
    // Activar el que fue clickeado
    boton.classList.add('active');
  });
});

async function obtenerUsuariosConectados() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE_URL}/usuarios/conectados`, {
    headers: { "Authorization": "Bearer " + token }
  });
  if (!res.ok) {
    console.error("Error al obtener usuarios conectados");
    return;
  }
  const usuarios = await res.json();
  console.log("Usuarios conectados:", usuarios);

  const lista = document.getElementById("lista-usuarios-conectados");
  if (!lista) return;

  lista.innerHTML = "";

  if (usuarios.length === 0) {
    lista.classList.add('vacia');
  } else {
    lista.classList.remove('vacia');
    usuarios.forEach(usuario => {
      const item = document.createElement("li");
      item.textContent = `${usuario.nombre}`;
      lista.appendChild(item);
    });
  }
}

// Cada 30 segundos refrescas la lista
setInterval(obtenerUsuariosConectados, 30000);
window.obtenerUsuariosConectados = obtenerUsuariosConectados;

function enviarHeartbeat() {
  const token = localStorage.getItem("token"); // o donde guardes el token

  fetch(`${API_BASE_URL}/heartbeat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  }).then(res => {
    if (!res.ok) {
      console.error("Error en heartbeat", res.status);
    }
  }).catch(err => console.error("Error enviando heartbeat", err));
}

// Enviar heartbeat cada 60 segundos
setInterval(enviarHeartbeat, 60000);

// Opcional: enviar heartbeat inmediatamente al cargar la app
enviarHeartbeat();

export function mostrarDashboardIngresos() {
  const contenedor = document.getElementById('contenido');

  // ✅ Verificar si ya existe el dashboard para no duplicarlo
  if (document.getElementById('dashboard-container')) {
    return; // Si ya existe, no hacer nada
  }

  // ✅ Crear el HTML del dashboard sin reemplazar el contenido existente
  const dashboardHTML = `
      <div id="dashboard-container">
        <header>
          <h1>📊 Dashboard de Ingresos</h1>
        </header>

        <!-- Paneles superiores -->
        <div class="grid-top">
          <div class="card">
            <h3>Seleccionar Grupo</h3>
            <select id="grupoSelect" onchange="cambiarGrupos()">
            <option value="">Seleccione un grupo</option>
            </select>
          </div>
          <div class="card">
            <h3>Desde</h3>
            <input type="text" id="fechaDesdeInput" placeholder="dd/mm/aaaa" maxlength="10" oninput="mascaraFecha(this)" onchange="cambiarGrupos()" />
          </div>
          <div class="card">
            <h3>Hasta</h3>
            <input type="text" id="fechaHastaInput" placeholder="dd/mm/aaaa" maxlength="10" oninput="mascaraFecha(this)" onchange="cambiarGrupos()" />
          </div>
          <div class="card">
            <h3>Ingresos Totales</h3>
            <div class="kpi" id="ingresosTotales">Gs. 0</div>
          </div>
          <div class="card">
            <h3>Meta Total</h3>
            <div class="kpi" id="metaTotal">Gs. 0</div>
          </div>
          <div class="card">
            <h3>% Alcanzado</h3>
            <div class="kpi" id="porcentajeAlcanzado">0%</div>
          </div>
        </div>

        <!-- Gráficos -->
        <div class="grid-charts">
          <div class="card">
            <h3>Metas vs Logros</h3>
            <div id="barChartWrapper" style="position: relative; height: 400px;">
              <canvas id="barChart"></canvas>
            </div>
          </div>
          
          <div class="card">
            <h3>Modos de Crédito</h3>
            <div id="pieChartWrapper" style="position: relative; height: 300px;">
              <canvas id="pieChart"></canvas>
            </div>
          </div>
        </div>
      </div>
  `;

  // ✅ AGREGAR al final del contenido existente, no reemplazar
  contenedor.insertAdjacentHTML('beforeend', dashboardHTML);

  // Valores por defecto del rango de fechas (mes actual → hoy)
  const inputDesde = document.getElementById("fechaDesdeInput");
  const inputHasta = document.getElementById("fechaHastaInput");
  if (inputDesde) inputDesde.value = primerDiaMesFormateado();
  if (inputHasta) inputHasta.value = hoyFormateado();

  // Cargar Chart.js si no está cargado
  if (typeof Chart === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';
    script.onload = () => {
      cargarGruposEnSelect();
    };
    document.head.appendChild(script);
  } else {
    cargarGruposEnSelect();
  }
}
window.mostrarDashboardIngresos = mostrarDashboardIngresos;

let barChart, pieChart;
export async function cargarGruposEnSelect() {
  const select = document.getElementById('grupoSelect');
  if (!select) return;

  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE_URL}/grupos`, {
      headers: { "Authorization": "Bearer " + token }
    });
    if (!res.ok) {
      console.error("Error al obtener grupos");
      return;
    }
    const grupos = await res.json();
    console.log("Grupos obtenidos:", grupos);
    select.innerHTML = ""; // Limpiar opciones previas
    const defaultOption = document.createElement('option');
    defaultOption.value = "";
    defaultOption.textContent = "Seleccione un grupo";
    select.appendChild(defaultOption);

    // ✅ Opción global (toda la empresa)
    const globalOption = document.createElement('option');
    globalOption.value = "all";
    globalOption.textContent = "Toda la empresa (Global)";
    select.appendChild(globalOption);

    grupos.grupos.forEach(grupo => {
      const option = document.createElement('option');
      option.value = grupo.id_grupo;
      option.textContent = grupo.nombre_grupo;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error al cargar grupos en el select:', error);
  }
}
async function cambiarGrupos() {
  const select = document.getElementById('grupoSelect');
  if (!select) return;
  const grupoSeleccionado = select.value;

  const inputDesde = document.getElementById('fechaDesdeInput');
  const inputHasta = document.getElementById('fechaHastaInput');
  const fechaInicio = inputDesde ? inputDesde.value.trim() : '';
  const fechaFin = inputHasta ? inputHasta.value.trim() : '';

  // Validar formato y orden de las fechas
  if ((fechaInicio && !fechaValida(fechaInicio)) || (fechaFin && !fechaValida(fechaFin))) {
    showDialog('error', 'Formato de fecha inválido. Use dd/mm/aaaa');
    return;
  }
  if (fechaInicio && fechaFin && fechaInicio > fechaFin) {
    showDialog('error', 'La fecha "Desde" no puede ser mayor a "Hasta"');
    return;
  }

  console.log("Grupo seleccionado:", grupoSeleccionado);
  console.log("Rango:", fechaInicio, "-", fechaFin);

  try {
    let dataIngresos, dataGrupo, dataMetas, metaTotal;

    if (grupoSeleccionado === "all") {
      // ✅ MODO GLOBAL: todos los grupos juntos (toda la empresa)
      const resultados = await Promise.all([
        obtenerResumenGlobal(fechaInicio, fechaFin),
        buscarMetas(fechaInicio, fechaFin)
      ]);
      dataIngresos = resultados[0];
      dataMetas = resultados[1];
      metaTotal = dataIngresos ? dataIngresos.meta_total || 0 : 0;
    } else {
      // Modo por grupo (comportamiento original)
      const resultados = await Promise.all([
        obtenerGrupoPorId(grupoSeleccionado, fechaInicio, fechaFin),
        obtenerGruposPorId(grupoSeleccionado),
        buscarMetas(fechaInicio, fechaFin)
      ]);
      dataIngresos = resultados[0];
      dataGrupo = resultados[1];
      dataMetas = resultados[2];

      if (!dataIngresos || !dataGrupo || !dataMetas) return;
      metaTotal = dataGrupo.meta_grupo || 0;
    }

    if (!dataIngresos || !dataMetas) return;
    console.log("Datos de ingresos:", dataIngresos);
    console.log("Datos del grupo:", dataGrupo);
    console.log("Datos de metas: importante", dataMetas);

    // Obtener valores para KPIs
    const ingresosTotales = dataIngresos.suma_comision_asesor_grupal || 0;

    // Calcular porcentaje
    const porcentaje = metaTotal > 0 ? ((ingresosTotales / metaTotal) * 100).toFixed(1) : 0;

    // Actualizar la interfaz
    document.getElementById('ingresosTotales').textContent = `Gs. ${ingresosTotales.toLocaleString()}`;
    document.getElementById('metaTotal').textContent = `Gs. ${metaTotal.toLocaleString()}`;
    document.getElementById('porcentajeAlcanzado').textContent = `${porcentaje}%`;

    console.log(`Ingresos: ${ingresosTotales}, Meta: ${metaTotal}, Porcentaje: ${porcentaje}%`);

    // Preparar datos para el gráfico de barras
    const usuariosGrupo = dataIngresos.usuarios || [];
    const empleados = [];
    const logrados = [];
    const metas = [];
    const carpeta_usuario = []; // Para usar en el gráfico si es necesario

    // Procesar cada usuario del grupo
    usuariosGrupo.forEach(usuario => {
        const nombreUsuario = usuario.estado === 'DESACTIVADO'
            ? `${usuario.nombre} (Inactivo)`
            : usuario.nombre;
        empleados.push(nombreUsuario);
        logrados.push(usuario.total_comision_asesor || 0);

      // Buscar la meta personal del usuario en dataMetas
      const metaUsuario = dataMetas.find(meta => meta.usuario === usuario.usuario);
      metas.push(metaUsuario ? (metaUsuario.meta_personal || 0) : 0);
      carpeta_usuario.push(metaUsuario ? (metaUsuario.cantidad_operaciones || 0) : 0);
    });

    console.log("Datos para gráfico:", { empleados, logrados, metas });

    // Función para formatear guaraníes
    function formatearGs(valor) {
      return "Gs. " + valor.toLocaleString("es-PY");
    }

    // Función para truncar nombres largos en la leyenda del gráfico de pie
    function truncarNombre(nombre, max = 16) {
      if (typeof nombre !== "string") return nombre;
      return nombre.length > max ? nombre.slice(0, max - 1) + "…" : nombre;
    }

    // Destruir gráfico existente
    if (barChart) barChart.destroy();

    // Altura del wrapper según cantidad de usuarios (2 barras por usuario).
    // Se ajusta el WRAPPER y no el canvas para evitar el bucle de ResizeObserver de Chart.js.
    const barWrapper = document.getElementById("barChartWrapper");
    const altoBarras = Math.max(400, empleados.length * 40);
    barWrapper.style.height = `${altoBarras}px`;

    // Crear gráfico de barras horizontales
    barChart = new Chart(document.getElementById("barChart"), {
      type: "bar",
      data: {
        labels: empleados,
        datasets: [
          {
            label: "Logrado",
            data: logrados,
            backgroundColor: "rgba(54, 162, 235, 0.8)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 1
          },
          {
            label: "Meta Personal",
            data: metas,
            backgroundColor: "rgba(255, 99, 132, 0.8)",
            borderColor: "rgba(255, 99, 132, 1)",
            borderWidth: 1
          }
        ]
      },
      options: {
        indexAxis: 'y', // Barras horizontales
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                const label = context.dataset.label || '';
                const value = context.parsed.x || 0;
                if (label === "Logrado") {
                  const dataIndex = context.dataIndex;
                  const operaciones = carpeta_usuario[dataIndex] || 0;
                  return `${label}: ${formatearGs(value)} (${operaciones} carpeta${operaciones !== 1 ? 's' : ''})`;
                }
                return `${label}: ${formatearGs(value)}`;
              }
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                return formatearGs(value);
              }
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          }
        }
      }
    });

    // Destruir gráfico de pie existente
    if (pieChart) pieChart.destroy();

    // Crear gráfico de pie con los datos de ingresos vs meta
    const metaRestante = Math.max(0, metaTotal - ingresosTotales);

    // Solo mostrar gráfico si hay datos
    if (ingresosTotales > 0 || metaTotal > 0) {
      // Paleta de colores para los empleados (20 colores)
      const coloresEmpleados = [
        "#0D86D9", "#FF6B6B", "#4ECDC4", "#45B7D1",
        "#FFA07A", "#98D8C8", "#F7DC6F", "#BB8FCE",
        "#85C1E2", "#F8B88B", "#FF9E64", "#7AA2F7",
        "#9ECE6A", "#BB9AF7", "#7DCFFF", "#E0AF68",
        "#F7768E", "#C0CAF5", "#565F89", "#A9B1D6"
      ];

      // Construir array de datos del pie con cada empleado
      // y limitar a los PIE_MAX mayores + "Otros" para no saturar el gráfico
      const PIE_MAX = 12;
      let pieData = empleados
        .map((empleado, index) => ({
          label: empleado,
          value: logrados[index] || 0,
          color: coloresEmpleados[index % coloresEmpleados.length]
        }))
        .filter(u => u.value > 0)
        .sort((a, b) => b.value - a.value);

      if (pieData.length > PIE_MAX) {
        const resto = pieData.slice(PIE_MAX);
        const sumaResto = resto.reduce((s, u) => s + u.value, 0);
        pieData = [
          ...pieData.slice(0, PIE_MAX),
          { label: `Otros (${resto.length})`, value: sumaResto, color: "#6B7280" }
        ];
      }

      // Agregar meta restante al final si existe
      if (metaRestante > 0) {
        pieData.push({
          label: "Meta Restante",
          value: metaRestante,
          color: "#D53D61"
        });
      }

      pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
          labels: pieData.map(item => item.label),
          datasets: [{
            data: pieData.map(item => item.value),
            backgroundColor: pieData.map(item => item.color),
            borderColor: "#1D2430",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#ffffff',
                padding: 10,
                boxWidth: 12,
                usePointStyle: true,
                generateLabels(chart) {
                  const meta = chart.getDatasetMeta(0);
                  return chart.data.labels.map((label, i) => {
                    const style = meta.controller.getStyle(i);
                    return {
                      text: truncarNombre(label),
                      fillStyle: style.backgroundColor,
                      strokeStyle: style.borderColor,
                      lineWidth: style.borderWidth || 0,
                      hidden: meta.hidden,
                      index: i,
                      pointStyle: 'circle'
                    };
                  });
                }
              }
            },
            tooltip: {
              callbacks: {
                label: function (context) {
                  const label = context.label || '';
                  const value = context.parsed || 0;
                  const total = ingresosTotales + metaRestante;
                  const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                  return `${label}: ${formatearGs(value)} (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    } else {
      // Si no hay datos, mostrar mensaje
      const pieContainer = document.getElementById("pieChart").parentElement;
      pieContainer.innerHTML = `
        <h3>Modos de Crédito</h3>
        <div style="display: flex; align-items: center; justify-content: center; height: 200px; color: #b3b3b3;">
          <p>No hay datos disponibles</p>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error al calcular datos del grupo:', error);
  }
}
// de aqui quitamos el meta_grupo-
export async function obtenerGruposPorId(id) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE_URL}/grupos/${id}`, {
      headers: { "Authorization": "Bearer " + token }
    });
    if (!res.ok) {
      console.error("Error al obtener grupo por ID");
      return null;
    }
    const grupo = await res.json();
    console.log("Grupo obtenido:", grupo);
    return grupo.grupo;
  } catch (error) {
    console.error('Error al obtener grupo por ID:', error);
    return null;
  }
}
export async function obtenerResumenGlobal(fechaInicio = null, fechaFin = null) {
  try {
    const token = localStorage.getItem("token");
    let url = `${API_BASE_URL}/resumen-global`;

    const params = [];
    if (fechaInicio) params.push(`fecha_inicio=${encodeURIComponent(fechaInicio)}`);
    if (fechaFin) params.push(`fecha_fin=${encodeURIComponent(fechaFin)}`);
    if (params.length) url += '?' + params.join('&');

    const res = await fetch(url, {
      headers: { "Authorization": "Bearer " + token }
    });
    if (!res.ok) {
      console.error("Error al obtener resumen global");
      return null;
    }
    const data = await res.json();
    console.log("Resumen global obtenido:", data);
    return data;
  } catch (error) {
    console.error('Error al obtener resumen global:', error);
    return null;
  }
}

// retorna monto total del grupo. desde suma comision asesor grupal.
export async function obtenerGrupoPorId(id, fechaInicio = null, fechaFin = null) {
  try {
    const token = localStorage.getItem("token");
    let url = `${API_BASE_URL}/grupos/${id}/resumen-mes`;
    
    // Agregar parámetros de rango de fechas (dd/mm/aaaa) si se proporcionan
    const params = [];
    if (fechaInicio) params.push(`fecha_inicio=${encodeURIComponent(fechaInicio)}`);
    if (fechaFin) params.push(`fecha_fin=${encodeURIComponent(fechaFin)}`);
    if (params.length) url += '?' + params.join('&');
    
    const res = await fetch(url, {
      headers: { "Authorization": "Bearer " + token }
    });
    if (!res.ok) {
      console.error("Error al obtener grupo por ID");
      return null;
    }
    const grupo = await res.json();
    console.log("Grupo obtenido:", grupo);
    return grupo;
  } catch (error) {
    console.error('Error al obtener grupo por ID:', error);
    return null;
  }
}

export function buscarMetas(fechaInicio = null, fechaFin = null) {
  const url = new URL(`${API_BASE_URL}/metas`);
  const token = localStorage.getItem('token');

  if (fechaInicio) url.searchParams.append("fecha_inicio", fechaInicio);
  if (fechaFin) url.searchParams.append("fecha_fin", fechaFin);

  if (!token) return [];

  const headers = new Headers();
  headers.append("Authorization", "Bearer " + token);

  return fetch(url, { headers })
    .then(res => {
      if (!res.ok) {
        console.error("Error al buscar metas:", res.statusText);
        return [];
      }
      return res.json();
    })
    .then(data => {
      return data.metas || [];
    })
    .catch(error => {
      console.error("Error al buscar metas:", error);
      return [];
    });
}

// Llamar al cargar el dashboard
window.mostrarDashboardIngresos = mostrarDashboardIngresos;
window.cargarGruposEnSelect = cargarGruposEnSelect;
window.cambiarGrupos = cambiarGrupos;

const input = document.getElementById("mes-year-input");

if (input) {
  console.log("Agregando event listener al input de fecha para balance");
  input.addEventListener("change", mostrarDatosbalance);
} else {
  console.log("No existe mes-year-input todavía");
}

export function mostrarDatosbalance() {
  const fecha = document.getElementById("mes-year-input").value;
  console.log("Fecha seleccionada para balance:", fecha);
  if (!fecha) return; // salir si no hay fecha

  const [anio, mes] = fecha.split("-");
  const mesNumero = parseInt(mes);
  const anioNumero = parseInt(anio);

  const token = localStorage.getItem("token");
  fetch(`${API_BASE_URL}/balance/?mes=${mesNumero}&anio=${anioNumero}`, {
    headers: { "Authorization": "Bearer " + token }
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById('total-ingresos').textContent = `Gs. ${data.comision_bruto.toLocaleString()}`;
      document.getElementById('total-gastos').textContent = `Gs. ${data.comision_asesor.toLocaleString()}`;
      document.getElementById('total-balance').textContent = `Gs. ${data.ganancia.toLocaleString()}`;
    })
    .catch(err => console.error("Error al obtener datos de balance:", err));
}

function setupMensajeMotivacianalForm() {
  // Usar setTimeout para asegurar que el DOM esté completamente cargado
  setTimeout(() => {
    const form = document.getElementById('mensaje-motivacional-form');
    
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevenir recarga de página
        
        // ✅ CAMBIO: Buscar textarea en lugar de input[type="text"]
        const textarea = form.querySelector('textarea');
        const button = form.querySelector('button[type="submit"]');
        const mensaje = textarea.value.trim();
        
        // Validar que el mensaje no esté vacío
        if (!mensaje) {
          alert('Por favor escribe un mensaje antes de enviar');
          textarea.focus();
          return;
        }
        
        // Mostrar estado de carga
        const textoOriginal = button.textContent;
        button.disabled = true;
        button.textContent = 'Enviando...';
        
        try {
          const token = localStorage.getItem('token');
          
          const url = new URL(`${API_BASE_URL}/mensaje`);
          url.searchParams.append('mensaje', mensaje);
          
          const response = await fetch(url, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            const resultado = await response.json();
            console.log('Mensaje enviado correctamente:', resultado);
            
            // ✅ CAMBIO: Limpiar el textarea
            textarea.value = '';
            
            // Mostrar mensaje de éxito
            alert('Mensaje motivacional enviado correctamente! 🎉');
            
          } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
          }
          
        } catch (error) {
          console.error('Error al enviar mensaje:', error);
          alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente.');
        } finally {
          // Restaurar estado del botón
          button.disabled = false;
          button.textContent = textoOriginal;
        }
      });
      


      console.log('✅ Event listener del mensaje motivacional configurado');
    } else {
      console.warn('⚠️ No se encontró el formulario mensaje-motivacional-form');
    }
  }, 100);
}

document.getElementById('toggle-sidebar').addEventListener('click', function() {
    const svgIcon = document.querySelector('#toggle-sidebar svg');
    if (svgIcon) {
        svgIcon.style.transform = svgIcon.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
        svgIcon.style.transition = 'transform 0.3s';
    }
    const sidebar = document.querySelector('.sidebar-menu');
    sidebar.classList.toggle('sidebar-collapsed');
});
