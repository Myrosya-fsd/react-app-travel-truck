import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "../Header/Header";
import Features from "../Features/Features";
import HomePage from "../../pages/HomePage/HomePage";
import CatalogPage from "../../pages/CatalogPage/CatalogPage";
import TruckDetailsPage from "../../pages/TruckDetailsPage/TruckDetailsPage";
import NotFoundPage from "../../pages/NotFoundPage/NotFoundPage";
import Reviews from "../Reviews/Revies";

const App: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/truck/:id" element={<TruckDetailsPage />}>
          <Route index element={<Features />} />
          <Route path="features" element={<Features />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
