# ⚡ Etapa 2 — Mega Prompt para o Lovable (`SuaVaga`)

Este documento registra o **Mega Prompt em Markdown** estruturado para gerar a primeira versão do **SuaVaga** no [Lovable](https://lovable.dev).

---

## 🎨 Decisões de Produto e Design
- **Nome:** `SuaVaga`
- **Público:** Candidatos a **vagas gerais** de qualquer área.
- **Design System:** `shadcn/ui` (componentes limpos, acessíveis e responsivos).
- **Paleta de Cores:**
  - **Primária (Confiança / Carreira):** Azul Royal (`#2563EB`)
  - **Texto / Estrutura:** Ardósia Escuro (`#0F172A`)
  - **Fundo:** Branco Gelo (`#F8FAFC`) e Cards Brancos (`#FFFFFF`)
  - **Feedback de Match (Positivo):** Verde Esmeralda (`#10B981`) para palavras-chave encontradas
  - **Feedback de Lacuna (Atenção):** Âmbar (`#F59E0B`) para palavras-chave ausentes
- **Exportação:** Botão para **Exportar em PDF** (e opção prática de copiar o texto).
- **Regra Ética:** Aviso fixo e visível na interface de que a IA **nunca inventa experiências**.

---

## 📋 Mega Prompt (Copie e cole no Lovable)

```markdown
Quero construir uma aplicação web chamada **SuaVaga**, um analisador e otimizador de currículos para sistemas ATS (*Applicant Tracking System*), voltado para **vagas gerais**.

Use **React**, **Tailwind CSS** e o design system **shadcn/ui** com layout limpo, responsivo e profissional em Português (Brasil).

---

### 🎨 Identidade Visual e Regra Ética
- **Paleta de cores:**
  - Primária: Azul Royal (`#2563EB`) para botões principais e destaques.
  - Secundária / Textos: Ardósia (`#0F172A`) e cinza neutro (`#64748B`).
  - Fundo: `#F8FAFC` com cards brancos (`#FFFFFF`) e bordas sutis (`#E2E8F0`).
  - Badges de análise: Verde Esmeralda (`#10B981`) para palavras-chave encontradas e Âmbar (`#F59E0B`) para palavras-chave ausentes.
- **Banner / Aviso Ético Fixo na Interface:**
  - Exiba de forma clara no topo ou próximo ao botão de análise: *"Compromisso SuaVaga: melhoramos a forma como você se apresenta, mas nunca inventamos experiências, cargos ou habilidades que você não possui."*

---

### 🔄 Fluxo da Aplicação (Tela Única Organizada por Etapas)

1. **Cabeçalho (Header):**
   - Logo/Nome **SuaVaga** + subtítulo curto: *"Passe pelo filtro do ATS sem perder a sua essência."*

2. **Área de Entrada (2 colunas lado a lado no desktop, empilhadas no mobile):**
   - **Coluna 1 — Descrição da Vaga:** `Textarea` com placeholder orientando o usuário a colar a descrição completa da vaga desejada.
   - **Coluna 2 — Seu Currículo:** `Textarea` para o usuário colar o texto atual do currículo.
   - Botão principal centralizado: **"Analisar Match e Otimizar Currículo"** (com estado de *loading* claro durante o processamento).

3. **Resultado da Análise (Exibido após clicar em Analisar):**
   - **Card de Score de Match:** Percentual de compatibilidade (0% a 100%) com barra de progresso visual e breve resumo explicando o nível de aderência.
   - **Palavras-Chave Encontradas:** Lista em badges verdes com os termos da vaga já presentes no currículo.
   - **Palavras-Chave que Faltam:** Lista em badges âmbar com os termos importantes da vaga que não apareceram no currículo (com dica de só adicionar se o candidato realmente tiver vivência neles).

4. **Currículo Otimizado (ATS-Friendly) + Exportação:**
   - Card com a **versão ajustada do currículo** em layout limpo, sem colunas complexas, tabelas ou ícones decorativos (padrão ideal para leitura por robôs ATS), reorganizando resumo, experiências e habilidades com base apenas nos fatos reais informados pelo usuário.
   - **Botão "Exportar para PDF":** Gera e baixa um arquivo `.pdf` limpo e bem formatado do currículo otimizado, pronto para envio.
   - **Botão secundário "Copiar Texto":** Copia o currículo ajustado para a área de transferência com feedback visual (*toast*).

---

### ⚙️ Requisitos Técnicos do Núcleo
- Não precisa de login nem banco de dados nesta primeira versão: foco total em o núcleo funcionar rápido e sem atrito.
- Use **Lovable AI / Lovable Cloud** (ou lógica de processamento estruturada) para realizar a comparação semântica entre vaga e currículo e reescrever o currículo respeitando estritamente a regra de não inventar experiências.
```
