import React from "react";

export default function Topbar({ onOpenAdd, query, setQuery }) {
  return (
    <header className="topbar">
      <div className="top-left">
        <div className="logo">CNAPP</div>
        <div className="search">
          <input
            placeholder="Search anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="top-right">
        <button className="btn ghost" onClick={onOpenAdd}>
          Add Widget +
        </button>

        <div className="period">
          <select defaultValue="last2">
            <option value="last2">Last 2 days</option>
            <option value="last7">Last 7 days</option>
            <option value="last30">Last 30 days</option>
          </select>
        </div>
      </div>
    </header>
  );
}
