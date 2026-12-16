import { useState } from "react";
import Tab from "../components/Tab";
import Stub from "../components/Stub";
import { getStubNumber } from "../utils/getStubNumber";
import "./Stats.css";

function Stats({ stubs }) {
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const watched = stubs.filter((stub) => stub.status === "watched");
  const thisYear = String(new Date().getFullYear());

  const filtered =
    year === "ALL"
      ? watched
      : watched.filter((s) => s.watched_on.startsWith(year));

  const rated = filtered.filter((s) => s.rating > 0);

  const total = rated.reduce((sum, s) => sum + s.rating, 0);
  const average = rated.length === 0 ? "-" : (total / rated.length).toFixed(1);

  const theaters = ["2D", "IMAX", "4DX"];
  const theaterCount = filtered.filter((s) =>
    theaters.includes(s.theater),
  ).length;

  const months = [
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月",
  ];

  const monthly = months.map((label, i) => ({
    label,
    count: filtered.filter(
      (s) => s.watched_on.slice(5, 7) === String(i + 1).padStart(2, "0"),
    ).length,
  }));

  const max = Math.max(...monthly.map((m) => m.count), 1);

  const thisMonth = new Date().getMonth() + 1;

  const ranks = ["1st", "2nd", "3rd"];

  const best = [...rated].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="stats">
      <div role="tablist" className="stats__year">
        <Tab
          label="2026"
          active={year === "2026"}
          onClick={() => setYear("2026")}
        />
        <Tab
          label="2025"
          active={year === "2025"}
          onClick={() => setYear("2025")}
        />
        <Tab
          label="ALL"
          active={year === "ALL"}
          onClick={() => setYear("ALL")}
        />
      </div>

      <div className="stats__grid">
        <section className="stats__card stats__movie-watched">
          <h2 className="stats__heading">
            MOVIES WATCHED<span>観た本数</span>
          </h2>
          <p className="stats__watched">
            {filtered.length}
            <span>STUBS</span>
          </p>
          <div className="stats__subs">
            <div className="stats__card-sub">
              <h3 className="stats__heading-sub">
                AVERAGE<span>平均評価</span>
              </h3>
              <p className="stats__average">
                <span>★</span>
                {average}
              </p>
            </div>
            <div className="stats__card-sub">
              <h3 className="stats__heading-sub">
                THEATER<span>映画館</span>
              </h3>
              <p className="stats__theater">
                {theaterCount} / {filtered.length}
              </p>
            </div>
          </div>
        </section>

        <section className="stats__card">
          <h2 className="stats__heading">
            MONTHLY<span>月別</span>
          </h2>
          <div className="stats__chart">
            {monthly.map((m, i) => (
              <div key={i} className="stats__month">
                <span className="stats__count">{m.count}</span>
                <div
                  className={
                    i + 1 === thisMonth && year === thisYear
                      ? "stats__bar stats__bar--current"
                      : "stats__bar"
                  }
                  style={{ height: `${(m.count / max) * 100}%` }}
                />
                <span className="stats__label">{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stats__card stats__card--wide">
          <h2 className="stats__heading">
            BEST OF {year}
            <span>ベスト3</span>
          </h2>
          <div className="stats__best">
            {best.map((stub, i) => (
              <div key={stub.id} className="stats__rank">
                <p className="stats__place">{ranks[i]}</p>
                <Stub stub={stub} number={getStubNumber(stubs, stub.id)} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Stats;
