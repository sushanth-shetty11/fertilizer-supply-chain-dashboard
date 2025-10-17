import React from "react";
import "./ProductList.css";
import { data } from "../../result";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/dist/styles/ag-grid.css";
import "ag-grid-community/dist/styles/ag-theme-alpine.css";

const columns = [
  { field: "id", headerName: "ID", width: 100, sortable: true },
  { field: "_year", headerName: "Year", width: 120, sortable: true, filter: true },
  { field: "month", headerName: "Month", width: 140, sortable: true, filter: true },
  { field: "product", headerName: "Product", width: 160, sortable: true, filter: true },
  { field: "state", headerName: "State", width: 200, sortable: true, filter: true },
  {
    field: "requirement_in_mt_",
    headerName: "Requirement (MT)",
    width: 180,
    sortable: true,
    filter: true,
  },
  {
    field: "availability_in_mt_",
    headerName: "Availability (MT)",
    width: 180,
    sortable: true,
    filter: true,
  },
];

function ProductList() {
  return (
    <div className="productList">

      <div className="productListTable">
        <div
          className="ag-theme-alpine productListGrid"
          style={{ width: "100%", height: "100%" }}
        >
          <AgGridReact
            rowData={data}
            columnDefs={columns}
            animateRows={true}
            rowBuffer={20}
            columnHoverHighlight={true}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductList;
