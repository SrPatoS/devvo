import { createElement, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Award, Clock3, ShoppingBag, UserRound, Users } from "lucide-react";
import api from "../../lib/api-client";
import { getAvatarUrl } from "../../lib/avatar";

const query = async (url) => {
  const { data } = await api.get(url);
  return data.data ?? data;
};

const Shell = ({ icon, title, subtitle, children }) => (
  <section className="secondary-page">
    <header className="secondary-page-header">
      <span className="secondary-header-icon">{createElement(icon, { size: 22 })}</span>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
    {children}
  </section>
);

export function AchievementsPage() {
  const achievements = useQuery({ queryKey: ["user-achievements"], queryFn: () => query("/user-achievements") });
  return (
    <Shell icon={Award} title="Suas Conquistas" subtitle="Insígnias desbloqueadas ao concluir módulos e desafios.">
      <div className="achievement-grid">
        {(achievements.data ?? []).map((item) => (
          <article className={item.unlocked ? "unlocked" : ""} key={item.id}>
            <span className="achievement-badge">{item.icon}</span>
            <strong>{item.name}</strong>
            <small>{item.unlocked ? "Desbloqueada" : "Bloqueada"}</small>
          </article>
        ))}
      </div>
    </Shell>
  );
}

export function StorePage() {
  const client = useQueryClient();
  const items = useQuery({ queryKey: ["store-items"], queryFn: () => query("/store/items") });
  const inventory = useQuery({ queryKey: ["user-inventory"], queryFn: () => query("/store/inventory") });
  const buy = useMutation({
    mutationFn: (itemId) => api.post("/store/purchase", { itemId }),
    onSuccess: () => client.invalidateQueries({ queryKey: ["user-inventory"] }),
  });
  const owned = new Set((inventory.data ?? []).map((item) => item.itemId?._id ?? item.itemId));

  return (
    <Shell icon={ShoppingBag} title="Loja" subtitle="Troque seus bits por itens e personalizações.">
      <div className="store-grid">
        {(items.data ?? []).map((item) => (
          <article key={item._id}>
            <span className="achievement-badge">{item.icon}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button
              className={owned.has(item._id) ? "secondary-button" : "purple-button"}
              disabled={owned.has(item._id) || buy.isPending}
              onClick={() => buy.mutate(item._id)}
            >
              {owned.has(item._id) ? "Adquirido" : `${item.price} bits`}
            </button>
          </article>
        ))}
      </div>
    </Shell>
  );
}

export function FriendsPage() {
  const [term, setTerm] = useState("");
  const friends = useQuery({ queryKey: ["friends"], queryFn: () => query("/friendship/list") });
  const pending = useQuery({ queryKey: ["pending-requests"], queryFn: () => query("/friendship/pending") });
  const results = useQuery({
    queryKey: ["search-users", term],
    enabled: term.length > 1,
    queryFn: () => query(`/friendship/search?query=${encodeURIComponent(term)}`),
  });
  const client = useQueryClient();
  const request = useMutation({
    mutationFn: (friendId) => api.post("/friendship/request", { friendId }),
    onSuccess: () => client.invalidateQueries({ queryKey: ["search-users"] }),
  });

  const list = term ? results.data ?? [] : friends.data ?? [];

  return (
    <Shell icon={Users} title="Social" subtitle="Conecte-se com outros devs e acompanhe a evolução dos seus amigos.">
      <div className="secondary-card friends-card">
        <div className="friends-search-wrap">
          <input value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Buscar pessoas pelo nome…" />
        </div>
        {list.length === 0 && (
          <p className="friends-empty">
            {term ? "Nenhum usuário encontrado para essa busca." : "Use o campo acima para buscar e adicionar amigos."}
          </p>
        )}
        {list.map((user) => (
          <article key={user.id}>
            <img src={getAvatarUrl(user.profilePicture)} alt="" />
            <div>
              <strong>{user.name}</strong>
              <span>
                Nível {user.level ?? 1} · {user.xp ?? 0} XP
              </span>
            </div>
            {term && user.canSendRequest && (
              <button type="button" onClick={() => request.mutate(user.id)}>
                Adicionar
              </button>
            )}
          </article>
        ))}
        {pending.data?.length > 0 && <p className="friends-pending">{pending.data.length} convite(s) pendente(s).</p>}
      </div>
    </Shell>
  );
}

export function HistoryPage() {
  const history = useQuery({ queryKey: ["unit-history"], queryFn: () => query("/user/history?page=1&limit=30") });
  const list = history.data?.data ?? history.data ?? [];

  return (
    <Shell icon={Clock3} title="Histórico de Unidades" subtitle="Todos os módulos que você já finalizou.">
      <div className="secondary-card history-list">
        {list.length === 0 && <p className="friends-empty">Você ainda não concluiu nenhuma unidade.</p>}
        {list.map((item) => (
          <article key={item._id}>
            <span style={{ background: item.color ?? "var(--devvo-primary)" }} />
            <div>
              <strong>{item.title}</strong>
              <p>
                {item.language} · {item.difficultyLevel}
              </p>
            </div>
            <time>{new Date(item.completedAt).toLocaleDateString("pt-BR")}</time>
          </article>
        ))}
      </div>
    </Shell>
  );
}

function ProfileEditForm({ user, references, onSave, isSaving, message }) {
  const [form, setForm] = useState(() => ({
    name: user.name ?? "",
    username: user.username ?? "",
    bio: user.bio ?? "",
    dailyGoal: user.dailyGoal ?? 100,
    difficultyLevel: user.difficultyLevel ?? "",
    interestedLanguages: user.interestedLanguages ?? [],
  }));
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const toggleLanguage = (id) =>
    setForm((current) => ({
      ...current,
      interestedLanguages: current.interestedLanguages.includes(id)
        ? current.interestedLanguages.filter((item) => item !== id)
        : [...current.interestedLanguages, id],
    }));
  const submit = (event) => {
    event.preventDefault();
    onSave({
      ...form,
      name: form.name.trim(),
      username: form.username.trim() || undefined,
      bio: form.bio.trim() || undefined,
      dailyGoal: Number(form.dailyGoal),
    });
  };

  return (
    <form className="profile-edit-form" onSubmit={submit}>
      <section>
        <h2>Informações pessoais</h2>
        <label>
          Nome
          <input value={form.name} minLength="3" onChange={(event) => setField("name", event.target.value)} required />
        </label>
        <label>
          Nome de usuário
          <input
            value={form.username}
            minLength="3"
            onChange={(event) => setField("username", event.target.value)}
            placeholder="seu_usuario"
          />
        </label>
        <label>
          E-mail
          <span className="profile-email">{user.email}</span>
        </label>
        <label>
          Bio
          <textarea
            value={form.bio}
            onChange={(event) => setField("bio", event.target.value)}
            placeholder="Conte um pouco sobre você"
          />
        </label>
      </section>

      <section>
        <div className="profile-edit-heading">
          <h2>Meta diária</h2>
          <strong>{form.dailyGoal} XP</strong>
        </div>
        <label className="range-label">
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={form.dailyGoal}
            onChange={(event) => setField("dailyGoal", Number(event.target.value))}
          />
          <span>Defina quanto XP quer conquistar por dia.</span>
        </label>
      </section>

      <section>
        <h2>Nível de dificuldade</h2>
        <div className="edit-choice-grid">
          {(references?.difficulties ?? []).map((item) => (
            <button
              type="button"
              className={form.difficultyLevel === item.id ? "selected" : ""}
              style={{ "--choice-color": item.color }}
              onClick={() => setField("difficultyLevel", item.id)}
              key={item.id}
            >
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>Linguagens de interesse</h2>
        <div className="edit-choice-grid languages">
          {(references?.languages ?? []).map((item) => (
            <button
              type="button"
              className={form.interestedLanguages.includes(item.id) ? "selected" : ""}
              style={{ "--choice-color": item.color }}
              onClick={() => toggleLanguage(item.id)}
              key={item.id}
            >
              {item.name}
            </button>
          ))}
        </div>
      </section>

      {message && (
        <p className="account-message" role="status">
          {message}
        </p>
      )}
      <button className="primary-button" disabled={isSaving}>
        {isSaving ? "Salvando…" : "Salvar alterações"}
      </button>
    </form>
  );
}

export function AccountPage() {
  const client = useQueryClient();
  const profile = useQuery({ queryKey: ["profile"], queryFn: () => query("/user/profile") });
  const references = useQuery({ queryKey: ["references"], queryFn: () => query("/reference") });
  const [message, setMessage] = useState("");
  const update = useMutation({
    mutationFn: (payload) => api.put("/user/profile", payload),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["profile"] });
      setMessage("Perfil atualizado com sucesso.");
    },
    onError: (error) => setMessage(error.response?.data?.message ?? "Não foi possível atualizar o perfil."),
  });

  if (profile.isPending) {
    return (
      <Shell icon={UserRound} title="Editar Perfil">
        <div className="ranking-loading">
          <span />
          <span />
          <span />
        </div>
      </Shell>
    );
  }

  return (
    <Shell icon={UserRound} title="Editar Perfil" subtitle="Ajuste seus dados, meta diária e preferências de estudo.">
      <ProfileEditForm
        key={profile.data?.id}
        user={profile.data}
        references={references.data}
        onSave={update.mutate}
        isSaving={update.isPending}
        message={message}
      />
    </Shell>
  );
}
