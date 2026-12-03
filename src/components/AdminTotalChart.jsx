import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function AdminTotalsChart({ users, posts, interests }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: ["Users", "Posts", "Interests"],
        datasets: [{
          label: "Total",
          data: [users, posts, interests],
          backgroundColor: "#5a3028",
          borderRadius: 6,
        }],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
      },
    });

    // Clean up the chart when this component unmounts or the totals change.
    return () => chart.destroy();
  }, [users, posts, interests]);

  return <canvas ref={canvasRef} role="img" aria-label="Orbit totals by category" />;
}

export default AdminTotalsChart;