import "./Input.css";

function Input({ label, sub, id, multiline = false, ...props }) {
  const Field = multiline ? "textarea" : "input";

  return (
    <div className="input">
      <label className="input__label" htmlFor={id}>
        {label}
        {sub && <span className="input__sub">{sub}</span>}
      </label>
      <Field id={id} className="input__field" {...props} />
    </div>
  );
}

export default Input;
