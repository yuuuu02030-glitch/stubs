import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { supabase } from "./lib/supabase";
import {
  fetchStubs,
  createStub,
  updateStub as updateStubApi,
  deleteStub as deleteStubApi,
} from "./api/stubs";
import Login from "./pages/Login";
import Detail from "./pages/Detail";
import List from "./pages/List";
import Stats from "./pages/Stats";
import StubForm from "./pages/StubForm";
import Layout from "./components/Layout";

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stubs, setStubs] = useState([]);
  const [loadedUserId, setLoadedUserId] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        setStubs([]);
        setLoadedUserId(null);
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) return;

    fetchStubs()
      .then((data) => {
        setStubs(data);
        setLoadedUserId(userId);
      })
      .catch((error) => alert(error.message));
  }, [userId]);

  const addStub = async (newStub) => {
    const created = await createStub(newStub);
    setStubs((prev) => [...prev, created]);
  };

  const deleteStub = async (id) => {
    await deleteStubApi(id);
    setStubs((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStub = async (id, changes) => {
    const updated = await updateStubApi(id, changes);
    setStubs((prev) => prev.map((s) => (s.id === id ? updated : s)));
  };

  if (loading || (userId && loadedUserId !== userId)) return null;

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
