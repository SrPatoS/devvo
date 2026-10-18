import { useState } from "react";
import { ArrowRight, Check, Code2, Eye, EyeOff, Flame } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";

import { getApiErrorMessage } from "../../lib/api-client";
import { useAuth } from "./use-auth";
import { DevvoBrand } from "../../design-system";

function GoogleMark() {
  return (
    <svg className="google-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.35 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.23a4.47 4.47 0 0 1-1.94 2.93v2.79h3.14c1.83-1.69 2.92-4.17 2.92-7.75Z"
      />
      <path
        fill="#34A853"
        d="M12 21.75c2.62 0 4.81-.87 6.42-2.36l-3.14-2.43c-.87.58-1.98.92-3.28.92-2.53 0-4.67-1.7-5.44-4.01H3.31v2.87A9.75 9.75 0 0 0 12 21.75Z"
      />
      <path
        fill="#FBBC05"
        d="M6.56 13.87A5.87 5.87 0 0 1 6.25 12c0-.65.11-1.28.31-1.87V7.26H3.31A9.75 9.75 0 0 0 2.25 12c0 1.73.42 3.36 1.06 4.74l3.25-2.87Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.13c1.43 0 2.72.49 3.73 1.46l2.79-2.79C16.81 3.21 14.62 2.25 12 2.25a9.75 9.75 0 0 0-8.69 5.01l3.25 2.87c.77-2.31 2.91-4 5.44-4Z"
      />
    </svg>
  );
}

const weekDays = [
  { label: "D", done: true },
  { label: "S", done: true },
  { label: "T", done: true },
  { label: "Q", done: true },
  { label: "Q", today: true },
  { label: "S", done: false },
  { label: "S", done: false },
];

export function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { login, register, loginWithGoogle, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const input = { email: form.get("email"), password: form.get("password") };
    if (isRegister) input.name = form.get("name");

    try {
      await (isRegister ? register(input) : login(input));
      navigate({ to: "/app", replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Não foi possível acessar sua conta."));
    }
  }

  async function handleGoogleSuccess({ credential }) {
    if (!credential) return setError("Não foi possível receber a credencial do Google.");
    setError("");
    try {
      await loginWithGoogle({ token: credential });
      navigate({ to: "/app", replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Não foi possível entrar com Google."));
    }
  }

  function beginGoogleLogin() {
    const identity = globalThis.google?.accounts?.id;
    if (!identity) {
      setError("O serviço do Google ainda está carregando. Tente novamente em instantes.");
      return;
    }
    identity.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: handleGoogleSuccess,
      auto_select: false,
      cancel_on_tap_outside: true,
    });
    identity.prompt();
  }

  return (
    <main className="auth-layout">
      <section className="auth-pitch">
        <div className="auth-pitch-top">
          <DevvoBrand />
          <Link to="/" className="text-button">
            Voltar ao início
          </Link>
        </div>

        <div className="auth-pitch-copy">
          <h1>Pratique programação um módulo por dia.</h1>
          <p>
            Acesse a trilha interativa de JavaScript, resolva exercícios de código comentados e mantenha seu progresso
            sincronizado entre o navegador e o aplicativo Android.
          </p>

          <div className="auth-preview-widget" aria-hidden="true">
            <div className="auth-widget-streak">
              <div className="auth-streak-count">
                <Flame size={20} fill="currentColor" />
                <strong>4 dias de ofensiva</strong>
              </div>
              <div className="auth-streak-goal">
                <span>Desafio diário</span>
                <b>2/3 concluídos</b>
              </div>
            </div>

            <div className="auth-widget-days">
              {weekDays.map((day, idx) => (
                <div
                  key={idx}
                  className={"auth-day-item" + (day.done ? " is-done" : "") + (day.today ? " is-today" : "")}
                >
                  <span>{day.done ? <Check size={12} strokeWidth={3} /> : null}</span>
                  <small>{day.label}</small>
                </div>
              ))}
            </div>

            <div className="auth-widget-track">
              <span className="auth-track-icon">
                <Code2 size={18} />
              </span>
              <div>
                <strong>JavaScript · Unidade 03</strong>
                <small>Funções: Parâmetros e Retorno</small>
              </div>
              <b>26%</b>
            </div>
          </div>
        </div>

        <div className="auth-mini-stats">
          <span>50 módulos práticos</span>
          <span>·</span>
          <span>Sincronizado com o app Android</span>
        </div>
      </section>

      <section className="auth-card-wrap">
        <form className="auth-card auth-form" onSubmit={handleSubmit}>
          <div className="auth-mode-tabs" role="navigation" aria-label="Alternar entre login e cadastro">
            <Link to="/entrar" className={!isRegister ? "is-active" : ""}>
              Entrar
            </Link>
            <Link to="/criar-conta" className={isRegister ? "is-active" : ""}>
              Criar conta
            </Link>
          </div>

          <header className="auth-form-header">
            <h2>{isRegister ? "Crie sua conta gratuita" : "Entre na sua conta"}</h2>
            <p className="form-intro">
              {isRegister
                ? "Comece sua trilha de JavaScript na web ou continue pelo aplicativo."
                : "Retome sua trilha, ofensiva e desafios de onde parou."}
            </p>
          </header>

          {isRegister && (
            <label>
              Seu nome
              <input required minLength="3" name="name" autoComplete="name" placeholder="Como podemos chamar você?" />
            </label>
          )}

          <label>
            E-mail
            <input required type="email" name="email" autoComplete="email" placeholder="voce@exemplo.com" />
          </label>

          <label>
            Senha
            <div className="password-field">
              <input
                required
                minLength="6"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder="No mínimo 6 caracteres"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button className="primary-button" disabled={isLoading} type="submit">
            {isLoading ? "Conectando…" : isRegister ? "Criar conta e começar" : "Entrar no Devvo"}
            <ArrowRight size={18} />
          </button>

          <div className="auth-divider">
            <span>ou continue com</span>
          </div>

          <div className="google-login" aria-label="Entrar com Google">
            <button className="google-custom-button" disabled={isLoading} type="button" onClick={beginGoogleLogin}>
              <GoogleMark />
              Continuar com Google
            </button>
          </div>

          <p className="auth-switch">
            {isRegister ? "Já possui uma conta?" : "Ainda não tem uma conta?"}{" "}
            <Link to={isRegister ? "/entrar" : "/criar-conta"}>{isRegister ? "Fazer login" : "Cadastre-se grátis"}</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
