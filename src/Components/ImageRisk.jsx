import { FaTimes } from "react-icons/fa";

const ImageRisk = ({ labels, values, data, setData, details }) => {
  const colorMap = {
    Critical: "#520a00ff",
    High: "#d41009ff",
    Medium: "#ee9733ff",
    Low: "yellow",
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

  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) return <div>No data available</div>;

  return (
    <div>
      <FaTimes className="delete" onClick={() =>{
         const del = window.confirm("Are you sure you want to delete this chart?");
        if(del)
        {handleDelete(details.title)} }}/>
      <div>
        <span
          style={{ fontSize: "14px", fontWeight: "bold", marginRight: "5px" }}
        >
          {total}
        </span>
        <span style={{ color: "gray", fontSize: "12px" }}>Total</span>
      </div>
      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: 300,
          height: 10,
          borderRadius: 6,
          overflow: "hidden",
          border: "1px solid #ddd",
        }}
      >
        {labels.map((label, i) => {
          const widthPercent = (values[i] / total) * 100;
          return (
            <div
              key={`segment-${i}`}
              title={`${label}: ${values[i]} (${widthPercent.toFixed(1)}%)`}
              style={{
                width: `${widthPercent}%`,
                backgroundColor: colorMap[label] || "#999",
                transition: "width 0.4s ease",
              }}
            />
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
        {labels.map((label, i) => (
          <div
            key={`label-${i}`}
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: colorMap[label] || "#999",
              }}
            />
            <span style={{ fontSize: 12 }}>
              {label}: {values[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ImageRisk;
