# 🎯 ATS_DIO — Analisador e Otimizador de Currículo ATS-Friendly

> Projeto prático desenvolvido para o desafio da **DIO (Digital Innovation One)** usando **Lovable** (`lovable.dev`) para construir uma aplicação web que compara um currículo com a descrição de uma vaga e gera uma versão **ATS-friendly** — melhorando a apresentação **sem nunca inventar experiências que o candidato não possui**.

---

## 📌 O Problema

Muitos currículos de bons profissionais são descartados antes mesmo de chegarem ao RH porque os sistemas **ATS (Applicant Tracking System)** filtram e ranqueiam candidatos automaticamente por palavras-chave, estrutura e aderência à vaga.

---

## 🗺️ Status das Etapas do Projeto

- [x] **Etapa 1 — Estruturação Inicial e Escopo:** Repositório configurado e requisitos do núcleo definidos.
- [x] **Etapa 2 — Construção do Mega Prompt (Markdown):** Definição do **SuaVaga** (`shadcn/ui`, paleta Azul Royal + Ardósia, fluxo de análise e regra ética).
- [x] **Etapa 3 — Implementação do MVP:** Aplicação construída em **React + TypeScript + Tailwind CSS + Vite** com análise de match, palavras-chave encontradas/ausentes e reestruturação ATS-friendly.
- [x] **Etapa 4 — Exportação em PDF & Build:** Exportação direta para `.pdf` via `jsPDF`, botão de cópia rápida e build de produção validado.
- [ ] **Etapa 5 — Publicação e Portfólio:** Deploy público (GitHub Pages / Vercel) e adição dos prints de uso no `README.md`.

---

## 📁 Estrutura do Repositório

```text
ats_dio/
├── README.md                              # Documentação principal do projeto
├── .gitignore                             # Proteção contra versionamento de segredos e builds
└── docs/
    ├── 01-planejamento-e-escopo.md        # Escopo do núcleo, regra ética e checklist de entrega
    └── 02-mega-prompt-lovable.md          # Mega Prompt completo do SuaVaga para o Lovable
```

---

## 📝 Seções que Serão Documentadas Conforme o Avanço

- **Mega Prompt utilizado** e o que mudou nele até a versão final;
- **Como a análise funciona**, da vaga colada até o currículo ajustado;
- **Ajustes pedidos** após a primeira geração e o porquê de cada um;
- **Endereço da aplicação publicada** e **prints da análise e exemplo de uso**.
