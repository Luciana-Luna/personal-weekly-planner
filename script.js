const workDays = [
  {
    title: 'Понедельник', date: 14, end: 18,
    work: [
      'ОЭК · почта и приоритеты на неделю', 'Собрать исходные данные',
      'Проверить полноту выгрузок', 'Обновить сводную таблицу',
      'Сопоставить показатели с прошлой неделей', 'Разобрать отклонения',
      'Уточнить вопросы с коллегами', 'Зафиксировать результаты и задачи на завтра'
    ],
    evening: [
      ['19:00–20:00', 'Ужин и отдых', 'личное'],
      ['20:00–21:00', 'Учёба по вайб-кодингу', 'личное'],
      ['21:00–22:00', 'Свободное время и подготовка ко сну', 'личное']
    ]
  },
  {
    title: 'Вторник', date: 15, end: 18,
    work: [
      'ОЭК · почта и текущие запросы', 'Очистить данные для анализа',
      'Проверить расчёты показателей', 'Подготовить графики для сводки',
      'Сравнить план и факт', 'Проверить причины расхождений',
      'Ответить на запросы коллег', 'Сохранить обновлённые таблицы'
    ],
    evening: [
      ['19:00–20:00', 'Ужин', 'личное'],
      ['20:00–21:00', 'Разобрать чистое бельё и убрать вещи', 'дом'],
      ['21:00–22:00', 'Чтение и подготовка ко сну', 'личное']
    ]
  },
  {
    title: 'Среда', date: 16, end: 16,
    work: [
      'ОЭК · почта и срочные вопросы', 'Обновить данные по показателям',
      'Проверить спорные значения', 'Собрать промежуточные выводы',
      'Обсудить результаты с коллегами', 'Записать договорённости и закрыть рабочий день'
    ],
    evening: [['17:00–22:00', '', 'тишина']]
  },
  {
    title: 'Четверг', date: 17, end: 18,
    work: [
      'ОЭК · почта и уточнение задач', 'Собрать свежие цифры для сводки',
      'Сверить итоговые расчёты', 'Сформулировать основные выводы',
      'Подготовить черновик недельной сводки', 'Проверить таблицы и подписи к графикам',
      'Собрать обратную связь', 'Внести правки в черновик'
    ],
    evening: [
      ['19:00–20:00', 'Ужин', 'личное'],
      ['20:00–21:00', 'Купить продукты на выходные', 'дом'],
      ['21:00–22:00', 'Свободное время и подготовка ко сну', 'личное']
    ]
  },
  {
    title: 'Пятница', date: 18, end: 16,
    work: [
      'ОЭК · почта и финальные уточнения', 'Обновить цифры в недельной сводке',
      'Сверить итоговые показатели', 'Вычитать сводку',
      'Передать недельную сводку', 'Закрыть текущие задачи и сохранить материалы'
    ],
    evening: [
      ['17:00–19:00', 'Отдохнуть после работы и поужинать', 'личное'],
      ['19:00–22:00', 'Фильм или чтение, подготовка ко сну', 'личное']
    ]
  }
];

const moon = 'Луна · корм, лоток, игра';
const self = 'Я · еда, вода и 15 минут тишины';
const hour = (number) => `${String(number).padStart(2, '0')}:00`;

const week = workDays.map(({ title, date, end, work, evening }) => ({
  title, date, hours: `Работа 09:00–${hour(end)}`,
  rows: [
    ['07:00–07:30', moon, 'Луна'],
    ['07:30–08:00', self, 'личное'],
    ['08:00–09:00', 'Дорога в офис', 'работа'],
    ...work.slice(0, 4).map((task, index) => [`${hour(index + 9)}–${hour(index + 10)}`, task, 'работа']),
    ['13:00–14:00', 'Обеденный перерыв', 'личное'],
    ...work.slice(4).map((task, index) => [`${hour(index + 14)}–${hour(index + 15)}`, task, 'работа']),
    [`${hour(end)}–${hour(end + 1)}`, 'Дорога домой', 'личное'],
    ...evening
  ]
}));

week.push(
  {
    title: 'Суббота', date: 19, hours: 'Выходной',
    rows: [
      ['07:00–08:00', 'Луна · корм, полная смена наполнителя и длинная игра с паузами', 'Луна'],
      ['08:00–09:00', self, 'личное'],
      ['09:00–11:00', 'Домашние дела и покупки', 'дом'],
      ['11:00–13:00', 'Свободное время и обед', 'личное'],
      ['13:00–15:00', 'Два часа на себя', 'личное'],
      ['15:00–18:00', 'Свободное время дома', 'личное'],
      ['18:00–18:45', 'Вечерняя прогулка', 'личное'],
      ['18:45–20:00', 'Ужин', 'личное'],
      ['20:00–22:00', 'Чтение и подготовка ко сну', 'личное']
    ]
  },
  {
    title: 'Воскресенье', date: 20, hours: 'Выходной',
    rows: [
      ['07:00–07:30', moon, 'Луна'],
      ['07:30–08:30', self, 'личное'],
      ['08:30–11:00', 'Свободное утро', 'личное'],
      ['11:00–13:00', 'Приготовить обед и пообедать', 'дом'],
      ['13:00–16:00', 'Свободное время', 'личное'],
      ['16:00–16:20', 'Разобрать прошедшую неделю', 'личное'],
      ['16:20–16:30', 'Составить план на следующую неделю', 'личное'],
      ['16:30–18:00', 'Подготовить одежду и сумку на понедельник', 'дом'],
      ['18:00–19:00', 'Ужин', 'личное'],
      ['19:00–22:00', 'Чтение, отдых и подготовка ко сну', 'личное']
    ]
  }
);

const schedule = document.querySelector('#schedule');
const personalLines = document.querySelector('#personal-lines');
const storageStatus = document.querySelector('#storage-status');
const storagePrefix = 'planner:2026-12-14:';

function showStorageError() {
  storageStatus.textContent = 'Браузер ограничил доступ к сохранённым данным.';
  storageStatus.hidden = false;
}

function persist(control, key) {
  const storageKey = storagePrefix + key;
  const isCheckbox = control.type === 'checkbox';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      if (isCheckbox) control.checked = saved === 'true';
      else control.value = saved;
    }
  } catch {
    showStorageError();
  }

  control.addEventListener('input', () => {
    try {
      localStorage.setItem(storageKey, isCheckbox ? String(control.checked) : control.value);
    } catch {
      showStorageError();
    }
  });
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function editable(type, value, key, label, className, options = []) {
  const control = element(type, `editor ${className}`);
  if (type === 'textarea') control.rows = 1;
  for (const option of options) control.add(new Option(option));
  control.value = value;
  control.setAttribute('aria-label', label);
  persist(control, key);

  const printValue = element('span', `print-value ${className}`);
  const syncPrint = () => { printValue.textContent = control.value; };
  syncPrint();
  control.addEventListener('input', syncPrint);
  const fragment = document.createDocumentFragment();
  fragment.append(control, printValue);
  return fragment;
}

const categories = ['работа', 'дом', 'Луна', 'личное'];

for (const day of week) {
  const group = element('tbody', 'day');
  const heading = element('tr', 'day-header');
  const dayCell = element('th');
  dayCell.colSpan = 3;
  dayCell.scope = 'rowgroup';
  const dayLabel = element('div', 'day-label');
  const date = element('time', 'day-date', `${day.date} декабря`);
  date.dateTime = `2026-12-${day.date}`;
  dayLabel.append(element('span', 'day-name', day.title), date, element('span', 'day-hours', day.hours));
  dayCell.append(dayLabel);
  heading.append(dayCell);
  group.append(heading);

  day.rows.forEach(([time, task, category], index) => {
    const quiet = category === 'тишина';
    const key = `${day.date}:${index}`;
    const label = `${day.title}, строка ${index + 1}`;
    const row = element('tr', quiet ? 'quiet-row' : 'task-row');
    const timeCell = element('td', 'time-cell');
    const taskCell = element('td', 'task-cell');
    const tagCell = element('td', 'tag-cell');
    const taskLayout = element('div', 'task-layout');
    timeCell.append(editable('input', time, `${key}:time`, `${label}, время`, 'time-value'));
    taskLayout.append(editable('textarea', task, `${key}:task`, `${label}, дело`, 'task-value'));

    if (!quiet) {
      const check = element('input', 'check');
      check.type = 'checkbox';
      check.setAttribute('aria-label', `${label}, выполнено`);
      persist(check, `${key}:done`);
      taskLayout.prepend(check, element('span', 'check-mark'));
      taskLayout.querySelector('.check-mark').setAttribute('aria-hidden', 'true');
    }

    const options = quiet ? [...categories, 'тишина'] : categories;
    tagCell.append(editable('select', category, `${key}:category`, `${label}, пометка`, 'tag-value', options));
    taskCell.append(taskLayout);
    row.append(timeCell, taskCell, tagCell);
    group.append(row);
  });
  schedule.append(group);
}

for (let index = 1; index <= 3; index += 1) {
  const line = element('div', 'personal-line');
  line.append(editable('textarea', '', `personal:${index}`, `Моё, строка ${index}`, 'personal-value'));
  personalLines.append(line);
}
