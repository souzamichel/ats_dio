import { useState } from 'react';
import {
  Sparkles,
  FileText,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  Download,
  Copy,
  Check,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { analyzeResumeAts, type AtsAnalysisResult } from './utils/atsAnalyzer';
import { exportResumeToPdf } from './utils/pdfExport';

const SAMPLE_JOB = `Analista Administrativo e Financeiro Pleno
Buscamos profissional organizado para atuar com controle de fluxo de caixa, contas a pagar e receber, conciliação bancária e emissão de notas fiscais.
Requisitos:
- Experiência com Excel avançado, planilhas e relatórios gerenciais
- Vivência com sistemas ERP e atendimento a fornecedores
- Comunicação clara, proatividade e foco em prazos`;

const SAMPLE_RESUME = `Maria Fernanda Souza
São Paulo - SP | maria.souza@email.com | (11) 99999-0000

Resumo
Profissional com 4 anos de experiência em rotinas administrativas, atendimento a fornecedores e controle financeiro.

Experiência
Assistente Administrativo — Empresa Alfa (2022 - Atual)
- Responsável por contas a pagar e receber, emissão de notas fiscais e planilhas de controle em Excel.
- Apoio na conciliação bancária mensal e organização de documentos.

Formação
Tecnólogo em Gestão Financeira`;

export default function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [result, setResult] = useState<AtsAnalysisResult | null>(null);
  const [editableResume, setEditableResume] = useState('');
  const [copied, setCopied] = useState(false);

  const handleAnalyze = () => {
    if (!jobDescription.trim() || !resumeText.trim()) return;
    const analysis = analyzeResumeAts(jobDescription, resumeText);
    setResult(analysis);
    setEditableResume(analysis.optimizedResume);
  };

  const handleLoadExample = () => {
    setJobDescription(SAMPLE_JOB);
    setResumeText(SAMPLE_RESUME);
    setResult(null);
  };

  const handleClear = () => {
    setJobDescription('');
    setResumeText('');
    setResult(null);
  };

  const handleCopy = async () => {
    if (!editableResume) return;
    await navigator.clipboard.writeText(editableResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportPdf = () => {
    if (!editableResume) return;
    exportResumeToPdf(editableResume);
  };

  const canAnalyze = jobDescription.trim().length > 10 && resumeText.trim().length > 10;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Header */}
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#0F172A]">SuaVaga</h1>
              <p className="text-xs text-[#64748B]">
                Passe pelo filtro do ATS sem perder a sua essência.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadExample}
              className="rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition hover:bg-[#F1F5F9]"
            >
              Carregar Exemplo
            </button>
            {(jobDescription || resumeText) && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Compromisso Ético */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-[#0F172A]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
          <p>
            <strong className="font-semibold">Compromisso SuaVaga:</strong> melhoramos a forma como você se apresenta e organizamos seu currículo para leitura por robôs (ATS),{' '}
            <span className="underline decoration-[#2563EB]/50 underline-offset-2">
              mas nunca inventamos experiências, cargos ou habilidades que você não possui.
            </span>
          </p>
        </div>

        {/* Inputs */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <label
              htmlFor="job-input"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
            >
              <Briefcase className="h-4 w-4 text-[#2563EB]" />
              1. Descrição da Vaga
            </label>
            <textarea
              id="job-input"
              rows={9}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Cole aqui o texto completo da vaga desejada (requisitos, responsabilidades, diferenciais)..."
              className="w-full flex-1 resize-y rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          <div className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <label
              htmlFor="resume-input"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
            >
              <FileText className="h-4 w-4 text-[#2563EB]" />
              2. Seu Currículo Atual
            </label>
            <textarea
              id="resume-input"
              rows={9}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Cole aqui o conteúdo do seu currículo atual (resumo, experiências, formação, habilidades)..."
              className="w-full flex-1 resize-y rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </section>

        {/* Action Button */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            disabled={!canAnalyze}
            onClick={handleAnalyze}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Analisar Match e Gerar Currículo ATS
          </button>
        </div>

        {/* Results */}
        {result && (
          <section className="mt-8 space-y-6">
            {/* Match Score */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Compatibilidade com a Vaga
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-[#0F172A]">
                    Match de {result.score}%
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B]">{result.summary}</p>
                </div>
                <div className="w-full sm:w-64">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  Palavras-chave Encontradas ({result.foundKeywords.length})
                </h3>
                {result.foundKeywords.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.foundKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#065F46]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    Nenhuma palavra-chave principal foi encontrada exatamente como na vaga.
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
                  Palavras-chave que Faltam ({result.missingKeywords.length})
                </h3>
                {result.missingKeywords.length > 0 ? (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {result.missingKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full bg-[#F59E0B]/15 px-3 py-1 text-xs font-medium text-[#92400E]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-[#64748B]">
                      Dica: só inclua estes termos no seu currículo se você realmente tiver experiência com eles.
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    Parabéns! Todas as palavras-chave principais da vaga já constam no seu currículo.
                  </p>
                )}
              </div>
            </div>

            {/* Optimized Resume */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Currículo Ajustado (Formato ATS-Friendly)
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Estrutura linear, limpa e sem elementos gráficos que atrapalham a leitura automática.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-[#F1F5F9]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar Texto
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Exportar para PDF
                  </button>
                </div>
              </div>

              <textarea
                value={editableResume}
                onChange={(e) => setEditableResume(e.target.value)}
                rows={16}
                aria-label="Currículo ajustado editável"
                className="w-full resize-y rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
