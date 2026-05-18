import Link from "next/link";
import { createEmployee } from "../../../actions/employee";
import styles from "./new-employee.module.css";

export default function NewEmployeePage() {
  return (
    <div className="animate-fade-in">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Novo Funcionário</h1>
          <p className={styles.subtitle}>Cadastre um novo membro na equipe</p>
        </div>
        <Link href="/dashboard/employees" className={`btn-primary ${styles.backBtn}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="m15 18-6-6 6-6"/></svg>
          Voltar
        </Link>
      </div>

      <div className={`glass-panel ${styles.formContainer}`}>
        <form action={createEmployee} className={styles.form}>
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Dados Pessoais</h3>
            <div className={styles.grid2}>
              <div className="formGroup">
                <label htmlFor="name" className="input-label">Nome Completo</label>
                <input type="text" id="name" name="name" className="input-field" required />
              </div>
              <div className="formGroup">
                <label htmlFor="email" className="input-label">E-mail Corporativo</label>
                <input type="email" id="email" name="email" className="input-field" required />
              </div>
              <div className="formGroup">
                <label htmlFor="cpf" className="input-label">CPF (Apenas números)</label>
                <input type="text" id="cpf" name="cpf" className="input-field" required pattern="[0-9]{11}" title="Digite 11 números" />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Dados Contratuais</h3>
            <div className={styles.grid2}>
              <div className="formGroup">
                <label htmlFor="position" className="input-label">Cargo</label>
                <input type="text" id="position" name="position" className="input-field" required />
              </div>
              <div className="formGroup">
                <label htmlFor="department" className="input-label">Departamento</label>
                <select id="department" name="department" className="input-field" required>
                  <option value="">Selecione...</option>
                  <option value="Tecnologia">Tecnologia</option>
                  <option value="Recursos Humanos">Recursos Humanos</option>
                  <option value="Financeiro">Financeiro</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Vendas">Vendas</option>
                </select>
              </div>
              <div className="formGroup">
                <label htmlFor="salary" className="input-label">Salário Bruto (R$)</label>
                <input type="number" id="salary" name="salary" className="input-field" required step="0.01" min="0" />
              </div>
              <div className="formGroup">
                <label htmlFor="contractType" className="input-label">Tipo de Contrato</label>
                <select id="contractType" name="contractType" className="input-field" required>
                  <option value="CLT">CLT</option>
                  <option value="PJ">PJ</option>
                </select>
              </div>
              <div className="formGroup">
                <label htmlFor="hireDate" className="input-label">Data de Contratação</label>
                <input type="date" id="hireDate" name="hireDate" className="input-field" required />
              </div>
            </div>
          </div>

          <div className={styles.formActions}>
            <Link href="/dashboard/employees" className={styles.cancelBtn}>
              Cancelar
            </Link>
            <button type="submit" className="btn-primary">
              Cadastrar Funcionário
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
