/* ==========================================================================
   Instituto Bíblico KABOD — JavaScript Vanilla (ES6)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Navbar Fijo & Menú Hamburguesa Móvil
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const updateHeaderOnScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  const closeMobileMenu = () => {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const willOpen = !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', willOpen);
      mobileMenu.setAttribute('aria-hidden', String(!willOpen));
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.innerHTML = willOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal con IntersectionObserver
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. Toast de Confirmación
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
     4. Menú Desplegable: DESCARGAS
     ------------------------------------------------------------------------ */
  const descargasWrapper = document.getElementById('descargasWrapper');
  const descargasBtn = document.getElementById('descargasBtn');
  const descargasMenu = document.getElementById('descargasMenu');

  const closeDescargas = () => {
    if (!descargasBtn || !descargasMenu) return;
    descargasMenu.classList.remove('is-open');
    descargasBtn.setAttribute('aria-expanded', 'false');
  };

  if (descargasBtn && descargasMenu) {
    descargasBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !descargasMenu.classList.contains('is-open');
      descargasMenu.classList.toggle('is-open', willOpen);
      descargasBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (event) => {
      if (descargasWrapper && !descargasWrapper.contains(event.target)) {
        closeDescargas();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Generación automática de PDF para "Planilla Inscripción",
     "Pensum Académico" y "Control de Notas" usando jsPDF.
     NOTA: Si deseas usar un archivo PDF propio ya diseñado en el futuro,
     reemplaza la llamada de abajo por:
       const link = document.createElement('a');
       link.href = 'assets/docs/planilla_inscripcion.pdf';
       link.setAttribute('download', 'planilla_inscripcion_kabod.pdf');
       link.click();
     ------------------------------------------------------------------------ */
  const drawKabodPdfHeader = (doc, subtitle) => {
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFillColor(18, 67, 138);
    doc.rect(14, 14, pageWidth - 28, 28, 'F');
    doc.setFillColor(212, 175, 55);
    doc.rect(14, 42, pageWidth - 28, 1.5, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('INSTITUTO BÍBLICO KABOD', pageWidth / 2, 26, { align: 'center' });

    doc.setTextColor(243, 217, 126);
    doc.setFontSize(10);
    doc.text(subtitle, pageWidth / 2, 35, { align: 'center' });
  };

  const generatePlanillaInscripcionPdf = () => {
    /* Para usar un archivo PDF estático propio, descomenta estas líneas y elimina el bloque jsPDF:
       const staticLink = document.createElement('a');
       staticLink.href = 'assets/docs/planilla_inscripcion.pdf';
       staticLink.setAttribute('download', 'planilla_inscripcion_kabod.pdf');
       document.body.appendChild(staticLink);
       staticLink.click();
       staticLink.remove();
       return;
    */
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 18;
    const contentWidth = pageWidth - margin * 2;

    doc.setDrawColor(18, 67, 138);
    doc.setLineWidth(0.8);
    doc.rect(10, 10, pageWidth - 20, doc.internal.pageSize.getHeight() - 20);

    drawKabodPdfHeader(doc, 'BIBLE SCHOOL  |  PLANILLA OFICIAL DE INSCRIPCIÓN');

    let y = 55;
    const drawSectionTitle = (title) => {
      doc.setFillColor(239, 246, 255);
      doc.setDrawColor(191, 219, 254);
      doc.rect(margin, y, contentWidth, 8, 'FD');
      doc.setTextColor(18, 67, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text(title, margin + 3, y + 5.5);
      y += 14;
    };

    const drawFieldLine = (label, x, width) => {
      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(label, x, y);
      doc.setDrawColor(148, 163, 184);
      doc.setLineWidth(0.35);
      doc.line(x, y + 6.5, x + width, y + 6.5);
    };

    drawSectionTitle('1. DATOS PERSONALES DEL POSTULANTE');
    drawFieldLine('Nombres y Apellidos Completos:', margin, contentWidth);
    y += 14;
    drawFieldLine('Cédula de Identidad (con puntos):', margin, contentWidth * 0.48);
    drawFieldLine('Fecha de Nacimiento (DD/MM/AAAA):', margin + contentWidth * 0.52, contentWidth * 0.48);
    y += 14;
    drawFieldLine('Teléfono / WhatsApp:', margin, contentWidth * 0.48);
    drawFieldLine('Correo Electrónico:', margin + contentWidth * 0.52, contentWidth * 0.48);
    y += 14;
    drawFieldLine('Dirección de Habitación:', margin, contentWidth);
    y += 16;

    drawSectionTitle('2. PROGRAMA ACADÉMICO Y MODALIDAD');
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const programs = [
      '[  ] Estudios Bíblicos Fundamentales',
      '[  ] Bachiller en Teología',
      '[  ] Licenciatura en Teología Ministerial',
      '[  ] Diplomado en Misiones',
      '[  ] Diplomado Teología Bíblica y Gestión Ministerial'
    ];
    programs.forEach((item, idx) => {
      const colX = idx % 2 === 0 ? margin : margin + contentWidth * 0.52;
      doc.text(item, colX, y);
      if (idx % 2 === 1 || idx === programs.length - 1) y += 7.5;
    });
    y += 3;
    drawFieldLine('Nivel / Año a Cursar:', margin, contentWidth * 0.48);
    drawFieldLine('Turno (Sábados / Nocturno / Semipresencial):', margin + contentWidth * 0.52, contentWidth * 0.48);
    y += 16;

    drawSectionTitle('3. DATOS CONGREGACIONALES');
    drawFieldLine('Iglesia o Congregación a la que Asiste:', margin, contentWidth * 0.56);
    drawFieldLine('Nombre del Pastor:', margin + contentWidth * 0.6, contentWidth * 0.4);
    y += 14;
    drawFieldLine('Ministerio o Área de Servicio Actual:', margin, contentWidth);
    y += 24;

    /* Firmas y fecha */
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.45);
    doc.line(margin, y, margin + 62, y);
    doc.line(pageWidth - margin - 62, y, pageWidth - margin, y);

    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('Firma del Estudiante', margin + 31, y + 5, { align: 'center' });
    doc.text('Control de Estudios KABOD', pageWidth - margin - 31, y + 5, { align: 'center' });

    y += 16;
    drawFieldLine('Fecha de Solicitud (Día / Mes / Año):', margin, contentWidth * 0.48);
    drawFieldLine('Observaciones de Secretaría:', margin + contentWidth * 0.52, contentWidth * 0.48);

    doc.save('planilla_inscripcion_kabod.pdf');
  };

  const generatePensumPdf = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
    const margin = 20;

    drawKabodPdfHeader(doc, 'PENSUM ACADÉMICO OFICIAL 2026');

    let y = 56;
    const levels = [
      {
        title: 'PRIMER NIVEL — FUNDAMENTOS BÍBLICOS',
        items: [
          '1. Panorama del Antiguo Testamento (3 UC)',
          '2. Panorama del Nuevo Testamento (3 UC)',
          '3. Hermenéutica Bíblica I (3 UC)',
          '4. Doctrinas Fundamentales (3 UC)'
        ]
      },
      {
        title: 'SEGUNDO NIVEL — FORMACIÓN TEOLÓGICA',
        items: [
          '1. Teología Sistemática I y II (4 UC)',
          '2. Historia de la Iglesia Cristiana (3 UC)',
          '3. Homilética y Predicación Expositiva (3 UC)',
          '4. Ética y Carácter Ministerial (2 UC)'
        ]
      },
      {
        title: 'TERCER NIVEL — MINISTERIO Y LIDERAZGO',
        items: [
          '1. Exégesis Bíblica Aplicada (4 UC)',
          '2. Consejería Pastoral y Familiar (3 UC)',
          '3. Misionología y Evangelismo Contemporáneo (3 UC)',
          '4. Seminario de Grado Ministerial (4 UC)'
        ]
      }
    ];

    levels.forEach((level) => {
      doc.setTextColor(18, 67, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(level.title, margin, y);
      y += 7;
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.5);
      level.items.forEach((line) => {
        doc.text(line, margin + 4, y);
        y += 6.5;
      });
      y += 6;
    });

    doc.save('pensum_academico_kabod.pdf');
  };

  const generateControlNotasPdf = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 18;

    drawKabodPdfHeader(doc, 'CONTROL DE NOTAS Y EVALUACIÓN ACADÉMICA');

    let y = 56;
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text('Planilla oficial de seguimiento académico — Escala de calificación: 01 a 20 puntos (Aprobatoria: 14 pts).', margin, y);
    y += 10;

    const cols = [24, 72, 22, 28, 34];
    const headers = ['Código', 'Asignatura', 'UC', 'Nota Final', 'Observación'];
    let x = margin;

    doc.setFillColor(18, 67, 138);
    doc.rect(margin, y, pageWidth - margin * 2, 9, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    headers.forEach((h, i) => {
      doc.text(h, x + 2, y + 6);
      x += cols[i];
    });
    y += 9;

    doc.setDrawColor(203, 213, 225);
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    for (let row = 0; row < 10; row++) {
      x = margin;
      cols.forEach((w) => {
        doc.rect(x, y, w, 9);
        x += w;
      });
      y += 9;
    }

    doc.save('control_de_notas_kabod.pdf');
  };

  const downloadDocuments = {
    planilla: {
      label: 'Planilla Inscripción (PDF)',
      generatePdf: generatePlanillaInscripcionPdf,
      fallbackName: 'planilla_inscripcion_kabod.txt',
      fallbackText: 'INSTITUTO BÍBLICO KABOD — PLANILLA DE INSCRIPCIÓN OFICIAL'
    },
    pensum: {
      label: 'Pensum Académico (PDF)',
      generatePdf: generatePensumPdf,
      fallbackName: 'pensum_academico_kabod.txt',
      fallbackText: 'INSTITUTO BÍBLICO KABOD — PENSUM ACADÉMICO OFICIAL 2026'
    },
    'control-notas': {
      label: 'Control de Notas (PDF)',
      generatePdf: generateControlNotasPdf,
      fallbackName: 'control_de_notas_kabod.txt',
      fallbackText: 'INSTITUTO BÍBLICO KABOD — CONTROL DE NOTAS'
    }
  };

  const triggerDownload = (docKey) => {
    const doc = downloadDocuments[docKey];
    if (!doc) return;

    if (window.jspdf && typeof window.jspdf.jsPDF === 'function') {
      doc.generatePdf();
    } else {
      const blob = new Blob([doc.fallbackText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = doc.fallbackName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    closeDescargas();
    showToast(`Descarga iniciada: ${doc.label}`);
  };

  document.querySelectorAll('[data-download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerDownload(btn.getAttribute('data-download'));
    });
  });

  /* ------------------------------------------------------------------------
     5. Base de Datos Local de Estudiantes (Consultar Notas)
     ------------------------------------------------------------------------ */
  const studentRecords = {
    'V-18452310': {
      name: 'Daniel Alejandro Morales',
      program: 'Licenciatura en Teología Ministerial · 2.º Año',
      period: '2026-I',
      courses: [
        { code: 'TEO-201', subject: 'Teología Sistemática I', credits: 4, grade: 19 },
        { code: 'HER-202', subject: 'Hermenéutica Bíblica II', credits: 3, grade: 18 },
        { code: 'HOM-204', subject: 'Homilética Expositiva', credits: 3, grade: 20 },
        { code: 'HIS-205', subject: 'Historia de la Iglesia', credits: 3, grade: 17 }
      ]
    },
    'V-21904512': {
      name: 'María Fernanda Castillo',
      program: 'Diplomado en Estudios Bíblicos · 1.º Año',
      period: '2026-I',
      courses: [
        { code: 'BIB-101', subject: 'Panorama del Antiguo Testamento', credits: 3, grade: 19 },
        { code: 'BIB-102', subject: 'Panorama del Nuevo Testamento', credits: 3, grade: 19 },
        { code: 'DOC-103', subject: 'Doctrinas Fundamentales', credits: 3, grade: 18 },
        { code: 'ETI-104', subject: 'Ética Ministerial', credits: 2, grade: 20 }
      ]
    },
    'KABOD-2026-01': {
      name: 'Josué David Herrera',
      program: 'Bachiller en Teología · 3.º Año',
      period: '2026-I',
      courses: [
        { code: 'EXE-301', subject: 'Exégesis del Nuevo Testamento', credits: 4, grade: 18 },
        { code: 'CON-302', subject: 'Consejería Pastoral y Familiar', credits: 3, grade: 19 },
        { code: 'MIS-303', subject: 'Misionología Contemporánea', credits: 3, grade: 17 },
        { code: 'SEM-304', subject: 'Seminario de Grado', credits: 4, grade: 19 }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     6. Modal Unificado (Servicios Digitales + Enlaces Institucionales)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('kabodModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalIcon = document.getElementById('modalIcon');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const renderGradesHtml = (idKey) => {
    const normalized = idKey.trim().toUpperCase();
    const record = studentRecords[normalized];

    if (!record) {
      return `
        <div class="form-feedback form-feedback--error">
          No se encontró registro académico para <strong>${normalized || 'el documento ingresado'}</strong>.
          Verifica el formato o prueba con uno de los códigos de ejemplo.
        </div>
      `;
    }

    const avg = (
      record.courses.reduce((sum, item) => sum + item.grade, 0) / record.courses.length
    ).toFixed(2);

    const rows = record.courses
      .map(
        (course) => `
          <tr>
            <td><strong>${course.code}</strong></td>
            <td>${course.subject}</td>
            <td class="num">${course.credits}</td>
            <td class="num">${course.grade} / 20</td>
          </tr>
        `
      )
      .join('');

    return `
      <div class="grades-card">
        <div class="grades-student">
          <div>
            <strong>${record.name}</strong><br />
            <span>${record.program}</span>
          </div>
          <div>
            <strong>Período ${record.period}</strong><br />
            <span>Promedio: <strong>${avg} pts</strong></span>
          </div>
        </div>
        <table class="grades-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Asignatura</th>
              <th class="num">UC</th>
              <th class="num">Nota</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  };

  const modalDefinitions = {
    inscripciones: {
      title: 'Preinscripción en Línea',
      icon: 'fa-solid fa-user-plus',
      render: () => `
        <p class="modal-lead">Completa tus datos para formalizar tu solicitud de ingreso al próximo período académico del Instituto Bíblico KABOD.</p>
        <form class="modal-form" id="inscripcionForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="insNombre">Nombre y Apellido</label>
              <input id="insNombre" type="text" required placeholder="Ej. Ana Sofía Gómez" />
            </div>
            <div class="form-field">
              <label for="insCedula">Cédula / Documento</label>
              <input id="insCedula" type="text" required placeholder="Ej. V-20456789" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="insCorreo">Correo Electrónico</label>
              <input id="insCorreo" type="email" required placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-field">
              <label for="insTelefono">Teléfono de Contacto</label>
              <input id="insTelefono" type="tel" required placeholder="+58 414-0000000" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="insPrograma">Programa Teológico</label>
              <select id="insPrograma" required>
                <option value="">Selecciona una opción</option>
                <option value="Diplomado en Estudios Bíblicos">Diplomado en Estudios Bíblicos</option>
                <option value="Bachiller en Teología">Bachiller en Teología</option>
                <option value="Licenciatura en Teología Ministerial">Licenciatura en Teología Ministerial</option>
              </select>
            </div>
            <div class="form-field">
              <label for="insTurno">Modalidad / Turno</label>
              <select id="insTurno" required>
                <option value="Presencial · Sábados">Presencial · Sábados</option>
                <option value="Presencial · Nocturno">Presencial · Nocturno</option>
                <option value="Semipresencial">Semipresencial</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
            <span>Enviar Preinscripción</span>
          </button>
          <div id="inscripcionResult"></div>
        </form>
      `,
      bind: () => {
        const form = document.getElementById('inscripcionForm');
        const result = document.getElementById('inscripcionResult');
        if (!form || !result) return;
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const nombre = document.getElementById('insNombre').value.trim();
          const programa = document.getElementById('insPrograma').value;
          const folio = `KABOD-INS-${Math.floor(100000 + Math.random() * 900000)}`;
          result.innerHTML = `
            <div class="form-feedback form-feedback--success">
              <strong>¡Preinscripción registrada con éxito!</strong><br />
              Estudiante: <strong>${nombre}</strong> · Programa: <strong>${programa}</strong>.<br />
              Código de registro: <strong>${folio}</strong>. Control de Estudios se comunicará contigo.
            </div>
          `;
          form.reset();
          showToast('Preinscripción enviada correctamente');
        });
      }
    },

    'consultar-notas': {
      title: 'Consulta de Notas Académicas',
      icon: 'fa-solid fa-clipboard-list',
      render: () => `
        <p class="modal-lead">Ingresa tu Cédula o Código de Matrícula KABOD para visualizar tu récord académico vigente.</p>
        <div class="sample-ids">
          <span>Registros de prueba:</span>
          <button type="button" class="sample-id-btn" data-sample="V-18452310">V-18452310</button>
          <button type="button" class="sample-id-btn" data-sample="V-21904512">V-21904512</button>
          <button type="button" class="sample-id-btn" data-sample="KABOD-2026-01">KABOD-2026-01</button>
        </div>
        <form class="modal-form" id="notasForm">
          <div class="form-field">
            <label for="notasIdInput">Cédula o Matrícula</label>
            <input id="notasIdInput" type="text" required placeholder="Ej. V-18452310" />
          </div>
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <span>Consultar Calificaciones</span>
          </button>
        </form>
        <div id="notasResult"></div>
      `,
      bind: () => {
        const form = document.getElementById('notasForm');
        const input = document.getElementById('notasIdInput');
        const result = document.getElementById('notasResult');
        if (!form || !input || !result) return;

        document.querySelectorAll('[data-sample]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const code = btn.getAttribute('data-sample');
            input.value = code;
            result.innerHTML = renderGradesHtml(code);
          });
        });

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          result.innerHTML = renderGradesHtml(input.value);
        });
      }
    },

    constancias: {
      title: 'Solicitud de Constancias',
      icon: 'fa-solid fa-file-signature',
      render: () => `
        <p class="modal-lead">Solicita tus documentos académicos oficiales con emisión validada por Secretaría General.</p>
        <form class="modal-form" id="constanciaForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="conNombre">Nombre Completo</label>
              <input id="conNombre" type="text" required placeholder="Ej. Carlos Eduardo Rivas" />
            </div>
            <div class="form-field">
              <label for="conCedula">Cédula de Identidad</label>
              <input id="conCedula" type="text" required placeholder="Ej. V-19340112" />
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="conTipo">Tipo de Documento</label>
              <select id="conTipo" required>
                <option value="Constancia de Estudios Regular">Constancia de Estudios Regular</option>
                <option value="Constancia de Calificaciones Certificadas">Constancia de Calificaciones Certificadas</option>
                <option value="Carta de Culminación Académica">Carta de Culminación Académica</option>
              </select>
            </div>
            <div class="form-field">
              <label for="conCorreo">Correo de Entrega</label>
              <input id="conCorreo" type="email" required placeholder="estudiante@ejemplo.com" />
            </div>
          </div>
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-check-double" aria-hidden="true"></i>
            <span>Generar Solicitud</span>
          </button>
          <div id="constanciaResult"></div>
        </form>
      `,
      bind: () => {
        const form = document.getElementById('constanciaForm');
        const result = document.getElementById('constanciaResult');
        if (!form || !result) return;
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const tipo = document.getElementById('conTipo').value;
          const correo = document.getElementById('conCorreo').value.trim();
          const ticket = `CON-${Math.floor(10000 + Math.random() * 90000)}`;
          result.innerHTML = `
            <div class="form-feedback form-feedback--success">
              <strong>Solicitud procesada (${ticket})</strong><br />
              Tu <strong>${tipo}</strong> estará lista en 48 horas hábiles y será notificada a <strong>${correo}</strong>.
            </div>
          `;
          form.reset();
          showToast('Solicitud de constancia registrada');
        });
      }
    },

    'quienes-somos': {
      title: 'Quiénes Somos',
      icon: 'fa-solid fa-landmark',
      render: () => `
        <p class="modal-lead">El Instituto Bíblico KABOD forma hombres y mujeres con sólida preparación bíblica, académica y ministerial.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>Misión Institucional</strong>
            <span>Capacitar obreros aprobados con rigor teológico, vida devocional íntegra y vocación de servicio para la iglesia y la sociedad.</span>
          </li>
          <li class="info-item">
            <strong>Visión</strong>
            <span>Consolidarnos como una casa de estudios bíblicos referente en excelencia académica y formación ministerial integral.</span>
          </li>
          <li class="info-item">
            <strong>Valores KABOD</strong>
            <span>Fidelidad a las Escrituras · Excelencia Académica · Integridad Cristiana · Servicio Pastoral.</span>
          </li>
        </ul>
      `
    },

    directiva: {
      title: 'Directiva Académica',
      icon: 'fa-solid fa-users',
      render: () => `
        <p class="modal-lead">Autoridades que dirigen la gestión pastoral, docente y administrativa de nuestra Sede Principal.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>Rectorado General</strong>
            <span>Dirección espiritual, visión académica y relaciones interinstitucionales.</span>
          </li>
          <li class="info-item">
            <strong>Decanato Académico</strong>
            <span>Supervisión curricular, diseño de cátedras y acompañamiento al cuerpo docente.</span>
          </li>
          <li class="info-item">
            <strong>Control de Estudios y Secretaría</strong>
            <span>Gestión de matrículas, expedientes académicos, actas de notas y certificaciones.</span>
          </li>
        </ul>
      `
    },

    organigrama: {
      title: 'Organigrama Institucional',
      icon: 'fa-solid fa-sitemap',
      render: () => `
        <p class="modal-lead">Estructura organizativa para garantizar atención ágil y orden académico.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>1. Consejo Superior y Rectorado</strong>
            <span>Gobierno institucional y lineamientos doctrinales.</span>
          </li>
          <li class="info-item">
            <strong>2. Dirección Académica y Coordinación Docente</strong>
            <span>Facultades de Biblia, Teología Sistemática y Ministerio Práctico.</span>
          </li>
          <li class="info-item">
            <strong>3. Secretaría General y Servicios Digitales</strong>
            <span>Inscripciones, constancias, archivo estudiantil y bienestar universitario.</span>
          </li>
        </ul>
      `
    },

    pensum: {
      title: 'Pensum de Estudios',
      icon: 'fa-solid fa-book-bible',
      render: () => `
        <p class="modal-lead">Plan curricular estructurado en tres niveles progresivos de formación teológica.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>Nivel I · Fundamentos Bíblicos</strong>
            <span>Panorama del Antiguo y Nuevo Testamento, Hermenéutica I y Doctrinas Fundamentales.</span>
          </li>
          <li class="info-item">
            <strong>Nivel II · Formación Teológica</strong>
            <span>Teología Sistemática I y II, Historia de la Iglesia, Homilética y Ética Ministerial.</span>
          </li>
          <li class="info-item">
            <strong>Nivel III · Ministerio y Liderazgo</strong>
            <span>Exégesis Aplicada, Consejería Pastoral, Misionología y Seminario de Grado.</span>
          </li>
        </ul>
        <button type="button" class="btn-submit" id="modalDownloadPensum" style="width:100%; margin-top:1rem;">
          <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
          <span>Descargar Pensum Completo</span>
        </button>
      `,
      bind: () => {
        const btn = document.getElementById('modalDownloadPensum');
        if (btn) btn.addEventListener('click', () => triggerDownload('pensum'));
      }
    },

    graduaciones: {
      title: 'Graduaciones KABOD',
      icon: 'fa-solid fa-graduation-cap',
      render: () => `
        <p class="modal-lead">Información oficial sobre requisitos de egreso y ceremonias solemnes de grado.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>Requisitos Académicos</strong>
            <span>Aprobar el 100% de las unidades de crédito del pensum vigente con promedio mínimo de 14 puntos y solvencia administrativa.</span>
          </li>
          <li class="info-item">
            <strong>Práctica Ministerial y Seminario</strong>
            <span>Presentación y defensa del trabajo especial de investigación teológica o proyecto ministerial.</span>
          </li>
          <li class="info-item">
            <strong>Acto de Colación 2026</strong>
            <span>Programado para la primera semana de diciembre en el Auditorio Principal de la Sede.</span>
          </li>
        </ul>
      `
    },

    buzon: {
      title: 'Buzón de Peticiones y Sugerencias',
      icon: 'fa-solid fa-envelope-open-text',
      render: () => `
        <p class="modal-lead">Comparte con nosotros tus inquietudes académicas, sugerencias o motivos de oración.</p>
        <form class="modal-form" id="buzonForm">
          <div class="form-field">
            <label for="buzonNombre">Nombre (Opcional)</label>
            <input id="buzonNombre" type="text" placeholder="Tu nombre o Anónimo" />
          </div>
          <div class="form-field">
            <label for="buzonAsunto">Categoría</label>
            <select id="buzonAsunto" required>
              <option value="Consulta Académica">Consulta Académica</option>
              <option value="Sugerencia de Mejora">Sugerencia de Mejora</option>
              <option value="Petición de Oración">Petición de Oración</option>
            </select>
          </div>
          <div class="form-field">
            <label for="buzonMensaje">Mensaje</label>
            <textarea id="buzonMensaje" required placeholder="Escribe aquí tu mensaje..."></textarea>
          </div>
          <button type="submit" class="btn-submit">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
            <span>Enviar al Buzón</span>
          </button>
          <div id="buzonResult"></div>
        </form>
      `,
      bind: () => {
        const form = document.getElementById('buzonForm');
        const result = document.getElementById('buzonResult');
        if (!form || !result) return;
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          result.innerHTML = `
            <div class="form-feedback form-feedback--success">
              <strong>¡Mensaje recibido!</strong> Gracias por comunicarte con el Instituto Bíblico KABOD.
            </div>
          `;
          form.reset();
          showToast('Mensaje enviado al Buzón KABOD');
        });
      }
    },

    contactos: {
      title: 'Contactos Sede Principal',
      icon: 'fa-solid fa-address-book',
      render: () => `
        <p class="modal-lead">Canales directos de atención estudiantil y Secretaría General.</p>
        <ul class="info-list">
          <li class="info-item">
            <strong>Horario de Atención</strong>
            <span>Lunes a Viernes de 8:00 a. m. a 5:00 p. m. · Sábados de 8:00 a. m. a 1:00 p. m.</span>
          </li>
          <li class="info-item">
            <strong>Correo Institucional</strong>
            <span>secretaria@institutokabod.edu · admisiones@institutokabod.edu</span>
          </li>
          <li class="info-item">
            <strong>Atención Telefónica y Campus</strong>
            <span>Instituto Bíblico KABOD · Secretaría Académica y Control de Estudios.</span>
          </li>
        </ul>
      `
    }
  };

  const openModal = (key) => {
    const config = modalDefinitions[key];
    if (!config || !modalBackdrop || !modalTitle || !modalIcon || !modalBody) return;

    closeMobileMenu();
    closeDescargas();

    modalTitle.textContent = config.title;
    modalIcon.innerHTML = `<i class="${config.icon}" aria-hidden="true"></i>`;
    modalBody.innerHTML = config.render();

    if (typeof config.bind === 'function') {
      config.bind();
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalClose) modalClose.focus();
  };

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(trigger.getAttribute('data-modal'));
    });
  });

  // Cerrar menú móvil si se hace clic en GALERÍA (ancla)
  document.querySelectorAll('.mobile-nav-link:not([data-modal])').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     7. Lightbox de Galería 2x2 ("Nuestra Sede")
     ------------------------------------------------------------------------ */
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentSlideIndex = 0;

  const updateLightboxSlide = (index) => {
    if (!galleryCards.length || !lightboxImg || !lightboxTitle || !lightboxDesc) return;
    currentSlideIndex = (index + galleryCards.length) % galleryCards.length;
    const card = galleryCards[currentSlideIndex];
    const src = card.getAttribute('data-src') || '';
    const title = card.getAttribute('data-title') || '';
    const caption = card.getAttribute('data-caption') || '';

    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = caption;
  };

  const openLightbox = (index) => {
    if (!lightboxModal) return;
    updateLightboxSlide(index);
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryCards.forEach((card, idx) => {
    card.addEventListener('click', () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => updateLightboxSlide(currentSlideIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => updateLightboxSlide(currentSlideIndex + 1));

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (event) => {
      if (event.target === lightboxModal) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     8. Atajos de Teclado Globales (Escape / Flechas en Lightbox)
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDescargas();
      closeMobileMenu();
      if (modalBackdrop && modalBackdrop.classList.contains('is-open')) closeModal();
      if (lightboxModal && lightboxModal.classList.contains('is-open')) closeLightbox();
    }

    if (lightboxModal && lightboxModal.classList.contains('is-open')) {
      if (event.key === 'ArrowLeft') updateLightboxSlide(currentSlideIndex - 1);
      if (event.key === 'ArrowRight') updateLightboxSlide(currentSlideIndex + 1);
    }
  });
});
