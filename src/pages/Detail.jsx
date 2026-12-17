import { useParams, Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Rating from "../components/Rating";
import { getStubNumber } from "../utils/getStubNumber";
import "./Detail.css";

function Detail({ stubs, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const stub = stubs.find((s) => s.id === id);

  if (!stub) {
    return <p>見つかりません</p>;
  }

  const isWatched = stub.status === "watched";

  const number = getStubNumber(stubs, id);

  const handleClick = () => {
    navigate(`/stubs/${id}/edit`);
  };

  const handleDelete = () => {
    if (confirm("このチケットを削除しますか？")) {
      onDelete(id);
      navigate("/");
    }
  };

  return (
    <div className="detail">
      <Link to="/" className="detail__back">
        ← BACK
      </Link>
      <div className="detail__detail">
        {stub.tmdb?.poster_path ? (
          <img
            className="detail__poster"
            src={`https://image.tmdb.org/t/p/w342${stub.tmdb.poster_path}`}
            alt={stub.title}
          />
        ) : (
          <div className="detail__poster detail__poster--empty" />
        )}

        <article className="detail__ticket">
          <div className="detail__main">
            <p className="detail__label">
              ADMIT ONE
              {isWatched && `・NO.${String(number).padStart(3, "0")}`}
            </p>

            <div className="detail__titles">
              <h2 className="detail__title">{stub.title}</h2>
              <p className="detail__title-sub">
                {stub.tmdb?.original_title && (
                  <span className="detail__original">
                    {stub.tmdb?.original_title}
                  </span>
                )}
                {stub.tmdb?.release_date && (
                  <>
                    <span className="detail__dot">●</span>
                    <span>{stub.tmdb.release_date?.slice(0, 4)}</span>
                  </>
                )}
                {stub.tmdb?.runtime > 0 && (
                  <>
                    <span className="detail__dot">●</span>
                    <span>{stub.tmdb.runtime} MIN</span>
                  </>
                )}
              </p>
            </div>

            <div className="detail__meta">
              {isWatched && (
                <>
                  <div className="detail__item">
                    <p className="detail__item-label">
                      DATE<span>観た日</span>
                    </p>
                    <p className="detail__item-value">
                      {stub.watched_on.replaceAll("-", ".")}
                    </p>
                  </div>
                  <div className="detail__item">
                    <p className="detail__item-label">
                      WHERE<span>観た場所</span>
                    </p>
                    <p className="detail__item-value">{stub.theater}</p>
                  </div>
                  <div className="detail__item">
                    <p className="detail__item-label">
                      RATING<span>評価</span>
                    </p>
                    <Rating value={stub.rating} readOnly />
                  </div>
                  {stub.tmdb?.genres?.length > 0 && (
                    <div className="detail__item">
                      <p className="detail__item-label">
                        GENRE<span>ジャンル</span>
                      </p>
                      <ul className="detail__item-genre">
                        {stub.tmdb.genres.slice(0, 3).map((genre) => (
                          <li key={genre}>{genre}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
              {!isWatched && (
                <>
                  <div className="detail__item">
                    <p className="detail__item-label">
                      RELEASE<span>公開日</span>
                    </p>
                    <p className="detail__item-value">
                      {stub.release_date.replaceAll("-", ".")}
                    </p>
                  </div>
                </>
              )}
            </div>

            {stub.memo && (
              <div className="detail__memo">
                <p className="detail__item-label">
                  MEMO<span>メモ</span>
                </p>
                <p className="detail__memo-value">{stub.memo}</p>
              </div>
            )}

            <div className="detail__actions">
              <Button sub="編集" variant="ghost" onClick={handleClick}>
                EDIT
              </Button>
              <Button sub="削除" variant="danger" onClick={handleDelete}>
                DELETE
              </Button>
            </div>
          </div>
          <div className="detail__side">
            <p className="detail__number">
              {isWatched
                ? `NO.${String(number).padStart(3, "0")}`
                : "COMING SOON..."}
            </p>
            <p className="detail__date">
              {(isWatched ? stub.watched_on : stub.release_date).replaceAll(
                "-",
                ".",
              )}
            </p>
          </div>
        </article>
      </div>
      {stub.tmdb?.overview && (
        <div className="detail__story">
          <h3>
            STORY<span>あらすじ</span>
          </h3>
          <p>{stub.tmdb?.overview}</p>
        </div>
      )}
    </div>
  );
}

export default Detail;
