import React from "react";
import WidgetCard from "./WidgetCard";

export default function WidgetGrid({ category, widgets, query, onRemove, onAdd }) {
  // filter by query
  const q = (query || "").trim().toLowerCase();
  const visible = widgets.filter((w) => (w.name || "").toLowerCase().includes(q) || q === "");

  // grid layout: 3 columns on large, 2 on tablet, 1 on mobile
  return (
    <div className="widgets-grid">
      {visible.map((w) => (
        <WidgetCard
          key={w.id}
          widget={w}
          onRemove={() => onRemove(w.id)}
          onAdd={() => onAdd && onAdd({ id: Date.now().toString(), name: "New Widget", kind: "empty", data: null })}
        />
      ))}
    </div>
  );
}
