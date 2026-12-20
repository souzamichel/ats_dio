# 🎯 SuaVaga — Analisador e Otimizador de Currículo ATS-Friendly

> Projeto prático desenvolvido para o desafio da **DIO (Digital Innovation One)**: construir uma aplicação web que compara um currículo com a descrição de uma vaga e gera uma versão **ATS-friendly** — melhorando a apresentação **sem nunca inventar experiências que o candidato não possui**.

🚀 **Acesse a aplicação publicada (GitHub Pages):** [https://souzamichel.github.io/ats_dio/](https://souzamichel.github.io/ats_dio/)

---

## 📌 1. Qual problema a aplicação resolve?

Muitos currículos de bons profissionais são descartados antes mesmo de chegarem ao RH porque os sistemas **ATS (Applicant Tracking System)** filtram e ranqueiam candidatos automaticamente por palavras-chave, estrutura linear e aderência à vaga.

O **SuaVaga** resolve essa dor permitindo que qualquer candidato (em vagas gerais) cole a descrição da vaga e seu currículo atual para:
1. Descobrir seu percentual de **Match** com a vaga;
2. Visualizar **palavras-chave encontradas** e **palavras-chave que faltam**;
3. Gerar e exportar em **PDF** uma versão limpa e **ATS-friendly** do próprio currículo.

> **Compromisso Ético:** A aplicação melhora a forma como a pessoa se apresenta e **nunca inventa experiências, cargos ou habilidades que o candidato não possui**.

---

## 🗺️ Status das Etapas do Projeto

- [x] **Etapa 1 — Estruturação Inicial e Escopo:** Repositório configurado e requisitos do núcleo definidos.
- [x] **Etapa 2 — Construção do Mega Prompt (Markdown):** Definição do **SuaVaga** (`shadcn/ui`, paleta Azul Royal + Ardósia, fluxo de análise e regra ética).
- [x] **Etapa 3 — Implementação do MVP:** Aplicação construída em **React + TypeScript + Tailwind CSS + Vite** com análise de match, palavras-chave encontradas/ausentes e reestruturação ATS-friendly.
- [x] **Etapa 4 — Exportação em PDF & Build:** Exportação direta para `.pdf` via `jsPDF`, botão de cópia rápida e build de produção validado.
- [x] **Etapa 5 — Publicação e Portfólio:** Deploy na branch `gh-pages` (GitHub Pages), prints de uso adicionados e documentação completa no `README.md`.

---

## ⚙️ 2. Como a análise funciona (da vaga colada ao currículo ajustado)

1. **Entrada de Dados:** O usuário cola a **Descrição da Vaga** e o **Currículo Atual** (ou clica em *Carregar Exemplo* para testar).
2. **Extração e Normalização ([`src/utils/atsAnalyzer.ts`](./src/utils/atsAnalyzer.ts)):**
   - Remove acentos, pontuação e *stop words* (preposições, artigos e termos genéricos);
   - Extrai as principais palavras-chave da vaga por relevância/frequência;
   - Compara com o texto normalizado do currículo para calcular o **Match (%)** e separar **Encontradas** vs. **Ausentes**.
3. **Reestruturação ATS-Friendly:**
   - Organiza o currículo em formato linear (sem tabelas, colunas ou ícones que atrapalham robôs ATS), destacando as competências comprovadas já presentes no texto original.
4. **Exportação ([`src/utils/pdfExport.ts`](./src/utils/pdfExport.ts)):**
   - Permite **Copiar Texto** com um clique ou **Exportar para PDF** diretamente no navegador via `jsPDF`.

---

## 📝 3. Mega Prompt, Decisões Técnicas e Ajustes

- **Mega Prompt inicial:** Documentado em [`docs/02-mega-prompt-lovable.md`](./docs/02-mega-prompt-lovable.md), definindo a marca **SuaVaga**, paleta (**Azul Royal `#2563EB`** + **Ardósia `#0F172A`** + **Verde Esmeralda `#10B981`** + **Âmbar `#F59E0B`**), fluxo de tela única e regra ética.
- **Decisão de implementação:** Para não depender dos limites de créditos gratuitos do Lovable, a aplicação foi construída diretamente em **React + TypeScript + Tailwind CSS + Vite** com processamento 100% client-side (sem necessidade de expor chaves de API ou configurar banco externo).
- **Ajustes realizados:**
  - Adicionado botão **"Carregar Exemplo"** com vaga e currículo fictícios para facilitar testes imediatos;
  - Implementada exportação direta para `.pdf` via `jsPDF` com quebra de página automática;
  - Validado em navegador real com teste completo de ponta a ponta.

---

## 📸 4. Prints da Análise e Exemplo de Uso

### 1️⃣ Tela Inicial com Vaga e Currículo Preenchidos
![Tela inicial do SuaVaga](docs/assets/suavaga-entrada.png)

### 2️⃣ Análise de Match e Palavras-Chave (58% de Match)
![Análise de Match e Palavras-Chave](docs/assets/suavaga-analise-match.png)

### 3️⃣ Currículo Ajustado (Formato ATS-Friendly) e Exportação PDF
![Currículo Ajustado ATS-Friendly](docs/assets/suavaga-curriculo-ats.png)

---

## 🚀 5. Como Executar Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173/` no navegador. Para gerar o build de produção:

```bash
npm run build
```

---

## 📁 Estrutura do Repositório

```text
ats_dio/
├── README.md                              # Documentação principal do projeto
├── package.json                           # Dependências (React, Vite, Tailwind, jsPDF, Lucide)
├── src/
│   ├── App.tsx                            # Interface principal do SuaVaga
│   └── utils/
│       ├── atsAnalyzer.ts                 # Motor de análise ATS e extração de palavras-chave
│       └── pdfExport.ts                   # Exportação do currículo otimizado em PDF
└── docs/
    ├── 01-planejamento-e-escopo.md        # Escopo do núcleo, regra ética e checklist
    ├── 02-mega-prompt-lovable.md          # Mega Prompt em Markdown
    └── assets/                            # Prints da aplicação em execução
```

---

## ✨ Melhorias Implementadas (v1.1)

- **Match com fronteira de palavra (`word-boundary`):** evita falsos positivos na comparação de termos (ex.: `"java"` não casa mais indevidamente dentro de `"javascript"`).
- **Currículo ajustado editável:** o resultado ATS-friendly agora pode ser editado diretamente na tela antes de copiar ou exportar para `.pdf`.
