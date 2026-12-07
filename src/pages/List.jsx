import { sampleStubs } from "../data/sampleStubs";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Stub from "../components/Stub";
import Tab from "../components/Tab";
import Logo from "../components/Logo";
import Button from "../components/Button";

function List() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tab = searchParams.get("tab") || "watched";
  const watched = sampleStubs.filter((stub) => stub.status === "watched");
  const watchlist = sampleStubs.filter((stub) => stub.status === "watchlist");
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
            <Link key={stub.id} to={`/stubs/${stub.id}`}>
              <Stub
                stub={stub}
                number={index + 1}
                onWatched={() => alert("観た！")}
              />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default List;
