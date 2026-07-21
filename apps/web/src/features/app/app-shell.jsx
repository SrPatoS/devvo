import { Flame, LogOut, Map, Trophy, UserCircle } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../auth/use-auth";
import api from "../../lib/api-client";

export function AppShell({ children }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const activity = useQuery({
    queryKey: ["activity-stats"],
    queryFn: async () => {
      const { data } = await api.get("/user/activity-stats");
      return data.data ?? data;
    },
    staleTime: 30_000,
  });
  const dailyXp = activity.data?.dailyXp ?? 0;
  const dailyGoal = activity.data?.dailyGoal ?? 100;
  const challenge = activity.data?.dailyChallenge;
  const progress = Math.min(100, Math.round((dailyXp / Math.max(dailyGoal, 1)) * 100));

  return <div className="web-app-shell">
    <aside className="web-sidebar">
      <Link className="brand" to="/app"><img src="/icon.png" alt="" /><span className="brand-word">Dev<em>vo</em></span></Link>
      <nav aria-label="Navegação principal">
        <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} activeOptions={{ exact: true }} to="/app"><Map size={19} /> Minha jornada</Link>
        <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} to="/app/ranking"><Trophy size={19} /> Ranking</Link>
        <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} to="/app/perfil"><UserCircle size={19} /> Perfil</Link>
      </nav>
      <article className="sidebar-quest"><Flame size={27} /><p>Meta de hoje</p><strong>{activity.isPending ? "Carregando meta…" : `${dailyXp}/${dailyGoal} XP`}</strong><div className="sidebar-quest-progress" aria-label={`${progress}% da meta diária`}><span style={{ width: `${progress}%` }} /></div><small>{challenge ? `${challenge.completed}/${challenge.goal} práticas concluídas` : "Acompanhe seu progresso de hoje"}</small></article>
      <button className="web-logout" type="button" onClick={() => { logout(); navigate({ to: "/" }); }}><LogOut size={18} /> Sair</button>
    </aside>
    <main className="web-app-content">{children}</main>
  </div>;
}
