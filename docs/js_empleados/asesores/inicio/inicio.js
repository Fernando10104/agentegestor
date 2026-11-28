import { API_BASE_URL } from '../../../js/config.js';
import { verificarToken } from '../../../js/componentes/verificarToken.js';
import {svg_grupo,svg_carpetas,svg_logrado,svg_meta,svg_circulo } from '../../../src/svg/svg.js';

async function cargarTopAsesores() {
  try {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/top-asesores?period=month`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();

    const contenedor = document.getElementById("tabla-top");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    // 🔴 Caso: no hay datos
    if (!data || data.length === 0) {
      contenedor.innerHTML = `
        <div style="padding:20px; text-align:center; color:#aaa;">
          📊 No hay datos disponibles aún<br>
          <small>Los registros aparecerán cuando existan créditos desembolsados</small>
        </div>
      `;
      return;
    }

    // encabezado
    contenedor.innerHTML += `
      <div style="display:grid; grid-template-columns:60px 1fr 140px 100px; padding:12px 10px; background:#232833; font-weight:bold; border-bottom:2px solid #414958;">
          <div style="text-align:center;">Top</div>
          <div>Asesor</div>
          <div style="text-align:center;">Desembolsado</div>
          <div style="text-align:center;">Carpetas</div>
      </div>
    `;

    data.forEach((item, index) => {
      let medalla = index === 0 ? "🥇" :
                    index === 1 ? "🥈" :
                    index === 2 ? "🥉" : "";

      contenedor.innerHTML += `
        <div style="display:grid; grid-template-columns:60px 1fr 140px 100px; padding:12px 10px; border-bottom:1px solid #414958;">
            <div style="text-align:center;">${medalla} ${index + 1}</div>
            <div>${item.asesor}</div>
            <div style="text-align:center;">${Number(item.desembolsado).toLocaleString('es-PY')}</div>
            <div style="text-align:center;">${item.carpetas}</div>
        </div>
      `;
    });

  } catch (error) {
    console.error("Error cargando top asesores:", error);

    const contenedor = document.getElementById("tabla-top");
    if (contenedor) {
      contenedor.innerHTML = `
        <div style="padding:20px; text-align:center; color:#ff6b6b;">
          ⚠️ Error al cargar datos
        </div>
      `;
    }
  }
}

// Función para obtener mensaje motivacional
async function obtenerMensajeMotivacional() {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/mensaje`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      return data.mensaje || '¡Cada meta alcanzada es un paso hacia el éxito!';
    } else {
      return '¡Cada meta alcanzada es un paso hacia el éxito!';
    }
  } catch (error) {
    console.error('Error al cargar mensaje motivacional:', error);
    return '¡Cada meta alcanzada es un paso hacia el éxito!';
  }
}

export async function mostrarInicio() {
  try {
    const token = localStorage.getItem('token');

    // Si es el primer render después del login, id_usuario todavía no existe:
    // esperamos a verificarToken() para no pedir /usuarios/null/inicio
    let idUsuario = localStorage.getItem('id_usuario');
    if (!idUsuario) {
      await verificarToken();
      idUsuario = localStorage.getItem('id_usuario');
    }

    // Obtener datos del usuario y mensaje motivacional en paralelo
    const [responseUsuario, mensajeMotivacional] = await Promise.all([
      fetch(`${API_BASE_URL}/usuarios/${idUsuario}/inicio`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }),
      obtenerMensajeMotivacional()
    ]);
    
    const data = await responseUsuario.json();

    const formatearMoneda = (valor) => {
      if (!valor) return '₲ 0';
      return `₲ ${valor.toLocaleString('es-PY')}`;
    };

    const urlImagen = localStorage.getItem('url_imagen');
    const roluser = localStorage.getItem('rol');
    const nombreUsuario = data.nombre || localStorage.getItem('nombre_usuario') || 'Usuario';

    
    cargarTopAsesores();
    setInterval(cargarTopAsesores, 5 * 60 * 1000); // cada 5 minutos

    document.getElementById('contenido').innerHTML = `
      <div class="user-info">
      <!-- Header del usuario -->
      <div class="user-header">
        <div class="user-avatar" style="background: #f0f0f0; width: 150px; height: 150px; border-radius: 50%; display: flex; align-items: center; justify-content: center; overflow: hidden;">
        ${
          urlImagen
          ? `<img src="${urlImagen}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover;">`
          : nombreUsuario.charAt(0).toUpperCase()
        }
        </div>
        <div class="user-header-info">
        <h2>${nombreUsuario}</h2>
        <div class="user-badges">
          <span class="badge badge-admin">${roluser}</span>
          <span class="badge badge-active">Activo</span>
        </div>
        </div>
        
      </div>
      <!--mensaje motivacional -->
      <div style="margin: 0px; padding:20px; background-color: #4489F7; display:flex; border-radius: 8px; gap: 1.5rem; align-items: center;">
        <div style="background-color: #679EF8; border-radius: 50%;  display: flex; align-items: center; justify-content: center; width: 4rem; height: 4rem;">
          ${svg_circulo}
        </div>
        <div class="motivational-text">
          <h3>${mensajeMotivacional}</h3>
          
        </div>

      </div>

      <!-- Métricas principales -->
      <div class="metrics-grid" >
        <div class="metric-card metric-grupo" style="display: none;">
        <div class="metric-icon">${svg_grupo}</div>
        <h3>MI GRUPO</h3>
        <div class="metric-value">${formatearMoneda(data.meta_grupo)}</div>
        </div>
        
        <div class="metric-card metric-carpetas">
        <div class="metric-icon">${svg_carpetas}</div>
        <h3>CARPETAS DEL MES</h3>
        <div class="metric-value">${data.carpetas || 0}</div>
        </div>
        
        <div class="metric-card metric-meta">
        <div class="metric-icon">${svg_meta}</div>
        <h3>META</h3>
        <div class="metric-value">${formatearMoneda(data.meta_personal)}</div>
        </div>
        
        <div class="metric-card metric-logrado">
        <div class="metric-icon">${svg_logrado}</div>
        <h3>LOGRADO</h3>
        <div class="metric-value">${formatearMoneda(data.logrado)}</div>
        </div>
      </div>
      <!-- top 5 asesores global  -->
        <div style="width:100%; min-width:450px; margin:30px auto; padding:20px; background:#2F3646; border:1px solid #414958; border-radius:8px; color:white; font-family:Arial, sans-serif;">

            <h2 style="margin-bottom:15px; text-align:center; font-size:18px;">
                🏆 Top Asesores - Créditos Desembolsados
            </h2>

            <div id="tabla-top" style="display:flex; flex-direction:column;">
                <!-- JS inyecta aquí -->
            </div>

        </div>
        <!-- fin top 5 asesores global  -->
      </div>
    `;
  } catch (error) {
    console.error('Error al cargar datos del usuario:', error);
    document.getElementById('contenido').innerHTML = `
      <div class="error">
        <p>Error al cargar los datos del usuario</p>
      </div>
    `;
  }
}
