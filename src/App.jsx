import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Detail from "./pages/Detail";
import List from "./pages/List";
import Stats from "./pages/Stats";
import StubForm from "./pages/StubForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<List />} />
        <Route path="/new" element={<StubForm />} />
        <Route path="/stubs/:id" element={<Detail />} />
        <Route path="/stubs/:id/edit" element={<StubForm />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
