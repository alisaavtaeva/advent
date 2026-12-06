const YEAR = 2026;
const START = 6;
const END = 30;

const $ = id => document.getElementById(id);

const storageKey = "clean-advent-2026";

const defaultData = {
  opened: [],
  completed: [],
  checks: {},
  unlockLog: {},
  reminderTime: "19:00",
  notifications: false,
  notifiedDates: []
};

let data = loadData();
let activeDay = null;

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...defaultData, ...(saved || {}) };
  } catch {
    return structuredClone(defaultData);
  }
}

function saveData() {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

// ОСНОВНЫЕ ЗАДАНИЯ

const mainTasks = {
  6: {
    title: "Начинаем новогоднюю перезагрузку",
    description: "Сегодня освобождаем пространство и задаём настроение всему адвенту.",
    icon: "✨",
    tasks: [
      "Убрать все разбросанные вещи",
      "Освободить поверхности",
      "Собрать мусор",
      "Поменять постельное бельё"
    ]
  },
  7: {
    title: "Ванная: большая сортировка",
    description: "Наводим порядок среди всех баночек и средств.",
    icon: "🧴",
    tasks: [
      "Перебрать все бутылочки в ванной",
      "Выкинуть пустые и ненужные средства",
      "Протереть полочки",
      "Аккуратно расставить всё обратно"
    ]
  },
  8: {
    title: "Кухонные шкафчики",
    description: "Убираем всё лишнее и приводим в порядок хранение.",
    icon: "🍽️",
    tasks: [
      "Разобрать кухонные шкафчики",
      "Убрать крошки и загрязнения",
      "Протереть полки",
      "Разложить продукты и посуду"
    ]
  },
  9: {
    title: "Кухня и микроволновка",
    description: "Сегодня кухня должна сиять.",
    icon: "🫧",
    tasks: [
      "Вымыть кухонные поверхности",
      "Вымыть микроволновку внутри",
      "Протереть микроволновку снаружи",
      "Протереть фасады"
    ]
  },
  10: {
    title: "Душевая и сантехника",
    description: "Избавляемся от налёта и разводов.",
    icon: "🚿",
    tasks: [
      "Вымыть душевую",
      "Очистить стеклянные поверхности",
      "Вымыть смесители",
      "Поменять постельное бельё"
    ]
  },
  11: {
    title: "Холодильник",
    description: "Освобождаем холодильник от ненужного.",
    icon: "❄️",
    tasks: [
      "Перебрать продукты",
      "Выкинуть просроченное",
      "Вымыть полки и ящики",
      "Протереть дверцу и ручки"
    ]
  },
  12: {
    title: "Раковины и зеркала",
    description: "Убираем следы воды и разводы.",
    icon: "🪞",
    tasks: [
      "Вымыть раковины",
      "Вымыть смесители",
      "Вымыть зеркала",
      "Протереть поверхности"
    ]
  },
  13: {
    title: "Окна",
    description: "Пускаем больше света в квартиру.",
    icon: "☀️",
    tasks: [
      "Вымыть окна",
      "Протереть подоконники",
      "Вымыть оконные рамы"
    ]
  },
  14: {
    title: "Туалет и ванная",
    description: "Доводим санузел до чистоты.",
    icon: "🧼",
    tasks: [
      "Вымыть туалет",
      "Обработать внешние поверхности",
      "Протереть пол",
      "Поменять постельное бельё"
    ]
  },
  15: {
    title: "Шкафчики ванной",
    description: "Разбираем всё, что хранится в ванной.",
    icon: "🧴",
    tasks: [
      "Перебрать шкафчики ванной",
      "Протереть полки внутри",
      "Выкинуть ненужное",
      "Разложить всё по местам"
    ]
  },
  16: {
    title: "Двери и поверхности",
    description: "Мелочи, которые сильно влияют на ощущение чистоты.",
    icon: "🚪",
    tasks: [
      "Вымыть двери",
      "Протереть дверные ручки",
      "Вымыть выключатели",
      "Протереть доступные поверхности"
    ]
  },
  17: {
    title: "Большая разборка шкафа",
    description: "Начинаем ревизию одежды.",
    icon: "👗",
    tasks: [
      "Разобрать первую часть шкафа",
      "Отделить вещи для стирки",
      "Убрать ненужную одежду",
      "Аккуратно разложить вещи"
    ]
  },
  18: {
    title: "Спальня и постельное",
    description: "Делаем спальню особенно уютной.",
    icon: "🛏️",
    tasks: [
      "Поменять постельное бельё",
      "Разобрать вещи около кровати",
      "Протереть мебель",
      "Привести в порядок комод"
    ]
  },
  19: {
    title: "Вторая часть шкафа",
    description: "Заканчиваем разбор одежды.",
    icon: "🧥",
    tasks: [
      "Перебрать оставшуюся одежду",
      "Разобрать ящики",
      "Сложить вещи",
      "Освободить место для хранения"
    ]
  },
  20: {
    title: "Пылесосим всю квартиру",
    description: "Проходим каждый угол.",
    icon: "🧹",
    tasks: [
      "Пропылесосить спальню",
      "Пропылесосить кухню",
      "Пропылесосить прихожую",
      "Пропылесосить остальные зоны"
    ]
  },
  21: {
    title: "День больших полов",
    description: "Сегодня чистота начинается снизу.",
    icon: "✨",
    tasks: [
      "Вымыть пол в спальне",
      "Вымыть пол на кухне",
      "Вымыть пол в прихожей",
      "Вымыть пол в ванной и туалете"
    ]
  },
  22: {
    title: "Финальная кухня",
    description: "Проверяем все кухонные поверхности.",
    icon: "🍋",
    tasks: [
      "Повторно проверить холодильник",
      "Протереть кухонные фасады",
      "Почистить микроволновку",
      "Поменять постельное бельё"
    ]
  },
  23: {
    title: "Мелочи и порядок",
    description: "Убираем то, что обычно откладывается.",
    icon: "🪄",
    tasks: [
      "Разобрать оставшиеся вещи",
      "Протереть зеркала",
      "Протереть дверные ручки",
      "Убрать лишнее с поверхностей"
    ]
  },
  24: {
    title: "Вещи и хранение",
    description: "Проверяем, всё ли находится на своих местах.",
    icon: "📦",
    tasks: [
      "Разобрать оставшиеся пакеты",
      "Убрать одежду",
      "Проверить шкаф и комод",
      "Навести порядок в прихожей"
    ]
  },
  25: {
    title: "Поддерживающая уборка",
    description: "Немного порядка в праздничный день.",
    icon: "🎄",
    tasks: [
      "Пропылесосить основные зоны",
      "Протереть кухонные поверхности",
      "Убрать видимый беспорядок"
    ]
  },
  26: {
    title: "Спальня и ванная",
    description: "Освежаем самые важные зоны.",
    icon: "🤍",
    tasks: [
      "Поменять постельное бельё",
      "Освежить душевую",
      "Вымыть раковины",
      "Протереть зеркало"
    ]
  },
  27: {
    title: "Генеральная кухня",
    description: "Последняя большая проверка кухни.",
    icon: "🍽️",
    tasks: [
      "Вымыть кухонные поверхности",
      "Вымыть микроволновку",
      "Протереть шкафчики",
      "Проверить холодильник"
    ]
  },
  28: {
    title: "Генеральная ванная",
    description: "Завершаем уборку санузла.",
    icon: "🫧",
    tasks: [
      "Вымыть душевую",
      "Вымыть туалет",
      "Вымыть раковины",
      "Привести в порядок шкафчики"
    ]
  },
  29: {
    title: "Финальные полы",
    description: "Делаем последний проход по всей квартире.",
    icon: "🧹",
    tasks: [
      "Пропылесосить всю квартиру",
      "Вымыть все полы",
      "Проверить углы и пространство под мебелью",
      "Убрать оставшиеся вещи"
    ]
  },
  30: {
    title: "Дом готов к Новому году!",
    description: "Последнее окошко. Сегодня наслаждаемся результатом.",
    icon: "🎁",
    tasks: [
      "Поменять постельное бельё",
      "Вымыть зеркала",
      "Вынести мусор",
      "Убрать последние вещи",
      "Устроить финальную проверку чистоты"
    ]
  }
};

// ПОВТОРЯЮЩИЕСЯ ЗАДАНИЯ

function getDailyTasks(day) {
  const tasks = [];
  const offset = day - START;

  if (offset % 4 === 0) {
    tasks.push("🛏️ Поменять постельное бельё");
  }

  if (offset % 3 === 0) {
    tasks.push("🧺 Запустить стирку");
  }

  if (offset > 0 && (offset - 1) % 3 === 0) {
    tasks.push("👕 Развесить постиранные вещи");
  }

  if (offset % 2 === 0) {
    tasks.push("🗑️ Выкинуть мусор");
  }

  return tasks;
}

function getTasks(day) {
  const base = mainTasks[day];
  return [...base.tasks, ...getDailyTasks(day)
    .filter(task => !base.tasks.includes(task))];
}

// ДАТА И ОГРАНИЧЕНИЕ ОТКРЫТИЯ

function todayNumber() {
  const now = new Date();

  if (now.getFullYear() !== YEAR
|| now.getMonth() !== 11) {
    return now.getFullYear() > YEAR ||
      (now.getFullYear() === YEAR && now.getMonth() > 11)
      ? 31 : 5;
  }

  return now.getDate();
}

function dateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function canOpen(day) {
  if (day > todayNumber()) return false;
  if (data.opened.includes(day)) return false;

  // Одна новая ячейка в сутки
  return !data.unlockLog[dateKey()];
}

function renderCalendar() {
  const calendar = $("calendar");
  calendar.innerHTML = "";

  for (let day = START; day <= END; day++) {
    const opened = data.opened.includes(day);
    const completed = data.completed.includes(day);
    const today = day === todayNumber();

    const available = !opened && day <= todayNumber();
    const locked = !opened && !available;

    const cell = document.createElement("button");
    cell.className = "day";

    if (opened) cell.classList.add("opened");
    if (completed) cell.classList.add("completed");
    if (locked) cell.classList.add("locked");
    if (today) cell.classList.add("today");

    cell.disabled = !opened && !canOpen(day);

    const symbol = completed ? "✓" : opened ? "✦" : locked ? "🔒" : "🎁";

    cell.innerHTML = `
      <span class="day-number">${day}</span>
      <span class="day-symbol">${symbol}</span>
    `;

    cell.addEventListener("click", () => {
      if (opened) {
        openTask(day);
      } else if (canOpen(day)) {
        unlockTask(day);
      } else {
        showToast(day > todayNumber()
          ? "Это окошко ещё закрыто ❄️"
          : "Сегодня ты уже открыла подарок 🎁");
      }
    });

    calendar.appendChild(cell);
  }
}

// ОТКРЫТИЕ ЯЧЕЙКИ

function unlockTask(day) {
  if (!canOpen(day)) return;

  data.opened.push(day);
  data.unlockLog[dateKey()] = day;

  saveData();
  showToast("Подарок открыт! 🎁");

  openTask(day);
  updateApp();
}

function openTask(day) {
  activeDay = day;

  const task = mainTasks[day];
  const tasks = getTasks(day);
  const checks = data.checks[day] || [];

  $("modalDate").textContent = `DECEMBER ${String(day).padStart(2, "0")}`;
  $("modalTitle").textContent = task.title;
  $("modalDescription").textContent = task.description;
  $("modalSymbol").textContent = task.icon;

  const list = $("taskList");
  list.innerHTML = "";

  tasks.forEach((text, index) => {
    const label = document.createElement("label");
    label.className = "task-check" + (checks.includes(index) ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checks.includes(index);

    checkbox.addEventListener("change", () => {
      const current = new Set(data.checks[day] || []);

      if (checkbox.checked) current.add(index);
      else current.delete(index);

      data.checks[day] = [...current];

      saveData();
      updateTaskProgress(day);
    });

    const span = document.createElement("span");
    span.textContent = text;

    label.append(checkbox, span);
    list.appendChild(label);
  });

  updateTaskProgress(day);
  $("taskModal").classList.add("show");
}

function updateTaskProgress(day) {
  const total = getTasks(day).length;
  const checks = data.checks[day] || [];
  const count = checks.length;
  const percent = Math.round(count / total * 100);

  $("taskProgress").textContent = `${count} / ${total} выполнено`;
  $("taskPercent").textContent = `${percent}%`;
  $("taskProgressBar").style.width = `${percent}%`;

  $("finishBtn").textContent =
    count === total ? "Завершить день ✓" : "Завершить день ✓";

  $("finishBtn").disabled = count !== total;
  $("finishBtn").style.opacity = count === total ? "1" : ".45";

  const labels = $("taskList").querySelectorAll(".task-check");
  labels.forEach((label, index) => {
    label.classList.toggle("done", checks.includes(index));
  });
}

// ЗАВЕРШЕНИЕ ДНЯ

$("finishBtn").addEventListener("click", () => {
  if (activeDay === null) return;
if (data.checks[activeDay]?.length !== getTasks(activeDay).length) {
    return;
  }

  if (!data.completed.includes(activeDay)) {
    data.completed.push(activeDay);
  }

  saveData();
  $("taskModal").classList.remove("show");
  showToast("День завершён! Ты молодец 🤍");
  updateApp();
});

// СТАТИСТИКА

function updateStats() {
  const opened = data.opened.length;
  const completed = data.completed.length;

  const allTasks = data.completed.reduce(
    (sum, day) => sum + getTasks(day).length, 0
  );

  const percent = Math.round(completed / 25 * 100);

  $("progressPercent").textContent = `${percent}%`;
  $("progressCount").textContent = `${completed} / 25`;
  $("progressBar").style.width = `${percent}%`;
  $("completedText").textContent = completed === 25
    ? "Адвент завершён! ✨"
    : "Продолжай маленькими шагами";

  $("openedCount").textContent = opened;
  $("tasksCount").textContent = allTasks;
  $("streakCount").textContent = calculateStreak();
  $("achievementCount").textContent = getAchievements().filter(a => a.earned).length;
}

function calculateStreak() {
  let streak = 0;
  let day = todayNumber();

  while (day >= START && data.completed.includes(day)) {
    streak++;
    day--;
  }

  if (day === todayNumber()) return 0;
  return streak;
}

// ДОСТИЖЕНИЯ

function getAchievements() {
  const count = data.completed.length;

  return [
    { icon: "🌱", title: "Первый шаг", desc: "Завершить первый день", earned: count >= 1 },
    { icon: "✨", title: "Первые пять", desc: "Завершить 5 дней", earned: count >= 5 },
    { icon: "🔥", title: "Серьёзный настрой", desc: "Завершить 10 дней", earned: count >= 10 },
    { icon: "👑", title: "Королева порядка", desc: "Завершить 20 дней", earned: count >= 20 },
    { icon: "🎄", title: "Новогоднее чудо", desc: "Завершить весь адвент", earned: count >= 25 }
  ];
}

function renderAchievements() {
  $("achievements").innerHTML = "";

  getAchievements().forEach(item => {
    const el = document.createElement("div");
    el.className = "achievement-item" + (item.earned ? " earned" : "");

    const icon = document.createElement("span");
    icon.textContent = item.icon;

    const content = document.createElement("div");
    const title = document.createElement("b");
    const desc = document.createElement("small");

    title.textContent = item.title;
    desc.textContent = item.desc;

    content.append(title, desc);
    el.append(icon, content);

    $("achievements").appendChild(el);
  });
}

// КАРТОЧКА СЕГОДНЯ

function updateTodayCard() {
  const day = todayNumber();

  if (day < START || day > END) {
    $("todayTitle").textContent = "Адвент завершён";
    $("todayDescription").textContent = "Спасибо за этот декабрь!";
    $("todayBtn").style.display = "none";
    return;
  }

  const task = mainTasks[day];
  $("todayTitle").textContent = task.title;
  $("todayDescription").textContent = task.description;

  $("todayBtn").textContent = data.opened.includes(day)
    ? "Продолжить задание ↗"
    : canOpen(day) ? "Открыть подарок ↗" : "Подарок ждёт завтра";

  $("todayBtn").disabled = !data.opened.includes(day) && !canOpen(day);
  $("todayBtn").style.opacity = $("todayBtn").disabled ? ".5" : "1";

  $("todayBtn").onclick = () => {
    if (data.opened.includes(day)) openTask(day);
    else if (canOpen(day)) unlockTask(day);
    else showToast("Сегодня уже открыт один подарок 🎁");
  };
}

function updateApp() {
  renderCalendar();
  updateStats();
  renderAchievements();
  updateTodayCard();
}

// УВЕДОМЛЕНИЯ

async function enableNotifications() {
  if (!("Notification" in window)) {
    showToast("Браузер не поддерживает уведомления");
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    data.notifications = true;
    saveData();
    $("notifyBtn").textContent = "Включено ✓";
    showToast("Уведомления разрешены 🔔");
  } else {
    showToast("Разреши уведомления в настройках браузера");
  }
}

functioncheckReminder() {
  if (!data.notifications || Notification.permission !== "granted") return;

  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const key = dateKey();

  if (currentTime === data.reminderTime && !data.notifiedDates.includes(key)) {
    const day = todayNumber();

    if (day >= START && day <= END) {
      const notification = new Notification("Clean Advent ✨", {
        body: "Твоё новогоднее задание ждёт. Пора навести немного порядка!",
        icon: "./icon.png"
      });

      notification.onclick = () => window.focus();
    }

    data.notifiedDates.push(key);
    saveData();
  }
}

$("notifyBtn").addEventListener("click", enableNotifications);

$("saveSettings").addEventListener("click", () => {
  data.reminderTime = $("reminderTime").value || "19:00";
  saveData();
  $("settingsModal").classList.remove("show");
  showToast("Настройки сохранены ✓");
});

// ОКНА

$("settingsBtn").onclick = () => {
  $("reminderTime").value = data.reminderTime;
  $("settingsModal").classList.add("show");
};

$("closeSettings").onclick = () => $("settingsModal").classList.remove("show");
$("closeModal").onclick = () => $("taskModal").classList.remove("show");

$("taskModal").addEventListener("click", e => {
  if (e.target === $("taskModal")) $("taskModal").classList.remove("show");
});

$("settingsModal").addEventListener("click", e => {
  if (e.target === $("settingsModal")) $("settingsModal").classList.remove("show");
});

// НАВИГАЦИЯ

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const target = button.dataset.target;
    const ids = {
      calendar: "calendar",
      stats: "openedCount",
      routine: "routine"
    };

    $(ids[target]).scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

// УВЕДОМЛЕНИЕ НА ЭКРАНЕ

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2600);
}

// СБРОС

$("resetBtn").addEventListener("click", () => {
  if (!confirm("Точно сбросить весь прогресс адвента?")) return;

  localStorage.removeItem(storageKey);
  data = loadData();

  $("settingsModal").classList.remove("show");
  updateApp();
  showToast("Прогресс сброшен");
});

// СТАРТ

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch(console.error);
}

if (data.notifications && "Notification" in window &&
    Notification.permission === "granted") {
  $("notifyBtn").textContent = "Включено ✓";
}

$("reminderTime").value = data.reminderTime;

updateApp();
setInterval(checkReminder, 30000);