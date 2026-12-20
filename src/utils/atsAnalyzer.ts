export interface AtsAnalysisResult {
  score: number;
  foundKeywords: string[];
  missingKeywords: string[];
  summary: string;
  optimizedResume: string;
}

const STOP_WORDS = new Set([
  'a', 'o', 'e', 'é', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'para', 'por', 'com', 'sem', 'sob', 'sobre', 'entre', 'até', 'como', 'mais', 'menos',
  'muito', 'muita', 'muitos', 'muitas', 'pouco', 'um', 'uma', 'uns', 'umas', 'seu', 'sua',
  'seus', 'suas', 'meu', 'minha', 'nosso', 'nossa', 'que', 'quem', 'qual', 'quais', 'quando',
  'onde', 'porque', 'pois', 'mas', 'ou', 'se', 'não', 'sim', 'já', 'ainda', 'também',
  'ser', 'estar', 'ter', 'haver', 'fazer', 'ir', 'vir', 'poder', 'dever', 'querer',
  'vaga', 'empresa', 'trabalho', 'atuar', 'experiência', 'conhecimento', 'conhecimentos',
  'habilidades', 'requisitos', 'desejável', 'diferencial', 'atividades', 'responsabilidades',
  'benefícios', 'salário', 'horário', 'local', 'modelo', 'presencial', 'híbrido', 'remoto',
  'tempo', 'integral', 'buscamos', 'procuramos', 'profissional', 'área', 'equipe', 'time',
  'dia', 'anos', 'ano', 'mês', 'meses', 'nível', 'boa', 'bom', 'boas', 'bons', 'grande',
  'the', 'and', 'for', 'with', 'you', 'are', 'will', 'our', 'this', 'that', 'from', 'have',
]);

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function extractKeywords(jobDescription: string): string[] {
  const cleaned = jobDescription
    .replace(/[•●▪◦\-–—|/\\()[\]{}:;,.!?"""''`~@#$%^&*+=<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleaned.split(' ');
  const freq = new Map<string, { original: string; count: number }>();

  for (const rawWord of words) {
    const word = rawWord.trim();
    if (word.length < 3) continue;
    const norm = normalizeText(word);
    if (STOP_WORDS.has(norm) || /^\d+$/.test(norm)) continue;

    const existing = freq.get(norm);
    if (existing) {
      existing.count += 1;
    } else {
      freq.set(norm, { original: word, count: 1 });
    }
  }

  return Array.from(freq.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 24)
    .map(([, v]) => v.original);
}

function buildAtsResume(resumeText: string, foundKeywords: string[]): string {
  const lines = resumeText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const headerLines: string[] = [];
  const bodyLines: string[] = [];

  lines.forEach((line, idx) => {
    if (idx < 3 && line.length < 80) {
      headerLines.push(line);
    } else {
      bodyLines.push(line);
    }
  });

  const sections: string[] = [];

  if (headerLines.length > 0) {
    sections.push(headerLines.join(' | ').toUpperCase());
    sections.push('------------------------------------------------------------');
  }

  if (foundKeywords.length > 0) {
    sections.push('PALAVRAS-CHAVE E COMPETENCIAS COMPROVADAS');
    sections.push(foundKeywords.join(' • '));
    sections.push('');
  }

  sections.push('EXPERIENCIA E HISTORICO PROFISSIONAL (FORMATO ATS-FRIENDLY)');
  bodyLines.forEach((line) => {
    const cleanLine = line.replace(/^[•●▪◦\-*]+\s*/, '');
    if (
      cleanLine.length < 45 &&
      /^(resumo|objetivo|experiencia|experiência|formacao|formação|educacao|educação|habilidades|competencias|competências|idiomas|projetos|certificacoes|certificações)/i.test(
        normalizeText(cleanLine)
      )
    ) {
      sections.push('');
      sections.push(cleanLine.toUpperCase());
    } else {
      sections.push(`- ${cleanLine}`);
    }
  });

  sections.push('');
  sections.push('------------------------------------------------------------');
  sections.push('Nota: Estrutura linear sem tabelas ou colunas para leitura ideal por sistemas ATS.');

  return sections.join('\n');
}

export function analyzeResumeAts(jobDescription: string, resumeText: string): AtsAnalysisResult {
  const keywords = extractKeywords(jobDescription);
  const normalizedResume = normalizeText(resumeText);

  const foundKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of keywords) {
    const normKw = normalizeText(kw);
    const escaped = normKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (regex.test(normalizedResume)) {
      foundKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const total = keywords.length || 1;
  const score = Math.min(100, Math.round((foundKeywords.length / total) * 100));

  let summary = '';
  if (score >= 75) {
    summary = 'Excelente aderência! Seu currículo já contempla a maioria das palavras-chave da vaga.';
  } else if (score >= 45) {
    summary = 'Boa base, mas há espaço para destacar melhor experiências reais que você já possui.';
  } else {
    summary = 'Baixa aderência inicial. Verifique as palavras-chave ausentes e destaque o que você realmente domina.';
  }

  const optimizedResume = buildAtsResume(resumeText, foundKeywords);

  return {
    score,
    foundKeywords,
    missingKeywords,
    summary,
    optimizedResume,
  };
}
