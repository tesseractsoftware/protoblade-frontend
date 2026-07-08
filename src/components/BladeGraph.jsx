import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { Line } from "react-chartjs-2";
import graphData from "../data/vki_blade.json";

ChartJS.register(
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  zoomPlugin,
);

export default function BladeGraph() {
  const surface1Data = graphData.surface1.map(([x, y]) => ({ x, y }));
  const surface2Data = graphData.surface2.map(([x, y]) => ({ x, y }));

  return (
    <Line
      data={{
        datasets: [
          {
            label: "Surface 1",
            data: surface1Data,
            fill: false,
            tension: 0,
            pointRadius: 0.5,
            borderWidth: 2,
            borderColor: "#93c5fd",
            backgroundColor: "#93c5fd",
          },
          {
            label: "Surface 2",
            data: surface2Data,
            fill: false,
            tension: 0,
            pointRadius: 0.5,
            borderWidth: 2,
            borderColor: "#fdc693",
            backgroundColor: "#fdc693",
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: "linear",
            min: 0,
            max: 0.04,
            grid: { display: false },
          },
          y: {
            type: "linear",
            min: -0.06,
            max: 0.02,
            grid: { display: false },
          },
        },
        plugins: {
          zoom: {
            pan: {
              enabled: true,
              mode: "xy",
            },
            zoom: {
              wheel: {
                enabled: true,
                speed: 0.02,
              },
              pinch: {
                enabled: true,
              },
              mode: "xy",
            },
          },
        },
      }}
    />
  );
}
