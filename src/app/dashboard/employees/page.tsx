import Link from "next/link";
import { getEmployees, deleteEmployee } from "../../actions/employee";
import styles from "./employees.module.css";

export default async function EmployeesPage() {
  const employees = await getEmployees();

  return (
    <div className="animate-fade-in">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Funcionários</h1>
          <p className={styles.subtitle}>Gerencie a equipe e os acessos ao portal</p>
        </div>
        <Link href="/dashboard/employees/new" className="btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          Novo Funcionário
        </Link>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome / Email</th>
              <th>Departamento</th>
              <th>Cargo</th>
              <th>Contrato</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.emptyState}>
                  Nenhum funcionário cadastrado.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <div className={styles.userInfo}>
                      <div className={styles.avatar}>{emp.user.name.charAt(0)}</div>
                      <div>
                        <div className={styles.userName}>{emp.user.name}</div>
                        <div className={styles.userEmail}>{emp.user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.badge}>{emp.department}</span>
                  </td>
                  <td className={styles.position}>{emp.position}</td>
                  <td>
                    <span className={`${styles.badge} ${emp.contractType === 'PJ' ? styles.badgePJ : styles.badgeCLT}`}>
                      {emp.contractType}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link
                        href={`/dashboard/employees/${emp.id}`}
                        className={styles.actionBtn}
                        title="Ver perfil"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      </Link>
                      <form action={async () => { "use server"; await deleteEmployee(emp.id); }}>
                        <button type="submit" className={styles.actionBtn} title="Excluir" style={{ color: '#f87171' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
