const STORAGE_KEY = "production-monitor-v1";
const leafletParshiot = ["בהעלותך", "שלח", "קרח", "חקת", "בלק", "פינחס", "מטות-מסעי", "דברים"];
const bookletPairs = ["תמוז-אב", "אלול-תשרי"];
const hebrewMonthPairs = ["תמוז-אב", "אלול-תשרי", "חשון-כסלו", "טבת-שבט", "אדר א-אדר ב", "ניסן-אייר", "סיון-תמוז"];
const productionStages = ["נכתב", "עבר עיצוב", "עבר הגהה", "אושר", "בוצעו הקדשות", "נשלח להדפסה", "יצא למשלוח"];
const stageDueRules = [
  { processId: "leaflets", itemIncludes: ["בהעלותך", "שלח", "קרח", "חקת", "בלק", "פינחס", "מטות-מסעי", "דברים"], stage: "עבר עיצוב", date: "2026-04-27", source: "עיצוב בהעלותך-דברים" },
  { processId: "leaflets", itemIncludes: ["בהעלותך", "שלח", "קרח", "חקת", "בלק", "פינחס", "מטות-מסעי", "דברים"], stage: "נשלח להדפסה", date: "2026-05-10", source: "דפוס בהעלותך-דברים" },
  { processId: "leaflets", itemIncludes: ["בהעלותך", "שלח", "קרח", "חקת", "בלק", "פינחס", "מטות-מסעי", "דברים"], stage: "יצא למשלוח", date: "2026-05-17", source: "שליחת עלונים בהעלותך-דברים" },
  { processId: "daily-booklets", itemIncludes: ["אלול-תשרי"], stage: "עבר עיצוב", date: "2026-04-19", source: "עיצוב והאר עינינו אלול-תשרי" },
  { processId: "daily-booklets", itemIncludes: ["תמוז-אב", "אלול-תשרי"], stage: "נשלח להדפסה", date: "2026-05-06", source: "הדפסת והאר עינינו תמוז-תשרי" },
  { processId: "daily-booklets", itemIncludes: ["תמוז-אב", "אלול-תשרי"], stage: "יצא למשלוח", date: "2026-05-26", source: "שליחת והאר עינינו תמוז-תשרי" },
  { processId: "daily-booklets", itemIncludes: ["תמוז-אב", "אלול-תשרי"], stage: "בוצעו הקדשות", date: "2026-04-16", source: "הקדשות והאר עינינו אדר-סיוון" },
  { processId: "daily-booklets", itemIncludes: ["חשון-כסלו"], stage: "עבר עיצוב", date: "2026-07-19", source: "עיצוב והאר עינינו חשון-כסלו" },
  { processId: "daily-booklets", itemIncludes: ["חשון-כסלו", "טבת-שבט"], stage: "בוצעו הקדשות", date: "2026-08-10", source: "הקדשות והאר עינינו חשון-שבט" },
  { processId: "daily-booklets", itemIncludes: ["חשון-כסלו", "טבת-שבט"], stage: "נשלח להדפסה", date: "2026-08-27", source: "דפוס והאר עינינו" },
  { processId: "daily-booklets", itemIncludes: ["חשון-כסלו", "טבת-שבט"], stage: "יצא למשלוח", date: "2026-09-16", source: "שליחת והאר עינינו חשון-שבט" },
];
const defaultMilestones = [
  { id: "m-2026-04-14-1", date: "2026-04-14", weekday: "שלישי", domain: "והאר עינינו", task: "קמפיין ספר חדש והאר עינינו" },
  { id: "m-2026-04-16-1", date: "2026-04-16", weekday: "חמישי", domain: "והאר עינינו", task: "הקדשות והאר עינינו אדר-סיוון" },
  { id: "m-2026-04-19-1", date: "2026-04-19", weekday: "ראשון", domain: "והאר עינינו", task: "עיצוב והאר עינינו אלול-תשרי" },
  { id: "m-2026-04-27-1", date: "2026-04-27", weekday: "שני", domain: "עלונים", task: "עיצוב בהעלותך-דברים" },
  { id: "m-2026-05-06-1", date: "2026-05-06", weekday: "רביעי", domain: "והאר עינינו", task: "הדפסת והאר עינינו תמוז-תשרי" },
  { id: "m-2026-05-10-1", date: "2026-05-10", weekday: "ראשון", domain: "עלונים", task: "דפוס בהעלותך-דברים" },
  { id: "m-2026-05-17-1", date: "2026-05-17", weekday: "ראשון", domain: "עלונים", task: "שליחת עלונים בהעלותך-דברים" },
  { id: "m-2026-05-18-1", date: "2026-05-18", weekday: "שני", domain: "והאר עינינו", task: "עיטוף והאר עינינו תמוז-תשרי" },
  { id: "m-2026-05-26-1", date: "2026-05-26", weekday: "שלישי", domain: "והאר עינינו", task: "שליחת והאר עינינו תמוז-תשרי" },
  { id: "m-2026-05-29-1", date: "2026-05-29", weekday: "שישי", domain: "עלונים", task: "תחילת סבב בהעלותך-דברים" },
  { id: "m-2026-06-07-1", date: "2026-06-07", weekday: "ראשון", domain: "והאר עינינו", task: "בעיות הפצה והאר עינינו תמוז-חשון" },
  { id: "m-2026-06-11-1", date: "2026-06-11", weekday: "חמישי", domain: "והאר עינינו", task: "קמפיין ספר חדש והאר עינינו" },
  { id: "m-2026-06-16-1", date: "2026-06-16", weekday: "שלישי", domain: "והאר עינינו", task: "תחילת ספרון כפול והאר עינינו" },
  { id: "m-2026-07-19-1", date: "2026-07-19", weekday: "ראשון", domain: "והאר עינינו", task: "עיצוב והאר עינינו חשון-כסלו + שליחת תוכן לרב טבת-שבט" },
  { id: "m-2026-08-09-1", date: "2026-08-09", weekday: "ראשון", domain: "והאר עינינו", task: "עיצוב והאר עינינו" },
  { id: "m-2026-08-10-1", date: "2026-08-10", weekday: "שני", domain: "והאר עינינו", task: "הקדשות והאר עינינו חשון-שבט" },
  { id: "m-2026-08-11-1", date: "2026-08-11", weekday: "שלישי", domain: "והאר עינינו", task: "קמפיין ספר חדש והאר עינינו" },
  { id: "m-2026-08-27-1", date: "2026-08-27", weekday: "חמישי", domain: "והאר עינינו", task: "דפוס והאר עינינו" },
  { id: "m-2026-09-10-1", date: "2026-09-10", weekday: "חמישי", domain: "והאר עינינו", task: "עיטוף והאר עינינו" },
  { id: "m-2026-09-16-1", date: "2026-09-16", weekday: "רביעי", domain: "והאר עינינו", task: "שליחת והאר עינינו חשון-שבט" },
  { id: "m-2026-10-04-1", date: "2026-10-04", weekday: "ראשון", domain: "והאר עינינו", task: "בעיות הפצה והאר עינינו חשון-שבט" },
  { id: "m-2026-10-08-1", date: "2026-10-08", weekday: "חמישי", domain: "והאר עינינו", task: "קמפיין ספר חדש והאר עינינו" },
];
const yearlyParshiot = [
  "בהעלותך",
  "שלח",
  "קרח",
  "חקת",
  "בלק",
  "פינחס",
  "מטות-מסעי",
  "דברים",
  "ואתחנן",
  "עקב",
  "ראה",
  "שופטים",
  "כי תצא",
  "כי תבוא",
  "ניצבים-וילך",
  "האזינו",
  "וזאת הברכה",
  "בראשית",
  "נח",
  "לך לך",
  "וירא",
  "חיי שרה",
  "תולדות",
  "ויצא",
  "וישלח",
  "וישב",
  "מקץ",
  "ויגש",
  "ויחי",
  "שמות",
  "וארא",
  "בא",
  "בשלח",
  "יתרו",
  "משפטים",
  "תרומה",
  "תצוה",
  "כי תשא",
  "ויקהל-פקודי",
  "ויקרא",
  "צו",
  "שמיני",
  "תזריע-מצורע",
  "אחרי מות-קדושים",
  "אמור",
  "בהר-בחוקותי",
  "במדבר",
  "נשא",
];

function generateId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const defaultProcesses = [
  {
    id: "leaflets",
    name: "הדפסת עלונים",
    description: "עלונים לפי פרשות השבוע, מבהעלותך עד דברים",
    stages: productionStages,
    items: leafletParshiot.map((parasha) => ({
      id: generateId(),
      name: `עלון פרשת ${parasha}`,
      notes: "",
      criticalDate: "",
      delayReason: "",
      completedStages: [],
      createdAt: new Date().toISOString(),
    })),
  },
  {
    id: "daily-booklets",
    name: "ספרוני לימוד יומי",
    description: "ספרונים דו-חודשיים לפי חודשים עבריים",
    stages: productionStages,
    items: bookletPairs.map((pair) => ({
      id: generateId(),
      name: `ספרון ${pair}`,
      notes: "",
      criticalDate: "",
      delayReason: "",
      completedStages: [],
      createdAt: new Date().toISOString(),
    })),
  },
];

const pageConfig = {
  defaultProcessId: document.body.dataset.defaultProcess || "",
  singleProcessId: document.body.dataset.singleProcess || "",
};

const els = {
  seedDemoBtn: document.querySelector("#seedDemoBtn"),
  resetDataBtn: document.querySelector("#resetDataBtn"),
  statsGrid: document.querySelector("#statsGrid"),
  processList: document.querySelector("#processList"),
  milestoneList: document.querySelector("#milestoneList"),
  processSelect: document.querySelector("#processSelect"),
  activeProcessTitle: document.querySelector("#activeProcessTitle"),
  activeProcessMeta: document.querySelector("#activeProcessMeta"),
  activeProgressValue: document.querySelector("#activeProgressValue"),
  stageSummary: document.querySelector("#stageSummary"),
  itemList: document.querySelector("#itemList"),
  itemForm: document.querySelector("#itemForm"),
  itemName: document.querySelector("#itemName"),
  itemNotes: document.querySelector("#itemNotes"),
  criticalDate: document.querySelector("#criticalDate"),
  searchInput: document.querySelector("#searchInput"),
  statusFilter: document.querySelector("#statusFilter"),
  addNextLeafletBatchBtn: document.querySelector("#addNextLeafletBatchBtn"),
  printReportBtn: document.querySelector("#printReportBtn"),
  exportCsvBtn: document.querySelector("#exportCsvBtn"),
  processCardTemplate: document.querySelector("#processCardTemplate"),
  itemCardTemplate: document.querySelector("#itemCardTemplate"),
};

let data = loadData();
let activeProcessId = getInitialProcessId();

init();

function init() {
  els.seedDemoBtn.addEventListener("click", seedDemoProgress);
  els.resetDataBtn.addEventListener("click", resetData);
  els.itemForm.addEventListener("submit", handleAddItem);
  els.searchInput.addEventListener("input", renderActiveProcess);
  els.statusFilter.addEventListener("change", renderActiveProcess);
  els.addNextLeafletBatchBtn.addEventListener("click", addNextBatchForActiveProcess);
  els.printReportBtn.addEventListener("click", printActiveProcessReport);
  els.exportCsvBtn.addEventListener("click", exportActiveProcessCsv);
  renderApp();
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const normalizedData = normalizeData(JSON.parse(raw));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedData));
      return normalizedData;
    }
  } catch (error) {
    console.error(error);
  }
  return cloneDefaultData();
}

function normalizeData(savedData) {
  if (!savedData?.processes) return cloneDefaultData();

  return {
    ...savedData,
    milestones: normalizeMilestones(savedData.milestones),
    processes: savedData.processes.map((process) => {
      if (process.id === "daily-booklets") return normalizeBookletProcess(process);
      if (process.id !== "leaflets" || process.items.length !== leafletParshiot.length) return normalizeProductionProcess(process);
      const hasGenericNames = process.items.every((item, index) => item.name === `עלון ${index + 1}`);
      if (!hasGenericNames) return normalizeProductionProcess(process);

      return {
        ...process,
        description: "עלונים לפי פרשות השבוע, מבהעלותך עד דברים",
        items: process.items.map((item, index) => ({
          ...item,
          criticalDate: item.criticalDate || "",
          delayReason: item.delayReason || "",
          name: `עלון פרשת ${leafletParshiot[index]}`,
          trackingName: item.trackingName || `עלון פרשת ${leafletParshiot[index]}`,
        })),
      };
    }),
  };
}

function normalizeProductionProcess(process) {
  return {
    ...process,
    items: process.items.map((item) => ({
      ...item,
      trackingName: item.trackingName || item.name,
      criticalDate: item.criticalDate || "",
      delayReason: item.delayReason || "",
      completedStages: Array.isArray(item.completedStages) ? item.completedStages : [],
    })),
  };
}

function normalizeMilestones(savedMilestones) {
  const current = Array.isArray(savedMilestones) ? savedMilestones : [];
  const currentIds = new Set(current.map((milestone) => milestone.id));
  return [...current, ...defaultMilestones.filter((milestone) => !currentIds.has(milestone.id))]
    .map((milestone) => ({ ...milestone, done: Boolean(milestone.done), delayReason: milestone.delayReason || "" }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function normalizeBookletProcess(process) {
  const singleMonthNames = ["ספרון חודש תמוז", "ספרון חודש אב", "ספרון חודש אלול", "ספרון חודש תשרי"];
  const oldDemoNames = ["ספרון יום א", "ספרון יום ב", "ספרון יום ג"];
  const hasSingleMonths = process.items.length === singleMonthNames.length && process.items.every((item, index) => item.name === singleMonthNames[index]);
  const hasOldDemoNames = process.items.length === oldDemoNames.length && process.items.every((item, index) => item.name === oldDemoNames[index]);

  if (!hasSingleMonths && !hasOldDemoNames) {
      return {
        ...process,
        description: "ספרונים דו-חודשיים לפי חודשים עבריים",
        stages: productionStages,
        items: process.items.map((item) => ({
          ...item,
          trackingName: item.trackingName || item.name,
          criticalDate: item.criticalDate || "",
          delayReason: item.delayReason || "",
          completedStages: normalizeCompletedStages(item.completedStages),
        })),
      };
  }

  return {
    ...process,
    description: "ספרונים דו-חודשיים לפי חודשים עבריים",
    stages: productionStages,
    items: bookletPairs.map((pair, index) => ({
      id: process.items[index]?.id || generateId(),
      name: `ספרון ${pair}`,
      trackingName: process.items[index]?.trackingName || `ספרון ${pair}`,
      notes: process.items[index]?.notes || "",
      criticalDate: process.items[index]?.criticalDate || "",
      delayReason: process.items[index]?.delayReason || "",
      completedStages: normalizeCompletedStages(process.items[index]?.completedStages || []),
      createdAt: process.items[index]?.createdAt || new Date().toISOString(),
    })),
  };
}

function normalizeCompletedStages(completedStages) {
  const stages = Array.isArray(completedStages) ? completedStages : [];
  const stageMap = {
    "עיצוב": "עבר עיצוב",
    "הגהה": "עבר הגהה",
  };

  return [...new Set(stages.map((stage) => stageMap[stage] || stage).filter((stage) => productionStages.includes(stage)))];
}

function cloneDefaultData() {
  return {
    milestones: defaultMilestones.map((milestone) => ({ ...milestone, done: false, delayReason: "" })),
    processes: defaultProcesses.map((process) => ({
      ...process,
      items: process.items.map((item) => ({ ...item, trackingName: item.trackingName || item.name, criticalDate: item.criticalDate || "", delayReason: item.delayReason || "", completedStages: [...item.completedStages] })),
    })),
  };
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderApp() {
  const visibleProcesses = getVisibleProcesses();
  if (!visibleProcesses.some((process) => process.id === activeProcessId) && visibleProcesses[0]) {
    activeProcessId = visibleProcesses[0].id;
  }
  renderStats();
  renderProcessList();
  renderMilestones();
  renderProcessSelect();
  renderActiveProcess();
}

function renderStats() {
  const visibleProcesses = getVisibleProcesses();
  const allItems = visibleProcesses.flatMap((process) => process.items.map((item) => ({ process, item })));
  const totalItems = allItems.length;
  const doneItems = allItems.filter(({ process, item }) => getItemPercent(process, item) === 100).length;
  const overallPercent = getOverallPercent(visibleProcesses);
  const openItems = totalItems - doneItems;
  const criticalItems = allItems.filter(({ process, item }) => getDateStatus(item, process) !== "").length;
  const openMilestones = getOpenMilestones().length;

  els.statsGrid.innerHTML = [
    { label: "התקדמות כללית", value: `${overallPercent}%` },
    { label: "תהליכים", value: visibleProcesses.length },
    { label: "פריטים פתוחים", value: openItems },
    { label: "תאריכים קריטיים", value: criticalItems + openMilestones },
  ]
    .map((stat) => `<article class="stat-card"><span>${stat.label}</span><strong>${stat.value}</strong></article>`)
    .join("");
}

function renderProcessList() {
  els.processList.innerHTML = "";

  getVisibleProcesses().forEach((process) => {
    const fragment = els.processCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".process-card");
    const button = fragment.querySelector(".process-button");
    const name = fragment.querySelector(".process-name");
    const percent = fragment.querySelector(".process-percent");
    const bar = fragment.querySelector(".process-progress span");
    const meta = fragment.querySelector(".process-meta");
    const processPercent = getProcessPercent(process);

    card.classList.toggle("active", process.id === activeProcessId);
    name.textContent = process.name;
    percent.textContent = `${processPercent}%`;
    bar.style.width = `${processPercent}%`;
    meta.textContent = `${process.items.length} פריטים | ${process.stages.length} שלבים`;

    button.addEventListener("click", () => {
      activeProcessId = process.id;
      els.searchInput.value = "";
      els.statusFilter.value = "all";
      renderApp();
    });

    els.processList.appendChild(fragment);
  });
}

function renderMilestones() {
  const milestones = [...(data.milestones || [])].sort((a, b) => a.date.localeCompare(b.date));
  const visibleDomains = new Set(getVisibleProcesses().map(getProcessDomain).filter(Boolean));
  const visibleMilestones = milestones
    .filter((milestone) => !milestone.done)
    .filter((milestone) => !visibleDomains.size || visibleDomains.has(milestone.domain))
    .slice(0, 8);

  if (!visibleMilestones.length) {
    els.milestoneList.innerHTML = `<div class="empty-state">אין תאריכים פתוחים.</div>`;
    return;
  }

  els.milestoneList.innerHTML = "";
  visibleMilestones.forEach((milestone) => {
    const article = document.createElement("article");
    article.className = `milestone-card ${getMilestoneStatus(milestone)}`;
    article.innerHTML = `
      <div>
        <strong>צריך להתבצע עד ${escapeHtml(formatDate(milestone.date))} | ${escapeHtml(milestone.weekday)}</strong>
        <span>${escapeHtml(milestone.domain)}</span>
      </div>
      <p>${escapeHtml(milestone.task)}</p>
      <label class="delay-control compact">
        סיבת עיכוב / ניתוח איחור
        <textarea rows="2" placeholder="מה גרם לעיכוב">${escapeHtml(milestone.delayReason || "")}</textarea>
      </label>
      <button class="ghost-btn" type="button">בוצע</button>
    `;
    article.querySelector("textarea").addEventListener("change", (event) => updateMilestone(milestone.id, { delayReason: event.target.value }));
    article.querySelector("button").addEventListener("click", () => markMilestoneDone(milestone.id));
    els.milestoneList.appendChild(article);
  });
}

function renderProcessSelect() {
  els.processSelect.innerHTML = getVisibleProcesses()
    .map((process) => `<option value="${process.id}">${process.name}</option>`)
    .join("");
  els.processSelect.value = activeProcessId;
}

function renderActiveProcess() {
  const process = getActiveProcess();
  if (!process) {
    els.activeProcessTitle.textContent = "אין תהליך להצגה";
    els.activeProcessMeta.textContent = "";
    els.itemList.innerHTML = `<div class="empty-state">לא נמצאו תהליכים.</div>`;
    return;
  }

  const processPercent = getProcessPercent(process);
  els.activeProcessTitle.textContent = process.name;
  els.activeProcessMeta.textContent = process.description;
  els.activeProgressValue.textContent = `${processPercent}%`;
  document.querySelector(".progress-ring").style.setProperty("--progress", `${processPercent}%`);
  renderBatchAction(process);

  renderStageSummary(process);
  renderItemList(process);
}

function renderBatchAction(process) {
  if (process.id !== "leaflets" && process.id !== "daily-booklets") {
    els.addNextLeafletBatchBtn.hidden = true;
    return;
  }

  const nextBatch = process.id === "leaflets" ? getNextLeafletBatch(process) : getNextBookletBatch(process);
  els.addNextLeafletBatchBtn.hidden = nextBatch.length === 0;
  if (!nextBatch.length) {
    els.addNextLeafletBatchBtn.textContent = process.id === "leaflets" ? "כל הפרשות כבר פתוחות" : "כל הספרונים כבר פתוחים";
    return;
  }
  els.addNextLeafletBatchBtn.textContent =
    process.id === "leaflets" ? `פתיחת ${nextBatch.length} עלונים הבאים` : `פתיחת ${nextBatch.length} ספרונים הבאים`;
}

function renderStageSummary(process) {
  els.stageSummary.innerHTML = process.stages
    .map((stage) => {
      const completeCount = process.items.filter((item) => item.completedStages.includes(stage)).length;
      const percent = process.items.length ? Math.round((completeCount / process.items.length) * 100) : 0;
      return `<article class="stage-pill"><span>${stage}</span><strong>${completeCount}/${process.items.length} | ${percent}%</strong></article>`;
    })
    .join("");
}

function renderItemList(process) {
  const filteredItems = getFilteredItems(process);
  els.itemList.innerHTML = "";

  if (!filteredItems.length) {
    els.itemList.innerHTML = `<div class="empty-state">אין פריטים שמתאימים לסינון הנוכחי.</div>`;
    return;
  }

  filteredItems.forEach((item) => {
    const fragment = els.itemCardTemplate.content.cloneNode(true);
    const title = fragment.querySelector(".item-title");
    const notes = fragment.querySelector(".item-notes");
    const date = fragment.querySelector(".item-date");
    const percent = fragment.querySelector(".item-percent");
    const progressRing = fragment.querySelector(".item-progress-ring");
    const progress = fragment.querySelector(".item-progress span");
    const checks = fragment.querySelector(".stage-checks");
    const nameInput = fragment.querySelector(".item-name-input");
    const criticalDateInput = fragment.querySelector(".critical-date-input");
    const delayReasonInput = fragment.querySelector(".delay-reason-input");
    const completeBtn = fragment.querySelector(".complete-btn");
    const clearBtn = fragment.querySelector(".clear-btn");
    const deleteBtn = fragment.querySelector(".delete-btn");
    const itemPercent = getItemPercent(process, item);

    title.textContent = item.name;
    notes.textContent = item.notes || "אין הערות";
    date.textContent = buildDateText(item, process);
    date.className = `item-date ${getDateStatus(item, process)}`;
    percent.textContent = `${itemPercent}%`;
    progressRing.style.setProperty("--item-progress", `${itemPercent}%`);
    progress.style.width = `${itemPercent}%`;
    nameInput.value = item.name || "";
    nameInput.addEventListener("change", () => updateItem(process.id, item.id, { name: nameInput.value.trim() || item.name }));
    criticalDateInput.value = item.criticalDate || "";
    criticalDateInput.addEventListener("change", () => updateItem(process.id, item.id, { criticalDate: criticalDateInput.value }));
    delayReasonInput.value = item.delayReason || "";
    delayReasonInput.addEventListener("change", () => updateItem(process.id, item.id, { delayReason: delayReasonInput.value }));

    checks.innerHTML = "";
    process.stages.forEach((stage) => {
      const stageDue = getStageDue(process, item, stage);
      const label = document.createElement("label");
      label.className = "stage-check";
      if (stageDue && getStageDueStatus(stageDue, item.completedStages.includes(stage)) === "overdue") label.classList.add("overdue");
      if (stageDue && getStageDueStatus(stageDue, item.completedStages.includes(stage)) === "soon") label.classList.add("soon");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.completedStages.includes(stage);
      checkbox.addEventListener("change", () => toggleStage(process.id, item.id, stage, checkbox.checked));
      const span = document.createElement("span");
      span.innerHTML = stageDue
        ? `${escapeHtml(stage)} <small>עד ${escapeHtml(formatDate(stageDue.date))}</small>`
        : escapeHtml(stage);
      label.append(checkbox, span);
      checks.appendChild(label);
    });

    completeBtn.addEventListener("click", () => setItemStages(process.id, item.id, process.stages));
    clearBtn.addEventListener("click", () => setItemStages(process.id, item.id, []));
    deleteBtn.addEventListener("click", () => deleteItem(process.id, item.id));

    els.itemList.appendChild(fragment);
  });
}

function getFilteredItems(process) {
  const search = els.searchInput.value.trim().toLowerCase();
  const statusFilter = els.statusFilter.value;

  return process.items
    .filter((item) => {
      const haystack = `${item.name} ${item.notes}`.toLowerCase();
      return search ? haystack.includes(search) : true;
    })
    .filter((item) => {
      if (statusFilter === "all") return true;
      const isDone = getItemPercent(process, item) === 100;
      return statusFilter === "done" ? isDone : !isDone;
    });
}

function buildDateText(item, process) {
  if (!item.criticalDate) return "לא הוגדר תאריך יעד";
  const status = getDateStatus(item, process);
  const label = status === "overdue" ? "באיחור" : status === "soon" ? "קרוב" : "מתוכנן";
  return `צריך להתבצע עד ${formatDate(item.criticalDate)} | ${label}`;
}

function getDateStatus(item, process) {
  if (!item.criticalDate || getItemPercent(process, item) === 100) return "";
  const todayKey = toDateKey(new Date());
  const daysLeft = getDaysBetween(todayKey, item.criticalDate);
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 7) return "soon";
  return "";
}

function getStageDue(process, item, stage) {
  const trackingName = item.trackingName || item.name;
  return stageDueRules.find((rule) => {
    if (rule.processId !== process.id || rule.stage !== stage) return false;
    return rule.itemIncludes.some((text) => trackingName.includes(text));
  });
}

function getStageDueStatus(stageDue, isDone) {
  if (!stageDue || isDone) return "";
  const todayKey = toDateKey(new Date());
  const daysLeft = getDaysBetween(todayKey, stageDue.date);
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 7) return "soon";
  return "";
}

function getMilestoneStatus(milestone) {
  if (milestone.done) return "";
  const todayKey = toDateKey(new Date());
  const daysLeft = getDaysBetween(todayKey, milestone.date);
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 7) return "soon";
  return "";
}

function getOpenMilestones() {
  const visibleDomains = new Set(getVisibleProcesses().map(getProcessDomain).filter(Boolean));
  return (data.milestones || []).filter((milestone) => {
    const isVisible = !visibleDomains.size || visibleDomains.has(milestone.domain);
    return isVisible && !milestone.done && getMilestoneStatus(milestone) !== "";
  });
}

function markMilestoneDone(milestoneId) {
  data = {
    ...data,
    milestones: (data.milestones || []).map((milestone) => (milestone.id === milestoneId ? { ...milestone, done: true } : milestone)),
  };
  saveData();
  renderApp();
}

function updateMilestone(milestoneId, updates) {
  data = {
    ...data,
    milestones: (data.milestones || []).map((milestone) => (milestone.id === milestoneId ? { ...milestone, ...updates } : milestone)),
  };
  saveData();
  renderApp();
}

function formatDate(dateString) {
  if (!dateString) return "";
  return new Intl.DateTimeFormat("he-IL", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(`${dateString}T00:00:00`));
}

function toDateKey(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function getDaysBetween(fromDateKey, toDateKeyValue) {
  const from = new Date(`${fromDateKey}T00:00:00`);
  const to = new Date(`${toDateKeyValue}T00:00:00`);
  return Math.round((to - from) / 86400000);
}

function handleAddItem(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const processId = `${formData.get("processId") || ""}`;
  const name = `${formData.get("itemName") || ""}`.trim();
  const notes = `${formData.get("itemNotes") || ""}`.trim();
  const criticalDate = `${formData.get("criticalDate") || ""}`.trim();
  if (!name) return;

  data.processes = data.processes.map((process) => {
    if (process.id !== processId) return process;
    return {
      ...process,
      items: [
        {
          id: generateId(),
          name,
          trackingName: name,
          notes,
          criticalDate,
          delayReason: "",
          completedStages: [],
          createdAt: new Date().toISOString(),
        },
        ...process.items,
      ],
    };
  });

  activeProcessId = processId;
  els.itemForm.reset();
  els.processSelect.value = activeProcessId;
  saveData();
  renderApp();
}

function toggleStage(processId, itemId, stage, checked) {
  data.processes = data.processes.map((process) => {
    if (process.id !== processId) return process;
    return {
      ...process,
      items: process.items.map((item) => {
        if (item.id !== itemId) return item;
        const nextStages = checked
          ? [...new Set([...item.completedStages, stage])]
          : item.completedStages.filter((completedStage) => completedStage !== stage);
        return { ...item, completedStages: nextStages };
      }),
    };
  });
  saveData();
  renderApp();
}

function updateItem(processId, itemId, updates) {
  data.processes = data.processes.map((process) => {
    if (process.id !== processId) return process;
    return {
      ...process,
      items: process.items.map((item) => (item.id === itemId ? { ...item, ...updates } : item)),
    };
  });
  saveData();
  renderApp();
}

function setItemStages(processId, itemId, stages) {
  data.processes = data.processes.map((process) => {
    if (process.id !== processId) return process;
    return {
      ...process,
      items: process.items.map((item) => (item.id === itemId ? { ...item, completedStages: [...stages] } : item)),
    };
  });
  saveData();
  renderApp();
}

function deleteItem(processId, itemId) {
  const confirmed = window.confirm("למחוק את הפריט הזה?");
  if (!confirmed) return;

  data.processes = data.processes.map((process) => {
    if (process.id !== processId) return process;
    return { ...process, items: process.items.filter((item) => item.id !== itemId) };
  });
  saveData();
  renderApp();
}

function seedDemoProgress() {
  const leaflets = data.processes.find((process) => process.id === "leaflets");
  const booklets = data.processes.find((process) => process.id === "daily-booklets");

  if (leaflets) {
    leaflets.items = leaflets.items.map((item, index) => ({
      ...item,
      criticalDate: item.criticalDate || "",
      delayReason: item.delayReason || "",
      completedStages: leaflets.stages.slice(0, Math.max(0, leaflets.stages.length - index)),
      notes: index === 0 ? "מוכן לשליחה לבית הדפוס" : item.notes,
    }));
  }

  if (booklets) {
    booklets.items = booklets.items.map((item, index) => ({
      ...item,
      criticalDate: item.criticalDate || "",
      delayReason: item.delayReason || "",
      completedStages: booklets.stages.slice(0, Math.max(0, booklets.stages.length - index)),
    }));
  }

  saveData();
  renderApp();
}

function resetData() {
  const confirmed = window.confirm("לאפס את כל הנתונים ולהחזיר את ברירת המחדל?");
  if (!confirmed) return;
  data = cloneDefaultData();
  activeProcessId = data.processes[0]?.id || "";
  saveData();
  renderApp();
}

function printActiveProcessReport() {
  const process = getActiveProcess();
  if (!process) return;
  const reportWindow = window.open("", "_blank");
  if (!reportWindow) {
    window.alert("הדפדפן חסם פתיחת חלון להדפסה.");
    return;
  }

  const rows = process.items
    .map((item) => {
      const percent = getItemPercent(process, item);
      const completed = process.stages.filter((stage) => item.completedStages.includes(stage)).join(", ") || "אין";
      const missing = process.stages
        .filter((stage) => !item.completedStages.includes(stage))
        .map((stage) => {
          const stageDue = getStageDue(process, item, stage);
          return stageDue ? `${stage} עד ${formatDate(stageDue.date)}` : stage;
        })
        .join(", ") || "אין";
      return `
        <tr>
          <td>${escapeHtml(item.name)}</td>
          <td>${percent}%</td>
          <td>${escapeHtml(item.criticalDate ? formatDate(item.criticalDate) : "")}</td>
          <td>${escapeHtml(completed)}</td>
          <td>${escapeHtml(missing)}</td>
          <td>${escapeHtml(item.notes || "")}</td>
          <td>${escapeHtml(item.delayReason || "")}</td>
        </tr>
      `;
    })
    .join("");
  const milestoneRows = getMilestonesForProcess(process)
    .map((milestone) => `
      <tr>
        <td>${escapeHtml(formatDate(milestone.date))}</td>
        <td>${escapeHtml(milestone.weekday)}</td>
        <td>${escapeHtml(milestone.domain)}</td>
        <td>${escapeHtml(milestone.task)}</td>
        <td>${milestone.done ? "בוצע" : "פתוח"}</td>
        <td>${escapeHtml(milestone.delayReason || "")}</td>
      </tr>
    `)
    .join("");

  reportWindow.document.write(`
    <!DOCTYPE html>
    <html lang="he" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <title>דוח ${escapeHtml(process.name)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 24px; color: #18202a; }
          h1 { margin: 0 0 6px; }
          p { margin: 0 0 18px; color: #667085; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #d9e1df; padding: 9px; text-align: right; vertical-align: top; }
          th { background: #eef4f2; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(process.name)}</h1>
        <p>${escapeHtml(process.description)} | התקדמות: ${getProcessPercent(process)}% | הופק: ${formatDate(toDateKey(new Date()))}</p>
        <table>
          <thead>
            <tr>
              <th>פריט</th>
              <th>התקדמות</th>
              <th>תאריך קריטי</th>
              <th>בוצע</th>
              <th>נותר</th>
              <th>הערות</th>
              <th>סיבת עיכוב</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <h2>תאריכים קריטיים</h2>
        <table>
          <thead>
            <tr>
              <th>תאריך</th>
              <th>יום</th>
              <th>תחום</th>
              <th>משימה</th>
              <th>סטטוס</th>
              <th>סיבת עיכוב</th>
            </tr>
          </thead>
          <tbody>${milestoneRows || `<tr><td colspan="6">אין תאריכים לתהליך הזה</td></tr>`}</tbody>
        </table>
      </body>
    </html>
  `);
  reportWindow.document.close();
  reportWindow.focus();
  reportWindow.print();
}

function exportActiveProcessCsv() {
  const process = getActiveProcess();
  if (!process) return;
  const headers = ["פריט", "התקדמות", "צריך להתבצע עד", "בוצע", "נותר", "הערות", "סיבת עיכוב"];
  const rows = process.items.map((item) => [
    item.name,
    `${getItemPercent(process, item)}%`,
    item.criticalDate ? formatDate(item.criticalDate) : "",
    process.stages.filter((stage) => item.completedStages.includes(stage)).join(", "),
    process.stages
      .filter((stage) => !item.completedStages.includes(stage))
      .map((stage) => {
        const stageDue = getStageDue(process, item, stage);
        return stageDue ? `${stage} עד ${formatDate(stageDue.date)}` : stage;
      })
      .join(", "),
    item.notes || "",
    item.delayReason || "",
  ]);
  const milestoneRows = getMilestonesForProcess(process).map((milestone) => [
    "תאריך קריטי",
    "",
    formatDate(milestone.date),
    milestone.done ? "בוצע" : "פתוח",
    milestone.task,
    milestone.domain,
    milestone.delayReason || "",
  ]);
  const csv = [headers, ...rows, [], ["סוג", "התקדמות", "תאריך", "סטטוס", "משימה", "תחום", "סיבת עיכוב"], ...milestoneRows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${process.name}-report.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function getMilestonesForProcess(process) {
  const domain = getProcessDomain(process);
  return (data.milestones || [])
    .filter((milestone) => milestone.domain === domain)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getVisibleProcesses() {
  if (!pageConfig.singleProcessId) return data.processes;
  return data.processes.filter((process) => process.id === pageConfig.singleProcessId);
}

function getInitialProcessId() {
  if (pageConfig.defaultProcessId && data.processes.some((process) => process.id === pageConfig.defaultProcessId)) {
    return pageConfig.defaultProcessId;
  }
  return getVisibleProcesses()[0]?.id || data.processes[0]?.id || "";
}

function getProcessDomain(process) {
  if (process?.id === "leaflets") return "עלונים";
  if (process?.id === "daily-booklets") return "והאר עינינו";
  return "";
}

function escapeHtml(value) {
  return `${value}`
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeCsv(value) {
  return `"${`${value}`.replace(/"/g, '""')}"`;
}

function addNextBatchForActiveProcess() {
  const process = getActiveProcess();
  if (!process) return;
  if (process.id === "leaflets") addNextLeafletBatch();
  if (process.id === "daily-booklets") addNextBookletBatch();
}

function addNextLeafletBatch() {
  const leaflets = data.processes.find((process) => process.id === "leaflets");
  if (!leaflets) return;

  const nextBatch = getNextLeafletBatch(leaflets);
  if (!nextBatch.length) {
    window.alert("כל הפרשות ברשימה כבר פתוחות.");
    return;
  }

  data.processes = data.processes.map((process) => {
    if (process.id !== "leaflets") return process;
    return {
      ...process,
      items: [
        ...nextBatch.map((parasha) => ({
          id: generateId(),
          name: `עלון פרשת ${parasha}`,
          trackingName: `עלון פרשת ${parasha}`,
          notes: "",
          criticalDate: "",
          delayReason: "",
          completedStages: [],
          createdAt: new Date().toISOString(),
        })),
        ...process.items,
      ],
    };
  });

  activeProcessId = "leaflets";
  saveData();
  renderApp();
}

function addNextBookletBatch() {
  const booklets = data.processes.find((process) => process.id === "daily-booklets");
  if (!booklets) return;

  const nextBatch = getNextBookletBatch(booklets);
  if (!nextBatch.length) {
    window.alert("כל הספרונים ברשימה כבר פתוחים.");
    return;
  }

  data.processes = data.processes.map((process) => {
    if (process.id !== "daily-booklets") return process;
    return {
      ...process,
      items: [
        ...nextBatch.map((pair) => ({
          id: generateId(),
          name: `ספרון ${pair}`,
          trackingName: `ספרון ${pair}`,
          notes: "",
          criticalDate: "",
          delayReason: "",
          completedStages: [],
          createdAt: new Date().toISOString(),
        })),
        ...process.items,
      ],
    };
  });

  activeProcessId = "daily-booklets";
  saveData();
  renderApp();
}

function getNextLeafletBatch(process) {
  const openedParshiot = process.items
    .map((item) => getParashaFromItemName(item.trackingName || item.name))
    .filter(Boolean);
  const openedIndexes = openedParshiot
    .map((parasha) => yearlyParshiot.indexOf(parasha))
    .filter((index) => index >= 0);
  const nextStart = openedIndexes.length ? Math.max(...openedIndexes) + 1 : 0;
  return yearlyParshiot.slice(nextStart, nextStart + 8);
}

function getNextBookletBatch(process) {
  const openedPairs = process.items
    .map((item) => getBookletPairFromItemName(item.trackingName || item.name))
    .filter(Boolean);
  const openedIndexes = openedPairs
    .map((pair) => hebrewMonthPairs.indexOf(pair))
    .filter((index) => index >= 0);
  const nextStart = openedIndexes.length ? Math.max(...openedIndexes) + 1 : 0;
  return hebrewMonthPairs.slice(nextStart, nextStart + 2);
}

function getParashaFromItemName(name) {
  return `${name}`.replace(/^עלון פרשת\s+/, "").trim();
}

function getBookletPairFromItemName(name) {
  return `${name}`.replace(/^ספרון\s+/, "").replace(/^חודש\s+/, "").trim();
}

function getActiveProcess() {
  return data.processes.find((process) => process.id === activeProcessId);
}

function getOverallPercent(processes = data.processes) {
  const allStageCounts = processes.reduce(
    (total, process) => total + process.items.length * process.stages.length,
    0
  );
  const completedStageCounts = processes.reduce(
    (total, process) => total + process.items.reduce((sum, item) => sum + item.completedStages.length, 0),
    0
  );
  return allStageCounts ? Math.round((completedStageCounts / allStageCounts) * 100) : 0;
}

function getProcessPercent(process) {
  const totalStages = process.items.length * process.stages.length;
  const completedStages = process.items.reduce((sum, item) => sum + item.completedStages.length, 0);
  return totalStages ? Math.round((completedStages / totalStages) * 100) : 0;
}

function getItemPercent(process, item) {
  return process.stages.length ? Math.round((item.completedStages.length / process.stages.length) * 100) : 0;
}
