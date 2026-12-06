"use strict";

const YEAR = 2026;
const START = 6;
const END = 30;

const $ = id => document.getElementById(id);
const STORAGE_KEY = "clean-advent-2026-v2";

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
let toastTimer = null;

const plans = {
  6: {
    title: "Начинаем новогоднюю перезагрузку",
    description: "Освобождаем пространство и задаём настроение всему адвенту.",
    icon: "✨",
    tasks: [
      "Убрать все разбросанные вещи",
      "Освободить поверхности",
      "Собрать мусор"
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
    description: "Убираем лишнее и приводим в порядок хранение.",
    icon: "🍽️",
    tasks: [
      "Разобрать шкафчики на кухне",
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
    title: "Душевая",
    description: "Избавляемся от налёта и разводов.",
    icon: "🚿",
    tasks: [
      "Вымыть душевую",
      "Очистить стеклянные поверхности",
      "Вымыть смесители"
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
    title: "Туалет",
    description: "Доводим санузел до чистоты.",
    icon: "🧼",
    tasks: [
      "Вымыть туалет",
      "Обработать внешние поверхности",
      "Протереть пол"
    ]
  },
  15: {
    title: "Шкафчики ванной",
    description: "Разбираем всё, что хранится в ванной.",
    icon: "🧴",
    tasks: [
      "Разобрать шкафчики в ванной",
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
      "Разобрать шкаф и вещи",
      "Отделить вещи для стирки",
      "Убрать ненужную одежду",
      "Аккуратно разложить вещи"
    ]
  },
  18: {
    title: "Пылесосим квартиру",
    description: "Проходим каждый угол.",
    icon: "🧹",
    tasks: [
      "Пропылесосить спальню",
      "Пропылесосить кухню",
      "Пропылесосить прихожую",
      "Пропылесосить остальные зоны"
    ]
  },
  19: {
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
  20: {
    title: "Порядок в мелочах",
    description: "Убираем то, что обычно откладывается.",
    icon: "🪄",
    tasks: [
      "Убрать оставшиеся вещи",
      "Протереть зеркала",
      "Протереть дверные ручки",
      "Убрать лишнее с поверхностей"
    ]
  },
  21: {
    title: "Вторая проверка квартиры",
    description: "Освежаем основные зоны.",
    icon: "🤍",
    tasks: [
      "Пропылесосить основные зоны",
      "Протереть мебель",
      "Проверить прихожую",
      "Убрать видимый беспорядок"
    ]
  },
  22: {
    title: "Финальная кухня",
    description: "Проверяем все кухонные поверхности.",
    icon: "🍋",
    tasks: [
      "Проверить холодильник",
      "Протереть кухонные фасады",
      "Почистить микроволновку",
      "Проверить кухонные шкафчики"
    ]
  },
  23: {
    title: "Мелочи и порядок",
    description: "Делаем квартиру ещё уютнее.",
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
      "Вымыть зеркала",
      "Вынести мусор",
      "Убрать последние вещи",
      "Устроить финальную проверку чистоты"
    ]
  }
};

// ------------------------------
// СОХРАНЕНИЕ
// ------------------------------

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      ...defaultData,
      ...(saved || {}),
      checks: saved?.checks || {},
      unlockLog: saved?.unlockLog || {},
      opened: saved?.opened || [],
      completed: saved?.completed || [],
      notifiedDates: saved?.notifiedDates || []
    };
  } catch (error) {
    return JSON.parse(JSON.stringify(defaultData));
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    showToast("Не удалось сохранить данные браузера");
  }
}

// ------------------------------
// ДАТЫ И ПОВТОРЯЮЩИЕСЯ ДЕЛА
// ------------------------------

function todayNumber() {
  const now = new Date();

  if (now.getFullYear() !== YEAR || now.getMonth() !== 11) {
    if (
      now.getFullYear() > YEAR ||
      (now.getFullYear() === YEAR && now.getMonth() > 11)
    ) return 31;

    return 5;
  }

  return now.getDate();
}

function dateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function getRoutineTasks(day) {
  const offset = day - START;
  const tasks = [];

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
  const plan = plans[day];
  if (!plan) return [];

  const result = [...plan.tasks];
  const routine = getRoutineTasks(day);

  routine.forEach(task => {
    if (!result.includes(task)) result.push(task);
  });

  return result;
}

// ------------------------------
// ОТКРЫТИЕ ЯЧЕЕК
// ------------------------------

function canOpen(day) {
  if (day < START || day > END) return false;
  if (day > todayNumber()) return false;
  if (data.opened.includes(day)) return false;

  return !data.unlockLog[dateKey()];
}

function renderCalendar() {
  const grid = $("calendarGrid");
  grid.innerHTML = "";

  for (let day = START; day <= END; day++) {
    const opened = data.opened.includes(day);
    const completed = data.completed.includes(day);
    const today = day === todayNumber();
    const available = day <= todayNumber();

    const button = document.createElement("button");
    button.type = "button";
    button.className = "day";

    if (opened) button.classList.add("opened");
    if (completed) button.classList.add("completed");
    if (!available && !opened) button.classList.add("locked");
    if (today) button.classList.add("today");

    const symbol = completed
      ? "✓"
      : opened
        ? "✦"
        : available
          ? "🎁"
          : "🔒";

    button.innerHTML = `
      <span class="day-number">${day}</span>
      <span class="day-symbol">${symbol}</span>
    `;

    button.disabled = !opened && !canOpen(day);

    button.addEventListener("click", () => {
      if (opened) {
        openTask(day);
      } else if (canOpen(day)) {
        unlockTask(day);
      } else if (day > todayNumber()) {
        showToast("Это окошко ещё закрыто ❄️");
      } else {
        showToast("Сегодня уже открыт один новый подарок 🎁");
      }
    });

    grid.appendChild(button);
  }
}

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
  const plan = plans[day];
  if (!plan) return;

  activeDay = day;

  $("modalDate").textContent =
    `DECEMBER ${String(day).padStart(2, "0")}`;

  $("modalTitle").textContent = plan.title;
  $("modalDescription").textContent = plan.description;
  $("modalSymbol").textContent = plan.icon;

  renderTaskList(day);
  updateTaskProgress(day);

  $("taskModal").classList.add("show");
  document.body.classList.add("modal-open");
}

function renderTaskList(day) {
  const list = $("taskList");
  const tasks = getTasks(day);
  const checks = data.checks[day] || [];

  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const label = document.createElement("label");
    label.className = "task-check";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checks.includes(index);

    const text = document.createElement("span");
    text.textContent = task;

    if (checkbox.checked) label.classList.add("done");

    checkbox.addEventListener("change", () => {
      const current = new Set(data.checks[day] || []);

      if (checkbox.checked) {
        current.add(index);
      } else {
        current.delete(index);
      }

      data.checks[day] = [...current].sort((a, b) => a - b);

      saveData();
      label.classList.toggle("done", checkbox.checked);
      updateTaskProgress(day);
      updateStats();
    });

    label.append(checkbox, text);
    list.appendChild(label);
  });
}

function updateTaskProgress(day) {
  const total = getTasks(day).length;
  const checks = data.checks[day] || [];
  const count = checks.length;
  const percent = total ? Math.round((count / total) * 100) : 0;

  $("taskProgress").textContent = `${count} / ${total} выполнено`;
  $("taskPercent").textContent = `${percent}%`;
  $("taskProgressBar").style.width = `${percent}%`;

  const finish = $("finishBtn");
  finish.disabled = count !== total;
  finish.classList.toggle("disabled", count !== total);

  if (data.completed.includes(day)) {
    finish.textContent = "День уже завершён ✓";
    finish.disabled = true;
  } else {
    finish.textContent = count === total
      ? "Завершить день ✓"
      : "Выполни все задания";
  }
}

// ------------------------------
// ЗАВЕРШЕНИЕ ДНЯ
// ------------------------------

$("finishBtn").addEventListener("click", () => {
  if (activeDay === null) return;

  const total = getTasks(activeDay).length;
  const checked = (data.checks[activeDay] || []).length;

  if (checked !== total) {
    showToast("Сначала выполни все задания 🤍");
    return;
  }

  if (!data.completed.includes(activeDay)) {
    data.completed.push(activeDay);
  }

  saveData();
  closeTaskModal();
  showToast("День завершён! Ты молодец 🤍");
  updateApp();
});

// ------------------------------
// СТАТИСТИКА
// ------------------------------

function updateStats() {
  const opened = data.opened.length;
  const completed = data.completed.length;

  let totalChecked = 0;

  Object.values(data.checks).forEach(items => {
    totalChecked += items.length;
  });

  const percent = Math.round((completed / 25) * 100);

  $("progressPercent").textContent = `${percent}%`;
  $("progressCount").textContent = `${completed} / 25`;
  $("progressBar").style.width = `${percent}%`;

  $("completedText").textContent = completed === 25
    ? "Адвент завершён! ✨"
    : "Продолжай маленькими шагами";

  $("openedCount").textContent = opened;
  $("tasksCount").textContent = totalChecked;
  $("streakCount").textContent = calculateStreak();
  $("achievementCount").textContent =
    getAchievements().filter(item => item.earned).length;
}

function calculateStreak() {
  let day = Math.min(todayNumber(), END);
  let streak = 0;

  while (day >= START && data.completed.includes(day)) {
    streak++;
    day--;
  }

  return streak;
}

// ------------------------------
// ДОСТИЖЕНИЯ
// ------------------------------

function getAchievements() {
  const count = data.completed.length;

  return [
    {
      icon: "🌱",
      title: "Первый шаг",
      desc: "Завершить первый день",
      earned: count >= 1
    },
    {
      icon: "✨",
      title: "Первые пять",
      desc: "Завершить 5 дней",
      earned: count >= 5
    },
    {
      icon: "🔥",
      title: "Серьёзный настрой",
      desc: "Завершить 10 дней",
      earned: count >= 10
    },
    {
      icon: "👑",
      title: "Королева порядка",
      desc: "Завершить 20 дней",
      earned: count >= 20
    },
    {
      icon: "🎄",
      title: "Новогоднее чудо",
      desc: "Завершить весь адвент",
      earned: count >= 25
    }
  ];
}

function renderAchievements() {
  const container = $("achievements");
  container.innerHTML = "";

  getAchievements().forEach(item => {
    const element = document.createElement("div");
    element.className = "achievement-item";

    if (item.earned) element.classList.add("earned");

    const icon = document.createElement("span");
    icon.textContent = item.icon;

    const content = document.createElement("div");

    const title = document.createElement("b");
    title.textContent = item.title;

    const description = document.createElement("small");
    description.textContent = item.desc;

    const status = document.createElement("span");
    status.className = "achievement-status";
    status.textContent = item.earned ? "Получено ✓" : "Пока закрыто";

    content.append(title, description, status);
    element.append(icon, content);

    container.appendChild(element);
  });
}

// ------------------------------
// КАРТОЧКА СЕГОДНЯ
// ------------------------------

function updateTodayCard() {
  const day = todayNumber();

  if (day < START) {
    $("todayTitle").textContent = "Адвент скоро начнётся";
    $("todayDescription").textContent = "Первое окошко откроется 6 декабря.";
    $("todayBtn").disabled = true;
    return;
  }

  if (day > END) {
    $("todayTitle").textContent = "Адвент завершён";
    $("todayDescription").textContent = "Спасибо за этот декабрь!";
    $("todayBtn").style.display = "none";
    return;
  }

  const plan = plans[day];

  $("todayTitle").textContent = plan.title;
  $("todayDescription").textContent = plan.description;
  $("todayBtn").style.display = "inline-flex";

  if (data.opened.includes(day)) {
    $("todayBtn").textContent = "Продолжить задание ↗";
    $("todayBtn").disabled = false;
  } else if (canOpen(day)) {
    $("todayBtn").textContent = "Открыть подарок ↗";
    $("todayBtn").disabled = false;
  } else {
    $("todayBtn").textContent = "Подарок ждёт";
    $("todayBtn").disabled = true;
  }
}

$("todayBtn").addEventListener("click", () => {
  const day = todayNumber();

  if (day < START || day > END) return;

  if (data.opened.includes(day)) {
    openTask(day);
  } else if (canOpen(day)) {
    unlockTask(day);
  } else {
    showToast("Сегодня уже открыт один новый подарок 🎁");
  }
});

// ------------------------------
// ОБНОВЛЕНИЕ ПРИЛОЖЕНИЯ
// ------------------------------

function updateApp() {
  renderCalendar();
  updateStats();
  renderAchievements();
  updateTodayCard();
}

// ------------------------------
// МОДАЛЬНЫЕ ОКНА
// ------------------------------

function closeTaskModal() {
  $("taskModal").classList.remove("show");
  document.body.classList.remove("modal-open");
  activeDay = null;
}

function closeSettingsModal() {
  $("settingsModal").classList.remove("show");
  document.body.classList.remove("modal-open");
}

$("closeModal").addEventListener("click", closeTaskModal);
$("closeSettings").addEventListener("click", closeSettingsModal);

$("taskModal").addEventListener("click", event => {
  if (event.target === $("taskModal")) closeTaskModal();
});

$("settingsModal").addEventListener("click", event => {
  if (event.target === $("settingsModal")) closeSettingsModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeTaskModal();
    closeSettingsModal();
  }
});

// ------------------------------
// НАСТРОЙКИ
// ------------------------------

$("settingsBtn").addEventListener("click", () => {
  $("reminderTime").value = data.reminderTime || "19:00";
  $("settingsModal").classList.add("show");
  document.body.classList.add("modal-open");

  $("notifyBtn").textContent = data.notifications
    ? "Включено ✓"
    : "Включить";
});

async function enableNotifications() {
  if (!("Notification" in window)) {
    showToast("Этот браузер не поддерживает уведомления");
    return;
  }

  if (!window.isSecureContext) {
    showToast("Уведомления доступны через HTTPS");
    return;
  }

  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      data.notifications = true;
      saveData();
      $("notifyBtn").textContent = "Включено ✓";
      showToast("Уведомления разрешены 🔔");
    } else {
      data.notifications = false;
      saveData();
      showToast("Разреши уведомления в браузере");
    }
  } catch (error) {
    showToast("Не удалось включить уведомления");
  }
}

$("notifyBtn").addEventListener("click", enableNotifications);

$("saveSettings").addEventListener("click", () => {
  data.reminderTime = $("reminderTime").value || "19:00";
  saveData();

  closeSettingsModal();
  showToast("Настройки сохранены ✓");
});

// ------------------------------
// НАПОМИНАНИЯ
// ------------------------------

function checkReminder() {
  if (!data.notifications) return;
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;

  const now = new Date();

  const currentTime =
    `${String(now.getHours()).padStart(2, "0")}:` +
    `${String(now.getMinutes()).padStart(2, "0")}`;

  const key = dateKey();

  if (
    currentTime !== data.reminderTime ||
    data.notifiedDates.includes(key)
  ) {
    return;
  }

  const day = todayNumber();

  if (day >= START && day <= END) {
    new Notification("Clean Advent ✨", {
      body: "Твоё новогоднее задание ждёт. Пора навести немного порядка!"
    });
  }

  data.notifiedDates.push(key);
  saveData();
}

setInterval(checkReminder, 15000);

// ------------------------------
// ЭКСПОРТ И СБРОС
// ------------------------------

$("exportBtn").addEventListener("click", () => {
  const file = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "clean-advent-backup.json";
  link.click();

  URL.revokeObjectURL(url);
  showToast("Резервная копия скачана ✓");
});

$("resetBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "Точно сбросить весь прогресс? Это действие нельзя отменить."
  );

  if (!confirmed) return;

  data = JSON.parse(JSON.stringify(defaultData));
  saveData();

  closeSettingsModal();
  updateApp();
  showToast("Прогресс сброшен");
});

// ------------------------------
// НИЖНЯЯ НАВИГАЦИЯ
// ------------------------------

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    const section = $(target);

    if (!section) return;

    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

// ------------------------------
// УВЕДОМЛЕНИЯ НА ЭКРАНЕ
// ------------------------------

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ------------------------------
// SERVICE WORKER
// ------------------------------

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => {
        console.error("Service Worker error:", error);
      });
  });
}

// ------------------------------
// ЗАПУСК
// ------------------------------

$("reminderTime").value = data.reminderTime || "19:00";
updateApp();
checkReminder();
