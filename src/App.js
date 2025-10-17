import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Topbar from "./Components/Topbar";
import Sidebar from "./Components/Sidebar";
import Home from "./Pages/Home";
import ProductList from "./Pages/ProductList/ProductList";
import Dashboard from "./Pages/Dashboard";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Router>
        <Topbar />
        <div className="container" style={{ display: "flex" }}>
          <Sidebar />
          <div style={{ flex: 1, padding: "20px" }}>
            <Switch>
              <Route exact path="/" component={Home} />
              <Route exact path="/product" component={ProductList} />
              <Route exact path="/dashboard" component={Dashboard} />
            </Switch>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
