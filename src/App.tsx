import { Routes, Route } from "react-router";
import Home from "./presentation/components/Home";
import CreateEdit from "./presentation/components/CreateEdit";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateEdit />} />
        <Route path="/edit/:id" element={<CreateEdit />} />
      </Routes>
    </div>
  );
}

export default App;
