import { login } from "./actions/auth";
import styles from "./login.module.css";

interface Props {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const hasError = params?.error === "invalid";

  return (
    <div className={styles.container}>
      <div className={styles.backgroundDecor}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
      </div>

      <main className={`glass-panel animate-fade-in ${styles.loginBox}`}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            Nexus <span className="gradient-text">HR</span>
          </h1>
          <p className={styles.subtitle}>Acesse o painel corporativo</p>
        </div>

        {hasError && (
          <div className={styles.errorBanner}>
            ❌ E-mail ou senha inválidos. Tente novamente.
          </div>
        )}

        <form action={login} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email" className="input-label">E-mail corporativo</label>
            <input
              type="email"
              id="email"
              name="email"
              className="input-field"
              placeholder="admin@nexushr.com"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className="input-label">Senha</label>
            <input
              type="password"
              id="password"
              name="password"
              className="input-field"
              placeholder="••••••••"
              required
            />
          </div>

          <div className={styles.actions}>
            <label className={styles.remember}>
              <input type="checkbox" /> Lembre-me
            </label>
            <a href="#" className={styles.forgot}>Esqueceu a senha?</a>
          </div>

          <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
            Entrar no Sistema
          </button>
        </form>
      </main>
    </div>
  );
}
