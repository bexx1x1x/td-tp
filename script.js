const levels = [
  { id: 1, title: "Уровень 1 — едва заметный", magnitude: "Магнитуда ~1–2",
    building: ["Здание остаётся целым.","Колебания фиксируются только приборами.","Нет трещин."],
    people: ["Никто ничего не чувствует.","Лёгкая вибрация пола.","Без тревоги."],
    effects: ["Повреждений нет.","Нет последствий.","Только научные наблюдения."],
    intensity: "soft", damage: 0
  },
  { id: 2, title: "Уровень 2 — очень слабый", magnitude: "Магнитуда ~2–3",
    building: ["Лёгкие колебания.","Предметы не двигаются.","Конструкция цела."],
    people: ["Слабое покачивание.","Некоторые замечают.","Минимальная тревога."],
    effects: ["Повреждений нет.","Редко упоминается.","Напоминание о сейсмичности."],
    intensity: "soft", damage: 0
  },
  { id: 3, title: "Уровень 3 — слабый", magnitude: "Магнитуда ~3–4",
    building: ["Небольшое раскачивание.","Лёгкий звон посуды.","Незначительные напряжения."],
    people: ["Хорошо ощущается.","Некоторые пугаются.","Короткая тревога."],
    effects: ["Повреждений нет.","Мелкие трещинки.","Местные новости."],
    intensity: "soft", damage: 0.1
  },
  { id: 4, title: "Уровень 4 — умеренный", magnitude: "Магнитуда ~4–5",
    building: ["Заметное раскачивание.","Мелкие трещины.","Смещение подвесных элементов."],
    people: ["Все чувствуют.","Некоторые выбегают.","Ощущение опасности."],
    effects: ["Лёгкие повреждения.","Редкие фасадные трещины.","Рекомендован осмотр."],
    intensity: "soft", damage: 0.2
  },
  { id: 5, title: "Уровень 5 — довольно сильный", magnitude: "Магнитуда ~5–5.5",
    building: ["Деформация верхних этажей.","Трещины в перегородках.","Отрыв лёгких элементов."],
    people: ["Сильный страх.","Трудно стоять.","Стремление эвакуироваться."],
    effects: ["Локальные повреждения.","Падение предметов.","Нужен инженерный осмотр."],
    intensity: "medium", damage: 0.35
  },
  { id: 6, title: "Уровень 6 — сильный", magnitude: "Магнитуда ~5.5–6",
    building: ["Изгиб здания.","Трещины в стенах.","Повреждение лестниц."],
    people: ["Трудно двигаться.","Паника.","Срабатывает оповещение."],
    effects: ["Серьёзные повреждения.","Локальные обрушения.","Временное закрытие здания."],
    intensity: "medium", damage: 0.5
  },
  { id: 7, title: "Уровень 7 — очень сильный", magnitude: "Магнитуда ~6–6.5",
    building: ["Перекосы.","Трещины через этажи.","Обрушение фасада."],
    people: ["Сильный страх.","Трудно идти.","Стресс у всех."],
    effects: ["Структурные повреждения.","Потеря несущей способности.","Нужен ремонт."],
    intensity: "medium", damage: 0.65
  },
  { id: 8, title: "Уровень 8 — разрушительный", magnitude: "Магнитуда ~6.5–7",
    building: ["Деформация каркаса.","Глубокие трещины.","Обрушения этажей."],
    people: ["Паника.","Люди падают.","Высокий риск травм."],
    effects: ["Серьёзные разрушения.","Аварийность.","Большие потери."],
    intensity: "strong", damage: 0.8
  },
  { id: 9, title: "Уровень 9 — крайне разрушительный", magnitude: "Магнитуда ~7–7.5",
    building: ["Перекос каркаса.","Разрушение секций.","Повреждение фундамента."],
    people: ["Шок.","Травмы.","Эвакуация затруднена."],
    effects: ["Масштабные разрушения.","Не восстановить.","Урон инфраструктуре."],
    intensity: "strong", damage: 0.9
  },
  { id: 10, title: "Уровень 10 — катастрофический", magnitude: "Магнитуда ~7.5–8",
    building: ["Потеря устойчивости.","Обрушение этажей.","Деформация несущих элементов."],
    people: ["Опасность жизни.","Много пострадавших.","Катастрофа."],
    effects: ["Полное разрушение.","Отключение коммуникаций.","Спасательные работы."],
    intensity: "strong", damage: 1
  },
  { id: 11, title: "Уровень 11 — огромная катастрофа", magnitude: "Магнитуда ~8–8.5",
    building: ["Почти полное разрушение.","Остатки каркаса.","Завалы вокруг."],
    people: ["Массовые разрушения.","Шок.","Нужна помощь извне."],
    effects: ["Город разрушен.","Долгое восстановление.","Социальные последствия."],
    intensity: "strong", damage: 1
  },
  { id: 12, title: "Уровень 12 — максимальная катастрофа", magnitude: ">8.5",
    building: ["Полное разрушение.","Каркас обрушен.","Завалы."],
    people: ["Крайняя опасность.","Психологические последствия.","Гуманитарная катастрофа."],
    effects: ["Тотальные разрушения.","Большие потери.","Многолетнее восстановление."],
    intensity: "strong", damage: 1
  }
];

const levelsGrid = document.getElementById("levelsGrid");
const buildingEl = document.getElementById("building");
const cracksEl = document.getElementById("cracks");
const infoTitle = document.getElementById("infoTitle");
const infoMagnitude = document.getElementById("infoMagnitude");
const infoBuilding = document.getElementById("infoBuilding");
const infoPeople = document.getElementById("infoPeople");
const infoEffects = document.getElementById("infoEffects");

levels.forEach(level => {
  const btn = document.createElement("button");
  btn.className = "level-btn";
  btn.textContent = level.id;
  btn.dataset.levelId = level.id;
  levelsGrid.appendChild(btn);
});

function createWindows(container, cols = 3, rows = 7) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const w = document.createElement("div");
      w.className = "window";
      container.appendChild(w);
    }
  }
}

createWindows(document.getElementById("frontWindows"), 3, 7);
createWindows(document.getElementById("sideWindows"), 2, 7);

function setList(listEl, items) {
  listEl.innerHTML = "";
  items.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    listEl.appendChild(li);
  });
}

function updateBuildingVisual(level) {
  buildingEl.classList.remove("shake-soft", "shake-medium", "shake-strong");

  if (level.intensity === "soft") buildingEl.classList.add("shake-soft");
  if (level.intensity === "medium") buildingEl.classList.add("shake-medium");
  if (level.intensity === "strong") buildingEl.classList.add("shake-strong");

  const tilt = level.damage * 10;
  const shift = level.damage * 10;

  buildingEl.style.transform =
    `translateX(-50%) rotateY(-18deg) translateX(${shift}px) rotateZ(${tilt}deg)`;

  cracksEl.style.opacity = level.damage > 0.2 ? Math.min(1, level.damage + 0.2) : 0;

  const contrast = 1 + level.damage * 0.6;
  const brightness = 1 - level.damage * 0.3;
  buildingEl.style.filter = `contrast(${contrast}) brightness(${brightness})`;
}

function updateInfo(level) {
  infoTitle.textContent = level.title;
  infoMagnitude.textContent = level.magnitude;
  setList(infoBuilding, level.building);
  setList(infoPeople, level.people);
  setList(infoEffects, level.effects);
}

function setActiveButton(levelId) {
  document.querySelectorAll(".level-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.levelId) === levelId);
  });
}

levelsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  const id = Number(btn.dataset.levelId);
  const level = levels.find(l => l.id === id);

  setActiveButton(id);
  updateBuildingVisual(level);
  updateInfo(level);
});

const initialLevel = levels[2];
setActiveButton(initialLevel.id);
updateBuildingVisual(initialLevel);
updateInfo(initialLevel);
