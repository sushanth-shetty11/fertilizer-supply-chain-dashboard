import React, { useEffect, useState } from "react";
import "./Featured.css";
import Chart from "../Chart/Chart";
import Bigchart from "../Bigchart";
import Piechart from "../Piechart";

function Featured() {
  const [data, setData] = useState([]);

  
  useEffect(() => {
    import("../../result.js")
      .then((module) => {
       
        if (module.data && Array.isArray(module.data)) {
          setData(module.data);
          console.log("✅ Data loaded successfully:", module.data.length, "records");
        } else {
          console.error("⚠️ Data import failed or empty:", module);
        }
      })
      .catch((err) => console.error("❌ Failed to import data:", err));
  }, []);


  if (!data.length) {
    return (
      <div style={{ textAlign: "center", padding: "30px", color: "gray" }}>
        Loading fertilizer data...
      </div>
    );
  }

  return (
    <div className="featured">
      {/* Top charts */}
      <div className="featuredpiechart">
        <Piechart
          data={data}
          title="Top 5 Required Products"
          dataKey="requirement_in_mt_"
        />
        <Piechart
          data={data}
          title="Top 5 Available Products"
          dataKey="availability_in_mt_"
        />
      </div>

      
      <Bigchart
        data={data}
        title="Product Availability and Requirements"
        grid
      />

      <div className="featuredItem">
        <div className="widgetsm">
          <Chart
            data={data}
            title="State-wise Product Distribution"
            grid
            parent="state"
            child="product"
            defaultValue={data[0]}
          />
        </div>

        <div className="widgetsm">
          <Chart
            data={data}
            title="Year-wise Product Distribution"
            grid
            parent="_year"
            child="product"
            defaultValue={data[0]}
          />
        </div>

        <div className="widgetsm">
          <Chart
            data={data}
            title="Month-wise Product Distribution"
            grid
            parent="month"
            child="product"
            defaultValue={data[0]}
          />
        </div>
      </div>
    </div>
  );
}

export default Featured;
