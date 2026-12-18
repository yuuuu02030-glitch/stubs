import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";
import TmdbCredit from "../components/TmdbCredit";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/");
  };

  return (
    <div className="login">
      <Logo size="large" />

      <section className="login__ticket">
        <div className="login__main">
          <p className="login__label">ADMIT ONE・WELCOME</p>

          <button type="button" className="login__guest" onClick={handleClick}>
            START AS GUEST<span>登録なしで、すぐに始められます</span>
          </button>

          <p className="login__or">OR</p>

          <form onSubmit={handleSubmit} className="login__form">
            <Input
              id="email"
              label="E-MAIL"
              type="email"
              placeholder="you@example.com"
            />
            <Input
              id="password"
              label="PASSWORD"
              type="password"
              placeholder="••••••••"
            />
            <Button type="submit" variant="danger">
              LOGIN
            </Button>
          </form>

          <p className="login__signup">
            アカウントをお持ちでない方
            <button type="button" className="login__signup-link">
              新規登録
            </button>
          </p>
        </div>

        <div className="login__side">
          <p className="login__welcome">WELCOME</p>
        </div>
      </section>

      <TmdbCredit />

      <div className="login__seats" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="login__seat" />
        ))}
      </div>
    </div>
  );
}

export default Login;
