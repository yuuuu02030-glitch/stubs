import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../components/Input";
import Rating from "../components/Rating";
import Button from "../components/Button";

function StubForm({ onAdd, stubs, onUpdate }) {
  const { id } = useParams();
  const isEdit = !!id;
  const editing = stubs?.find((s) => s.id === id);
  const [title, setTitle] = useState(editing?.title ?? "");
  const [date, setDate] = useState(editing?.watched_on ?? "");
  const [rating, setRating] = useState(editing?.rating ?? 0);
  const [memo, setMemo] = useState(editing?.memo ?? "");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      status: "watched",
      title,
      watched_on: date,
      rating,
      memo,
    };

    if (isEdit) {
      onUpdate(id, data);
      navigate(`/stubs/${id}`);
    } else {
      onAdd(data);
      navigate("/");
    }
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
      {isEdit ? (
        <Button type="submit" variant="danger" sub="保存">
          SAVE STUB
        </Button>
      ) : (
        <Button type="submit" variant="danger" sub="登録">
          PRINT STUB
        </Button>
      )}
    </form>
  );
}

export default StubForm;
