import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Stub from "../components/Stub";
import Tab from "../components/Tab";
import Button from "../components/Button";
import { getStubNumber } from "../utils/getStubNumber";
import "./List.css";

function List({ stubs, onUpdate }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("new");
  const navigate = useNavigate();

  const tab = searchParams.get("tab") === "watchlist" ? "watchlist" : "watched";
  const watched = stubs.filter((stub) => stub.status === "watched");
  const watchlist = stubs.filter((stub) => stub.status === "watchlist");
  const shown = tab === "watched" ? watched : watchlist;
  const key = tab === "watched" ? "watched_on" : "release_date";

  const sorted = [...shown].sort((a, b) =>
    sort === "new"
      ? b[key].localeCompare(a[key])
      : a[key].localeCompare(b[key]),
  );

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
        <div className="list__sort">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="並べ替え"
            className="list__select"
          >
            <option value="new">新しい順</option>
            <option value="old">古い順</option>
          </select>
        </div>
        <div>
          <p className="list__movie-length">
            <span className="list__movie-length-sub">2026</span>
            {sorted.length}
            <span className="list__movie-length-sub">MOVIES</span>
          </p>
        </div>
        <Button sub="登録" onClick={handleClick}>
          + ADD STUB
        </Button>
      </div>

      <div className="list__grid">
        {sorted.map((stub) => (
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
