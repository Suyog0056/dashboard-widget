// src/components/WidgetDrawer.jsx
import React, { useState } from "react";

const categories = {
  CSPM: ["Cloud Accounts", "Cloud Account Risk Assessment"],
  CWPP: ["Top 5 Namespace Specific Alerts", "Workload Alerts"],
  Image: ["Image Risk Assessment", "Image Security Issues"],
  Ticket: ["Ticket Overview", "Ticket Status"],
};

export default function WidgetDrawer({ open, onClose, onConfirm }) {
  const [activeTab, setActiveTab] = useState("CSPM");
  const [selectedWidgets, setSelectedWidgets] = useState({});

  if (!open) return null;

  const handleToggle = (widgetName) => {
    setSelectedWidgets((prev) => {
      const exists = prev[widgetName];
      if (exists) {
        const copy = { ...prev };
        delete copy[widgetName];
        return copy;
      } else {
        return {
          ...prev,
          [widgetName]: { title: widgetName, type: "Text" },
        };
      }
    });
  };

  const handleChange = (widgetName, field, value) => {
    setSelectedWidgets((prev) => ({
      ...prev,
      [widgetName]: {
        ...prev[widgetName],
        [field]: value,
      },
    }));
  };

  const handleConfirm = () => {
    onConfirm(Object.values(selectedWidgets));
    setSelectedWidgets({});
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      {/* Drawer */}
      <div className="bg-white w-[400px] h-full flex flex-col shadow-xl animate-slideIn">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Add Widget</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-black">
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              className={`flex-1 px-3 py-2 text-sm font-medium ${
                activeTab === cat
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {categories[activeTab].map((widgetName) => {
            const isSelected = selectedWidgets[widgetName];
            return (
              <div key={widgetName} className="border p-2 rounded">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={!!isSelected}
                    onChange={() => handleToggle(widgetName)}
                  />
                  <span>{widgetName}</span>
                </label>

                {isSelected && (
                  <div className="mt-2 space-y-2">
                    <input
                      type="text"
                      className="w-full border p-1 rounded"
                      placeholder="Widget Title"
                      value={isSelected.title}
                      onChange={(e) =>
                        handleChange(widgetName, "title", e.target.value)
                      }
                    />
                    <select
                      className="w-full border p-1 rounded"
                      value={isSelected.type}
                      onChange={(e) =>
                        handleChange(widgetName, "type", e.target.value)
                      }
                    >
                      <option value="Text">Text Only</option>
                      <option value="Donut">Donut</option>
                      <option value="Bar">Bar</option>
                      <option value="Line">Line</option>
                    </select>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 border-t px-4 py-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
