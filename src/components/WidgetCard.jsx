import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#e11d48", "#f59e0b", "#9ca3af", "#10b981"]; // red, amber, gray, green

function Donut({ data }) {
  const chart = [
    { name: "Connected", value: data.connected },
    { name: "Not Connected", value: data.notConnected }
  ];
  return (
    <ResponsiveContainer width="100%" height={120}>
      <PieChart>
        <Pie data={chart} dataKey="value" innerRadius={38} outerRadius={56} paddingAngle={2}>
          {chart.map((entry, index) => (
            <Cell key={index} fill={index === 0 ? "#2563eb" : "#dbeafe"} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

function Ring({ data }) {
  const entries = [
    { name: "Failed", value: data.failed, color: "#ef4444" },
    { name: "Warning", value: data.warning, color: "#f59e0b" },
    { name: "Not Available", value: data.notAvailable, color: "#c7c7c7" },
    { name: "Passed", value: data.passed, color: "#10b981" }
  ];
  return (
    <ResponsiveContainer width="100%" height={120}>
      <PieChart>
        <Pie data={entries} dataKey="value" innerRadius={34} outerRadius={56} paddingAngle={2}>
          {entries.map((e, i) => (
            <Cell key={i} fill={e.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

function VulnBar({ data }) {
  // render a horizontal stacked bar from data
  const total = Object.values(data).reduce((s, v) => s + v, 0) || 1;
  const parts = [
    { k: "critical", v: data.critical, color: "#7f1d1d" },
    { k: "high", v: data.high, color: "#b91c1c" },
    { k: "medium", v: data.medium, color: "#f59e0b" },
    { k: "low", v: data.low, color: "#9ca3af" }
  ];
  return (
    <div className="vulnbar">
      {parts.map((p) => (
        <div
          key={p.k}
          className="vseg"
          style={{ width: `${(p.v / total) * 100}%`, background: p.color }}
          title={`${p.k} — ${p.v}`}
        />
      ))}
    </div>
  );
}

export default function WidgetCard({ widget, onRemove, onAdd }) {
  const { kind } = widget;

  return (
    <div className="widget-card">
      <div className="widget-top">
        <div className="widget-title">{widget.name}</div>
        <div className="widget-controls">
          {kind !== "add-placeholder" && (
            <button className="icon-btn" onClick={onRemove} title="Remove from category">
              ✖
            </button>
          )}
        </div>
      </div>

      <div className="widget-body">
        {kind === "donut" && <Donut data={widget.data} />}
        {kind === "ring" && <Ring data={widget.data} />}
        {kind === "vulnbar" && (
          <>
            <div className="muted small">Total Vulnerabilities</div>
            <div className="big-number">{Object.values(widget.data).reduce((s, v) => s + v, 0)}</div>
            <VulnBar data={widget.data} />
            <div className="legends">
              <span><strong>Critical</strong> ({widget.data.critical})</span>
              <span><strong>High</strong> ({widget.data.high})</span>
            </div>
          </>
        )}
        {kind === "empty" && (
          <div className="empty-state">
            <div className="empty-ico">📈</div>
            <div className="muted">No Graph data available!</div>
          </div>
        )}
        {kind === "add-placeholder" && (
          <div className="add-placeholder" onClick={onAdd}>
            <div className="plus">+ Add Widget</div>
          </div>
        )}
      </div>
    </div>
  );
}
