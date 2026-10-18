import {
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";

import { AppShell } from "./features/app/app-shell";
import { useAuth } from "./features/auth/use-auth";
import { AuthPage } from "./features/auth/auth-page";
import { DashboardPage } from "./features/dashboard/dashboard-page";
import { LandingPage } from "./features/landing/landing-page";
import { LearningPage } from "./features/learning/learning-page";
import { AccountPage, AchievementsPage, FriendsPage, HistoryPage, StorePage } from "./features/extended/extended-pages";
import { PrivacyPage } from "./features/privacy/privacy-page";
import { ProfilePage, RankingPage } from "./features/secondary/secondary-pages";
import { AboutPage, ContactPage, CookiesPage, FaqPage, GuidePage, TermsPage } from "./features/public/public-pages";

const rootRoute = createRootRoute({ component: Outlet });
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: LandingPage });
const loginRoute = createRoute({ getParentRoute: () => rootRoute, path: "/entrar", component: () => <AuthPage mode="login" /> });
const registerRoute = createRoute({ getParentRoute: () => rootRoute, path: "/criar-conta", component: () => <AuthPage mode="register" /> });
const privacyRoute = createRoute({ getParentRoute: () => rootRoute, path: "/main/privacy", component: PrivacyPage });
const privacyAliasRoute = createRoute({ getParentRoute: () => rootRoute, path: "/privacy", component: PrivacyPage });
const privacyPtAliasRoute = createRoute({ getParentRoute: () => rootRoute, path: "/privacidade", component: PrivacyPage });
const privacyTermsAliasRoute = createRoute({ getParentRoute: () => rootRoute, path: "/privacy-terms", component: PrivacyPage });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/sobre", component: AboutPage });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: "/contato", component: ContactPage });
const faqRoute = createRoute({ getParentRoute: () => rootRoute, path: "/faq", component: FaqPage });
const guideRoute = createRoute({ getParentRoute: () => rootRoute, path: "/guias/javascript", component: GuidePage });
const termsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/termos", component: TermsPage });
const cookiesRoute = createRoute({ getParentRoute: () => rootRoute, path: "/cookies", component: CookiesPage });

function ProtectedAppRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="page-loader">Carregando sua trilha…</div>;
  if (!isAuthenticated) return <Navigate to="/entrar" />;
  return <AppShell><DashboardPage /></AppShell>;
}

function ProtectedScreen({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="page-loader">Carregando sua trilha…</div>;
  if (!isAuthenticated) return <Navigate to="/entrar" />;
  return <AppShell>{children}</AppShell>;
}

const appRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app", component: ProtectedAppRoute });
const rankingRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/ranking", component: () => <ProtectedScreen><RankingPage /></ProtectedScreen> });
const learningRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/aprender", component: () => <ProtectedScreen><LearningPage /></ProtectedScreen> });
const achievementsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/conquistas", component: () => <ProtectedScreen><AchievementsPage /></ProtectedScreen> });
const friendsRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/amigos", component: () => <ProtectedScreen><FriendsPage /></ProtectedScreen> });
const storeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/loja", component: () => <ProtectedScreen><StorePage /></ProtectedScreen> });
const historyRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/historico", component: () => <ProtectedScreen><HistoryPage /></ProtectedScreen> });
const accountRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/configuracoes", component: () => <ProtectedScreen><AccountPage /></ProtectedScreen> });
const profileRoute = createRoute({ getParentRoute: () => rootRoute, path: "/app/perfil", component: () => <ProtectedScreen><ProfilePage /></ProtectedScreen> });

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  privacyRoute,
  privacyAliasRoute,
  privacyPtAliasRoute,
  privacyTermsAliasRoute,
  aboutRoute,
  contactRoute,
  faqRoute,
  guideRoute,
  termsRoute,
  cookiesRoute,
  appRoute,
  rankingRoute,
  learningRoute,
  achievementsRoute,
  friendsRoute,
  storeRoute,
  historyRoute,
  accountRoute,
  profileRoute,
]);

const router = createRouter({ routeTree, defaultNotFoundComponent: () => <Navigate to="/" /> });

export default function App() {
  return <RouterProvider router={router} />;
}
