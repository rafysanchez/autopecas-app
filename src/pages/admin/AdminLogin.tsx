import { useState } from "react";
import type { FormEvent } from "react";
import { useAdminAuth } from "../../context/AdminAuthContext";

type Props = { onSuccess?: () => void };

export const AdminLogin = ({ onSuccess }: Props) => {
  const { login } = useAdminAuth();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = login(username, password);
    if (!ok) {
      setError("Usuário ou senha inválidos.");
      return;
    }
    onSuccess?.();
  };

  return (
    <div className="login card">
      <h2>Login Administrativo</h2>
      <p className="muted">Acesso mockado: admin / 123456</p>
      <form className="grid" style={{ gap: "0.75rem" }} onSubmit={handleSubmit}>
        <div>
          <label>Usuário</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error ? <p className="error">{error}</p> : null}
        <button type="submit" className="btn btn-primary">
          Entrar
        </button>
      </form>
    </div>
  );
};
