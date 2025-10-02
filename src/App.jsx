import React from "react";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import LikeProducts from "./pages/LikeProducts";

export default function App() {
  return (
    <React.Fragment>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/likeproducts" element={<LikeProducts />} />
      </Routes>
      <Footer />
    </React.Fragment>
  );
}
