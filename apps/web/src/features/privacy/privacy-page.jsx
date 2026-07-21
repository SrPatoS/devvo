import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import api from "../../lib/api-client";

function PolicyContent({ content }) {
  return content.split("\n").map((line, index) => {
    const key = `${index}-${line}`;
    if (line.startsWith("# ")) return <h1 key={key}>{line.slice(2)}</h1>;
    if (line.startsWith("## ")) return <h2 key={key}>{line.slice(3)}</h2>;
    if (line.startsWith("• ")) return <li key={key}>{line.slice(2)}</li>;
    if (line.startsWith("**") && line.endsWith("**")) return <p className="policy-date" key={key}>{line.slice(2, -2)}</p>;
    if (!line.trim()) return null;
    return <p key={key}>{line}</p>;
  });
}

export function PrivacyPage() {
  const terms = useQuery({
    queryKey: ["privacy-terms"],
    queryFn: async () => (await api.get("/privacy-terms")).data.data,
    staleTime: 1000 * 60 * 60,
  });

  return <main className="privacy-page">
    <nav className="landing-nav"><Link className="brand" to="/"><img src="/icon.png" alt="" /><span className="brand-word">Dev<em>vo</em></span></Link><Link className="text-button" to="/">Voltar ao início</Link></nav>
    <article className="privacy-document">
      {terms.isPending && <p className="policy-loading">Carregando a política de privacidade…</p>}
      {terms.isError && <><h1>Política de Privacidade</h1><p>Não foi possível carregar o documento neste momento. Tente novamente em alguns instantes.</p></>}
      {terms.data && <><PolicyContent content={terms.data.content} /><footer>Versão {terms.data.version} · Vigente desde {new Date(terms.data.effectiveDate).toLocaleDateString("pt-BR")}</footer></>}
    </article>
  </main>;
}
