import { HashRouter, Routes, Route } from "react-router-dom";
import First from "./Pages/First";
import Secound from "./Pages/Secound";
import Third from "./Pages/Third";
import Fourth from "./Pages/Fourth";
import Fifth from "./Pages/Fifth";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/second" element={<Secound />} />
        <Route path="/third" element={<Third />} />
        <Route path="/fourth" element={<Fourth />} />
        <Route path="/fifth" element={<Fifth />} />
      </Routes>
    </HashRouter>
  );
}

export default App;