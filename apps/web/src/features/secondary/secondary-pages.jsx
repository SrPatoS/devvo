import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Flame, Star, Trophy, UserCircle, Users } from "lucide-react";
import api from "../../lib/api-client";
import { getAvatarUrl } from "../../lib/avatar";

const getData = async (url) => {
  const { data } = await api.get(url);
  return data.data ?? data;
};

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
  const status = mode === "league" && currentUser && meta?.promotionCutoff > 0 && currentUser.rank <= meta.promotionCutoff
    ? "Você está na zona de promoção"
    : null;

  return <section className="secondary-page ranking-page">
    <header className="ranking-header"><div><p className="eyebrow">ARENA</p><h1>Ranking</h1></div><div className="ranking-toggle"><button className={mode === "league" ? "active" : ""} onClick={() => setMode("league")}><Trophy size={16} /> Liga</button><button className={mode === "global" ? "active" : ""} onClick={() => setMode("global")}><Users size={16} /> Global</button></div></header>
    {mode === "league" && meta && <section className="ranking-league-banner"><div><Trophy size={27} /><span><small>Liga atual</small><strong>{meta.league}</strong></span></div><p>Temporada em andamento</p></section>}
    {isLoading && <div className="ranking-loading" aria-label="Carregando ranking"><span /><span /><span /></div>}
    {!isLoading && data.length === 0 && <section className="ranking-empty"><Trophy size={42} /><h2>{mode === "league" ? "Você ainda não está em uma liga" : "Nenhum participante encontrado"}</h2><p>{mode === "league" ? "Complete algumas lições para entrar na próxima temporada." : "Aguarde enquanto o ranking é atualizado."}</p></section>}
    {!isLoading && data.length > 0 && <><section className={`podium podium-${podium.length}`}>{podium.map((entry, index) => <article className={index === 0 ? "podium-first" : ""} key={entry.userId ?? entry.rank}><div className="ranking-avatar">{entry.profilePicture ? <img src={getAvatarUrl(entry.profilePicture)} alt="" /> : entry.name?.slice(0, 2).toUpperCase()}</div><b>#{entry.rank}</b><strong>{entry.name}</strong><span>{entry.xp} XP</span></article>)}</section>{status && <div className="ranking-status"><CheckCircle2 size={20} /><span>{status}</span></div>}{list.length > 0 && <section className="ranking-list">{list.map((entry) => <article className={`rank-row ${(entry.rank === meta?.userRank || entry.isCurrentUser) ? "current" : ""}`} key={entry.userId ?? entry.rank}><b>#{entry.rank}</b><div className="ranking-avatar">{entry.profilePicture ? <img src={getAvatarUrl(entry.profilePicture)} alt="" /> : entry.name?.slice(0, 2).toUpperCase()}</div><div><strong>{entry.name}</strong><small>{mode === "global" && entry.level ? `Nível ${entry.level} · ` : ""}{entry.xp} XP</small></div>{entry.rank <= 3 && <Trophy size={19} />}</article>)}</section>}</>}
  </section>;
}

export function ProfilePage() {
  const navigate = useNavigate();
  const profile = useQuery({ queryKey: ["profile"], queryFn: () => getData("/user/profile") });
  const activity = useQuery({ queryKey: ["activity-stats"], queryFn: () => getData("/user/activity-stats") });
  const impulse = useQuery({ queryKey: ["impulse"], queryFn: () => getData("/user/impulse") });
  const references = useQuery({ queryKey: ["references"], queryFn: () => getData("/reference") });
  const user = profile.data; const nextXp = user?.nextLevelXp ?? 100; const pct = Math.min(100, Math.round(((user?.xp ?? 0) / nextXp) * 100));
  return <section className="secondary-page profile-page"><header><UserCircle /><div><p className="eyebrow">HERÓI</p><h1>Perfil</h1><p>Seu progresso na jornada.</p></div></header><section className="profile-hero"><img src={getAvatarUrl(user?.profilePicture)} alt="" /><div><h2>{user?.name ?? "Carregando…"}</h2><p>{user?.leagueTitle ?? "Sem liga"}</p><strong>Nível {user?.level ?? 1}</strong></div><button className="profile-edit-link" type="button" onClick={() => navigate({ to: "/app/configuracoes" })}>Editar perfil</button></section><section className="profile-level"><div><strong>{user?.xp ?? 0} XP</strong><span>{nextXp} para o próximo nível</span></div><div><span style={{ width: `${pct}%` }} /></div></section><section className="profile-stat-grid"><article><Flame /><strong>{impulse.data?.currentStreak ?? 0}</strong><span>dias de ofensiva</span></article><article><Star /><strong>{user?.stars ?? 0}</strong><span>estrelas</span></article><article><Trophy /><strong>{activity.data?.dailyXp ?? 0}</strong><span>XP hoje</span></article></section><section className="secondary-card profile-section"><h2>Suas linguagens</h2><div className="language-chips">{(user?.interestedLanguages ?? []).map((id) => { const lang = references.data?.languages?.find((item) => item.id === id); return <span key={id} style={{ borderColor: lang?.color, color: lang?.color }}>{lang?.name ?? id}</span>; })}</div></section></section>;
}
