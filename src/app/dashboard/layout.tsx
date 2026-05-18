import { getSession } from "../actions/auth";
import Sidebar from "./Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-main">
        <header className="dashboard-header glass-panel">
          <div className="header-search">
            <input type="text" placeholder="Buscar..." className="input-field" />
          </div>
          <div className="header-profile">
            <div className="avatar">
              {session?.name?.charAt(0) ?? "A"}
            </div>
            <div className="profile-info">
              <span className="profile-name">{session?.name ?? "Administrador"}</span>
              <span className="profile-role">{session?.role ?? "Admin"}</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  );
}

