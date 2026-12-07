import { useState } from "react";
import Logo from "./components/Logo";
import Button from "./components/Button";
import Stub from "./components/Stub";
import Tab from "./components/Tab";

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
  {
    id: 3,
    status: "watched",
    title: "真夜中の上映",
    title_en: "MIDNIGHT SHOW",
    poster_url: "",
    watched_on: "2026-11-30",
    theater: "",
    rating: 5,
  },
];

function App() {
  const [tab, setTab] = useState("watched");

  const watched = sampleStubs.filter((stub) => stub.status === "watched");
  const watchlist = sampleStubs.filter((stub) => stub.status === "watchlist");
  const shown = tab === "watched" ? watched : watchlist;

  return (
    <>
      <Logo />

      <Button sub={"登録"}>+ ADD STUB</Button>
      <Button variant="danger">+ ADD STUB</Button>
      <Button variant="ghost">+ ADD STUB</Button>

      <div style={{ padding: "40px" }}>
        <div
          role="tablist"
          style={{ display: "flex", gap: "50px", marginBottom: "32px" }}
        >
          <Tab
            label="WATCHED"
            sub="観た"
            count={watched.length}
            active={tab === "watched"}
            onClick={() => setTab("watched")}
          />
          <Tab
            label="WATCHLIST"
            sub="観たい"
            count={watchlist.length}
            active={tab === "watchlist"}
            onClick={() => setTab("watchlist")}
          />
        </div>

        <div style={{ display: "grid", gap: "20px" }}>
          {shown.map((stub, index) => (
            <Stub
              key={stub.id}
              stub={stub}
              number={index + 1}
              onWatched={() => alert("観た！")}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
