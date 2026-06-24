import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/shows/:id" element={<div>Show page</div>} />
    </Routes>
  );
};

export default App;
