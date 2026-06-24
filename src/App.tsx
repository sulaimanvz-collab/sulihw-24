import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="container mt-5">
            <h1>TV Shows</h1>
          </div>
        }
      />

      <Route
        path="/shows/:id"
        element={
          <div className="container mt-5">
            <h1>Show Details</h1>
          </div>
        }
      />
    </Routes>
  );
};

export default App;
