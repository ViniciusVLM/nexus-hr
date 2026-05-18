import { getCandidates, createCandidate, updateCandidateStatus } from "../../actions/recruitment";
import styles from "./recruitment.module.css";

export default async function RecruitmentPage() {
  const candidates = await getCandidates();

  const pendingCandidates = candidates.filter(c => c.status === "PENDING");
  const approvedCandidates = candidates.filter(c => c.status === "APPROVED");
  const rejectedCandidates = candidates.filter(c => c.status === "REJECTED");

  return (
    <div className="animate-fade-in">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Recrutamento e Seleção</h1>
          <p className={styles.subtitle}>Gerencie os candidatos às vagas da empresa</p>
        </div>
      </div>

      <div className={`glass-panel ${styles.addFormContainer}`}>
        <form action={createCandidate} className={styles.formGrid}>
          <div className="formGroup">
            <label htmlFor="name" className="input-label">Nome do Candidato</label>
            <input type="text" id="name" name="name" className="input-field" required />
          </div>
          <div className="formGroup">
            <label htmlFor="email" className="input-label">E-mail</label>
            <input type="email" id="email" name="email" className="input-field" required />
          </div>
          <div className="formGroup">
            <label htmlFor="resumeUrl" className="input-label">Link do Currículo</label>
            <input type="url" id="resumeUrl" name="resumeUrl" className="input-field" placeholder="https://linkedin.com/in/..." />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '0.8rem 1.5rem', height: '42px' }}>
            Adicionar Candidato
          </button>
        </form>
      </div>

      <div className={styles.kanbanBoard}>
        {/* PENDENTES */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>
            Em Análise <span className={styles.count}>{pendingCandidates.length}</span>
          </div>
          {pendingCandidates.map(candidate => (
            <div key={candidate.id} className={styles.card}>
              <div className={styles.cardTitle}>{candidate.name}</div>
              <div className={styles.cardSubtitle}>{candidate.email}</div>
              {candidate.resumeUrl && (
                <a href={candidate.resumeUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--primary-color)', display: 'block', marginBottom: '1rem' }}>
                  Ver Currículo
                </a>
              )}
              <div className={styles.cardActions}>
                <form action={async () => { "use server"; await updateCandidateStatus(candidate.id, "APPROVED"); }} style={{ flex: 1 }}>
                  <button type="submit" className={`${styles.btnAction} ${styles.btnApprove}`} style={{ width: '100%' }}>Aprovar</button>
                </form>
                <form action={async () => { "use server"; await updateCandidateStatus(candidate.id, "REJECTED"); }} style={{ flex: 1 }}>
                  <button type="submit" className={`${styles.btnAction} ${styles.btnReject}`} style={{ width: '100%' }}>Reprovar</button>
                </form>
              </div>
            </div>
          ))}
        </div>

        {/* APROVADOS */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>
            Aprovados <span className={styles.count}>{approvedCandidates.length}</span>
          </div>
          {approvedCandidates.map(candidate => (
            <div key={candidate.id} className={styles.card} style={{ borderLeft: '3px solid #4ade80' }}>
              <div className={styles.cardTitle}>{candidate.name}</div>
              <div className={styles.cardSubtitle}>{candidate.email}</div>
            </div>
          ))}
        </div>

        {/* REPROVADOS */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>
            Reprovados <span className={styles.count}>{rejectedCandidates.length}</span>
          </div>
          {rejectedCandidates.map(candidate => (
            <div key={candidate.id} className={styles.card} style={{ borderLeft: '3px solid #f87171', opacity: 0.7 }}>
              <div className={styles.cardTitle} style={{ textDecoration: 'line-through' }}>{candidate.name}</div>
              <div className={styles.cardSubtitle}>{candidate.email}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
