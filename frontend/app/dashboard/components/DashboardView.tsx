// @ts-nocheck
import React, { useState } from "react";
import ChartRenderer from "./ChartRenderer";

export default function DashboardView({ suggestions, insights, metadata }) {
  const [selectedCharts, setSelectedCharts] = useState([]);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'full'

  const toggleChart = (index) => {
    setSelectedCharts((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const selectedSuggestions = suggestions.filter((_, idx) =>
    selectedCharts.includes(idx)
  );

  return (
    <div className="space-y-6">
      {/* AI Insights Section */}
      {insights && insights.length > 0 && (
        <div className="bg-linear-to-r from-purple-50 to-pink-50 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 bg-white/50 backdrop-blur-sm border-b border-purple-200">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">💡</span>
              AI-Powered Insights
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Key findings from your data analysis
            </p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {insights.map((insight, idx) => (
              <InsightCard key={idx} insight={insight} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Chart Selection Section */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 bg-linear-to-r from-blue-50 to-cyan-50 border-b border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                📊 Recommended Visualizations
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Select charts to add to your dashboard ({selectedCharts.length}{" "}
                selected)
              </p>
            </div>
            {selectedCharts.length > 0 && (
              <button
                onClick={() => setSelectedCharts([])}
                className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {suggestions.map((suggestion, idx) => (
            <ChartSelectionCard
              key={idx}
              suggestion={suggestion}
              index={idx}
              isSelected={selectedCharts.includes(idx)}
              onToggle={toggleChart}
            />
          ))}
        </div>
      </div>

      {/* Dashboard Preview Section */}
      {selectedCharts.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 bg-linear-to-r from-green-50 to-emerald-50 border-b border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  🎨 Your Dashboard Preview
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {metadata?.filename} • {selectedCharts.length} chart
                  {selectedCharts.length > 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-4 py-2 rounded-lg transition ${
                    viewMode === "grid"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Grid View
                </button>
                <button
                  onClick={() => setViewMode("full")}
                  className={`px-4 py-2 rounded-lg transition ${
                    viewMode === "full"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Full Width
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50">
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 lg:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              {selectedSuggestions.map((suggestion, idx) => (
                <ChartCard
                  key={idx}
                  suggestion={suggestion}
                  viewMode={viewMode}
                />
              ))}
            </div>
          </div>

          {/* Export Button */}
          <div className="px-6 py-4 bg-gray-100 border-t border-gray-200 flex justify-end gap-3">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium">
              📥 Export as HTML
            </button>
            <button className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition font-medium">
              📊 Export as PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Insight Card Component
function InsightCard({ insight, index }) {
  const colors = [
    "from-blue-500 to-blue-600",
    "from-purple-500 to-purple-600",
    "from-pink-500 to-pink-600",
    "from-orange-500 to-orange-600",
    "from-teal-500 to-teal-600",
  ];

  const bgColor = colors[index % colors.length];

  return (
    <div className="relative group">
      <div
        className={`absolute inset-0 bg-linear-to-br ${bgColor} rounded-lg blur-sm group-hover:blur-md transition-all`}
      ></div>
      <div className="relative bg-white rounded-lg p-5 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
        <div className="flex items-start gap-3">
          <div
            className={`w-8 h-8 rounded-full bg-linear-to-br ${bgColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
          >
            {index + 1}
          </div>
          <p className="text-gray-700 leading-relaxed text-sm">{insight}</p>
        </div>
      </div>
    </div>
  );
}

// Chart Selection Card
function ChartSelectionCard({ suggestion, index, isSelected, onToggle }) {
  const priorityColors = {
    high: "bg-red-100 text-red-800 border-red-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    low: "bg-green-100 text-green-800 border-green-200",
  };

  return (
    <div
      onClick={() => onToggle(index)}
      className={`relative cursor-pointer rounded-lg border-2 p-5 transition-all duration-200 ${
        isSelected
          ? "border-blue-500 bg-blue-50 shadow-lg"
          : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
      }`}
    >
      {/* Checkbox */}
      <div className="absolute top-3 right-3">
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected
              ? "bg-blue-500 border-blue-500"
              : "bg-white border-gray-300"
          }`}
        >
          {isSelected && (
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="pr-8">
        <h3 className="font-bold text-gray-800 text-lg mb-2">
          {suggestion.title}
        </h3>

        <div className="space-y-1 text-sm text-gray-600 mb-3">
          <p>
            <span className="font-medium">Type:</span> {suggestion.chart_type}
          </p>
          <p>
            <span className="font-medium">X:</span> {suggestion.x_axis}
          </p>
          <p>
            <span className="font-medium">Y:</span> {suggestion.y_axis}
          </p>
        </div>

        <p className="text-sm text-gray-700 italic bg-white/50 p-3 rounded-md">
          {suggestion.insight}
        </p>

        <div className="mt-3">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${
              priorityColors[suggestion.priority] ||
              "border-gray-300 bg-gray-50"
            }`}
          >
            {suggestion.priority} priority
          </span>
        </div>
      </div>
    </div>
  );
}

// Chart Card for Dashboard
function ChartCard({ suggestion, viewMode }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800">{suggestion.title}</h3>
        <p className="text-xs text-gray-500 mt-1">{suggestion.insight}</p>
      </div>
      <div className={`p-4 ${viewMode === "full" ? "h-[500px]" : "h-[400px]"}`}>
        <ChartRenderer chartConfig={suggestion.chart_config} />
      </div>
    </div>
  );
}
