import { getDashboardStats } from "../actions/dashboard";
import styles from "./dashboard.module.css";

export default async function Dashboard() {
  const stats = await getDashboardStats();

  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Visão Geral</h1>
        <p className={styles.subtitle}>Resumo das métricas de Recursos Humanos</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Total Funcionários</span>
            <span className={styles.statValue}>{stats.totalEmployees}</span>
          </div>
        </div>
        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Candidatos Pendentes</span>
            <span className={styles.statValue}>{stats.openPositions}</span>
          </div>
        </div>
        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v2"/><path d="M12 8v2"/><path d="M17 8v2"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Folhas Geradas (Mês)</span>
            <span className={styles.statValue}>{stats.lastPayrollCount}</span>
          </div>
        </div>
        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Pessoas em Férias</span>
            <span className={styles.statValue}>0</span>
          </div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={`glass-panel ${styles.mainChart}`}>
          <h3 className={styles.cardTitle}>Evolução de Contratações</h3>
          <div className={styles.placeholderChart}>
            {/* Gráfico fictício visual */}
            <div className={styles.bar} style={{ height: "40%" }}></div>
            <div className={styles.bar} style={{ height: "60%" }}></div>
            <div className={styles.bar} style={{ height: "30%" }}></div>
            <div className={styles.bar} style={{ height: "80%" }}></div>
            <div className={styles.bar} style={{ height: "50%" }}></div>
            <div className={styles.bar} style={{ height: "90%" }}></div>
          </div>
        </div>
        <div className={`glass-panel ${styles.recentActivity}`}>
          <h3 className={styles.cardTitle}>Funcionários Recentes</h3>
          <ul className={styles.activityList}>
            {stats.recentEmployees.length === 0 ? (
              <li className={styles.activityItem}>
                <p className={styles.activityText}>Nenhum funcionário cadastrado ainda.</p>
              </li>
            ) : (
              stats.recentEmployees.map(emp => (
                <li key={emp.id} className={styles.activityItem}>
                  <div className={styles.activityIndicator}></div>
                  <div>
                    <p className={styles.activityText}>Novo funcionário: <strong>{emp.user.name}</strong></p>
                    <span className={styles.activityTime}>{emp.department} • {emp.position}</span>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
