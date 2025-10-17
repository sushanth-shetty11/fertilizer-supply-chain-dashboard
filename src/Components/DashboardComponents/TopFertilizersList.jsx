import React from "react";
import "./TopFertilizersList.css";

const TopFertilizersList = ({ data }) => {
  const fertilizerStats = data.reduce((acc, item) => {
    const fert = item.product;
    if (!acc[fert]) {
      acc[fert] = { requirement: 0, availability: 0 };
    }
    acc[fert].requirement += parseFloat(item.requirement_in_mt_) || 0;
    acc[fert].availability += parseFloat(item.availability_in_mt_) || 0;
    return acc;
  }, {});

  const fertilizers = Object.entries(fertilizerStats).map(([fertilizer, stats]) => ({
    fertilizer,
    totalRequirement: stats.requirement,
    totalAvailability: stats.availability,
  }));


  const topRequired = fertilizers
    .sort((a, b) => b.totalRequirement - a.totalRequirement)
    .slice(0, 5);

  const leastAvailable = fertilizers
    .sort((a, b) => a.totalAvailability - b.totalAvailability)
    .slice(0, 5);

  return (
    <div className="topFertilizersContainer">
      <div className="topFertilizersBlock">
        <h3>Top 5 Fertilizers by Requirement</h3>
        <ul>
          {topRequired.map(({ fertilizer, totalRequirement }) => (
            <li key={fertilizer}>
              {fertilizer}: {totalRequirement.toFixed(2)} MT
            </li>
          ))}
        </ul>
      </div>

      <div className="topFertilizersBlock">
        <h3>Top 5 Fertilizers by Least Availability</h3>
        <ul>
          {leastAvailable.map(({ fertilizer, totalAvailability }) => (
            <li key={fertilizer}>
              {fertilizer}: {totalAvailability.toFixed(2)} MT
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TopFertilizersList;
