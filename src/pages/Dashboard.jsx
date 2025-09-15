import React, { useState } from "react";
import WidgetCard from "./WidgetCard";
import WidgetDrawer from "./WidgetDrawer";

export default function Dashboard() {
  const [widgets, setWidgets] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddWidget = (newWidgets) => {
    setWidgets((prev) => [...prev, ...newWidgets]);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Executive Dashboard</h2>
        <button
          onClick={() => setDrawerOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          + Add Widget
        </button>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {widgets.map((w, idx) => (
          <WidgetCard key={idx} widget={w} />
        ))}
      </div>

      {/* Drawer */}
      <WidgetDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onConfirm={handleAddWidget}
      />
    </div>
  );
}
