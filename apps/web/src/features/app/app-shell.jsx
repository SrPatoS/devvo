import { Award, Flame, LogOut, Map, ShoppingBag, Trophy, UserCircle, Users } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../auth/use-auth";
import api from "../../lib/api-client";
import { DevvoBrand } from "../../design-system";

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

  return (
    <div className="web-app-shell">
      <aside className="web-sidebar">
        <DevvoBrand to="/app" />

        <nav aria-label="Navegação principal">
          <Link
            className="web-nav-link"
            activeProps={{ className: "web-nav-link active" }}
            activeOptions={{ exact: true }}
            to="/app"
          >
            <Map size={19} />
            <span>Missões</span>
          </Link>
          <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} to="/app/ranking">
            <Trophy size={19} />
            <span>Ranking</span>
          </Link>
          <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} to="/app/amigos">
            <Users size={19} />
            <span>Clã</span>
          </Link>
          <Link
            className="web-nav-link is-desktop-only"
            activeProps={{ className: "web-nav-link is-desktop-only active" }}
            to="/app/conquistas"
          >
            <Award size={19} />
            <span>Conquistas</span>
          </Link>
          <Link
            className="web-nav-link is-desktop-only"
            activeProps={{ className: "web-nav-link is-desktop-only active" }}
            to="/app/loja"
          >
            <ShoppingBag size={19} />
            <span>Loja</span>
          </Link>
          <Link className="web-nav-link" activeProps={{ className: "web-nav-link active" }} to="/app/perfil">
            <UserCircle size={19} />
            <span>Herói</span>
          </Link>
        </nav>

        <article className="sidebar-quest">
          <div className="sidebar-quest-head">
            <span>
              <Flame size={16} fill="currentColor" /> Meta diária
            </span>
            <strong>{activity.isPending ? "…" : `${dailyXp}/${dailyGoal} XP`}</strong>
          </div>
          <div className="sidebar-quest-progress" aria-label={`${progress}% da meta diária`}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>
            {challenge
              ? `${challenge.completed}/${challenge.goal} desafios concluídos hoje`
              : "Pratique para manter sua ofensiva"}
          </small>
        </article>

        <button
          className="web-logout"
          type="button"
          onClick={() => {
            logout();
            navigate({ to: "/" });
          }}
        >
          <LogOut size={18} />
          <span>Sair</span>
        </button>
      </aside>
      <main className="web-app-content">{children}</main>
    </div>
  );
}
