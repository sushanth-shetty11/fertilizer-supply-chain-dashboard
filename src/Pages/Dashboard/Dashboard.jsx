import React from "react";
import Bigchart from "../../Components/Bigchart/Bigchart";
import TopFertilizersList from "../../Components/DashboardComponents/TopFertilizersList";
import ProductList from "../ProductList/ProductList";
import { data } from "../../result";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard" style={{ padding: "20px" }}>
      <h1>Fertilizer Supply Chain Dashboard</h1>
      <br />

      <section>
        <h2>Fertilizer Availability and Requirements (State & Month-wise)</h2>
        <Bigchart data={data} title="Product Availability and Requirements" />
      </section>

      <section>
        <br />
        <h2>Top Fertilizers Insights</h2>
        <TopFertilizersList data={data} />
      </section>

      <section>
        <h2>Fertilizer Data Table</h2>
        <ProductList />
      </section>
    </div>
  );
};

export default Dashboard;
