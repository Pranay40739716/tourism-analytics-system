import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function App() {

  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/tourism-data/")
      .then(res => {

        // Show only 15 countries
        const limitedData = res.data.slice(0, 15);

        setData(limitedData);

      })
      .catch(err => console.error(err));
  }, []);

  if (data.length === 0) {
    return <h2 style={{textAlign:"center"}}>Loading Tourism Data...</h2>;
  }

  const countries = data.map(d => d.country);
  const visitors = data.map(d => d.visitors);
  const revenue = data.map(d => d.revenue);
  const months = data.map(d => d.month);

  // Chart 1
  const visitorsCountryChart = {
    labels: countries,
    datasets: [
      {
        label: "Visitors by Country",
        data: visitors,
        backgroundColor: "orange"
      }
    ]
  };

  // Chart 2
  const revenueCountryChart = {
    labels: countries,
    datasets: [
      {
        label: "Revenue by Country",
        data: revenue,
        backgroundColor: "green"
      }
    ]
  };

  // Chart 3
  const monthlyVisitorsChart = {
    labels: months,
    datasets: [
      {
        label: "Visitors per Month",
        data: visitors,
        backgroundColor: "purple"
      }
    ]
  };

  // Chart 4
  const visitorTrendChart = {
    labels: countries,
    datasets: [
      {
        label: "Visitor Trend",
        data: visitors,
        borderColor: "blue",
        backgroundColor: "lightblue"
      }
    ]
  };

  // Chart 5
  const revenueTrendChart = {
    labels: countries,
    datasets: [
      {
        label: "Revenue Trend",
        data: revenue,
        borderColor: "red",
        backgroundColor: "pink"
      }
    ]
  };

  return (

    <div style={{width:"85%", margin:"auto"}}>

      <h1 style={{textAlign:"center"}}>
        Tourism Analytics Dashboard
      </h1>

      <h2>Visitors by Country</h2>
      <Bar data={visitorsCountryChart} />

      <h2>Revenue by Country</h2>
      <Bar data={revenueCountryChart} />

      <h2>Monthly Tourism Analysis</h2>
      <Bar data={monthlyVisitorsChart} />

      <h2>Visitor Trend</h2>
      <Line data={visitorTrendChart} />

      <h2>Revenue Trend</h2>
      <Line data={revenueTrendChart} />

    </div>
  );
}

export default App;