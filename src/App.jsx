import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { supabase } from "./lib/supabase";
import Login from "./pages/Login";
import Detail from "./pages/Detail";
import List from "./pages/List";
import Stats from "./pages/Stats";
import StubForm from "./pages/StubForm";
import Layout from "./components/Layout";
import { sampleStubs } from "./data/sampleStubs";

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const [stubs, setStubs] = useState(() => {
    const saved = localStorage.getItem("stubs");
    return saved ? JSON.parse(saved) : sampleStubs;
  });

  const addStub = (newStub) => {
    const stubWithId = { id: crypto.randomUUID(), ...newStub };
    setStubs([...stubs, stubWithId]);
  };

  const deleteStub = (id) => {
    setStubs(stubs.filter((s) => s.id !== id));
  };

  const updateStub = (id, changes) => {
    setStubs(stubs.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  };

  useEffect(() => {
    localStorage.setItem("stubs", JSON.stringify(stubs));
  }, [stubs]);

  if (loading) return null;

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={session ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          element={session ? <Layout /> : <Navigate to="/login" replace />}
        >
          <Route
            path="/"
            element={<List stubs={stubs} onUpdate={updateStub} />}
          />
          <Route path="/new" element={<StubForm onAdd={addStub} />} />
          <Route
            path="/stubs/:id"
            element={<Detail stubs={stubs} onDelete={deleteStub} />}
          />
          <Route
            path="/stubs/:id/edit"
            element={<StubForm stubs={stubs} onUpdate={updateStub} />}
          />
          <Route path="/stats" element={<Stats stubs={stubs} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
