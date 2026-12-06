import "./styles/variables.css";
import Logo from "./components/Logo";
import Button from "./components/Button";

function App() {
  return (
    <>
      <Logo />

      <Button sub={"登録"}>+ ADD STUB</Button>
      <Button variant="danger">+ ADD STUB</Button>
      <Button variant="ghost">+ ADD STUB</Button>
    </>
  );
}

export default App;
