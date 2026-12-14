import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Input from "../components/Input";
import Rating from "../components/Rating";
import Button from "../components/Button";
import Stub from "../components/Stub";
import "./StubForm.css";

function StubForm({ onAdd, stubs, onUpdate }) {
  const { id } = useParams();
  const isEdit = !!id;
  const editing = stubs?.find((s) => s.id === id);
  const [title, setTitle] = useState(editing?.title ?? "");
  const [date, setDate] = useState(editing?.watched_on ?? "");
  const [rating, setRating] = useState(editing?.rating ?? 0);
  const [memo, setMemo] = useState(editing?.memo ?? "");
  const navigate = useNavigate();

  const data = {
    status: "watched",
    title,
    watched_on: date,
    rating,
    memo,
  };

  const preview = {
    ...editing,
    ...data,
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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
      <Link to="/" className="stub-form__back">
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
            <Input
              id="title"
              label="TITLE"
              sub="作品名"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Input
              id="date"
              label="DATE"
              sub="観た日"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <fieldset className="stub-form__field">
              <legend className="stub-form__legend">
                WHERE<span className="stub-form__legend-sub">観た場所</span>
              </legend>
            </fieldset>

            <fieldset className="stub-form__field">
              <legend className="stub-form__legend">
                RATING<span className="stub-form__legend-sub">評価</span>
              </legend>
              <Rating value={rating} onChange={setRating} />
            </fieldset>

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
