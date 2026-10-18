import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Award, CheckCircle2, Clock3, Coins, Flame, ShoppingBag, Star, Trophy, Users } from "lucide-react";
import api from "../../lib/api-client";
import { getAvatarUrl } from "../../lib/avatar";

const getData = async (url) => {
  const { data } = await api.get(url);
  return data.data ?? data;
};

function UserAvatar({ picture, name, className = "" }) {
  const initials = (name ?? "DV")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (picture) {
    return (
      <div className={"user-avatar " + className}>
        <img src={getAvatarUrl(picture)} alt={name ?? ""} />
      </div>
    );
  }

  return <div className={"user-avatar " + className}>{initials}</div>;
}

export function RankingPage() {
  const [mode, setMode] = useState("league");
  const league = useQuery({ queryKey: ["league-leaderboard"], queryFn: () => getData("/league/leaderboard") });
  const global = useQuery({ queryKey: ["global-ranking"], queryFn: () => getData("/user/global-ranking") });
  const data = mode === "league" ? league.data?.ranking ?? [] : global.data ?? [];
  const meta = league.data;
  const podium = data.slice(0, 3);
  const list = data.slice(3);
  const currentUser = data.find((entry) => entry.rank === meta?.userRank || entry.isCurrentUser);
  const isLoading = mode === "league" ? league.isPending : global.isPending;
  const status =
    mode === "league" && currentUser && meta?.promotionCutoff > 0 && currentUser.rank <= meta.promotionCutoff
      ? "Você está na zona de promoção desta semana"
      : null;

  return (
    <section className="secondary-page ranking-page">
      <header className="ranking-header">
        <div>
          <h1>Ranking</h1>
          <p>Compare seu desempenho semanal na liga ou no placar geral.</p>
        </div>
        <div className="ranking-toggle" role="tablist" aria-label="Modo de ranking">
          <button type="button" className={mode === "league" ? "active" : ""} onClick={() => setMode("league")}>
            <Trophy size={16} /> Liga
          </button>
          <button type="button" className={mode === "global" ? "active" : ""} onClick={() => setMode("global")}>
            <Users size={16} /> Global
          </button>
        </div>
      </header>

      {mode === "league" && meta && (
        <section className="ranking-league-banner">
          <div>
            <Trophy size={26} />
            <span>
              <small>Liga Atual</small>
              <strong>{meta.league}</strong>
            </span>
          </div>
          <p>Temporada ativa</p>
        </section>
      )}

      {isLoading && (
        <div className="ranking-loading" aria-label="Carregando ranking">
          <span />
          <span />
          <span />
        </div>
      )}

      {!isLoading && data.length === 0 && (
        <section className="ranking-empty">
          <Trophy size={38} />
          <h2>{mode === "league" ? "Você ainda não entrou em uma liga" : "Nenhum participante encontrado"}</h2>
          <p>
            {mode === "league"
              ? "Conclua uma unidade de estudo para estrear na liga desta semana."
              : "O placar geral está sendo atualizado."}
          </p>
        </section>
      )}

      {!isLoading && data.length > 0 && (
        <>
          <section className={`podium podium-${podium.length}`}>
            {podium.map((entry, index) => (
              <article className={index === 0 ? "podium-first" : ""} key={entry.userId ?? entry.rank}>
                <UserAvatar picture={entry.profilePicture} name={entry.name} className="ranking-avatar" />
                <b>#{entry.rank}</b>
                <strong>{entry.name}</strong>
                <span>{entry.xp} XP</span>
              </article>
            ))}
          </section>

          {status && (
            <div className="ranking-status">
              <CheckCircle2 size={18} />
              <span>{status}</span>
            </div>
          )}

          {list.length > 0 && (
            <section className="ranking-list">
              {list.map((entry) => (
                <article
                  className={`rank-row ${entry.rank === meta?.userRank || entry.isCurrentUser ? "current" : ""}`}
                  key={entry.userId ?? entry.rank}
                >
                  <b>{entry.rank}</b>
                  <UserAvatar picture={entry.profilePicture} name={entry.name} className="ranking-avatar" />
                  <div>
                    <strong>{entry.name}</strong>
                    <small>
                      {mode === "global" && entry.level ? `Nível ${entry.level} · ` : ""}
                      {entry.xp} XP
                    </small>
                  </div>
                  {entry.rank <= 3 && <Trophy size={18} />}
                </article>
              ))}
            </section>
          )}
        </>
      )}
    </section>
  );
}

export function ProfilePage() {
  const navigate = useNavigate();
  const profile = useQuery({ queryKey: ["profile"], queryFn: () => getData("/user/profile") });
  const activity = useQuery({ queryKey: ["activity-stats"], queryFn: () => getData("/user/activity-stats") });
  const impulse = useQuery({ queryKey: ["impulse"], queryFn: () => getData("/user/impulse") });
  const references = useQuery({ queryKey: ["references"], queryFn: () => getData("/reference") });

  const user = profile.data;
  const nextXp = user?.nextLevelXp ?? 100;
  const currentXp = user?.xp ?? 0;
  const pct = Math.min(100, Math.round((currentXp / Math.max(nextXp, 1)) * 100));
  const dailyXp = activity.data?.dailyXp ?? 0;
  const dailyGoal = activity.data?.dailyGoal ?? user?.dailyGoal ?? 100;
  const dailyPct = Math.min(100, Math.round((dailyXp / Math.max(dailyGoal, 1)) * 100));

  return (
    <section className="secondary-page profile-page">
      <section className="profile-hero-card">
        <UserAvatar picture={user?.profilePicture} name={user?.name} className="profile-avatar-lg" />
        <div className="profile-hero-info">
          <h1>{user?.name ?? "Carregando…"}</h1>
          <div className="profile-hero-badges">
            <span className="profile-league-pill">
              <Trophy size={14} /> {user?.leagueTitle ?? "Sem Liga"}
            </span>
            <span className="profile-level-pill">Nível {user?.level ?? 1}</span>
          </div>
          {user?.bio && <p className="profile-bio">{user.bio}</p>}
        </div>
        <button
          className="purple-button profile-edit-btn"
          type="button"
          onClick={() => navigate({ to: "/app/configuracoes" })}
        >
          Editar Perfil
        </button>
      </section>

      <section className="secondary-card profile-level-card">
        <div className="profile-level-top">
          <strong>Nível {user?.level ?? 1}</strong>
          <span>
            {currentXp} / {nextXp} XP
          </span>
        </div>
        <div className="profile-progress-track">
          <span style={{ width: `${pct}%` }} />
        </div>
        <small>Faltam {Math.max(0, nextXp - currentXp)} XP para o próximo nível</small>
      </section>

      <section className="profile-stat-grid">
        <article>
          <span className="stat-circle is-gold">
            <Star size={20} />
          </span>
          <span>Estrelas</span>
          <strong>{user?.stars ?? 0}</strong>
        </article>
        <article>
          <span className="stat-circle is-orange">
            <Flame size={20} />
          </span>
          <span>Ofensiva</span>
          <strong>{impulse.data?.currentStreak ?? 0}d</strong>
        </article>
        <article>
          <span className="stat-circle is-purple">
            <Coins size={20} />
          </span>
          <span>Bits</span>
          <strong>{user?.coins ?? user?.bits ?? 0}</strong>
        </article>
      </section>

      <section className="secondary-card profile-daily-card">
        <div className="profile-level-top">
          <strong>Meta Diária</strong>
          <span>
            {dailyXp} / {dailyGoal} XP hoje
          </span>
        </div>
        <div className="profile-progress-track is-purple">
          <span style={{ width: `${dailyPct}%` }} />
        </div>
      </section>

      <div className="profile-quick-links">
        <Link to="/app/conquistas" className="secondary-card profile-quick-link">
          <Award size={20} />
          <div>
            <strong>Suas Conquistas</strong>
            <span>Insígnias desbloqueadas</span>
          </div>
        </Link>
        <Link to="/app/historico" className="secondary-card profile-quick-link">
          <Clock3 size={20} />
          <div>
            <strong>Histórico de Unidades</strong>
            <span>Módulos concluídos</span>
          </div>
        </Link>
        <Link to="/app/loja" className="secondary-card profile-quick-link">
          <ShoppingBag size={20} />
          <div>
            <strong>Loja Devvo</strong>
            <span>Usar seus bits</span>
          </div>
        </Link>
      </div>

      {(user?.interestedLanguages?.length ?? 0) > 0 && (
        <section className="secondary-card profile-section">
          <h2>Trilhas ativas</h2>
          <div className="language-chips">
            {(user?.interestedLanguages ?? []).map((id) => {
              const lang = references.data?.languages?.find((item) => item.id === id);
              return (
                <span key={id} style={{ borderColor: lang?.color, color: lang?.color }}>
                  {lang?.name ?? id}
                </span>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}
