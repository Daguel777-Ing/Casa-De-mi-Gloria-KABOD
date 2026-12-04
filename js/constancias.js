/* ==========================================================================
   Solicitud de Constancias — Instituto Bíblico KABOD (JS Vanilla ES6)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const MONTHS = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  /* Base de datos de prueba */
  const studentDatabase = {
    '14120300': {
      nombre: 'REICI GONZÁLEZ DE TOVAR',
      cedula: 'V-14.120.300',
      constancia: 'N° IBK-CE-042/26',
      nucleo: 'Sede Central',
      ingreso: { day: 15, month: 'Enero', year: 2025 }
    },
    '18452310': {
      nombre: 'DANIEL ALEJANDRO MORALES',
      cedula: 'V-18.452.310',
      constancia: 'N° IBK-CE-019/26',
      nucleo: 'Sede Central',
      ingreso: { day: 12, month: 'Enero', year: 2025 }
    },
    '21904512': {
      nombre: 'MARÍA FERNANDA CASTILLO',
      cedula: 'V-21.904.512',
      constancia: 'N° IBK-CE-028/26',
      nucleo: 'Sede Central',
      ingreso: { day: 5, month: 'Mayo', year: 2025 }
    }
  };

  /* Referencias DOM */
  const noticeModal = document.getElementById('noticeModal');
  const acceptNoticeBtn = document.getElementById('acceptNoticeBtn');
  const cedulaModal = document.getElementById('cedulaModal');
  const cedulaVerifyForm = document.getElementById('cedulaVerifyForm');
  const cedulaPromptInput = document.getElementById('cedulaPromptInput');
  const cedulaError = document.getElementById('cedulaError');
  const modalExitBtn = document.getElementById('modalExitBtn');

  const constanciaForm = document.getElementById('constanciaForm');
  const studentNameInput = document.getElementById('studentName');
  const studentCedulaInput = document.getElementById('studentCedula');
  const constanciaNumberInput = document.getElementById('constanciaNumber');
  const campusLocationInput = document.getElementById('campusLocation');
  const emisionDayInput = document.getElementById('emisionDay');
  const emisionMonthSelect = document.getElementById('emisionMonth');
  const emisionYearInput = document.getElementById('emisionYear');
  const ingresoDayInput = document.getElementById('ingresoDay');
  const ingresoMonthSelect = document.getElementById('ingresoMonth');
  const ingresoYearInput = document.getElementById('ingresoYear');
  const formFeedback = document.getElementById('formFeedback');
  const formExitBtn = document.getElementById('formExitBtn');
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
    }, 3600);
  };

  const exitPortal = () => {
    window.close();
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 150);
  };

  /* Activar blur de fondo mientras los modales iniciales están abiertos */
  document.body.classList.add('modal-active');
  if (acceptNoticeBtn) acceptNoticeBtn.focus();

  /* ------------------------------------------------------------------------
     1. Secuencia de Modales: Aviso Importante -> Cédula
     ------------------------------------------------------------------------ */
  if (acceptNoticeBtn && noticeModal && cedulaModal) {
    acceptNoticeBtn.addEventListener('click', () => {
      noticeModal.classList.remove('is-open');
      noticeModal.setAttribute('aria-hidden', 'true');

      cedulaModal.classList.add('is-open');
      cedulaModal.setAttribute('aria-hidden', 'false');
      if (cedulaPromptInput) {
        setTimeout(() => cedulaPromptInput.focus(), 80);
      }
    });
  }

  /* Formateo automático de cédula con puntos si el usuario ingresa dígitos */
  const formatCedula = (rawValue) => {
    const clean = rawValue.trim().toUpperCase();
    const prefixMatch = clean.match(/^([VE])[- ]?/);
    const prefix = prefixMatch ? prefixMatch[1] : 'V';
    const digits = clean.replace(/\D/g, '');
    if (!digits) return clean;
    const withDots = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${prefix}-${withDots}`;
  };

  const fillDefaultEmissionDate = () => {
    const today = new Date();
    emisionDayInput.value = String(today.getDate());
    emisionMonthSelect.value = MONTHS[today.getMonth()];
    emisionYearInput.value = String(today.getFullYear());
  };

  const populateStudentForm = (rawInput) => {
    const digitsOnly = rawInput.replace(/\D/g, '');
    const record = studentDatabase[digitsOnly];

    fillDefaultEmissionDate();

    if (record) {
      studentNameInput.value = record.nombre;
      studentCedulaInput.value = record.cedula;
      constanciaNumberInput.value = record.constancia;
      campusLocationInput.value = record.nucleo;
      ingresoDayInput.value = String(record.ingreso.day);
      ingresoMonthSelect.value = record.ingreso.month;
      ingresoYearInput.value = String(record.ingreso.year);
      showToast(`Estudiante verificado: ${record.nombre}`);
    } else {
      const formattedId = formatCedula(rawInput);
      const seq = String(Math.floor(100 + Math.random() * 899));
      studentNameInput.value = '';
      studentCedulaInput.value = formattedId;
      constanciaNumberInput.value = `N° IBK-CE-${seq}/26`;
      campusLocationInput.value = 'Sede Central';
      ingresoDayInput.value = '15';
      ingresoMonthSelect.value = 'Enero';
      ingresoYearInput.value = '2026';
      showToast('Cédula verificada. Completa el nombre del estudiante.');
    }
  };

  if (cedulaVerifyForm && cedulaPromptInput) {
    cedulaVerifyForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = cedulaPromptInput.value.trim();
      const digits = value.replace(/\D/g, '');

      if (digits.length < 5) {
        if (cedulaError) {
          cedulaError.textContent = 'Ingresa un número de cédula válido (mínimo 5 dígitos).';
        }
        cedulaPromptInput.focus();
        return;
      }

      if (cedulaError) cedulaError.textContent = '';

      populateStudentForm(value);

      if (cedulaModal) {
        cedulaModal.classList.remove('is-open');
        cedulaModal.setAttribute('aria-hidden', 'true');
      }
      document.body.classList.remove('modal-active');

      if (!studentNameInput.value) {
        studentNameInput.focus();
      } else {
        constanciaNumberInput.focus();
      }
    });
  }

  if (modalExitBtn) modalExitBtn.addEventListener('click', exitPortal);
  if (formExitBtn) formExitBtn.addEventListener('click', exitPortal);

  /* ------------------------------------------------------------------------
     2. Generación Real de Constancia PDF con jsPDF
     ------------------------------------------------------------------------ */
  const showFormFeedback = (type, message) => {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback ${type === 'error' ? 'is-error' : 'is-success'}`;
    formFeedback.textContent = message;
  };

  if (constanciaForm) {
    constanciaForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombre = studentNameInput.value.trim();
      const cedula = studentCedulaInput.value.trim();
      const numero = constanciaNumberInput.value.trim();
      const nucleo = campusLocationInput.value.trim();
      const eDia = emisionDayInput.value.trim();
      const eMes = emisionMonthSelect.value;
      const eAnio = emisionYearInput.value.trim();
      const iDia = ingresoDayInput.value.trim();
      const iMes = ingresoMonthSelect.value;
      const iAnio = ingresoYearInput.value.trim();

      if (!nombre || !cedula || !numero || !nucleo || !eDia || !eMes || !eAnio || !iDia || !iMes || !iAnio) {
        showFormFeedback('error', 'Por favor completa todos los campos y fechas antes de generar el PDF.');
        return;
      }

      if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
        showFormFeedback('error', 'No se pudo cargar la librería jsPDF. Verifica tu conexión a internet e intenta nuevamente.');
        return;
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 22;

      /* Marco institucional */
      doc.setDrawColor(18, 67, 138);
      doc.setLineWidth(1.2);
      doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.6);
      doc.rect(15, 15, pageWidth - 30, pageHeight - 30);

      /* Cabecera azul */
      doc.setFillColor(18, 67, 138);
      doc.rect(15, 15, pageWidth - 30, 34, 'F');

      doc.setFillColor(212, 175, 55);
      doc.rect(15, 49, pageWidth - 30, 1.5, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('INSTITUTO BÍBLICO KABOD', pageWidth / 2, 29, { align: 'center' });

      doc.setTextColor(243, 217, 126);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text('BIBLE SCHOOL  |  EXCELENCIA ACADÉMICA', pageWidth / 2, 37, { align: 'center' });

      doc.setTextColor(226, 232, 240);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(`Núcleo: ${nucleo}   ·   Control de Estudios y Secretaría General`, pageWidth / 2, 44, { align: 'center' });

      /* Título del documento */
      doc.setTextColor(18, 67, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('CONSTANCIA DE ESTUDIOS', pageWidth / 2, 68, { align: 'center' });

      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.7);
      doc.line(pageWidth / 2 - 42, 71.5, pageWidth / 2 + 42, 71.5);

      /* Número de constancia */
      doc.setTextColor(71, 85, 105);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text(`Constancia ${numero}`, pageWidth - margin, 83, { align: 'right' });

      /* Cuerpo formal */
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);

      const paragraph1 =
        `Quien suscribe, la Dirección Académica y Secretaría General del Instituto Bíblico KABOD, ` +
        `hace constar por medio de la presente que el/la estudiante:`;

      const wrappedP1 = doc.splitTextToSize(paragraph1, pageWidth - margin * 2);
      doc.text(wrappedP1, margin, 98, { lineHeightFactor: 1.55 });

      /* Recuadro destacado con nombre y cédula */
      doc.setFillColor(244, 247, 252);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.4);
      doc.roundedRect(margin, 118, pageWidth - margin * 2, 24, 3, 3, 'FD');

      doc.setTextColor(18, 67, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(nombre.toUpperCase(), pageWidth / 2, 128, { align: 'center' });

      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`Portador(a) de la Cédula de Identidad: ${cedula}`, pageWidth / 2, 136.5, { align: 'center' });

      /* Continuación del texto */
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);

      const paragraph2 =
        `Cursa estudios regulares en nuestra institución desde el ${iDia} de ${iMes} de ${iAnio}, ` +
        `adscrito(a) al núcleo "${nucleo}", manteniendo un desempeño académico satisfactorio y ` +
        `cumpliendo con los estatutos y reglamentos vigentes de nuestra casa de estudios.`;

      const wrappedP2 = doc.splitTextToSize(paragraph2, pageWidth - margin * 2);
      doc.text(wrappedP2, margin, 155, { lineHeightFactor: 1.55 });

      const paragraph3 =
        `Constancia que se expide a solicitud de la parte interesada en ${nucleo}, ` +
        `a los ${eDia} días del mes de ${eMes} de ${eAnio}.`;

      const wrappedP3 = doc.splitTextToSize(paragraph3, pageWidth - margin * 2);
      doc.text(wrappedP3, margin, 189, { lineHeightFactor: 1.55 });

      /* Bloque de firma */
      const sigY = 232;
      doc.setDrawColor(18, 67, 138);
      doc.setLineWidth(0.6);
      doc.line(pageWidth / 2 - 45, sigY, pageWidth / 2 + 45, sigY);

      doc.setTextColor(18, 67, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('Dirección Académica y Secretaría General', pageWidth / 2, sigY + 6, { align: 'center' });

      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text('Instituto Bíblico KABOD · Documento Emitido Digitalmente', pageWidth / 2, sigY + 12, { align: 'center' });

      /* Descarga del archivo */
      const safeName = nombre
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/^-|-$/g, '');
      doc.save(`Constancia-KABOD-${safeName || 'estudiante'}.pdf`);

      showFormFeedback('success', `Constancia PDF generada y descargada correctamente (${numero}).`);
      showToast('Constancia PDF descargada');
    });
  }
});
