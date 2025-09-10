import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {Chart as ChartJS,  ArcElement,Tooltip,Legend} from 'chart.js';
import "./Widgets.css"
ChartJS.register(ArcElement, Tooltip, Legend);

const colorMap = {
    Connected:'blue',
    NotConnected:'gray',
  Failed: '#c93333',
  Warning: '#c1cf40',
  Medium: '#94b4b3',
  Passed: 'green',
};


const PieChart = ({ chartData }) => {
  const { labels, values, title } = chartData;
   const total = values.reduce((a, b) => a + b, 0);
  return (
    <>
    <div className='boxContainer'>
      <div style={{ width: 180, height: 180 }}>
        <Doughnut
          data={{
            labels: labels,
            datasets: [
              {
                label: title,
                data: values,
                backgroundColor: labels.map(labels => colorMap[labels] || 'pink'),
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

      <div className='Contents'>
        {labels.map((label, index) => (
          <div key={index} className='bullet'>
            <div style={{
              width: 14,
              height: 14,
              backgroundColor: colorMap[label] || '#ccc',
              borderRadius: 2,
              marginRight: 8
            }} />
            <span>{label}({values[index]})</span>
          </div>
        ))}
      </div>
    </div>
       <h3 className='total'>Total<br/>{total}</h3>
      
</>
  );
};

export default PieChart;
