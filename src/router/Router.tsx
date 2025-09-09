import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../Home";
import Page2 from "../Page2";
import Page1Routes from "./Page1Routes";
import Page404 from "../Page404";

const renderRoutes = (routes: any[]) =>
  routes.map(({ path, Component, children }) => (
    <Route key={path} path={path} element={<Component />}>
      {children && renderRoutes(children)}
    </Route>
  ));

const Router: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {renderRoutes(Page1Routes)}
      <Route path="/page2" element={<Page2 />} />
      <Route path="*" element={<Page404 />} />
    </Routes>
  );
};

export default Router;