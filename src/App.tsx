import { Route, Routes } from "react-router-dom";
import { Main } from "./pages/Main";
import { Intro } from "./pages/Intro";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/main" element={<Main />} />
      </Routes>
    </div>
  );
}

export default App;
