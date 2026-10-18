import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Bot, Check, ChevronRight, Code2, Play, Star, Trophy, X, Zap } from "lucide-react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import Markdown from "react-markdown";
import api from "../../lib/api-client";

const optionLetters = ["A", "B", "C", "D", "E", "F"];

function LearningSkeleton() {
  return (
    <section className="learning-page learning-skeleton" aria-label="Carregando lição">
      <span />
      <span />
      <span />
      <span />
    </section>
  );
}

export function LearningPage() {
  const unitId = useRouterState({ select: (state) => state.location.search.unit });
  if (!unitId) {
    return (
      <section className="learning-page">
        <div className="learning-empty-card">
          <p>Selecione um módulo na sua trilha para começar os exercícios.</p>
          <Link className="primary-button" to="/app">
            Voltar para a trilha
          </Link>
        </div>
      </section>
    );
  }
  return <LearningExperience key={unitId} unitId={unitId} />;
}

function LearningExperience({ unitId }) {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [completed, setCompleted] = useState(false);

  const client = useQueryClient();
  const units = useQuery({
    queryKey: ["units"],
    queryFn: async () => {
      const { data } = await api.get("/unit");
      return data.data ?? data;
    },
  });
  const unit = useMemo(() => (units.data ?? []).find((item) => item.id === unitId), [units.data, unitId]);

  const lesson = useQuery({
    queryKey: ["lesson", unitId],
    enabled: Boolean(unitId),
    queryFn: async () => {
      const { data } = await api.get(`/lesson/by-unit/${unitId}`);
      return data.data ?? data;
    },
  });

  const practice = useQuery({
    queryKey: ["practice", lesson.data?._id],
    enabled: started && Boolean(lesson.data?._id),
    queryFn: async () => {
      const { data } = await api.get(`/practice/by-lesson/${lesson.data._id}`);
      return data.data ?? data;
    },
  });

  const save = useMutation({
    mutationFn: (payload) => api.post("/practice-result/complete", payload),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["units"] });
      client.invalidateQueries({ queryKey: ["activity-stats"] });
      client.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const question = practice.data?.questions?.[index];
  const unitColor = unit?.color ?? "#7c5cff";

  if (!started && (lesson.isPending || units.isPending)) return <LearningSkeleton />;

  if (!started) {
    const title = lesson.data?.title ?? unit?.title ?? "Unidade de estudo";
    return (
      <section className="learning-page lesson-intro">
        <header className="lesson-colored-banner" style={{ "--unit-banner-color": unitColor }}>
          <Link to="/app" className="lesson-back-link">
            <ArrowLeft size={18} /> Voltar
          </Link>
          <div className="lesson-banner-body">
            <span className="lesson-banner-icon">
              <Code2 size={26} />
            </span>
            <div>
              {unit?.order && <small>Módulo {String(unit.order).padStart(2, "0")}</small>}
              <h1>{title}</h1>
            </div>
          </div>
        </header>

        <div className="lesson-mascot-stage">
          <div className="lesson-mascot-orb" style={{ background: unitColor }}>
            <Bot size={64} />
          </div>
          <div className="lesson-speech-bubble">
            <strong>Olá! Vamos dominar {title} hoje?</strong>
            {unit?.description && <p>{unit.description}</p>}
          </div>
        </div>

        {lesson.data?.practiceText && (
          <article className="lesson-reading-card">
            <div className="lesson-reading-head">
              <Code2 size={17} />
              <span>Resumo do conceito</span>
            </div>
            <div className="lesson-markdown">
              <Markdown>{lesson.data.practiceText}</Markdown>
            </div>
          </article>
        )}

        <button
          className="purple-button lesson-start-btn"
          type="button"
          onClick={() => setStarted(true)}
          disabled={!lesson.data}
        >
          <Play size={19} fill="currentColor" /> Começar Exercícios
        </button>
      </section>
    );
  }

  const restartPractice = () => {
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setAnswer(null);
    setTextAnswer("");
    setResult(null);
    setCompleted(false);
  };

  const finish = async () => {
    const points = 100 / practice.data.questions.length;
    const finalScore = score + (result?.correct ? points : 0);
    const isFillBlank = question.type === "FILL_IN_THE_BLANK";
    const finalAnswers = [
      ...answers,
      {
        questionOrder: question.order ?? index,
        questionText: question.question,
        selectedAnswerIndex: isFillBlank ? -1 : (answer ?? -1),
        selectedAnswerText: isFillBlank ? textAnswer.trim() : (question.options?.[answer] ?? ""),
        isCorrect: Boolean(result?.correct),
      },
    ];

    if (index < practice.data.questions.length - 1) {
      setScore(finalScore);
      setAnswers(finalAnswers);
      setIndex(index + 1);
      setAnswer(null);
      setTextAnswer("");
      setResult(null);
      return;
    }

    await save.mutateAsync({
      unitId,
      lessonId: lesson.data._id,
      practiceId: practice.data._id,
      score: Math.round(finalScore),
      stars: finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0,
      xpEarned: Math.round((finalScore / 100) * (lesson.data.practiceXP ?? 30)),
      answers: finalAnswers,
      date: new Date(),
    });
    setScore(finalScore);
    setCompleted(true);
  };

  if (practice.isPending) return <LearningSkeleton />;

  if (completed) {
    const stars = score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0;
    const passed = score >= 70;
    const xpEarned = Math.round((score / 100) * (lesson.data?.practiceXP ?? 30));
    const currentIndex = (units.data ?? []).findIndex((item) => item.id === unitId);
    const nextUnit = currentIndex >= 0 ? units.data[currentIndex + 1] : null;
    const continueLearning = () => {
      if (nextUnit?.id) {
        navigate({ to: "/app/aprender", search: { unit: nextUnit.id } });
        return;
      }
      navigate({ to: "/app" });
    };

    return (
      <section className="learning-page completion-page">
        <header className="completion-header">
          <Link to="/app" aria-label="Voltar para a trilha">
            <X size={22} />
          </Link>
        </header>

        <div className={`completion-orb ${passed ? "passed" : ""}`}>
          {passed ? <Trophy size={54} /> : <Zap size={54} />}
        </div>

        <h1>{passed ? "Lição Concluída!" : "Quase lá!"}</h1>
        <p>
          {passed
            ? "Excelente trabalho! Você desbloqueou o próximo passo da trilha."
            : "Você precisa atingir pelo menos 70% de acerto para concluir esta unidade."}
        </p>

        <div className="completion-stars" aria-label={`${stars} de 3 estrelas`}>
          {[1, 2, 3].map((star) => (
            <Star key={star} size={42} fill={star <= stars ? "currentColor" : "transparent"} />
          ))}
        </div>

        <section className="completion-stats" aria-label="Resultado da prática">
          <div>
            <span>
              <Zap size={18} /> Precisão
            </span>
            <strong>{Math.round(score)}%</strong>
          </div>
          <div className="completion-xp">
            <span>Experiência ganha</span>
            <strong>+{xpEarned} XP</strong>
          </div>
        </section>

        {passed ? (
          <button className="primary-button" type="button" onClick={continueLearning}>
            Continuar aprendendo <ChevronRight size={19} />
          </button>
        ) : (
          <button className="primary-button" type="button" onClick={restartPractice}>
            <Zap size={18} /> Tentar novamente
          </button>
        )}

        <button
          className="completion-review"
          type="button"
          onClick={() => {
            restartPractice();
            setStarted(false);
          }}
        >
          Revisar lição
        </button>
      </section>
    );
  }

  if (!question) {
    return (
      <section className="learning-page">
        <p>Não foi possível carregar as questões desta prática.</p>
      </section>
    );
  }

  const isFillBlank = question.type === "FILL_IN_THE_BLANK";
  const canVerify = isFillBlank ? textAnswer.trim().length > 0 : answer !== null;

  const handleVerifyOrContinue = () => {
    if (result) {
      finish();
      return;
    }
    if (isFillBlank) {
      const isCorrect =
        textAnswer.trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
      setResult({ correct: isCorrect });
    } else {
      setResult({ correct: answer === question.correctAnswer });
    }
  };

  return (
    <section className="learning-page practice-page">
      <header className="practice-topbar">
        <Link to="/app" className="practice-exit-link" aria-label="Sair da prática">
          <X size={20} />
        </Link>
        <div className="practice-progress" aria-label="Progresso da lição">
          <span style={{ width: `${((index + 1) / practice.data.questions.length) * 100}%` }} />
        </div>
        <span className="practice-step-count">
          {index + 1}/{practice.data.questions.length}
        </span>
      </header>

      <div className="practice-prompt-row">
        <span className="practice-bot-avatar" style={{ background: unitColor }}>
          <Bot size={28} />
        </span>
        <div className="practice-prompt-bubble">
          <h1>{question.question}</h1>
        </div>
      </div>

      {question.code && (
        <pre className="practice-code-block">
          <code>{question.code}</code>
        </pre>
      )}

      {isFillBlank ? (
        <div className="practice-fill-blank">
          <label>
            Digite sua resposta:
            <input
              type="text"
              value={textAnswer}
              disabled={Boolean(result)}
              onChange={(event) => setTextAnswer(event.target.value)}
              placeholder="Escreva o código ou valor esperado…"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </label>
        </div>
      ) : (
        <div className="answer-list" role="group" aria-label="Alternativas">
          {(question.options ?? []).map((option, optionIndex) => {
            const isSelected = answer === optionIndex;
            let stateClass = isSelected ? "selected" : "";
            if (result) {
              if (optionIndex === question.correctAnswer) stateClass = "is-correct";
              else if (isSelected && !result.correct) stateClass = "is-wrong";
            }

            return (
              <button
                key={option}
                type="button"
                disabled={Boolean(result)}
                className={stateClass}
                onClick={() => setAnswer(optionIndex)}
              >
                <span className="answer-letter">{optionLetters[optionIndex] ?? optionIndex + 1}</span>
                <span className="answer-text">{option}</span>
                {result && optionIndex === question.correctAnswer && <Check size={18} strokeWidth={3} />}
                {result && isSelected && !result.correct && <X size={18} strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      )}

      {result && (
        <div className={result.correct ? "answer-feedback correct" : "answer-feedback wrong"} role="status">
          <div className="feedback-title">
            {result.correct ? <Check size={20} strokeWidth={3} /> : <X size={20} strokeWidth={3} />}
            <strong>{result.correct ? "Correto! 🎉" : "Resposta incorreta"}</strong>
          </div>
          {question.explanation && <p>{question.explanation}</p>}
        </div>
      )}

      <div className="practice-actions">
        <button
          className={result && !result.correct ? "purple-button" : "primary-button"}
          type="button"
          disabled={!canVerify || save.isPending}
          onClick={handleVerifyOrContinue}
        >
          {save.isPending ? "Salvando…" : result ? "Próxima Questão" : "Verificar resposta"}
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
