import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmployee, updateEmployee } from "../../../actions/employee";
import styles from "./profile.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EmployeeProfilePage({ params }: Props) {
  const { id } = await params;
  const emp = await getEmployee(id);

  if (!emp) notFound();

  const updateWithId = updateEmployee.bind(null, id);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <Link href="/dashboard/employees" className={styles.backLink}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Voltar para Funcionários
      </Link>

      {/* Hero */}
      <div className={`glass-panel ${styles.heroCard}`}>
        <div className={styles.avatarLarge}>
          {emp.user.name.charAt(0)}
        </div>
        <div className={styles.heroInfo}>
          <h1 className={styles.heroName}>{emp.user.name}</h1>
          <p className={styles.heroEmail}>{emp.user.email}</p>
          <div className={styles.heroBadges}>
            <span className={styles.badge}>{emp.department}</span>
            <span className={styles.badge}>{emp.position}</span>
            <span className={`${styles.badge} ${emp.contractType === 'PJ' ? styles.badgePJ : styles.badgeCLT}`}>
              {emp.contractType}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.grid2}>
        {/* Dados pessoais */}
        <div className={`glass-panel ${styles.infoCard}`}>
          <h2 className={styles.cardTitle}>Dados Pessoais</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>CPF</span>
              <span className={styles.infoValue}>{emp.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>E-mail</span>
              <span className={styles.infoValue}>{emp.user.email}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Telefone</span>
              <span className={styles.infoValue}>{emp.phone ?? "—"}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Endereço</span>
              <span className={styles.infoValue}>{emp.address ?? "—"}</span>
            </div>
          </div>
        </div>

        {/* Dados contratuais */}
        <div className={`glass-panel ${styles.infoCard}`}>
          <h2 className={styles.cardTitle}>Dados Contratuais</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Cargo</span>
              <span className={styles.infoValue}>{emp.position}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Departamento</span>
              <span className={styles.infoValue}>{emp.department}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Tipo</span>
              <span className={styles.infoValue}>{emp.contractType}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Admissão</span>
              <span className={styles.infoValue}>
                {new Date(emp.hireDate).toLocaleDateString("pt-BR")}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Salário Bruto</span>
              <span className={`${styles.infoValue} ${styles.salary}`}>
                R$ {emp.salary.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Formulário de edição */}
        <div className={`glass-panel ${styles.editCard}`} style={{ gridColumn: '1 / -1' }}>
          <h2 className={styles.cardTitle}>Editar Dados</h2>
          <form action={updateWithId}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className="input-label">Nome Completo</label>
                <input id="name" name="name" type="text" className="input-field" defaultValue={emp.user.name} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="position" className="input-label">Cargo</label>
                <input id="position" name="position" type="text" className="input-field" defaultValue={emp.position} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="department" className="input-label">Departamento</label>
                <select id="department" name="department" className="input-field" defaultValue={emp.department} required>
                  <option value="Tecnologia">Tecnologia</option>
                  <option value="Recursos Humanos">Recursos Humanos</option>
                  <option value="Financeiro">Financeiro</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Vendas">Vendas</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="salary" className="input-label">Salário Bruto (R$)</label>
                <input id="salary" name="salary" type="number" step="0.01" min="0" className="input-field" defaultValue={emp.salary} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contractType" className="input-label">Tipo de Contrato</label>
                <select id="contractType" name="contractType" className="input-field" defaultValue={emp.contractType} required>
                  <option value="CLT">CLT</option>
                  <option value="PJ">PJ</option>
                </select>
              </div>
            </div>
            <div className={styles.formActions}>
              <Link href="/dashboard/employees" className={styles.cancelLink}>Cancelar</Link>
              <button type="submit" className="btn-primary">Salvar Alterações</button>
            </div>
          </form>
        </div>

        {/* Últimos holerites */}
        {emp.payrolls.length > 0 && (
          <div className={`glass-panel ${styles.payrollCard}`}>
            <h2 className={styles.cardTitle}>Últimas Folhas de Pagamento</h2>
            <table className={styles.payrollTable}>
              <thead>
                <tr>
                  <th>Competência</th>
                  <th>Salário Bruto</th>
                  <th>Descontos</th>
                  <th>Líquido</th>
                </tr>
              </thead>
              <tbody>
                {emp.payrolls.map((p) => (
                  <tr key={p.id}>
                    <td>{p.month.toString().padStart(2, "0")}/{p.year}</td>
                    <td className={styles.amountMono}>R$ {p.grossSalary.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
                    <td className={styles.amountRed}>- R$ {p.deductions.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
                    <td className={styles.amountGreen}>R$ {p.netSalary.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
