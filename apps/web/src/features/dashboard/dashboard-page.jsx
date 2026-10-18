import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronRight, Code2, Coins, Flame, Heart, Play, Star, Target, Trophy } from "lucide-react";

import { ProgressPath } from "../../design-system";
import api from "../../lib/api-client";
import "./dashboard-system.css";

const weekLabels = ["D", "S", "T", "Q", "Q", "S", "S"];

export function DashboardPage() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  const profile = useQuery({
    queryKey: ["profile"],
    queryFn: async () => (await api.get("/user/profile")).data.data,
  });
  const references = useQuery({
    queryKey: ["references"],
    queryFn: async () => (await api.get("/reference")).data,
  });
  const activity = useQuery({
    queryKey: ["activity-stats"],
    queryFn: async () => (await api.get("/user/activity-stats")).data.data,
    staleTime: 30_000,
  });
  const impulse = useQuery({
    queryKey: ["impulse"],
    queryFn: async () => (await api.get("/user/impulse")).data.data,
    staleTime: 300_000,
  });
  const units = useQuery({
    queryKey: ["units", selectedLanguage],
    queryFn: async () => {
      const { data } = await api.get("/unit", {
        params: selectedLanguage ? { language: selectedLanguage } : undefined,
      });
      return data.data ?? data;
    },
  });

  const course = units.data ?? [];
  const availableLanguages = (references.data?.languages ?? []).filter((language) =>
    profile.data?.interestedLanguages?.includes(language.id)
  );
  const activeLanguage =
    availableLanguages.find((language) => language.id === selectedLanguage) ?? availableLanguages[0];
  const completedCount = course.filter((unit) => unit.status === "completed").length;
  const coursePct = course.length > 0 ? Math.round((completedCount / course.length) * 100) : 0;
  const currentUnit = course.find((unit) => unit.status === "available" || unit.status === "in-progress");

  const dailyGoal = activity.data?.dailyChallenge?.goal ?? profile.data?.dailyGoal ?? 3;
  const dailyCompleted = activity.data?.dailyChallenge?.completed ?? 0;
  const dailyProgress = Math.min(100, Math.round((dailyCompleted / Math.max(dailyGoal, 1)) * 100));
  const currentStreak = impulse.data?.currentStreak ?? 0;
  const todayIndex = new Date().getDay();

  const pathUnits = course.map((unit, index) => ({
    id: unit.id,
    number: String(index + 1).padStart(2, "0"),
    color: unit.color,
    meta: `Módulo ${String(index + 1).padStart(2, "0")}`,
    title: unit.title,
    detail:
      unit.description ??
      (unit.status === "locked" ? "Conclua o módulo anterior para liberar" : "Clique para abrir a lição e praticar"),
    state:
      unit.status === "completed"
        ? "complete"
        : unit.status === "locked"
          ? "locked"
          : unit.status === "available" || unit.status === "in-progress"
            ? "current"
            : "upcoming",
  }));

  return (
    <section className="web-dashboard game-dashboard">
      <header className="dashboard-topbar">
        <div>
          <h1>{profile.data?.name ? `Olá, ${profile.data.name.split(" ")[0]}` : "Sua Trilha"}</h1>
          <p>
            Nível {profile.data?.level ?? 1} · {profile.data?.levelTitle ?? "Aventureiro da Lógica"}
          </p>
        </div>

        <div className="dashboard-stats-bar" aria-label="Indicadores da conta">
          <span className="stat-pill is-orange" title="Dias de ofensiva">
            <Flame size={16} fill="currentColor" />
            {currentStreak}
          </span>
          <span className="stat-pill is-gold" title="Estrelas conquistadas">
            <Star size={16} fill="currentColor" />
            {profile.data?.stars ?? 0}
          </span>
          <span className="stat-pill is-red" title="Vidas">
            <Heart size={16} fill="currentColor" />
            {profile.data?.hearts ?? 5}
          </span>
          <span className="stat-pill is-amber" title="Bits">
            <Coins size={16} />
            {profile.data?.coins ?? profile.data?.bits ?? 0}
          </span>
        </div>
      </header>

      <div className="game-layout">
        <main className="game-map">
          {currentUnit && (
            <button
              type="button"
              className="next-lesson-banner"
              onClick={() => navigate({ to: "/app/aprender", search: { unit: currentUnit.id } })}
            >
              <span className="next-lesson-icon">
                <Play size={20} fill="currentColor" />
              </span>
              <div className="next-lesson-copy">
                <small>Continuar de onde parou</small>
                <strong>{currentUnit.title}</strong>
              </div>
              <span className="next-lesson-tag">Praticar</span>
              <ChevronRight size={20} />
            </button>
          )}

          <section className="web-curriculum">
            <div className="curriculum-header-bar">
              <div className="curriculum-header-left">
                <span className="curriculum-lang-badge">
                  <Code2 size={18} />
                </span>
                <div>
                  <small>Trilha de Estudo</small>
                  <h2>{activeLanguage?.name ?? course[0]?.language ?? "JavaScript"}</h2>
                </div>
              </div>

              <div className="curriculum-header-right">
                {availableLanguages.length > 1 && (
                  <div className="game-language-picker">
                    <button
                      className="game-language-select"
                      type="button"
                      onClick={() => setLanguageMenuOpen((open) => !open)}
                      aria-expanded={languageMenuOpen}
                    >
                      <span>Trocar trilha</span>
                      <ChevronDown size={15} />
                    </button>
                    {languageMenuOpen && (
                      <div className="game-language-menu">
                        {availableLanguages.map((language) => (
                          <button
                            key={language.id}
                            type="button"
                            onClick={() => {
                              setSelectedLanguage(language.id);
                              setLanguageMenuOpen(false);
                            }}
                            className={language.id === activeLanguage?.id ? "selected" : ""}
                          >
                            <Code2 size={15} style={{ color: language.color }} />
                            {language.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <span className="curriculum-pct-pill">{coursePct}%</span>
              </div>
            </div>

            <div className="curriculum-progress-bar" aria-hidden="true">
              <span style={{ width: `${coursePct}%` }} />
            </div>

            <div className="curriculum-subbar">
              <span>
                {completedCount}/{course.length} módulos finalizados
              </span>
              <Link to="/app/historico">Ver histórico</Link>
            </div>

            {units.isPending && <p className="web-data-message">Carregando módulos da trilha…</p>}
            {units.isError && !course.length && (
              <p className="web-data-message">Não foi possível carregar sua trilha agora.</p>
            )}
            {!units.isPending && !course.length && !units.isError && (
              <p className="web-data-message">Sua trilha será liberada em instantes.</p>
            )}

            {course.length > 0 && (
              <ProgressPath
                className="web-visual-track"
                units={pathUnits}
                interactive
                onSelect={(unitId) => navigate({ to: "/app/aprender", search: { unit: unitId } })}
                ariaLabel="Módulos da trilha de aprendizado"
              />
            )}
          </section>
        </main>

        <aside className="game-rail">
          <article className="game-rail-card daily-challenge-card">
            <div className="daily-card-top">
              <div className="daily-streak-badge">
                <Flame size={22} fill="currentColor" />
                <strong>{currentStreak} dias</strong>
              </div>
              <div className="daily-goal-summary">
                <div className="daily-goal-labels">
                  <span>DESAFIO DIÁRIO</span>
                  <b>
                    {dailyCompleted}/{dailyGoal}
                  </b>
                </div>
                <div className="daily-goal-bar">
                  <span style={{ width: `${dailyProgress}%` }} />
                </div>
              </div>
            </div>

            <div className="daily-week-row" aria-label="Dias da semana">
              {weekLabels.map((label, idx) => {
                const isToday = idx === todayIndex;
                const isDone = isToday && dailyCompleted > 0;
                return (
                  <div
                    key={idx}
                    className={"daily-week-day" + (isToday ? " is-today" : "") + (isDone ? " is-done" : "")}
                  >
                    <span>{isDone ? <Check size={11} strokeWidth={3} /> : null}</span>
                    <small>{label}</small>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="game-rail-card level-rail-card">
            <div className="rail-card-head">
              <Trophy size={19} />
              <strong>Progresso de Nível</strong>
            </div>
            <p className="rail-level-title">{profile.data?.levelTitle ?? "Dev em evolução"}</p>
            <div className="rail-xp-meta">
              <span>{profile.data?.xp ?? 0} XP acumulados</span>
              <Link to="/app/ranking">Ver liga →</Link>
            </div>
          </article>

          <article className="game-rail-card">
            <div className="rail-card-head">
              <Target size={19} />
              <strong>Atalhos rápidos</strong>
            </div>
            <div className="rail-links">
              <Link to="/app/conquistas">Suas Conquistas</Link>
              <Link to="/app/historico">Histórico de Módulos</Link>
              <Link to="/app/amigos">Encontrar Amigos</Link>
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}
