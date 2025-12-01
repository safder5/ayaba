// @ts-nocheck
import React, { useState } from "react";
import ChartRenderer from "./ChartRenderer";
import DashboardView from "./DashboardView";

// Main Results Component
export default function ResultsDisplay({ results }) {
  if (!results) return null;

  return (
    <div className="space-y-8 mt-8">
      {/* Metadata Section */}
      <MetadataCard metadata={results.metadata} />

      {/* Data Preview Table */}
      <DataPreviewTable preview={results.preview} />

      {/* Column Statistics */}
      <ColumnStatistics statistics={results.statistics} />

      {results.suggestions && results.suggestions.length > 0 && (
        <DashboardView
          suggestions={results.suggestions}
          insights={results.insights || []}
          metadata={results.metadata}
        />
      )}
      {/* {results.suggestions && results.suggestions.length > 0 && (
        <ChartSuggestions suggestions={results.suggestions} />
      )} */}
    </div>
  );
}

// Metadata Card Component
function MetadataCard({ metadata }) {
  return (
    <div className="bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        📊 File Overview
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="Filename" value={metadata.filename} />
        <StatBox label="Total Rows" value={metadata.rows.toLocaleString()} />
        <StatBox label="Total Columns" value={metadata.columns} />
        <StatBox
          label="File Size"
          value={`${(metadata.file_size_bytes / 1024).toFixed(1)} KB`}
        />
      </div>
    </div>
  );
}

// Small stat box helper
function StatBox({ label, value }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-lg font-semibold text-gray-900 mt-1">{value}</p>
    </div>
  );
}

// Data Preview Table
function DataPreviewTable({ preview }) {
  if (!preview || preview.length === 0) return null;

  const columns = Object.keys(preview[0]);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">
          🔍 Data Preview (First 10 Rows)
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                #
              </th>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {preview.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-500 font-medium">
                  {idx + 1}
                </td>
                {columns.map((col) => (
                  <td
                    key={col}
                    className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap"
                  >
                    {row[col] !== null && row[col] !== undefined
                      ? String(row[col])
                      : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Column Statistics Component
function ColumnStatistics({ statistics }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">
          📈 Column Statistics
        </h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(statistics).map(([colName, stats]) => (
          <ColumnCard key={colName} columnName={colName} stats={stats} />
        ))}
      </div>
    </div>
  );
}

// Individual Column Card
function ColumnCard({ columnName, stats }) {
  const getTypeColor = (type) => {
    switch (type) {
      case "numeric":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "categorical":
        return "bg-green-100 text-green-800 border-green-200";
      case "datetime":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "numeric":
        return "🔢";
      case "categorical":
        return "🏷️";
      case "datetime":
        return "📅";
      default:
        return "📝";
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow">
      {/* Column Name & Type */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="font-bold text-gray-800 text-lg truncate flex-1"
          title={columnName}
        >
          {columnName}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeColor(
            stats.type
          )}`}
        >
          {getTypeIcon(stats.type)} {stats.type}
        </span>
      </div>

      {/* Basic Stats */}
      <div className="space-y-2 mb-4">
        <InfoRow
          label="Total Values"
          value={stats.total_count.toLocaleString()}
        />
        <InfoRow
          label="Null Values"
          value={`${stats.null_count} (${stats.null_percentage}%)`}
          highlight={stats.null_count > 0 ? "text-orange-600" : "text-gray-700"}
        />
        <InfoRow
          label="Unique Values"
          value={stats.unique_count.toLocaleString()}
        />
      </div>

      {/* Type-Specific Stats */}
      {stats.type === "numeric" && <NumericStats stats={stats} />}
      {stats.type === "categorical" && <CategoricalStats stats={stats} />}
      {stats.type === "datetime" && <DatetimeStats stats={stats} />}

      {/* Sample Values */}
      {stats.sample_values && stats.sample_values.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">Sample Values:</p>
          <div className="flex flex-wrap gap-2">
            {stats.sample_values.slice(0, 3).map((val, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Helper component for info rows
function InfoRow({ label, value, highlight = "text-gray-700" }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}:</span>
      <span className={`font-medium ${highlight}`}>{value}</span>
    </div>
  );
}

// Numeric-specific stats
function NumericStats({ stats }) {
  return (
    <div className="bg-blue-50 rounded-lg p-3 space-y-2">
      <p className="text-xs font-semibold text-blue-800 mb-2">
        Numerical Analysis
      </p>
      <InfoRow label="Mean" value={stats.mean?.toFixed(2) ?? "N/A"} />
      <InfoRow label="Median" value={stats.median?.toFixed(2) ?? "N/A"} />
      <InfoRow label="Std Dev" value={stats.std?.toFixed(2) ?? "N/A"} />
      <InfoRow label="Min" value={stats.min?.toFixed(2) ?? "N/A"} />
      <InfoRow label="Max" value={stats.max?.toFixed(2) ?? "N/A"} />
    </div>
  );
}

// Categorical-specific stats
function CategoricalStats({ stats }) {
  return (
    <div className="bg-green-50 rounded-lg p-3">
      <p className="text-xs font-semibold text-green-800 mb-2">Top Values</p>
      <div className="space-y-1">
        {stats.top_values?.slice(0, 3).map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span className="text-gray-700 truncate flex-1" title={item.value}>
              {item.value}
            </span>
            <span className="font-medium text-green-700 ml-2">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Datetime-specific stats
function DatetimeStats({ stats }) {
  return (
    <div className="bg-purple-50 rounded-lg p-3 space-y-2">
      <p className="text-xs font-semibold text-purple-800 mb-2">Date Range</p>
      <InfoRow
        label="Earliest"
        value={
          stats.min_date ? new Date(stats.min_date).toLocaleDateString() : "N/A"
        }
      />
      <InfoRow
        label="Latest"
        value={
          stats.max_date ? new Date(stats.max_date).toLocaleDateString() : "N/A"
        }
      />
      {stats.date_range_days !== undefined && (
        <InfoRow label="Span" value={`${stats.date_range_days} days`} />
      )}
    </div>
  );
}
function ChartSuggestions({ suggestions }) {
  const [selectedCharts, setSelectedCharts] = useState([]);
  const [showCharts, setShowCharts] = useState(false);

  const toggleChart = (index) => {
    setSelectedCharts((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const selectedSuggestions = suggestions.filter((_, idx) =>
    selectedCharts.includes(idx)
  );
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-linear-to-r from-green-50 to-emerald-50 border-b border-green-200">
        <h2 className="text-xl font-bold text-gray-800">
          💡 AI Chart Recommendations ({selectedCharts.length} selected)
        </h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((suggestion, idx) => (
          <SuggestionCard
            key={idx}
            suggestion={suggestion}
            index={idx}
            isSelected={selectedCharts.includes(idx)}
            onToggle={toggleChart}
          />
        ))}
      </div>

      {selectedCharts.length > 0 && (
        <div className="px-6 py-4 bg-gray-50 border-t">
          <button
            onClick={() => {
              /* Generate dashboard */
              setShowCharts(!showCharts);
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Generate Dashboard with {selectedCharts.length} Charts
          </button>
        </div>
      )}
      {showCharts && selectedSuggestions.length > 0 && (
        <div className="p-6 bg-gray-50 border-t space-y-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            📊 Your Dashboard
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {selectedSuggestions.map((suggestion, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-4">
                <h4 className="font-semibold text-gray-800 mb-2">
                  {suggestion.title}
                </h4>
                <ChartRenderer chartConfig={suggestion.chart_config} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SuggestionCard({ suggestion, index, isSelected, onToggle }) {
  const priorityColors = {
    high: "bg-red-100 text-red-800 border-red-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    low: "bg-green-100 text-green-800 border-green-200",
  };

  return (
    <div
      className={`border rounded-lg p-5 cursor-pointer transition-all ${
        isSelected
          ? "border-blue-500 bg-blue-50 shadow-lg"
          : "border-gray-200 hover:shadow-lg"
      }`}
      onClick={() => onToggle(index)}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg text-gray-800">{suggestion.title}</h3>
        <input
          type="checkbox"
          checked={isSelected}
          readOnly
          className="w-5 h-5"
        />
      </div>

      {/* Rest of your existing card content */}
      <div className="space-y-2 text-sm">
        <p className="text-gray-600">
          <strong>Chart:</strong> {suggestion.chart_type}
        </p>
        <p className="text-gray-600">
          <strong>X:</strong> {suggestion.x_axis}
        </p>
        <p className="text-gray-600">
          <strong>Y:</strong> {suggestion.y_axis}
        </p>
        <p className="text-gray-700 mt-3 italic">{suggestion.insight}</p>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            priorityColors[suggestion.priority] || "bg-gray-100"
          }`}
        >
          {suggestion.priority}
        </span>
      </div>
    </div>
  );
}
