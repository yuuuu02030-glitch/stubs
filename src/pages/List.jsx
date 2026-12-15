import { useNavigate, useSearchParams } from "react-router-dom";
import Stub from "../components/Stub";
import Tab from "../components/Tab";
import Button from "../components/Button";
import { getStubNumber } from "../utils/getStubNumber";
import "./List.css";

function List({ stubs, onUpdate }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tab = searchParams.get("tab") === "watchlist" ? "watchlist" : "watched";
  const watched = stubs.filter((stub) => stub.status === "watched");
  const watchlist = stubs.filter((stub) => stub.status === "watchlist");
  const shown = tab === "watched" ? watched : watchlist;

  const handleClick = () => {
    navigate("/new");
  };

  return (
    <div className="list">
      <div className="list__toolbar">
        <div role="tablist" className="list__tabs">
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
      </div>

      <div className="list__grid">
        {shown.map((stub) => (
          <Stub
            key={stub.id}
            stub={stub}
            number={getStubNumber(stubs, stub.id)}
            onWatched={() =>
              onUpdate(stub.id, {
                status: "watched",
                watched_on: new Date().toLocaleDateString("sv-SE").slice(0, 10),
              })
            }
          />
        ))}
      </div>
    </div>
  );
}

export default List;
