import "./Logo.css";

function Logo({ size = "large" }) {
  return (
    <div className={`logo logo--${size}`}>
      <h1 className="logo__title">STUBS</h1>
      {size === "large" && <p className="logo__sub">YOUR MOVIE TICKET LOG</p>}
    </div>
  );
}

export default Logo;
