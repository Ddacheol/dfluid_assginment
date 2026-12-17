import { Route, Routes } from "react-router";
import RoutesData from "./router/routes";

function App() {
  return (
    <Routes>
      {RoutesData.map(({ path, Component }) => (
        <Route key={path} path={path} Component={Component} />
      ))}
    </Routes>
  );
}

export default App;
