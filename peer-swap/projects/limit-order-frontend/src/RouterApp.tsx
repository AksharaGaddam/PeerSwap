import { Routes, Route } from "react-router-dom";
import Home from "./home";
import SwapMain from "./App";

function RouterApp() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/swap" element={<SwapMain />} />
    </Routes>
  );
}
export default RouterApp;
