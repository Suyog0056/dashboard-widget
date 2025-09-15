import React, { useState } from "react";
import Topbar from "./components/topbar";
import WidgetGrid from "./components/WidgetGrid";
import WidgetDrawer from "./components/WidgetDrawer";
import store from "./store";

export default function App() {
  const [state, setState] = useState(store.state);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("cspm");
  const [query, setQuery] = useState("");

  // subscribe-like: when store.save happens externally, we can reload state.
  function refresh() {
    setState({ ...store.state });
  }

  function openDrawer(catId) {
    setActiveCategory(catId);
    setDrawerOpen(true);
  }

  return (
    <div className="app-shell">
      <Topbar onOpenAdd={() => setDrawerOpen(true)} query={query} setQuery={setQuery} />

      <main className="main-content">
        <div className="page-title">
          <h1>CNAPP Dashboard</h1>
        </div>

        <div className="categories">
          {Object.values(state.categories).map((cat) => (
            <section key={cat.id} className="category-card">
              <div className="category-header">
                <h2>{cat.name}</h2>
                <div className="category-actions">
                  <button className="ghost" onClick={() => openDrawer(cat.id)}>
                    + Add Widget
                  </button>
                </div>
              </div>

              <WidgetGrid
                category={cat}
                widgets={cat.widgetIds.map((id) => state.widgets[id]).filter(Boolean)}
                query={query}
                onRemove={(wId) => {
                  store.removeWidgetFromCategory(wId, cat.id);
                  refresh();
                }}
                onAdd={(w) => {
                  store.addWidget(w, cat.id);
                  refresh();
                }}
              />
            </section>
          ))}
        </div>
      </main>

      <WidgetDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        categories={state.categories}
        widgets={state.widgets}
        activeCategory={activeCategory}
        onToggle={(widgetId, include) => {
          store.toggleWidgetInCategory(widgetId, activeCategory, include);
          setState({ ...store.state });
        }}
        onConfirm={() => {
          setDrawerOpen(false);
          setState({ ...store.state });
        }}
      />
    </div>
  );
}
