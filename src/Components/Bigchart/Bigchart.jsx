import { useState, useEffect } from "react";
import {
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  YAxis,
  Legend,
} from "recharts";
import "./Bigchart.css";

function Bigchart({ title, data }) {
  const states = Array.from(new Set(data.map((d) => d.state))).sort();
  const months = Array.from(new Set(data.map((d) => d.month))).sort();

  const [statevalue, setStatevalue] = useState(states[0] || "");
  const [monthvalue, setMonthvalue] = useState(months[0] || "");
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (!data || !Array.isArray(data)) return;
    setChartData([]);

    const filtered = data.filter(
      (obj) =>
        obj["state"]?.trim().toLowerCase() === statevalue.trim().toLowerCase() &&
        obj["month"]?.trim().toLowerCase() === monthvalue.trim().toLowerCase()
    );

    const sanitized = filtered.map((item) => ({
      ...item,
      requirement_in_mt_: parseFloat(item.requirement_in_mt_) || 0,
      availability_in_mt_: parseFloat(item.availability_in_mt_) || 0,
    }));

    setTimeout(() => setChartData(sanitized), 0);
  }, [data, statevalue, monthvalue]);

  return (
    <div className="bigchart" style={{ height: "420px", margin: "24px 0" }}>
      <h3 className="bigchartTitle">{title}</h3>

      <div
        className="bigchartSelect"
        style={{ display: "flex", gap: "24px", marginBottom: "16px" }}
      >
        <div>
          <h5>Month</h5>
          <select value={monthvalue} onChange={(e) => setMonthvalue(e.target.value)}>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h5>State</h5>
          <select value={statevalue} onChange={(e) => setStatevalue(e.target.value)}>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {!chartData.length && (
          <h6 className="errordata" style={{ color: "tomato", alignSelf: "center" }}>
            No data available to show
          </h6>
        )}
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          barCategoryGap="20%"
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product" />
          <YAxis />
          <Tooltip
            formatter={(value) =>
              value.toLocaleString(undefined, { maximumFractionDigits: 2 })
            }
          />
          <Legend />
          <Bar
            dataKey="requirement_in_mt_"
            name="Requirement (MT)"
            fill="#60AC4A"
            isAnimationActive={false}
          />
          <Bar
            dataKey="availability_in_mt_"
            name="Availability (MT)"
            fill="#FF6347"
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Bigchart;
