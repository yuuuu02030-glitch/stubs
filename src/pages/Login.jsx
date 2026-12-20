import { useState } from "react";
import { supabase } from "../lib/supabase";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";
import TmdbCredit from "../components/TmdbCredit";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleGuest = async () => {
    const { error } = await supabase.auth.signInAnonymously();

    if (error) {
      alert("ゲストでログインできませんでした");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithOtp({
      email: email,
      options: { emailRedirectTo: window.location.origin },
    });

    if (error) {
      alert("メールを送れませんでした");
      return;
    }

    setSent(true);
  };

  return (
    <div className="login">
      <Logo size="large" />

      <section className="login__ticket">
        <div className="login__main">
          <p className="login__label">ADMIT ONE・WELCOME</p>

          <button type="button" className="login__guest" onClick={handleGuest}>
            START AS GUEST<span>登録なしで、すぐに始められます</span>
          </button>

          <p className="login__or">OR</p>

          {sent ? (
            <p className="login__sent">
              {email}にログイン用のリンクを送りました。
              <span>メールを確認してください。</span>
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="login__form">
              <Input
                id="email"
                label="E-MAIL"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Button type="submit" variant="danger" sub="リンクを送る">
                SEND LINK
              </Button>
            </form>
          )}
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
