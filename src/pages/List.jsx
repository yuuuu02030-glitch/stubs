import { useNavigate, useSearchParams } from "react-router-dom";
import Stub from "../components/Stub";
import Tab from "../components/Tab";
import Logo from "../components/Logo";
import Button from "../components/Button";

function List({ stubs, onUpdate }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tab = searchParams.get("tab") || "watched";
  const watched = stubs.filter((stub) => stub.status === "watched");
  const watchlist = stubs.filter((stub) => stub.status === "watchlist");
  const shown = tab === "watched" ? watched : watchlist;

  const handleClick = () => {
    navigate("/new");
  };

  return (
    <>
      <Logo />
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
            onClick={() => setSearchParams({})}
          />
          <Tab
            label="WATCHLIST"
            sub="観たい"
            count={watchlist.length}
            active={tab === "watchlist"}
            onClick={() => setSearchParams({ tab: "watchlist" })}
          />
        </div>

        <Button sub="登録" onClick={handleClick}>
          + ADD STUB
        </Button>

        <div style={{ display: "grid", gap: "20px" }}>
          {shown.map((stub, index) => (
            <Stub
              key={stub.id}
              stub={stub}
              number={index + 1}
              onWatched={() =>
                onUpdate(stub.id, {
                  status: "watched",
                  watched_on: new Date()
                    .toLocaleDateString("sv-SE")
                    .slice(0, 10),
                })
              }
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default List;
