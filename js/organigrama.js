/* ==========================================================================
   Organigrama Institucional — Instituto Bíblico KABOD (JS Vanilla ES6)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Definición de Cargos y Funciones (fácilmente editable)
     ------------------------------------------------------------------------ */
  const rolesData = {
    director: {
      level: 'Nivel Directivo Superior',
      title: 'DIRECTOR GENERAL',
      themeClass: 'modal-header--director',
      icon: 'fa-solid fa-crown',
      summary:
        'Máxima autoridad pastoral y administrativa del Instituto Bíblico KABOD, encargada de guiar la visión, doctrina y proyección ministerial.',
      functions: [
        'Definir los lineamientos espirituales, doctrinales y estratégicos del instituto.',
        'Representar oficialmente al Instituto Bíblico KABOD ante iglesias, concilios y alianzas académicas.',
        'Aprobar planes de estudio, presupuestos anuales y nombramientos de coordinación.'
      ]
    },
    supervisor: {
      level: 'Nivel Ejecutivo Intermedio',
      title: 'Supervisor Ejecutivo',
      themeClass: 'modal-header--supervisor',
      icon: 'fa-solid fa-user-tie',
      summary:
        'Enlace operativo entre la Dirección General y las cuatro coordinaciones para asegurar orden, seguimiento y excelencia continua.',
      functions: [
        'Supervisar y articular el trabajo conjunto de las coordinaciones Académica, Control de Estudio, Tecnología y Finanzas.',
        'Dar seguimiento al calendario institucional, metas trimestrales y procesos internos.',
        'Presentar informes de gestión periódicos a los Directores Generales.'
      ]
    },
    academico: {
      level: 'Nivel de Coordinación',
      title: 'Coordinador Académico',
      themeClass: 'modal-header--coord',
      icon: 'fa-solid fa-graduation-cap',
      summary:
        'Responsable de la calidad docente, planificación curricular y acompañamiento pedagógico en todos los programas.',
      functions: [
        'Planificar horarios de cátedras, asignación de profesores y actualización del pensum.',
        'Velar por la excelencia teológica y metodológica de las clases presenciales y virtuales.',
        'Organizar seminarios, diplomados, evaluaciones docentes y actos de graduación.'
      ]
    },
    control: {
      level: 'Nivel de Coordinación',
      title: 'Coordinador Control de Estudio',
      themeClass: 'modal-header--coord',
      icon: 'fa-solid fa-clipboard-list',
      summary:
        'Área encargada de la matrícula, expedientes académicos, registro de calificaciones y emisión de certificaciones oficiales.',
      functions: [
        'Gestionar procesos de nuevo ingreso, reinscripción de alumnos regulares y diplomados.',
        'Mantener actualizadas las actas de notas, historiales estudiantiles y promedios.',
        'Emitir constancias de estudio, certificaciones de notas y títulos académicos.'
      ]
    },
    tecnologia: {
      level: 'Nivel de Coordinación',
      title: 'Coordinador Tecnología',
      themeClass: 'modal-header--coord',
      icon: 'fa-solid fa-laptop-code',
      summary:
        'Soporte tecnológico, plataformas digitales y mantenimiento de los servicios en línea del instituto.',
      functions: [
        'Administrar el portal web institucional, aulas virtuales y herramientas digitales.',
        'Brindar soporte técnico a docentes y estudiantes en plataformas de estudio y transmisiones.',
        'Resguardar la seguridad, respaldos y disponibilidad de los sistemas académicos.'
      ]
    },
    finanzas: {
      level: 'Nivel de Coordinación',
      title: 'Coordinador Finanzas',
      themeClass: 'modal-header--coord',
      icon: 'fa-solid fa-coins',
      summary:
        'Gestión transparente de aranceles, presupuestos operativos y sostenibilidad económica institucional.',
      functions: [
        'Registrar pagos de matrícula, mensualidades, diplomados y trámites administrativos.',
        'Elaborar el presupuesto operativo y emitir solvencias financieras para graduaciones.',
        'Presentar balances contables y proyecciones financieras a la Supervisión y Dirección.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Botón Volver / Salir
     ------------------------------------------------------------------------ */
  const exitOrgBtn = document.getElementById('exitOrgBtn');
  if (exitOrgBtn) {
    exitOrgBtn.addEventListener('click', () => {
      window.close();
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 150);
    });
  }

  /* ------------------------------------------------------------------------
     3. Modal Interactivo de Funciones por Cargo
     ------------------------------------------------------------------------ */
  const roleModal = document.getElementById('roleModal');
  const roleModalHeader = document.getElementById('roleModalHeader');
  const roleModalIcon = document.getElementById('roleModalIcon');
  const roleModalLevel = document.getElementById('roleModalLevel');
  const roleModalTitle = document.getElementById('roleModalTitle');
  const roleModalBody = document.getElementById('roleModalBody');
  const closeRoleModalBtn = document.getElementById('closeRoleModal');

  const closeRoleModal = () => {
    if (!roleModal) return;
    roleModal.classList.remove('is-open');
    roleModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openRoleModal = (roleKey) => {
    const info = rolesData[roleKey];
    if (!info || !roleModal || !roleModalHeader || !roleModalIcon || !roleModalLevel || !roleModalTitle || !roleModalBody) {
      return;
    }

    roleModalHeader.className = `modal-header ${info.themeClass}`;
    roleModalIcon.innerHTML = `<i class="${info.icon}" aria-hidden="true"></i>`;
    roleModalLevel.textContent = info.level;
    roleModalTitle.textContent = info.title;

    const listItems = info.functions
      .map(
        (fn) => `
          <li>
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
            <span>${fn}</span>
          </li>
        `
      )
      .join('');

    roleModalBody.innerHTML = `
      <p class="role-summary">${info.summary}</p>
      <ul class="role-list">${listItems}</ul>
    `;

    roleModal.classList.add('is-open');
    roleModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeRoleModalBtn) closeRoleModalBtn.focus();
  };

  document.querySelectorAll('[data-role]').forEach((node) => {
    node.addEventListener('click', () => {
      openRoleModal(node.getAttribute('data-role'));
    });
  });

  if (closeRoleModalBtn) {
    closeRoleModalBtn.addEventListener('click', closeRoleModal);
  }

  if (roleModal) {
    roleModal.addEventListener('click', (event) => {
      if (event.target === roleModal) closeRoleModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && roleModal && roleModal.classList.contains('is-open')) {
      closeRoleModal();
    }
  });
});
