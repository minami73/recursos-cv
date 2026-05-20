const GRUPOS = {
  '1roA': { label: '1° A', short: '1A', color: '#b71c1c' },
  '1roB': { label: '1° B', short: '1B', color: '#e53935' },
  '2doA': { label: '2° A', short: '2A', color: '#0d47a1' },
  '2doB': { label: '2° B', short: '2B', color: '#1976d2' },
  '3roA': { label: '3° A', short: '3A', color: '#880e4f' },
  '3roB': { label: '3° B', short: '3B', color: '#283593' },
};

const EXAMENES = {
  '2026-05-25': {
    '1roA': [
      { materia: 'Matemáticas', docente: 'Miss Erika', eval: 'Examen' },
      { materia: 'F.C.E', docente: 'Miss Magaly', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Matemáticas', docente: 'Miss Erika', eval: 'Examen' },
      { materia: 'F.C.E', docente: 'Prof. Gerardo', eval: 'Rúbrica - Examen' },
    ],
    '2doA': [
      { materia: 'Historia - Tecnología', docente: 'Miss Magaly / Prof. Aldo', eval: 'Examen escrito' },
    ],
    '2doB': [
      { materia: 'F. C. y É.', docente: 'Prof. Gerardo', eval: 'Exposición "Servidores públicos"' },
    ],
    '3roA': [
      { materia: 'Matemáticas', docente: 'Miss Erika', eval: 'Examen' },
      { materia: 'E. Física', docente: 'Prof. Luis', eval: 'Examen Físico' },
    ],
    '3roB': [
      { materia: 'Química', docente: 'Prof. Felipe', eval: 'Examen' },
      { materia: 'Educ. Física', docente: 'Prof. Fernando', eval: 'Ejercicios físicos' },
    ],
  },
  '2026-05-26': {
    '1roA': [
      { materia: 'Historia', docente: 'Miss Magaly', eval: 'Examen' },
      { materia: 'E. Física', docente: 'Prof. Luis F', eval: 'Examen Físico' },
    ],
    '1roB': [
      { materia: 'Español', docente: 'Miss Vero', eval: 'Examen' },
      { materia: 'Educ. Física', docente: 'Prof. Fernando', eval: 'Ejercicios físicos' },
    ],
    '2doA': [
      { materia: 'Lengua Materna', docente: 'Mtra. Lleimi', eval: 'Trabajo "Infografía" / Exposición' },
    ],
    '2doB': [
      { materia: 'Lengua Materna', docente: 'Mtra. Lleimi', eval: 'Exposición "Infografía Tema libre"' },
    ],
    '3roA': [
      { materia: 'Inglés', docente: 'Miss Luz / Miss Sofi', eval: 'Examen / Word Café' },
      { materia: 'Ajedrez', docente: 'Prof. Armando', eval: 'Examen' },
    ],
    '3roB': [
      { materia: 'Programación', docente: 'Prof. Josué', eval: 'Lista de cotejo' },
      { materia: 'Inglés', docente: 'Miss Luz / Miss Sofí', eval: 'Rúbrica - Examen' },
    ],
  },
  '2026-05-27': {
    '1roA': [
      { materia: 'Biología', docente: 'Miss Norma', eval: 'Examen' },
      { materia: 'Danza', docente: 'Miss Gaby', eval: 'Rúb. Folklore' },
    ],
    '1roB': [
      { materia: 'Geografía', docente: 'Prof. Daniel', eval: 'Examen' },
      { materia: 'Danza', docente: 'Prof. Edivaldo', eval: 'Examen Práctico' },
    ],
    '2doA': [
      { materia: 'Inglés - Danza', docente: 'Miss Wendy / Miss Gabi', eval: 'Examen / Baile' },
    ],
    '2doB': [
      { materia: 'Inglés - Historia', docente: 'Miss Wendy / Miss Magaly', eval: 'Examen escrito' },
    ],
    '3roA': [
      { materia: 'Química', docente: 'Miss Nora', eval: 'Asesoría en pares' },
      { materia: 'Danza', docente: 'Miss Gaby', eval: 'Rúbrica Folklore' },
    ],
    '3roB': [
      { materia: 'Matemáticas', docente: 'Miss Erika', eval: 'Examen' },
      { materia: 'Danza', docente: 'Prof. Edivaldo', eval: 'Examen Práctico' },
    ],
  },
  '2026-05-28': {
    '1roA': [
      { materia: 'Lexium', docente: 'Miss Marisol', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Biología', docente: 'Miss Norma', eval: 'Examen' },
      { materia: 'Programación', docente: 'Prof. Josué', eval: 'Lista de cotejo' },
    ],
    '2doA': [
      { materia: 'Matemáticas', docente: 'Miss Erika', eval: 'Examen escrito' },
    ],
    '2doB': [
      { materia: 'Matemáticas - Danza', docente: 'Miss Erika / Prof. Edivaldo', eval: 'Examen escrito / Baile' },
    ],
    '3roA': [
      { materia: 'Historia', docente: 'Miss Magaly', eval: 'Examen' },
      { materia: 'F.C.E', docente: 'Miss Luz', eval: '—' },
    ],
    '3roB': [
      { materia: 'Español', docente: 'Miss Marisol', eval: 'Examen' },
      { materia: 'Desarrollo Humano', docente: 'Prof. Jaime', eval: 'Examen' },
    ],
  },
  '2026-06-01': {
    '1roA': [
      { materia: 'Inglés', docente: 'Miss Wendy / Miss Magaly', eval: 'Examen' },
      { materia: 'Ajedrez', docente: 'Prof. Armando', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Inglés', docente: 'Miss Wendy / Miss Magaly', eval: 'Examen' },
      { materia: 'Ajedrez', docente: 'Prof. Armando', eval: 'Examen' },
    ],
    '2doA': [
      { materia: 'Ajedrez - Ed. Física', docente: 'Prof. Armando / Prof. Luis F', eval: 'Ejercicios prácticos' },
    ],
    '2doB': [
      { materia: 'Form. Humana - D. Humano', docente: 'Prof. Jaime / Miss Claudia', eval: 'Exam. plataforma / Campaña' },
    ],
    '3roA': [
      { materia: 'F. Humana', docente: 'Prof. Jaime', eval: 'Examen' },
      { materia: 'Español', docente: 'Miss Verónica', eval: 'Examen' },
    ],
    '3roB': [
      { materia: 'Formación Humana', docente: 'Prof. Jaime', eval: 'Examen' },
      { materia: 'Ajedrez', docente: 'Prof. Armando', eval: 'Examen' },
    ],
  },
  '2026-06-02': {
    '1roA': [
      { materia: 'Geografía', docente: 'Miss Claudia', eval: 'Examen' },
      { materia: 'Español', docente: 'Miss Vero', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Tecnología', docente: 'Prof. Aldo', eval: 'Lista de cotejo' },
      { materia: 'Lexium', docente: 'Prof. Aldo', eval: 'Examen' },
    ],
    '2doA': [
      { materia: 'Form. Humana - Física', docente: 'Prof. Jaime / Prof. Juvencio', eval: 'Exam. plataforma / Exam. escrito' },
    ],
    '2doB': [
      { materia: 'Finanzas - Lexium', docente: 'Miss Yara / Prof. Aldo', eval: 'Examen escrito' },
    ],
    '3roA': [
      { materia: 'Lexium', docente: 'Miss Marisol', eval: 'Examen' },
      { materia: 'Programación', docente: 'Prof. Jared', eval: 'Ejercicios de programación' },
    ],
    '3roB': [
      { materia: 'Lexium', docente: 'Miss Marisol', eval: 'Examen' },
      { materia: 'Finanzas', docente: 'Miss Jessy', eval: 'Rúbrica' },
    ],
  },
  '2026-06-03': {
    '1roA': [
      { materia: 'Finanzas', docente: 'Miss Yara', eval: 'Podcast financiero' },
      { materia: 'Tecnología', docente: 'Prof. Aldo', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Finanzas', docente: 'Miss Yara', eval: 'Rúbrica' },
    ],
    '2doA': [
      { materia: 'Lexium', docente: 'Miss Marisol', eval: 'Examen escrito' },
    ],
    '2doB': [
      { materia: 'Ajedrez - Programación', docente: 'Prof. Armando / Prof. Jared', eval: 'Ejercicios prácticos / Ejercicios' },
    ],
    '3roA': [
      { materia: 'D. Humano', docente: 'Miss Claudia', eval: 'Campaña respeto' },
      { materia: 'Tecnología', docente: 'Prof. Jared', eval: 'Presentación PP' },
    ],
    '3roB': [
      { materia: 'Historia', docente: 'Miss Magaly', eval: 'Examen' },
      { materia: 'Tecnología', docente: 'Prof. Josué', eval: 'Rúbrica' },
    ],
  },
  '2026-06-04': {
    '1roA': [
      { materia: 'D. Humano', docente: 'Miss Claudia', eval: 'Campaña respeto' },
      { materia: 'Programación', docente: 'Prof. Jared', eval: 'Ejercicios de programación' },
    ],
    '1roB': [
      { materia: 'Desarrollo Humano', docente: 'Miss Claudia', eval: 'Rúbrica' },
      { materia: 'Historia', docente: 'Miss Magaly', eval: 'Examen' },
    ],
    '2doA': [
      { materia: 'Finanzas - Programación', docente: 'Miss Jessy / Prof. Jared', eval: 'Mix promocional / Ejercicios' },
    ],
    '2doB': [
      { materia: 'Educ. Física - Tecnología', docente: 'Prof. Luis F / Prof. Aldo', eval: 'Ejercicios / Examen escrito' },
    ],
    '3roA': [
      { materia: 'Finanzas', docente: 'Miss Jessy', eval: 'Mix promocional' },
    ],
    '3roB': [
      { materia: 'F.C.E', docente: 'Prof. Juan José', eval: 'Examen' },
    ],
  },
  '2026-06-05': {
    '1roA': [
      { materia: 'F. Humana', docente: 'Prof. Jaime', eval: 'Examen' },
    ],
    '1roB': [
      { materia: 'Formación Humana', docente: 'Prof. Jaime', eval: 'Examen' },
    ],
    '2doA': [
      { materia: 'D. Humano - F.C. y É.', docente: 'Miss Claudia / Prof. Gerardo', eval: 'Campaña / Servidores públicos' },
    ],
    '2doB': [
      { materia: 'Física', docente: 'Prof. Juvencio', eval: 'Examen escrito' },
    ],
  },
};

// State
let activeGroups = new Set(Object.keys(GRUPOS));

// ---- Calendar builder ----
function buildMonthGrid(year, month, containerId, startDay = 1, endDay = null) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  dayNames.forEach(d => {
    const h = document.createElement('div');
    h.className = 'day-header';
    h.textContent = d;
    container.appendChild(h);
  });

  if (!endDay) endDay = new Date(year, month + 1, 0).getDate();

  const startOffset = (new Date(year, month, startDay).getDay() + 6) % 7; // Monday = 0

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement('div');
    empty.className = 'day-cell empty';
    container.appendChild(empty);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let day = startDay; day <= endDay; day++) {
    const dateObj = new Date(year, month, day);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dow = dateObj.getDay(); // 0=Sun,6=Sat
    const isWeekend = dow === 0 || dow === 6;

    const dayData = EXAMENES[dateStr];
    const hasExams = dayData && Object.keys(dayData).some(g => activeGroups.has(g));

    const cell = document.createElement('div');
    cell.className = 'day-cell' +
      (isWeekend ? ' weekend' : '') +
      (hasExams ? ' has-exams' : '') +
      (dateObj.getTime() === today.getTime() ? ' today' : '');

    const numEl = document.createElement('span');
    numEl.className = 'day-num';
    numEl.textContent = day;
    cell.appendChild(numEl);

    if (dayData) {
      Object.entries(GRUPOS).forEach(([key, info]) => {
        if (!activeGroups.has(key)) return;
        const exams = dayData[key];
        if (!exams) return;
        exams.forEach(ex => {
          const chip = document.createElement('span');
          chip.className = ex.cte ? 'cte-chip' : 'exam-chip';
          chip.style.background = ex.cte ? '#f57f17' : info.color;

          const full = document.createElement('span');
          full.className = 'chip-full';
          full.textContent = ex.cte ? `${info.short} CTE` : `${info.short} ${ex.materia}`;

          const short = document.createElement('span');
          short.className = 'chip-short';
          short.textContent = info.short;

          chip.appendChild(full);
          chip.appendChild(short);
          cell.appendChild(chip);
        });
      });
    }

    if (hasExams) {
      cell.addEventListener('click', () => openDetail(dateStr));
    }

    container.appendChild(cell);
  }
}

// ---- Detail modal ----
function openDetail(dateStr) {
  const dayData = EXAMENES[dateStr];
  if (!dayData) return;

  const date = new Date(dateStr + 'T12:00:00');
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('detail-date').textContent =
    date.toLocaleDateString('es-MX', opts).replace(/^\w/, c => c.toUpperCase());

  const content = document.getElementById('detail-content');
  content.innerHTML = '';

  Object.entries(GRUPOS).forEach(([key, info]) => {
    if (!activeGroups.has(key)) return;
    const exams = dayData[key];
    if (!exams) return;

    const block = document.createElement('div');
    block.className = 'detail-group';

    const header = document.createElement('div');
    header.className = 'detail-group-header';
    header.style.background = info.color;
    header.textContent = info.label;
    block.appendChild(header);

    exams.forEach(ex => {
      const row = document.createElement('div');
      row.className = 'detail-exam-row' + (ex.cte ? ' cte-row' : '');
      row.innerHTML = `
        <span class="detail-materia">${ex.materia}</span>
        <span class="detail-docente">${ex.docente || '—'}</span>
        <span class="detail-eval">${ex.eval}</span>
      `;
      block.appendChild(row);
    });

    content.appendChild(block);
  });

  document.getElementById('detail-overlay').classList.add('open');
}

function closeDetail() {
  document.getElementById('detail-overlay').classList.remove('open');
}

// ---- Filter buttons ----
function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;

      // Marcar solo el botón pulsado como activo
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Actualizar grupos activos
      if (group === 'all') {
        activeGroups = new Set(Object.keys(GRUPOS));
      } else {
        activeGroups = new Set([group]);
      }

      rebuildCalendars();
    });
  });
}

function rebuildCalendars() {
  buildMonthGrid(2026, 4, 'may-grid', 18);     // Mayo 18-31
  buildMonthGrid(2026, 5, 'jun-grid', 1, 7);  // Junio 1-7
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  setupFilters();
  rebuildCalendars();

  document.getElementById('close-btn').addEventListener('click', closeDetail);
  document.getElementById('detail-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('detail-overlay')) closeDetail();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDetail();
  });
});
