const AGE_COLORS = ["#4f72e1", "#f53d63", "#adb7de", "#f6b143"];

const state = {
  brand: "LD",
  period: "Q4 2025",
  coverTitle: "Квартальный\nотчёт",
  coverDescription:
    "Изменения по вашим аккаунтам за квартал, сравнение с релевантными категориями. Основные изменения, рекомендации и инсайты.",
  kpiTitle: "Ключевые показатели",
  kpiSubtitle:
    "Изменения в ключевых показателях своих аккаунтов в Q4, 2025 относительно Q3, 2025",
  kpiInsight:
    "Отлично! Все аккаунты показывают устойчивый рост. Давайте посмотрим на динамику в разрезе категорий.",
  metrics: [
    { name: "Подписчики", value: "248.5K", delta: -12.5, base: "Q3 248.5K" },
    { name: "ER", value: "4.5%", delta: 12.5, base: "Q3 4.0%" },
    { name: "Просмотры", value: "9,999", delta: 0, base: "Q3 9,999" },
    { name: "Реакции", value: "9,999", delta: 12.5, base: "Q3 8,888" }
  ],
  bestHandle: "@your_brand_official",
  bestText:
    "Показал наилучшую динамику среди всех ваших аккаунтов.",
  audienceTitle: "Аудитория",
  audienceSubtitle: "Демографический анализ ваших аккаунтов",
  audienceInsight:
    "Доля женской аудитории выросла, нужно адаптировать контент с учетом этих изменений.",
  genderQ3M: 70,
  genderQ3W: 30,
  genderQ4M: 55,
  genderQ4W: 45,
  q3Age: [60, 22, 15, 3],
  q4Age: [22, 60, 15, 3]
};

const form = document.getElementById("report-form");
const statusText = document.getElementById("status");
const metricsFields = document.getElementById("metrics-fields");

function clampPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return 0;
  }
  return Math.max(0, Math.min(100, Math.round(number)));
}

function normalizePercentages(values) {
  const clean = values.map(clampPercent);
  const total = clean.reduce((sum, value) => sum + value, 0);
  if (total === 100 || total === 0) {
    return clean;
  }
  let running = 0;
  const normalized = clean.map((value, index) => {
    if (index === clean.length - 1) {
      return Math.max(0, 100 - running);
    }
    const part = Math.round((value / total) * 100);
    running += part;
    return part;
  });
  return normalized;
}

function metricDeltaClass(delta) {
  if (delta > 0) {
    return "up";
  }
  if (delta < 0) {
    return "down";
  }
  return "flat";
}

function metricDeltaText(delta) {
  if (delta > 0) {
    return `↗ ${Math.abs(delta)}%`;
  }
  if (delta < 0) {
    return `↘ ${Math.abs(delta)}%`;
  }
  return "0%";
}

function buildMetricsInputs() {
  metricsFields.innerHTML = "";
  for (let i = 0; i < 4; i += 1) {
    const block = document.createElement("div");
    block.className = "metric-input";
    block.innerHTML = `
      <h3>Метрика ${i + 1}</h3>
      <label>Название<input name="metric${i + 1}Name" type="text" /></label>
      <label>Значение (Q4)<input name="metric${i + 1}Value" type="text" /></label>
      <label>Изменение, %<input name="metric${i + 1}Delta" type="number" step="0.1" /></label>
      <label>База (Q3)<input name="metric${i + 1}Base" type="text" /></label>
    `;
    metricsFields.append(block);
  }
}

function fillForm(data) {
  form.elements.brand.value = data.brand;
  form.elements.period.value = data.period;
  form.elements.coverTitle.value = data.coverTitle;
  form.elements.coverDescription.value = data.coverDescription;
  form.elements.kpiTitle.value = data.kpiTitle;
  form.elements.kpiSubtitle.value = data.kpiSubtitle;
  form.elements.kpiInsight.value = data.kpiInsight;
  form.elements.bestHandle.value = data.bestHandle;
  form.elements.bestText.value = data.bestText;
  form.elements.audienceTitle.value = data.audienceTitle;
  form.elements.audienceSubtitle.value = data.audienceSubtitle;
  form.elements.audienceInsight.value = data.audienceInsight;

  data.metrics.forEach((metric, index) => {
    const n = index + 1;
    form.elements[`metric${n}Name`].value = metric.name;
    form.elements[`metric${n}Value`].value = metric.value;
    form.elements[`metric${n}Delta`].value = metric.delta;
    form.elements[`metric${n}Base`].value = metric.base;
  });

  form.elements.genderQ3M.value = data.genderQ3M;
  form.elements.genderQ3W.value = data.genderQ3W;
  form.elements.genderQ4M.value = data.genderQ4M;
  form.elements.genderQ4W.value = data.genderQ4W;

  form.elements.q3Age1.value = data.q3Age[0];
  form.elements.q3Age2.value = data.q3Age[1];
  form.elements.q3Age3.value = data.q3Age[2];
  form.elements.q3Age4.value = data.q3Age[3];
  form.elements.q4Age1.value = data.q4Age[0];
  form.elements.q4Age2.value = data.q4Age[1];
  form.elements.q4Age3.value = data.q4Age[2];
  form.elements.q4Age4.value = data.q4Age[3];
}

function pullDataFromForm() {
  const metrics = [];
  for (let i = 0; i < 4; i += 1) {
    const n = i + 1;
    metrics.push({
      name: form.elements[`metric${n}Name`].value.trim(),
      value: form.elements[`metric${n}Value`].value.trim(),
      delta: Number(form.elements[`metric${n}Delta`].value),
      base: form.elements[`metric${n}Base`].value.trim()
    });
  }

  const q3Age = normalizePercentages([
    form.elements.q3Age1.value,
    form.elements.q3Age2.value,
    form.elements.q3Age3.value,
    form.elements.q3Age4.value
  ]);

  const q4Age = normalizePercentages([
    form.elements.q4Age1.value,
    form.elements.q4Age2.value,
    form.elements.q4Age3.value,
    form.elements.q4Age4.value
  ]);

  const genderQ3 = normalizePercentages([
    form.elements.genderQ3M.value,
    form.elements.genderQ3W.value
  ]);
  const genderQ4 = normalizePercentages([
    form.elements.genderQ4M.value,
    form.elements.genderQ4W.value
  ]);

  state.brand = form.elements.brand.value.trim() || "LD";
  state.period = form.elements.period.value.trim() || "Q4 2025";
  state.coverTitle = form.elements.coverTitle.value.trim() || "Квартальный отчёт";
  state.coverDescription = form.elements.coverDescription.value.trim();
  state.kpiTitle = form.elements.kpiTitle.value.trim();
  state.kpiSubtitle = form.elements.kpiSubtitle.value.trim();
  state.kpiInsight = form.elements.kpiInsight.value.trim();
  state.metrics = metrics;
  state.bestHandle = form.elements.bestHandle.value.trim();
  state.bestText = form.elements.bestText.value.trim();
  state.audienceTitle = form.elements.audienceTitle.value.trim();
  state.audienceSubtitle = form.elements.audienceSubtitle.value.trim();
  state.audienceInsight = form.elements.audienceInsight.value.trim();
  state.genderQ3M = genderQ3[0];
  state.genderQ3W = genderQ3[1];
  state.genderQ4M = genderQ4[0];
  state.genderQ4W = genderQ4[1];
  state.q3Age = q3Age;
  state.q4Age = q4Age;
}

function applyTextBindings() {
  const bindings = document.querySelectorAll("[data-bind]");
  bindings.forEach((el) => {
    const key = el.dataset.bind;
    if (!(key in state)) {
      return;
    }
    const value = String(state[key]);
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
      el.value = value;
      return;
    }
  if (key === "coverTitle") {
    el.innerHTML = value.replace(/\n/g, "<br />");
    return;
  }
  el.textContent = value;
});
}

function renderMetrics() {
  const grid = document.getElementById("kpi-grid");
  grid.innerHTML = "";
  state.metrics.forEach((metric) => {
    const delta = Number(metric.delta);
    const cls = metricDeltaClass(delta);
    const card = document.createElement("article");
    card.className = "metric-card";
    card.innerHTML = `
      <h3>${metric.name || "Метрика"}</h3>
      <div class="metric-main">
        <span class="metric-value">${metric.value || "0"}</span>
        <span class="metric-delta ${cls}">${metricDeltaText(delta)}</span>
      </div>
      <p class="metric-base">${metric.base || "Q3"}</p>
    `;
    grid.append(card);
  });
}

function renderGenderBars() {
  const bars = [
    { id: "q3-men", value: state.genderQ3M },
    { id: "q3-women", value: state.genderQ3W },
    { id: "q4-men", value: state.genderQ4M },
    { id: "q4-women", value: state.genderQ4W }
  ];

  bars.forEach((item) => {
    const bar = document.getElementById(item.id);
    const height = Math.max(42, item.value * 1.8);
    bar.style.height = `${height}px`;
    bar.querySelector("span").textContent = `${item.value}%`;
  });
}

function donutGradient(values, colors) {
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  let offset = 0;
  const slices = values.map((value, index) => {
    const size = (value / total) * 360;
    const start = offset;
    offset += size;
    return `${colors[index]} ${start.toFixed(2)}deg ${offset.toFixed(2)}deg`;
  });
  return `conic-gradient(${slices.join(",")})`;
}

function renderDonut(elementId, values) {
  const donut = document.getElementById(elementId);
  donut.style.background = donutGradient(values, AGE_COLORS);
  donut.querySelectorAll(".donut-value").forEach((node) => node.remove());

  const size = donut.getBoundingClientRect().width || 160;
  const center = size / 2;
  const radius = center + 14;
  let current = -90;
  values.forEach((value) => {
    const angle = (value / 100) * 360;
    const middle = current + angle / 2;
    const rad = (middle * Math.PI) / 180;
    const x = center + Math.cos(rad) * radius;
    const y = center + Math.sin(rad) * radius;

    const mark = document.createElement("span");
    mark.className = "donut-value";
    mark.textContent = `${value}%`;
    mark.style.left = `${x}px`;
    mark.style.top = `${y}px`;
    donut.append(mark);

    current += angle;
  });
}

function renderAll() {
  applyTextBindings();
  renderMetrics();
  renderGenderBars();
  renderDonut("donut-q3", state.q3Age);
  renderDonut("donut-q4", state.q4Age);
}

async function downloadSlide(slide, filename) {
  const canvas = await html2canvas(slide, {
    scale: 2,
    backgroundColor: "#000000",
    logging: false
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
      resolve();
    }, "image/png");
  });
}

async function downloadAllSlides() {
  const slides = Array.from(document.querySelectorAll(".story-slide"));
  for (const slide of slides) {
    const filename = slide.dataset.filename || `${slide.id}.png`;
    await downloadSlide(slide, filename);
  }
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.left = "-9999px";
  document.body.append(temp);
  temp.focus();
  temp.select();
  document.execCommand("copy");
  temp.remove();
}

buildMetricsInputs();
fillForm(state);
renderAll();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  pullDataFromForm();
  renderAll();
  statusText.textContent = "Данные применены. Можно скачивать PNG.";
});

form.addEventListener("input", () => {
  pullDataFromForm();
  renderAll();
  statusText.textContent = "";
});

document.getElementById("download-all").addEventListener("click", async () => {
  statusText.textContent = "Готовлю изображения...";
  await downloadAllSlides();
  statusText.textContent = "Готово. Файлы скачаны.";
});

document.querySelectorAll(".download-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const slide = document.getElementById(button.dataset.target);
    if (!slide) {
      return;
    }
    statusText.textContent = "Готовлю изображение...";
    await downloadSlide(slide, slide.dataset.filename || `${slide.id}.png`);
    statusText.textContent = "Файл скачан.";
  });
});

document.querySelectorAll(".copy-icon[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) {
      return;
    }

    try {
      await copyToClipboard(target.textContent.trim());
      statusText.textContent = "Текст подсказки скопирован.";
    } catch {
      statusText.textContent = "Не удалось скопировать текст.";
    }
  });
});
