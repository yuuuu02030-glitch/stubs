import { useParams, Link, useNavigate } from "react-router-dom";
import Stub from "../components/Stub";
import Button from "../components/Button";

function Detail({ stubs, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const stub = stubs.find((s) => s.id === id);

  if (!stub) {
    return <p>見つかりません</p>;
  }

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
    <>
      <Link to="/">← BACK</Link>
      <Stub stub={stub} number={1} />
      {stub.memo && <p>{stub.memo}</p>}
      <Button sub="編集" variant="ghost" onClick={handleClick}>
        EDIT
      </Button>
      <Button sub="削除" variant="danger" onClick={handleDelete}>
        DELETE
      </Button>
    </>
  );
}

export default Detail;
