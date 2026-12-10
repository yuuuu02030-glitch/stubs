import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Rating from "../components/Rating";
import Button from "../components/Button";

function StubForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [rating, setRating] = useState(0);
  const [memo, setMemo] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      status: "watched",
      title,
      watched_on: date,
      rating,
      memo,
    });

    navigate("/");
  };
  return (
    <form onSubmit={handleSubmit}>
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
        sub="日付"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <Rating value={rating} onChange={setRating} />
      <Input
        id="memo"
        label="MEMO"
        sub="メモ"
        multiline
        placeholder="感想を書く"
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
      />
      <Button type="submit" variant="danger" sub="登録">
        PRINT STUB
      </Button>
    </form>
  );
}

export default StubForm;
