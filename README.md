# Nexus HR — Sistema de Gestão de Recursos Humanos

Um sistema completo de RH desenvolvido com **Next.js 16**, **Prisma ORM** e **SQLite**, com design premium em dark mode.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat-square&logo=prisma)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)

---

## ✨ Funcionalidades

| Módulo | Descrição |
|--------|-----------|
| 🔐 **Autenticação** | Login com sessão via cookie HTTP-only, proteção de rotas por middleware |
| 📊 **Dashboard** | Métricas em tempo real com dados do banco (funcionários, candidatos, folhas) |
| 👥 **Funcionários** | Cadastro, visualização, edição e exclusão de colaboradores |
| 📋 **Recrutamento** | Board kanban de candidatos (Em Análise → Aprovado / Reprovado) |
| 💰 **Folha de Pagamento** | Geração automática de holerites com cálculo de descontos |
| 📁 **Documentos** | Upload, busca e organização de documentos por categoria |

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### 1. Clone o repositório
```bash
git clone https://github.com/SEU_USUARIO/nexus-hr.git
cd nexus-hr
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env
```
> Edite o `.env` com suas credenciais de admin desejadas antes de continuar.

### 4. Configure o banco de dados
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Crie o usuário administrador
```bash
npx tsx prisma/seed.ts
```

### 6. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## 🔑 Credenciais padrão

As credenciais padrão (definidas no `.env.example`) são:

| Campo | Valor padrão |
|-------|-------------|
| E-mail | `admin@nexushr.com` |
| Senha | `admin123` |

> **Importante:** Altere as credenciais no `.env` antes de rodar o seed em produção.

---

## 🗂️ Estrutura do projeto

```
src/
├── app/
│   ├── actions/          # Server Actions (auth, employee, payroll, recruitment)
│   ├── dashboard/        # Páginas do painel
│   │   ├── employees/    # Listagem, cadastro e perfil de funcionários
│   │   ├── recruitment/  # Kanban de candidatos
│   │   ├── payroll/      # Folha de pagamento
│   │   └── documents/    # Gerenciamento de documentos
│   ├── globals.css       # Design system global
│   └── page.tsx          # Tela de login
├── lib/
│   └── prisma.ts         # Instância do Prisma Client
└── middleware.ts         # Proteção de rotas autenticadas

prisma/
├── schema.prisma         # Modelos: User, Employee, Payroll, Candidate
└── seed.ts               # Script para criar o admin inicial
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router + Server Actions)
- **ORM:** Prisma 5 com SQLite
- **Estilização:** CSS Modules + CSS Variables (sem Tailwind)
- **Tipagem:** TypeScript 5
- **Autenticação:** Cookies HTTP-only (sessão simples)

---

## 📄 Licença

MIT — sinta-se livre para usar e adaptar.
