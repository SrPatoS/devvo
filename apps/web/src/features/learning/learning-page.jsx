import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, Code2, Star, Trophy, X, Zap } from "lucide-react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import api from "../../lib/api-client";

function LearningSkeleton() { return <section className="learning-page learning-skeleton" aria-label="Carregando"><span /><span /><span /><span /></section>; }

export function LearningPage() {
  const unitId = useRouterState({ select: (state) => state.location.search.unit });
  if (!unitId) return <section className="learning-page"><p>Escolha uma unidade na jornada.</p></section>;
  return <LearningExperience key={unitId} unitId={unitId} />;
}

function LearningExperience({ unitId }) {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false); const [answer, setAnswer] = useState(null); const [index, setIndex] = useState(0); const [result, setResult] = useState(null); const [score, setScore] = useState(0); const [answers, setAnswers] = useState([]); const [completed, setCompleted] = useState(false);
  const client = useQueryClient();
  const units = useQuery({ queryKey: ["units"], queryFn: async () => (await api.get("/unit")).data });
  const unit = useMemo(() => (units.data ?? []).find((item) => item.id === unitId), [units.data, unitId]);
  const lesson = useQuery({ queryKey: ["lesson", unitId], enabled: Boolean(unitId), queryFn: async () => { const { data } = await api.get(`/lesson/by-unit/${unitId}`); return data.data ?? data; } });
  const practice = useQuery({ queryKey: ["practice", lesson.data?._id], enabled: started && Boolean(lesson.data?._id), queryFn: async () => { const { data } = await api.get(`/practice/by-lesson/${lesson.data._id}`); return data.data ?? data; } });
  const save = useMutation({ mutationFn: (payload) => api.post("/practice-result/complete", payload), onSuccess: () => client.invalidateQueries({ queryKey: ["units"] }) });
  const question = practice.data?.questions?.[index];

  if (!started && (lesson.isPending || units.isPending)) return <LearningSkeleton />;
  if (!started) return <section className="learning-page lesson-intro"><Link to="/app"><ArrowLeft /> Voltar para a jornada</Link><div className="lesson-orb" style={{ background: unit?.color ?? "#00d26a" }}><Code2 size={64} /></div><p className="eyebrow">UNIDADE {unit?.order ?? ""}</p><h1>{lesson.data?.title ?? unit?.title ?? "Lição indisponível"}</h1><p>{unit?.description}</p><button className="primary-button" onClick={() => setStarted(true)} disabled={!lesson.data}>Começar exercícios</button></section>;
  const restartPractice = () => { setIndex(0); setScore(0); setAnswers([]); setAnswer(null); setResult(null); setCompleted(false); };
  const finish = async () => { const points = 100 / practice.data.questions.length; const finalScore = score + (result?.correct ? points : 0); const finalAnswers = [...answers, { questionOrder: question.order, questionText: question.question, selectedAnswerIndex: answer ?? -1, selectedAnswerText: question.options?.[answer] ?? "", isCorrect: Boolean(result?.correct) }]; if (index < practice.data.questions.length - 1) { setScore(finalScore); setAnswers(finalAnswers); setIndex(index + 1); setAnswer(null); setResult(null); return; } await save.mutateAsync({ unitId, lessonId: lesson.data._id, practiceId: practice.data._id, score: Math.round(finalScore), stars: finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0, xpEarned: Math.round((finalScore / 100) * lesson.data.practiceXP), answers: finalAnswers, date: new Date() }); setScore(finalScore); setCompleted(true); };
  if (practice.isPending) return <LearningSkeleton />;
  if (completed) {
    const stars = score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0;
    const passed = score >= 70;
    const xpEarned = Math.round((score / 100) * lesson.data.practiceXP);
    const currentIndex = (units.data ?? []).findIndex((item) => item.id === unitId);
    const nextUnit = currentIndex >= 0 ? units.data[currentIndex + 1] : null;
    const continueLearning = () => {
      if (nextUnit?.id) {
        navigate({ to: "/app/aprender", search: { unit: nextUnit.id } });
        return;
      }
      navigate({ to: "/app" });
    };

    return <section className="learning-page completion-page">
      <header className="completion-header"><Link to="/app" aria-label="Voltar para a jornada"><X size={24} /></Link></header>
      <div className={`completion-orb ${passed ? "passed" : ""}`}>{passed ? <Trophy size={62} /> : <Zap size={62} />}</div>
      <h1>{passed ? "Lição concluída!" : "Quase lá!"}</h1>
      <p>{passed ? "Você arrasou, explorador!" : "Você precisa de pelo menos 70% para avançar."}</p>
      <div className="completion-stars" aria-label={`${stars} de 3 estrelas`}>{[1, 2, 3].map((star) => <Star key={star} size={46} fill={star <= stars ? "currentColor" : "transparent"} />)}</div>
      <section className="completion-stats" aria-label="Resultado da prática">
        <div><span><Zap size={18} /> Pontuação</span><strong>{Math.round(score)}/100</strong></div>
        <div className="completion-xp"><span>Experiência ganha</span><strong>+{xpEarned} XP</strong></div>
      </section>
      {passed ? <button className="primary-button" onClick={continueLearning}>Continuar aprendendo <ChevronRight size={20} /></button> : <button className="primary-button" onClick={restartPractice}><Zap size={20} /> Tentar novamente</button>}
      <button className="completion-review" onClick={() => { restartPractice(); setStarted(false); }}>Revisar lição</button>
    </section>;
  }
  if (!question) return <section className="learning-page"><p>Não foi possível carregar esta prática.</p></section>;
  return <section className="learning-page practice-page"><Link to="/app"><ArrowLeft /> Sair</Link><div className="practice-progress"><span style={{ width: `${((index + 1) / practice.data.questions.length) * 100}%` }} /></div><p className="eyebrow">QUESTÃO {index + 1} DE {practice.data.questions.length}</p><h1>{question.question}</h1>{question.code && <pre>{question.code}</pre>}<div className="answer-list">{(question.options ?? []).map((option, optionIndex) => <button key={option} disabled={Boolean(result)} className={answer === optionIndex ? "selected" : ""} onClick={() => setAnswer(optionIndex)}>{option}</button>)}</div>{result && <div className={result.correct ? "answer-feedback correct" : "answer-feedback wrong"}>{result.correct ? <Check /> : <X />} {result.correct ? "Resposta correta!" : question.explanation}</div>}<button className="primary-button" disabled={answer === null || save.isPending} onClick={() => result ? finish() : setResult({ correct: answer === question.correctAnswer })}>{result ? "Continuar" : "Verificar"}</button></section>;
}
