import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Input from "../components/Input";
import Rating from "../components/Rating";
import Button from "../components/Button";
import Stub from "../components/Stub";
import "./StubForm.css";

const places = [
  "2D",
  "IMAX",
  "4DX",
  "Netflix",
  "U-NEXT",
  "Hulu",
  "Prime Video",
];

const statuses = [
  { value: "watched", label: "WATCHED", sub: "観た" },
  { value: "watchlist", label: "WATCHLIST", sub: "観たい" },
];

function StubForm({ onAdd, stubs, onUpdate }) {
  const { id } = useParams();
  const isEdit = !!id;
  const editing = stubs?.find((s) => s.id === id);
  const [title, setTitle] = useState(editing?.title ?? "");
  const [date, setDate] = useState(editing?.watched_on ?? "");
  const [rating, setRating] = useState(editing?.rating ?? 0);
  const [memo, setMemo] = useState(editing?.memo ?? "");
  const [theater, setTheater] = useState(editing?.theater ?? "");
  const [status, setStatus] = useState(editing?.status ?? "watched");
  const [releaseDate, setReleaseDate] = useState(editing?.release_date ?? "");
  const navigate = useNavigate();
  const isWatched = status === "watched";

  const data = {
    status,
    title: title.trim(),
    watched_on: isWatched ? date : "",
    release_date: !isWatched ? releaseDate : "",
    theater: isWatched ? theater : "",
    rating: isWatched ? rating : 0,
    memo,
  };

  const preview = {
    ...editing,
    ...data,
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      alert("作品名を入力してください");
      return;
    }

    if (isEdit) {
      onUpdate(id, data);
      navigate(`/stubs/${id}`);
    } else {
      onAdd(data);
      navigate("/");
    }
  };

  return (
    <div className="stub-form">
      <Link to={isEdit ? `/stubs/${id}` : "/"} className="stub-form__back">
        ← BACK
      </Link>

      <div className="stub-form__layout">
        <section className="stub-form__paper">
          <h2 className="stub-form__title">
            {isEdit ? "EDIT STUB" : "NEW STUB"}
            <span className="stub-form__title-sub">
              {isEdit ? "作品を編集" : "作品を登録"}
            </span>
          </h2>

          <form onSubmit={handleSubmit} className="stub-form__form">
            <fieldset className="stub-form__field">
              <legend className="stub-form__legend">
                STATUS<span className="stub-form__legend-sub">種類</span>
              </legend>
              <div className="stub-form__statuses">
                {statuses.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={
                      status === s.value
                        ? "stub-form__status stub-form__status--active"
                        : "stub-form__status"
                    }
                    aria-pressed={status === s.value}
                    onClick={() => setStatus(s.value)}
                  >
                    {s.label}
                    <span className="stub-form__status-sub">{s.sub}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <Input
              id="title"
              label="TITLE"
              required
              sub="作品名"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {isWatched && (
              <Input
                id="date"
                label="DATE"
                required
                sub="観た日"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            )}
            {!isWatched && (
              <Input
                id="release"
                label="RELEASE"
                sub="公開日"
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
              />
            )}

            {isWatched && (
              <fieldset className="stub-form__field">
                <legend className="stub-form__legend">
                  WHERE<span className="stub-form__legend-sub">観た場所</span>
                </legend>
                <div className="stub-form__places">
                  {places.map((place) => (
                    <button
                      key={place}
                      type="button"
                      className={
                        theater === place
                          ? "stub-form__place stub-form__place--active"
                          : "stub-form__place"
                      }
                      aria-pressed={theater === place}
                      onClick={() => setTheater(place === theater ? "" : place)}
                    >
                      {place}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {isWatched && (
              <fieldset className="stub-form__field">
                <legend className="stub-form__legend">
                  RATING<span className="stub-form__legend-sub">評価</span>
                </legend>
                <Rating value={rating} onChange={setRating} />
              </fieldset>
            )}

            <Input
              id="memo"
              label="MEMO"
              sub="メモ"
              multiline
              placeholder="感想を書く"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />

            <Button
              type="submit"
              variant="danger"
              sub={isEdit ? "保存" : "登録"}
            >
              {isEdit ? "SAVE STUB" : "PRINT STUB"}
            </Button>
          </form>
        </section>

        <section className="stub-form__preview" inert={true}>
          <p className="stub-form__preview-label">PREVIEW</p>
          <Stub stub={preview} number={1} />
        </section>
      </div>
    </div>
  );
}

export default StubForm;
