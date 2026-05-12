import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { AdminSidebar } from "../../components/AdminSidebar";
import { useAdminAuth } from "../../context/AdminAuthContext";
import { AdminLogin } from "./AdminLogin";

export const AdminLayout = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, logout } = useAdminAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="admin-shell">
        <AdminLogin onSuccess={() => navigate("/admin")} />
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-content">
        <div className="admin-top">
          <div>
            <p className="muted">Área administrativa</p>
            <h2>AutoPeças Dashboard</h2>
          </div>
          <button className="btn btn-outline" onClick={logout}>
            Sair
          </button>
        </div>
        {children}
      </main>
    </div>
  );
};
