import { getPayrolls, generatePayroll } from "../../actions/payroll";
import styles from "./payroll.module.css";

export default async function PayrollPage() {
  const payrolls = await getPayrolls();
  
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  return (
    <div className="animate-fade-in">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Folha de Pagamento</h1>
          <p className={styles.subtitle}>Gerencie e gere os holerites dos funcionários</p>
        </div>
      </div>

      <div className={styles.controlsContainer}>
        <div className={`glass-panel ${styles.generateForm}`}>
          <form action={generatePayroll} style={{ display: 'flex', width: '100%', gap: '1rem', alignItems: 'flex-end' }}>
            <div className={styles.formGroup}>
              <label htmlFor="month" className="input-label">Mês</label>
              <select id="month" name="month" className="input-field" defaultValue={currentMonth} required>
                {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                  <option key={m} value={m}>{m.toString().padStart(2, '0')}</option>
                ))}
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="year" className="input-label">Ano</label>
              <input type="number" id="year" name="year" className="input-field" defaultValue={currentYear} required />
            </div>
            <button type="submit" className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
              Gerar Folha
            </button>
          </form>
        </div>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Funcionário</th>
              <th>Competência</th>
              <th>Salário Bruto</th>
              <th>Descontos</th>
              <th>Líquido</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.emptyState}>
                  Nenhuma folha de pagamento gerada.
                </td>
              </tr>
            ) : (
              payrolls.map((payroll) => (
                <tr key={payroll.id}>
                  <td>
                    <div className={styles.userInfo}>
                      <div className={styles.avatar}>{payroll.employee.user.name.charAt(0)}</div>
                      <div>
                        <div className={styles.userName}>{payroll.employee.user.name}</div>
                        <div className={styles.userEmail}>{payroll.employee.cpf}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.badge}>{payroll.month.toString().padStart(2, '0')}/{payroll.year}</span>
                  </td>
                  <td className={styles.amount}>
                    R$ {payroll.grossSalary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className={styles.amountDeduction}>
                    - R$ {payroll.deductions.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className={styles.amountNet}>
                    R$ {payroll.netSalary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td>
                    <button className={styles.actionBtn} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    </button>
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
