import { useEffect, useRef } from "react";

import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Tooltip,
  Legend,
);

const createLineDataset = (label, points) => {
  return {
    label,
    data: points,
    fill: false,
    tension: 0,
    pointRadius: 0,
    borderWidth: 2,
  };
};

export default function XRViewGraph() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const data = {
      datasets: [
        createLineDataset("Hub", [
          { x: 0, y: 1 },
          { x: 1, y: 1 },
        ]),
        createLineDataset("Casing", [
          { x: 0, y: 2 },
          { x: 1, y: 2 },
        ]),
        createLineDataset("LE", [
          { x: 0.25, y: 1 },
          { x: 0.25, y: 2 },
        ]),
        createLineDataset("TE", [
          { x: 0.75, y: 1 },
          { x: 0.75, y: 2 },
        ]),
        createLineDataset("Cross 1", [
          { x: 0.25, y: 1 },
          { x: 0.75, y: 2 },
        ]),
        createLineDataset("Cross 2", [
          { x: 0.25, y: 2 },
          { x: 0.75, y: 1 },
        ]),
      ],
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: "linear",
          min: 0,
          max: 1,
          title: {
            display: true,
            text: "x",
          },
        },
        y: {
          min: 0.8,
          max: 2.2,
          title: {
            display: true,
            text: "r",
          },
        },
      },
    };

    chartRef.current = new ChartJS(canvas, {
      type: "line",
      data,
      options,
    });

    return () => {
      chartRef.current.destroy();
      chartRef.current = null;
    };
  }, []);

  return (
    <div style={{ height: "400px" }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}
