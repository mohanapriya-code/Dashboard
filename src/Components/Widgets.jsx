import React from "react";
import "./Widgets.css";
import Source from "./Source.json";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

import { Doughnut, Line } from "react-chartjs-2";
import ImageRisk from "./ImageRisk";
import PieChart from "./PieChart";
import { FaPlus } from "react-icons/fa6";
import { useState } from "react";
import DashboardNav from "./DashboardNav";
import { FaTimes } from "react-icons/fa";

const Widgets = ({ input, setInput }) => {
  const [data, setData] = useState(Source.data);
  const [showForm, setShowForm] = useState(false);
  const [newChart, setNewChart] = useState({
    name: "CSPM Executive Dashboard",
    title: "",
    labels: "",
    values: "",
  });
  const handleAdd = () => {
    setShowForm(true);
  };
  let handleForm = () => {
    setShowForm(false);
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, title, labels, values } = newChart;

    const labelArray = labels.split(",").map((label) => label.trim());
    const valueArray = values.split(",").map((value) => parseInt(value.trim()));

    const updatedData = [...data];
    const dashboardIndex = updatedData.findIndex((d) => d.name === name);
    if (dashboardIndex !== -1) {
      updatedData[dashboardIndex].charts.push({
        title,
        labels: labelArray,
        values: valueArray,
      });
      setData(updatedData);
      setNewChart({ name, title: "", labels: "", values: "" });
      setShowForm(false);
    }
  };
  const handleDelete = (heading) => {
    const updatedData = data.map((category) => {
      const updatedCharts = category.charts.filter(
        (chart) => chart.title !== heading
      );
      return {
        ...category,
        charts: updatedCharts,
      };
    });

    setData(updatedData);
  };

  return (
    <div>
      <DashboardNav showForm={showForm} setShowForm={setShowForm} />
      <div className="widgetContainer">
        <div className="category">
          <p>CSPM Executive Dashboard</p>
          <div className="dataCard">
            <div className="cat1">
              {data
                .filter((value) => value.name === "CSPM Executive Dashboard")
                .flatMap((value) =>
                  value.charts
                    .filter((chart) =>
                      chart.title.toLowerCase().includes(input.toLowerCase())
                    )
                    .map((details, chartIndex) => (
                      <div key={`${value.name}-${details.title}-${chartIndex}`}>
                        {" "}
                        <div className="chart">
                          <h5>{details.title} </h5>
                          <FaTimes
                            className="delete"
                            onClick={() => {
                              const del = window.confirm(
                                "Are you sure you want to delete this chart?"
                              );
                              if (del) {
                                handleDelete(details.title);
                              }
                            }}
                          />
                          <PieChart chartData={details} />
                        </div>
                      </div>
                    ))
                )}
              <div className="addWidget">
                <div className="inner">
                  <button onClick={handleAdd}>
                    Add Widget <FaPlus />
                  </button>
                </div>
              </div>
            </div>
            <p style={{ marginTop: "40px" }}>CWPP Dahsboard</p>
            <br />
            <div className="cat2">
              {data
                .filter((value) => value.name === "CWPP Dahsboard")
                .flatMap((value) =>
                  value.charts.map((details, chartIndex) => {
                    const colorMap = {
                      Connected: "blue",
                      NotConnected: "gray",
                      Failed: "#c93333",
                      Warning: "#c1cf40",
                      Medium: "#94b4b3",
                      Passed: "green",
                    };

                    const labels = details.labels;
                    const values = details.values;
                    const title = details.title;
                    const total = values.reduce((a, b) => a + b, 0);
                    const hasData =
                      details.values && details.values.some((val) => val > 0);
                    return (
                      <div
                        className="secondRow"
                        key={`${value.name}-${chartIndex}`}
                      >
                        <div className="cwpp">
                          <h5>{details.title}</h5>
                          <FaTimes
                            className="delete"
                            onClick={() => {
                              const del = window.confirm(
                                "Are you sure you want to delete this chart?"
                              );
                              if (del) {
                                handleDelete(details.title);
                              }
                            }}
                          />
                          {hasData ? (
                            <>
                              <div className="boxContainer">
                                <div style={{ width: 220, height: 220 }}>
                                  <Doughnut
                                    data={{
                                      labels: labels,
                                      datasets: [
                                        {
                                          label: title,
                                          data: values,
                                          backgroundColor: labels.map(
                                            (labels) =>
                                              colorMap[labels] || "#ccc"
                                          ),
                                          borderWidth: 1,
                                        },
                                      ],
                                    }}
                                    options={{
                                      plugins: {
                                        legend: { display: false },
                                      },
                                      maintainAspectRatio: false,
                                    }}
                                  />
                                </div>

                                <div className="Contents">
                                  {labels.map((label, index) => (
                                    <div key={index} className="bullet">
                                      <div
                                        style={{
                                          width: 14,
                                          height: 14,
                                          backgroundColor:
                                            colorMap[label] || "#ccc",
                                          borderRadius: 2,
                                          marginRight: 8,
                                        }}
                                      />
                                      <span>
                                        {label}({values[index]})
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <h3 className="total">
                                Total
                                <br />
                                {total}
                              </h3>
                            </>
                          ) : (
                            <div className="noData">
                              <h5>No graph Data Found</h5>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              <div className="addWidget">
                <div className="inner">
                  <button onClick={handleAdd}>
                    Add Widget <FaPlus />
                  </button>
                </div>
              </div>
            </div>
            <p style={{ marginTop: "40px" }}>Registry Scan</p>
            <div className="cat3">
              <>
                {data
                  .filter((value) => value.name === "Registry Scan")
                  .flatMap((value) =>
                    value.charts.map((details, chartIndex) => {
                      const label = details.labels;
                      const value = details.values;
                      return (
                        <div
                          className="lineChart"
                          key={`${value.name}-${details.title}-${chartIndex}`}
                        >
                          <h5>{details.title}</h5>

                          <div className="bar">
                            <ImageRisk
                              labels={label}
                              values={value}
                              data={data}
                              setData={setData}
                              details={details}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                <div className="addWidget">
                  <div className="inner">
                    <button onClick={handleAdd}>
                      Add Widget <FaPlus />
                    </button>
                  </div>
                </div>
              </>
            </div>
          </div>
        </div>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="addForm">
          <FaTimes className="closeForm" onClick={handleForm} />
          <label>
            Category
            <select
              value={newChart.name}
              onChange={(e) =>
                setNewChart({ ...newChart, name: e.target.value })
              }
            >
              {data.map((d, i) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Chart Title:
            <input
              type="text"
              value={newChart.title}
              onChange={(e) =>
                setNewChart({ ...newChart, title: e.target.value })
              }
              required
            />
          </label>

          <label>
            Labels (comma separated):
            <input
              type="text"
              value={newChart.labels}
              onChange={(e) =>
                setNewChart({ ...newChart, labels: e.target.value })
              }
              required
            />
          </label>

          <label>
            Values (comma separated):
            <input
              type="text"
              value={newChart.values}
              onChange={(e) =>
                setNewChart({ ...newChart, values: e.target.value })
              }
              required
            />
          </label>

          <button type="submit">Add Widget</button>
        </form>
      )}
    </div>
  );
};

export default Widgets;
