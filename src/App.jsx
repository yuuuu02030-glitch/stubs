import "./styles/variables.css";
import Logo from "./components/Logo";
import Button from "./components/Button";
import Stub from "./components/Stub";

function App() {
  const sampleStubs = [
    {
      id: 1,
      status: "watched",
      title: "ネオンの街",
      title_en: "NEON CITY",
      poster_url: "",
      watched_on: "2026-12-07",
      theater: "IMAX",
      rating: 4,
    },
    {
      id: 2,
      status: "watchlist",
      title: "冬の終わりに",
      title_en: "END OF WINTER",
      poster_url: "",
      release_date: "2026-12-20",
    },
  ];

  return (
    <>
      <Logo />

      <Button sub={"登録"}>+ ADD STUB</Button>
      <Button variant="danger">+ ADD STUB</Button>
      <Button variant="ghost">+ ADD STUB</Button>

      <div style={{ display: "grid", gap: "20px", padding: "40px" }}>
        {sampleStubs.map((stub, index) => (
          <Stub
            key={stub.id}
            stub={stub}
            number={index + 1}
            onWatched={() => alert("観た！")}
          />
        ))}
      </div>
    </>
  );
}

export default App;
