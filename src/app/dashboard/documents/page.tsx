"use client";

import { useState } from "react";
import styles from "./documents.module.css";

// ─── Tipos ────────────────────────────────────────────────────────────────────
type Category = "Todos" | "Contrato" | "Holerite" | "Pessoal" | "Outro";

interface Document {
  id: number;
  name: string;
  type: "PDF" | "DOCX" | "XLSX" | "OTHER";
  category: "Contrato" | "Holerite" | "Pessoal" | "Outro";
  size: string;
  uploadedAt: string;
  uploadedBy: string;
}

// ─── Dados de exemplo (simulando banco) ───────────────────────────────────────
const MOCK_DOCS: Document[] = [
  { id: 1, name: "Contrato_CLT_João_Silva.pdf",       type: "PDF",  category: "Contrato",  size: "420 KB", uploadedAt: "12/05/2026", uploadedBy: "RH" },
  { id: 2, name: "Holerite_Maria_Souza_Maio2026.pdf", type: "PDF",  category: "Holerite",  size: "190 KB", uploadedAt: "10/05/2026", uploadedBy: "Financeiro" },
  { id: 3, name: "Politica_de_Ferias.docx",           type: "DOCX", category: "Outro",     size: "85 KB",  uploadedAt: "08/05/2026", uploadedBy: "RH" },
  { id: 4, name: "Planilha_Beneficios_2026.xlsx",     type: "XLSX", category: "Pessoal",   size: "1.2 MB", uploadedAt: "05/05/2026", uploadedBy: "RH" },
  { id: 5, name: "Contrato_PJ_Ana_Lima.pdf",          type: "PDF",  category: "Contrato",  size: "315 KB", uploadedAt: "03/05/2026", uploadedBy: "RH" },
  { id: 6, name: "Manual_do_Funcionario.pdf",         type: "PDF",  category: "Outro",     size: "2.4 MB", uploadedAt: "01/05/2026", uploadedBy: "RH" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getIconClass(type: Document["type"]) {
  return { PDF: styles.iconPDF, DOCX: styles.iconDOCX, XLSX: styles.iconXLSX, OTHER: styles.iconOTHER }[type];
}
function getCategoryClass(cat: Document["category"]) {
  return { Contrato: styles.catContract, Holerite: styles.catPayroll, Pessoal: styles.catPersonal, Outro: styles.catOther }[cat];
}

// ─── Ícones de arquivo ────────────────────────────────────────────────────────
function FileIcon({ type }: { type: Document["type"] }) {
  if (type === "PDF")  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
  if (type === "DOCX") return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>;
  if (type === "XLSX") return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><rect x="8" y="13" width="8" height="6"/><line x1="8" y1="16" x2="16" y2="16"/><line x1="11" y1="13" x2="11" y2="19"/></svg>;
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function DocumentsPage() {
  const [docs, setDocs] = useState<Document[]>(MOCK_DOCS);
  const [activeTab, setActiveTab] = useState<Category>("Todos");
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<Document["category"]>("Contrato");

  const categories: Category[] = ["Todos", "Contrato", "Holerite", "Pessoal", "Outro"];

  const filtered = docs.filter(d => {
    const matchesTab = activeTab === "Todos" || d.category === activeTab;
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const ext = newName.split(".").pop()?.toUpperCase() as Document["type"] ?? "OTHER";
    const validType = (["PDF","DOCX","XLSX"] as string[]).includes(ext) ? ext as Document["type"] : "OTHER";
    setDocs(prev => [
      {
        id: Date.now(),
        name: newName,
        type: validType,
        category: newCategory,
        size: "—",
        uploadedAt: new Date().toLocaleDateString("pt-BR"),
        uploadedBy: "Você",
      },
      ...prev,
    ]);
    setNewName("");
  }

  function handleDelete(id: number) {
    setDocs(prev => prev.filter(d => d.id !== id));
  }

  return (
    <div className="animate-fade-in">
      {/* Cabeçalho */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Documentos</h1>
          <p className={styles.subtitle}>Armazene e gerencie os arquivos corporativos</p>
        </div>
      </div>

      {/* Formulário de upload simulado */}
      <div className={`glass-panel ${styles.uploadContainer}`}>
        <p className={styles.uploadTitle}>Adicionar Documento</p>
        <form onSubmit={handleUpload} className={styles.uploadForm}>
          <div className="formGroup">
            <label htmlFor="docName" className="input-label">Nome do arquivo</label>
            <input
              id="docName"
              type="text"
              className="input-field"
              placeholder="ex: Contrato_Joao.pdf"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              required
            />
          </div>
          <div className="formGroup">
            <label htmlFor="docCategory" className="input-label">Categoria</label>
            <select
              id="docCategory"
              className="input-field"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value as Document["category"])}
            >
              <option value="Contrato">Contrato</option>
              <option value="Holerite">Holerite</option>
              <option value="Pessoal">Pessoal</option>
              <option value="Outro">Outro</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ padding: "0.8rem 1.5rem", height: "42px" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Enviar
          </button>
        </form>
      </div>

      {/* Busca */}
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
        <input
          type="text"
          className={`input-field ${styles.searchInput}`}
          placeholder="Buscar documento..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Tabs de categoria */}
      <div className={styles.tabs}>
        {categories.map(cat => (
          <button
            key={cat}
            className={`${styles.tab} ${activeTab === cat ? styles.tabActive : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de documentos */}
      <div className={styles.docsGrid}>
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <p className={styles.emptyText}>Nenhum documento encontrado</p>
            <p className={styles.emptySubtext}>Tente outra categoria ou adicione um novo arquivo.</p>
          </div>
        ) : (
          filtered.map(doc => (
            <div key={doc.id} className={`glass-panel ${styles.docCard}`}>
              <div className="flex" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className={`${styles.docIconArea} ${getIconClass(doc.type)}`}>
                  <FileIcon type={doc.type} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className={styles.docName} title={doc.name}>{doc.name}</div>
                  <span className={`${styles.categoryBadge} ${getCategoryClass(doc.category)}`}>{doc.category}</span>
                </div>
              </div>

              <div className={styles.docMeta}>
                <span>📁 {doc.size}</span>
                <span>🕐 {doc.uploadedAt}</span>
                <span>👤 {doc.uploadedBy}</span>
              </div>

              <div className={styles.docActions}>
                <button className={styles.actionBtn} title="Visualizar">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  Visualizar
                </button>
                <button className={styles.actionBtn} title="Baixar">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Baixar
                </button>
                <button
                  className={styles.actionBtn}
                  title="Excluir"
                  onClick={() => handleDelete(doc.id)}
                  style={{ color: "#f87171", borderColor: "rgba(248,113,113,0.3)" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                  Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
