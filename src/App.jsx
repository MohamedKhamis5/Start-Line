import { Routes, Route } from "react-router";
import Header from "./layout/Header";
import Explore from "./pages/Explore";
import InternDetails from "./pages/InternDetails";
import { internships } from "./data/internships";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Explore internships={internships} />} />
        <Route
          path="/intern/:id"
          element={<InternDetails internships={internships} />}
        />
      </Routes>
    </>
  );
}

export default App;
