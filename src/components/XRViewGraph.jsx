import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import graphData from "../data/xr_view_data.json";

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function XRViewGraph() {
  return (
    <Line
      key={graphData.length}
      data={{
        datasets: graphData.map((line) => ({
          label: line.label,
          data: line.data,
          fill: false,
          tension: 0,
          pointRadius: 3,
          borderWidth: 2,
          borderColor: "#93c5fd",
          backgroundColor: "#93c5fd",
        })),
      }}
      options={{
        scales: {
          x: {
            type: "linear",
            min: -0.1,
            max: 1.1,
          },
          y: {
            type: "linear",
            min: 0.8,
            max: 2.2,
          },
        },
      }}
    />
  );
}
