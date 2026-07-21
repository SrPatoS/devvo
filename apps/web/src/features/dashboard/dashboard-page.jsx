import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Check, ChevronDown, Code2, Flame, Lock, Star, Target, Trophy, Zap } from "lucide-react";

import api from "../../lib/api-client";

function TrackNode({ unit, index, isLast, onStart }) {
  const completed = unit.status === "completed";
  const locked = unit.status === "locked";
  const current = unit.status === "available" || unit.status === "in-progress";
  const offset = [0, 72, 0, -72][index % 4];
  const nextOffset = [0, 72, 0, -72][(index + 1) % 4];
  const connectorColor = completed ? unit.color || "#00d26a" : "#24314a";

  return <article className={`visual-track-node ${locked ? "is-locked" : ""}`} style={{ "--node-color": locked ? "#1b2538" : unit.color || "#00d26a", "--offset": `${offset}px` }}>
    {!isLast && <svg className="visual-track-connector" viewBox="0 0 200 360" aria-hidden="true"><path d={`M 100 110 C 100 160 ${100 + nextOffset - offset} 240 ${100 + nextOffset - offset} 290`} stroke="#24314a" strokeWidth="14" strokeLinecap="round" fill="none" /><path d={`M 100 110 C 100 160 ${100 + nextOffset - offset} 240 ${100 + nextOffset - offset} 290`} stroke={connectorColor} strokeWidth="14" strokeLinecap="round" fill="none" /></svg>}
    <div className="visual-track-node-content" style={{ "--offset": `${offset}px` }}>
      <div className="visual-track-callout-slot">{current && <div className="visual-track-callout">COMEÇAR<i /></div>}</div>
      <button className="visual-track-disc" type="button" onClick={() => onStart(unit.id)} disabled={locked} aria-label={`${unit.title}${locked ? ", bloqueada" : ""}`}><span>{locked ? <Lock size={30} /> : completed ? <Check size={36} strokeWidth={4} /> : <Code2 size={35} />}</span></button>
      <h3>{unit.title}</h3>
    </div>
  </article>;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const profile = useQuery({ queryKey: ["profile"], queryFn: async () => (await api.get("/user/profile")).data.data });
  const references = useQuery({ queryKey: ["references"], queryFn: async () => (await api.get("/reference")).data });
  const activity = useQuery({ queryKey: ["activity-stats"], queryFn: async () => (await api.get("/user/activity-stats")).data.data, staleTime: 30_000 });
  const impulse = useQuery({ queryKey: ["impulse"], queryFn: async () => (await api.get("/user/impulse")).data.data, staleTime: 300_000 });
  const units = useQuery({ queryKey: ["units", selectedLanguage], queryFn: async () => {
    const { data } = await api.get("/unit", { params: selectedLanguage ? { language: selectedLanguage } : undefined });
    return data.data ?? data;
  } });
  const course = units.data ?? [];
  const availableLanguages = (references.data?.languages ?? []).filter((language) => profile.data?.interestedLanguages?.includes(language.id));
  const activeLanguage = availableLanguages.find((language) => language.id === selectedLanguage) ?? availableLanguages[0];
  const completed = course.filter((unit) => unit.status === "completed").length;
  const current = course.find((unit) => unit.status === "available" || unit.status === "in-progress");
  const dailyGoal = activity.data?.dailyChallenge?.goal ?? profile.data?.dailyGoal ?? 3;
  const dailyCompleted = activity.data?.dailyChallenge?.completed ?? 0;
  const dailyProgress = Math.min(100, Math.round((dailyCompleted / Math.max(dailyGoal, 1)) * 100));

  return <section className="web-dashboard game-dashboard">
    <div className="game-mobile-stats"><Flame size={17} /> 0 <Star size={17} fill="currentColor" /> {profile.data?.stars ?? 0} <span>{profile.data?.xp ?? 0} XP</span></div>
    <div className="game-layout"><main className="game-map"><header className="game-banner"><div><p><Code2 size={16} /> SUA JORNADA</p><h1>{current?.title ?? "Sua jornada continua"}</h1></div><div className="game-language-picker"><button className="game-language-select" type="button" onClick={() => setLanguageMenuOpen((open) => !open)} aria-expanded={languageMenuOpen}><Code2 size={18} /><span>{activeLanguage?.name ?? course[0]?.language ?? "JavaScript"}</span>{availableLanguages.length > 1 && <ChevronDown size={16} />}</button>{languageMenuOpen && availableLanguages.length > 1 && <div className="game-language-menu">{availableLanguages.map((language) => <button key={language.id} type="button" onClick={() => { setSelectedLanguage(language.id); setLanguageMenuOpen(false); }} className={language.id === activeLanguage?.id ? "selected" : ""}><Code2 size={16} style={{ color: language.color }} />{language.name}</button>)}</div>}</div></header><div className="game-map-heading"><i /><span>Seu próximo desafio</span><i /></div>
    <section className="web-curriculum"><div className="web-section-title"><div><p className="eyebrow">MAPA DE APRENDIZADO</p><h2>{activeLanguage?.name ?? course[0]?.language ?? "JavaScript"}</h2></div><span>{completed}/{course.length} unidades</span></div>
      {units.isPending && <p className="web-data-message">Carregando a sua trilha…</p>}
      {units.isError && !course.length && <p className="web-data-message">Não foi possível carregar sua trilha agora.</p>}
      {!units.isPending && !course.length && !units.isError && <p className="web-data-message">Sua próxima trilha será preparada em breve.</p>}
      <div className="web-visual-track">{course.map((unit, index) => <TrackNode key={unit.id} unit={unit} index={index} onStart={(unitId) => navigate({ to: "/app/aprender", search: { unit: unitId } })} isLast={index === course.length - 1} />)}</div>
    </section></main><aside className="game-rail"><article className="game-rail-card game-hero-card"><Trophy size={27} /><p>Seu nível atual</p><h2>{profile.data?.levelTitle ?? "Dev em evolução"}</h2><span>{profile.data?.xp ?? 0} XP acumulados</span></article><article className="game-rail-card"><div className="game-card-title"><Target size={19} /> Missões do dia</div><div className="game-mission"><Zap size={22} /><div><strong>Ganhe XP praticando</strong><small>{dailyCompleted}/{dailyGoal} desafios</small><div><span style={{ width: `${dailyProgress}%` }} /></div></div></div><div className="game-mission"><Flame size={22} /><div><strong>Ofensiva atual</strong><small>{impulse.data?.currentStreak ?? 0} dias consecutivos</small></div></div></article></aside></div>
  </section>;
}
