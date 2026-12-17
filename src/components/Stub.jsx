import { Link } from "react-router-dom";
import "./Stub.css";

function Stub({ stub, number, onWatched }) {
  const isWatched = stub.status === "watched";

  const rating = stub.rating ?? 0;

  const enTitle = stub.tmdb?.original_title ?? stub.title_en;

  return (
    <article className={`stub stub--${stub.status}`}>
      {stub.tmdb?.poster_path ? (
        <img
          className="stub__poster"
          src={`https://image.tmdb.org/t/p/w185${stub.tmdb?.poster_path}`}
          alt={stub.title}
        />
      ) : (
        <div className="stub__poster stub__poster--empty" />
      )}

      <div className="stub__body">
        <p className="stub__label">{isWatched ? "ADMIT ONE" : "COMING SOON"}</p>
        <h2 className="stub__title">
          <Link className="stub__link" to={`/stubs/${stub.id}`}>
            {stub.title}
          </Link>
        </h2>
        {enTitle && <p className="stub__title-en">{enTitle}</p>}
        {isWatched && (
          <p className="stub__rating" aria-label={`5点中${rating}点`}>
            {"★".repeat(rating)}
            <span className="stub__rating-off">{"★".repeat(5 - rating)}</span>
          </p>
        )}
        <p className="stub__meta">
          {isWatched
            ? `${stub.watched_on.replaceAll("-", ".")} ${stub.theater ?? ""}`
            : `${stub.release_date.slice(5).replace("-", ".")} 公開`}
        </p>
      </div>
      <div className="stub__side">
        {isWatched ? (
          <p className="stub__number">NO.{String(number).padStart(3, "0")}</p>
        ) : (
          <button type="button" className="stub__watched" onClick={onWatched}>
            WATCHED <span className="stub__watched-sub">に変更</span>
          </button>
        )}
      </div>
    </article>
  );
}

export default Stub;
