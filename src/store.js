// src/store.js
const STORAGE_KEY = "dashboard_state_v1";

const persisted = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
})();

const initialState = persisted || {
  categories: {
    cspm: { id: "cspm", name: "CSPM Executive Dashboard", widgetIds: ["w1", "w2", "wEmpty"] },
    cwpp: { id: "cwpp", name: "CWPP Dashboard", widgetIds: ["w3", "w4", "wEmpty2"] },
    registry: { id: "registry", name: "Registry Scan", widgetIds: ["w5","w6"] }
  },
  widgets: {
    w1: {
      id: "w1",
      name: "Cloud Accounts",
      kind: "donut",
      data: { connected: 2, notConnected: 2 }
    },
    w2: {
      id: "w2",
      name: "Cloud Account Risk Assessment",
      kind: "ring",
      data: { failed: 1689, warning: 681, notAvailable: 36, passed: 7253 }
    },
    w3: {
      id: "w3",
      name: "Top 5 Namespace Specific Alerts",
      kind: "empty",
      data: null
    },
    w4: {
      id: "w4",
      name: "Workload Alerts",
      kind: "empty",
      data: null
    },
    w5: {
      id: "w5",
      name: "Image Risk Assessment",
      kind: "vulnbar",
      data: { critical: 9, high: 150, medium: 300, low: 1000 }
    },
    w6: {
      id: "w6",
      name: "Image Security Issues",
      kind: "vulnbar",
      data: { critical: 2, high: 2, medium: 1, low: 0 }
    },
    wEmpty: { id: "wEmpty", name: "+ Add Widget", kind: "add-placeholder" },
    wEmpty2: { id: "wEmpty2", name: "+ Add Widget", kind: "add-placeholder" }
  }
};

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

export default {
  state: initialState,
  addWidget(widget, categoryId) {
    this.state.widgets[widget.id] = widget;
    if (this.state.categories[categoryId]) {
      this.state.categories[categoryId].widgetIds.push(widget.id);
    }
    save(this.state);
  },
  removeWidgetFromCategory(widgetId, categoryId) {
    const arr = this.state.categories[categoryId].widgetIds || [];
    this.state.categories[categoryId].widgetIds = arr.filter((w) => w !== widgetId);
    save(this.state);
  },
  toggleWidgetInCategory(widgetId, categoryId, include) {
    const arr = this.state.categories[categoryId].widgetIds || [];
    if (include && !arr.includes(widgetId)) arr.push(widgetId);
    if (!include) this.state.categories[categoryId].widgetIds = arr.filter((w) => w !== widgetId);
    save(this.state);
  },
  deleteWidget(widgetId) {
    delete this.state.widgets[widgetId];
    Object.values(this.state.categories).forEach((cat) => {
      cat.widgetIds = cat.widgetIds.filter((w) => w !== widgetId);
    });
    save(this.state);
  },
  addCategory(cat) {
    this.state.categories[cat.id] = cat;
    save(this.state);
  }
};
