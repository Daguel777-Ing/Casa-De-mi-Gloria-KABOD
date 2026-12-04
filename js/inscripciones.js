/* ==========================================================================
   Portal de Inscripciones — Instituto Bíblico KABOD (JS Vanilla ES6)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'kabod_inscripciones_v1';

  /* ------------------------------------------------------------------------
     1. Toast de Confirmación
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3400);
  };

  /* ------------------------------------------------------------------------
     2. Persistencia Local para Registros de Inscripción
     ------------------------------------------------------------------------ */
  const getSavedRegistrations = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveRegistration = (entry) => {
    const list = getSavedRegistrations();
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignorar si el almacenamiento local no está disponible
    }
  };

  /* ------------------------------------------------------------------------
     3. Botón Salir (cierra pestaña o regresa a index.html)
     ------------------------------------------------------------------------ */
  const exitBtn = document.getElementById('exitBtn');
  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      window.close();
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 150);
    });
  }

  /* ------------------------------------------------------------------------
     4. Modales de Formularios de Inscripción por Programa
     ------------------------------------------------------------------------ */
  const inscripcionModal = document.getElementById('inscripcionModal');
  const formModalHeader = document.getElementById('formModalHeader');
  const formModalIcon = document.getElementById('formModalIcon');
  const formModalTitle = document.getElementById('formModalTitle');
  const formModalSubtitle = document.getElementById('formModalSubtitle');
  const formModalBody = document.getElementById('formModalBody');
  const closeFormModalBtn = document.getElementById('closeFormModal');

  const closeFormModal = () => {
    if (!inscripcionModal) return;
    inscripcionModal.classList.remove('is-open');
    inscripcionModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const programConfigs = {
    'nuevo-ingreso': {
      title: 'Formulario de Nuevo Ingreso',
      subtitle: 'Registro para nuevos estudiantes · Instituto Bíblico KABOD',
      headerClass: '',
      submitClass: '',
      icon: 'fa-solid fa-user-plus',
      programLabel: 'Nuevo Ingreso',
      render: () => `
        <p class="modal-lead">Completa tus datos personales y congregacionales para iniciar tu proceso de admisión.</p>
        <form class="modal-form" id="programForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="fNombre">Nombre Completo</label>
              <input id="fNombre" type="text" required placeholder="Ej. Ana Sofía Gómez" />
            </div>
            <div class="form-field">
              <label for="fCedula">Cédula / Documento</label>
              <input id="fCedula" type="text" required placeholder="Ej. V-22456789" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fCorreo">Correo Electrónico</label>
              <input id="fCorreo" type="email" required placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-field">
              <label for="fTelefono">Teléfono / WhatsApp</label>
              <input id="fTelefono" type="tel" required placeholder="+58 414-0000000" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fProgramaDetalle">Programa Académico</label>
              <select id="fProgramaDetalle" required>
                <option value="Estudios Bíblicos Fundamentales (1.º Año)">Estudios Bíblicos Fundamentales (1.º Año)</option>
                <option value="Bachiller en Teología">Bachiller en Teología</option>
                <option value="Licenciatura en Ministerio Bíblico">Licenciatura en Ministerio Bíblico</option>
              </select>
            </div>
            <div class="form-field">
              <label for="fTurno">Turno Preferido</label>
              <select id="fTurno" required>
                <option value="Presencial · Sábados">Presencial · Sábados</option>
                <option value="Presencial · Nocturno">Presencial · Nocturno</option>
                <option value="Semipresencial">Semipresencial</option>
              </select>
            </div>
          </div>
          <div class="form-field">
            <label for="fIglesia">Iglesia o Congregación de Procedencia</label>
            <input id="fIglesia" type="text" required placeholder="Nombre de tu congregación actual" />
          </div>
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
            <span>Enviar Solicitud de Nuevo Ingreso</span>
          </button>
          <div id="programFormResult"></div>
        </form>
      `
    },

    'alumnos-regulares': {
      title: 'Inscripción de Alumnos Regulares',
      subtitle: 'Selección de materias · Período Académico 2026',
      headerClass: 'modal-header--green',
      submitClass: 'btn-submit--green',
      icon: 'fa-solid fa-clipboard-check',
      programLabel: 'Alumnos Regulares',
      render: () => `
        <p class="modal-lead">Ingresa tu matrícula y selecciona las asignaturas a cursar en el nuevo período.</p>
        <form class="modal-form" id="programForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="fNombre">Nombre del Estudiante</label>
              <input id="fNombre" type="text" required placeholder="Ej. Daniel Alejandro Morales" />
            </div>
            <div class="form-field">
              <label for="fCedula">Cédula o Matrícula KABOD</label>
              <input id="fCedula" type="text" required placeholder="Ej. KABOD-2026-01" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fCorreo">Correo Electrónico</label>
              <input id="fCorreo" type="email" required placeholder="estudiante@ejemplo.com" />
            </div>
            <div class="form-field">
              <label for="fProgramaDetalle">Nivel Actual</label>
              <select id="fProgramaDetalle" required>
                <option value="Segundo Año · Teología">Segundo Año · Teología</option>
                <option value="Tercer Año · Teología">Tercer Año · Teología</option>
                <option value="Cuarto Año · Seminario Ministerial">Cuarto Año · Seminario Ministerial</option>
              </select>
            </div>
          </div>
          <div class="form-field">
            <label>Materias a Inscribir</label>
            <div class="subjects-checklist">
              <label class="subject-check"><input type="checkbox" name="materias" value="Teología Sistemática II" checked /> Teología Sistemática II</label>
              <label class="subject-check"><input type="checkbox" name="materias" value="Hermenéutica Avanzada" checked /> Hermenéutica Avanzada</label>
              <label class="subject-check"><input type="checkbox" name="materias" value="Homilética Expositiva" /> Homilética Expositiva</label>
              <label class="subject-check"><input type="checkbox" name="materias" value="Historia de la Iglesia" /> Historia de la Iglesia</label>
            </div>
          </div>
          <button type="submit" class="btn-submit btn-submit--green">
            <i class="fa-solid fa-check-double" aria-hidden="true"></i>
            <span>Confirmar Inscripción de Materias</span>
          </button>
          <div id="programFormResult"></div>
        </form>
      `
    },

    'diplomado-misiones': {
      title: 'Diplomado en Misiones',
      subtitle: 'Formación Transcultural y Evangelismo · KABOD',
      headerClass: 'modal-header--purple',
      submitClass: 'btn-submit--purple',
      icon: 'fa-solid fa-globe',
      programLabel: 'Diplomado en Misiones',
      render: () => `
        <p class="modal-lead">Programa especializado en misionología bíblica, plantación de iglesias y alcance transcultural.</p>
        <form class="modal-form" id="programForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="fNombre">Nombre Completo</label>
              <input id="fNombre" type="text" required placeholder="Ej. María Fernanda Castillo" />
            </div>
            <div class="form-field">
              <label for="fCedula">Cédula / Documento</label>
              <input id="fCedula" type="text" required placeholder="Ej. V-21904512" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fCorreo">Correo Electrónico</label>
              <input id="fCorreo" type="email" required placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-field">
              <label for="fTelefono">Teléfono / WhatsApp</label>
              <input id="fTelefono" type="tel" required placeholder="+58 412-0000000" />
            </div>
          </div>
          <div class="form-field">
            <label for="fProgramaDetalle">Modalidad de Cursado</label>
            <select id="fProgramaDetalle" required>
              <option value="Diplomado en Misiones · Presencial">Presencial (Sábados)</option>
              <option value="Diplomado en Misiones · En Línea">En Línea (En Vivo)</option>
            </select>
          </div>
          <div class="form-field">
            <label for="fMotivacion">Experiencia o Llamado Misionero</label>
            <textarea id="fMotivacion" placeholder="Cuéntanos brevemente tu motivación o área de servicio..."></textarea>
          </div>
          <button type="submit" class="btn-submit btn-submit--purple">
            <i class="fa-solid fa-globe" aria-hidden="true"></i>
            <span>Inscribirme en Diplomado en Misiones</span>
          </button>
          <div id="programFormResult"></div>
        </form>
      `
    },

    'diplomado-teologia': {
      title: 'Diplomado Teología Bíblica y Gestión Ministerial',
      subtitle: 'Liderazgo, Exégesis y Administración Eclesial · KABOD',
      headerClass: 'modal-header--orange',
      submitClass: 'btn-submit--orange',
      icon: 'fa-solid fa-book-open',
      programLabel: 'Diplomado Teología Bíblica y Gestión Ministerial',
      render: () => `
        <p class="modal-lead">Capacitación integral en interpretación bíblica, liderazgo pastoral y gestión ministerial efectiva.</p>
        <form class="modal-form" id="programForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="fNombre">Nombre Completo</label>
              <input id="fNombre" type="text" required placeholder="Ej. Josué David Herrera" />
            </div>
            <div class="form-field">
              <label for="fCedula">Cédula / Documento</label>
              <input id="fCedula" type="text" required placeholder="Ej. V-19881234" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fCorreo">Correo Electrónico</label>
              <input id="fCorreo" type="email" required placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-field">
              <label for="fTelefono">Teléfono / WhatsApp</label>
              <input id="fTelefono" type="tel" required placeholder="+58 424-0000000" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="fProgramaDetalle">Área de Servicio Actual</label>
              <select id="fProgramaDetalle" required>
                <option value="Pastoral / Liderazgo General">Pastoral / Liderazgo General</option>
                <option value="Educación Cristiana / Enseñanza">Educación Cristiana / Enseñanza</option>
                <option value="Administración y Diaconado">Administración y Diaconado</option>
                <option value="Miembro en Formación">Miembro en Formación</option>
              </select>
            </div>
            <div class="form-field">
              <label for="fTurno">Modalidad</label>
              <select id="fTurno" required>
                <option value="Presencial · Sábados">Presencial · Sábados</option>
                <option value="En Línea · Nocturno">En Línea · Nocturno</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn-submit btn-submit--orange">
            <i class="fa-solid fa-book-open" aria-hidden="true"></i>
            <span>Inscribirme en el Diplomado</span>
          </button>
          <div id="programFormResult"></div>
        </form>
      `
    }
  };

  const openProgramModal = (programKey) => {
    const config = programConfigs[programKey];
    if (!config || !inscripcionModal || !formModalHeader || !formModalIcon || !formModalTitle || !formModalSubtitle || !formModalBody) {
      return;
    }

    formModalHeader.className = `modal-header ${config.headerClass}`.trim();
    formModalIcon.innerHTML = `<i class="${config.icon}" aria-hidden="true"></i>`;
    formModalTitle.textContent = config.title;
    formModalSubtitle.textContent = config.subtitle;
    formModalBody.innerHTML = config.render();

    const form = document.getElementById('programForm');
    const result = document.getElementById('programFormResult');

    if (form && result) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('fNombre').value.trim();
        const cedula = document.getElementById('fCedula').value.trim();
        const correo = document.getElementById('fCorreo').value.trim();
        const detalleEl = document.getElementById('fProgramaDetalle');
        const detalle = detalleEl ? detalleEl.value : config.programLabel;

        const checkedSubjects = Array.from(
          form.querySelectorAll('input[name="materias"]:checked')
        ).map((el) => el.value);

        if (programKey === 'alumnos-regulares' && checkedSubjects.length === 0) {
          result.innerHTML = `
            <div class="form-feedback form-feedback--error">
              Selecciona al menos una asignatura para completar tu inscripción.
            </div>
          `;
          return;
        }

        const folio = `KABOD-${Math.floor(100000 + Math.random() * 900000)}`;
        saveRegistration({
          folio,
          programa: config.programLabel,
          detalle: checkedSubjects.length ? `${detalle} (${checkedSubjects.join(', ')})` : detalle,
          nombre,
          cedula,
          correo,
          fecha: new Date().toLocaleDateString('es-ES')
        });

        result.innerHTML = `
          <div class="form-feedback form-feedback--success">
            <strong>¡Inscripción registrada con éxito!</strong><br />
            Postulante: <strong>${nombre}</strong> (${cedula})<br />
            Programa: <strong>${config.programLabel}</strong><br />
            Número de comprobante: <strong>${folio}</strong>
          </div>
        `;
        form.reset();
        showToast(`Registro completado (${folio})`);
      });
    }

    inscripcionModal.classList.add('is-open');
    inscripcionModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeFormModalBtn) closeFormModalBtn.focus();
  };

  document.querySelectorAll('[data-program]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProgramModal(btn.getAttribute('data-program'));
    });
  });

  if (closeFormModalBtn) {
    closeFormModalBtn.addEventListener('click', closeFormModal);
  }

  if (inscripcionModal) {
    inscripcionModal.addEventListener('click', (event) => {
      if (event.target === inscripcionModal) closeFormModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. Modal de Acceso Administrativo (Admin)
     ------------------------------------------------------------------------ */
  const openAdminBtn = document.getElementById('openAdminBtn');
  const adminModal = document.getElementById('adminModal');
  const adminModalBody = document.getElementById('adminModalBody');
  const closeAdminModalBtn = document.getElementById('closeAdminModal');
  let isAdminAuthenticated = false;

  const closeAdminModal = () => {
    if (!adminModal) return;
    adminModal.classList.remove('is-open');
    adminModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const renderAdminDashboard = () => {
    if (!adminModalBody) return;
    const records = getSavedRegistrations();

    const rowsHtml = records.length
      ? records
          .map(
            (item) => `
              <tr>
                <td><strong>${item.folio}</strong></td>
                <td>${item.nombre}</td>
                <td>${item.cedula}</td>
                <td>${item.programa}</td>
                <td>${item.fecha}</td>
              </tr>
            `
          )
          .join('')
      : `
          <tr>
            <td colspan="5" style="text-align:center; color:#64748B;">
              Aún no hay inscripciones registradas en esta sesión.
            </td>
          </tr>
        `;

    adminModalBody.innerHTML = `
      <div class="admin-actions-row">
        <p class="modal-lead" style="margin-bottom:0;">
          <strong>Sesión activa:</strong> Control de Estudios KABOD (${records.length} registro(s))
        </p>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn-secondary-sm" id="clearRecordsBtn">Limpiar registros</button>
          <button type="button" class="btn-secondary-sm" id="adminLogoutBtn">Cerrar sesión</button>
        </div>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Estudiante</th>
              <th>Documento</th>
              <th>Programa</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    const clearBtn = document.getElementById('clearRecordsBtn');
    const logoutBtn = document.getElementById('adminLogoutBtn');

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        renderAdminDashboard();
        showToast('Registros locales limpiados');
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        isAdminAuthenticated = false;
        renderAdminLogin();
      });
    }
  };

  const renderAdminLogin = () => {
    if (!adminModalBody) return;
    adminModalBody.innerHTML = `
      <p class="modal-lead">Ingresa las credenciales de Control de Estudios para consultar las inscripciones enviadas.</p>
      <form class="modal-form" id="adminLoginForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="adminUser">Usuario</label>
            <input id="adminUser" type="text" required placeholder="admin" autocomplete="username" />
          </div>
          <div class="form-field">
            <label for="adminPass">Contraseña</label>
            <input id="adminPass" type="password" required placeholder="••••••••" autocomplete="current-password" />
          </div>
        </div>
        <div class="admin-hint">
          Acceso de prueba para Live Server: usuario <strong>admin</strong> · contraseña <strong>kabod2026</strong>
        </div>
        <button type="submit" class="btn-submit btn-submit--dark">
          <i class="fa-solid fa-key" aria-hidden="true"></i>
          <span>Ingresar al Panel Admin</span>
        </button>
        <div id="adminLoginFeedback"></div>
      </form>
    `;

    const loginForm = document.getElementById('adminLoginForm');
    const feedback = document.getElementById('adminLoginFeedback');

    if (loginForm && feedback) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('adminUser').value.trim();
        const pass = document.getElementById('adminPass').value;

        if (user === 'admin' && pass === 'kabod2026') {
          isAdminAuthenticated = true;
          showToast('Acceso administrativo concedido');
          renderAdminDashboard();
        } else {
          feedback.innerHTML = `
            <div class="form-feedback form-feedback--error">
              Credenciales incorrectas. Usa usuario <strong>admin</strong> y contraseña <strong>kabod2026</strong>.
            </div>
          `;
        }
      });
    }
  };

  if (openAdminBtn && adminModal) {
    openAdminBtn.addEventListener('click', () => {
      if (isAdminAuthenticated) {
        renderAdminDashboard();
      } else {
        renderAdminLogin();
      }
      adminModal.classList.add('is-open');
      adminModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeAdminModalBtn) closeAdminModalBtn.focus();
    });
  }

  if (closeAdminModalBtn) {
    closeAdminModalBtn.addEventListener('click', closeAdminModal);
  }

  if (adminModal) {
    adminModal.addEventListener('click', (event) => {
      if (event.target === adminModal) closeAdminModal();
    });
  }

  /* ------------------------------------------------------------------------
     6. Cierre con Tecla Escape
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (inscripcionModal && inscripcionModal.classList.contains('is-open')) closeFormModal();
      if (adminModal && adminModal.classList.contains('is-open')) closeAdminModal();
    }
  });
});
