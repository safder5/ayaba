import dynamic from "next/dynamic";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function ChartRenderer({ chartConfig }: { chartConfig: any }) {
  if (!chartConfig || chartConfig.error) {
    return (
      <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
        <p className="text-red-600">
          Error loading chart: {chartConfig?.error || "Unknown error"}
        </p>
      </div>
    );
  }
  try {
    const plotlyData = JSON.parse(chartConfig);
    return (
      <div className="w-full h-[400px]">
        <Plot
          data={plotlyData.data}
          layout={{
            ...plotlyData.layout,
            autosize: true,
            height: 400,
          }}
          config={{
            responsive: true,
            displayModeBar: true,
            displaylogo: false,
          }}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    );
  } catch (error) {
    if (error instanceof Error) {
      return (
        <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
          <p className="text-red-600">
            Failed to render chart: {error.message}{" "}
          </p>
        </div>
      );
    }
  }
}
