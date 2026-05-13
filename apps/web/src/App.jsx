import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Zap, Layers, Code, Database, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import './index.css';

/**
 * Premium 3D Floating Animation
 * Criando uma animação de "respiração" que rotaciona levemente o aparelho nos 3 eixos
 * e move ele para cima e para baixo para dar profundidade cinematográfica.
 */
const floatingAnimation = `
  @keyframes phone-float {
    0% { transform: rotateX(20deg) rotateY(0deg) translateY(0px); }
    33% { transform: rotateX(22deg) rotateY(-2deg) translateY(-15px); }
    66% { transform: rotateX(18deg) rotateY(2deg) translateY(10px); }
    100% { transform: rotateX(20deg) rotateY(0deg) translateY(0px); }
  }
`;

function BackgroundGridEffect() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Playful Game Grid Base */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_2px,transparent_2px),linear-gradient(to_bottom,#ffffff0a_2px,transparent_2px)] bg-[size:64px_64px]"></div>
      
      {/* Floating Game Particles (XP, Coins, Stars) */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className={`absolute ${i % 3 === 0 ? 'bg-yellow-400 rounded-full w-3 h-3' : i % 3 === 1 ? 'bg-green-400 w-3 h-3 rotate-45' : 'bg-purple-400 rounded-full w-4 h-4'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `phone-float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

function PrivacyPolicy() {
  const [content, setContent] = useState('Carregando termos...');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacidade e Termos - Devvo';
    const url = `${import.meta.env.VITE_API_BASE_URL}/privacy-terms`;
    
    fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': import.meta.env.VITE_API_KEY
      }
    })
      .then(res => res.json())
      .then(data => {
        const rawContent = data?.content || data?.data?.content || 'Nenhum termo disponível no momento.';
        const formattedMarkdown = rawContent.replace(/\\n/g, '\n');
        setContent(formattedMarkdown);
      })
      .catch(err => {
        console.error(err);
        setContent('Não foi possível carregar os termos de privacidade no momento.');
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-green-500/30 overflow-hidden relative">
      <BackgroundGridEffect />
      <InteractiveGlow />
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

      <main className="relative mx-auto pt-20 md:pt-28 pb-40 min-h-screen flex flex-col items-start text-left z-10 w-full max-w-4xl px-6">
        <Link to="/" className="text-zinc-500 hover:text-white transition-all mb-12 flex items-center font-medium group">
          <span className="mr-2 transition-transform group-hover:-translate-x-1 text-lg">&larr;</span> Voltar para a Home
        </Link>
        
        <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-12 bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent">
          Privacidade e Termos.
        </h1>
        
        <div className="w-full text-zinc-400 leading-relaxed privacy-content p-10 md:p-16 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl relative overflow-hidden">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-12 mb-6 text-white tracking-tight" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-10 mb-4 text-white tracking-tight border-b border-white/5 pb-2 font-heading" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-8 mb-3 text-white font-heading" {...props} />,
              p: ({node, ...props}) => <p className="mb-6 leading-[1.8] text-lg" {...props} />,
              a: ({node, ...props}) => <a className="text-purple-400 hover:text-purple-300 hover:underline transition-all" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-3" {...props} />,
              ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-3" {...props} />,
              li: ({node, ...props}) => <li className="pl-2" {...props} />,
              strong: ({node, ...props}) => <strong className="font-semibold text-zinc-100" {...props} />,
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </main>
      <Footer />
    </div>
  );
}
function InteractiveGlow() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500 opacity-50"
      style={{
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
      }}
    ></div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-hidden font-sans relative selection:bg-green-500/30">
      <style>{floatingAnimation}</style>
      <BackgroundGridEffect />
      <InteractiveGlow />
      
      {/* Playful Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-500/20 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

      <main className="relative mx-auto pt-16 md:pt-20 pb-40 min-h-screen flex flex-col items-center justify-start text-center z-10 w-full overflow-hidden">
        
        {/* Top Typography Center */}
        <div className="flex flex-col items-center z-20 w-full max-w-4xl px-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-400/20 border-2 border-yellow-400/50 text-yellow-300 text-sm font-bold uppercase tracking-widest mb-8 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
            <span className="animate-bounce">⭐</span> Nível 1: Iniciante
          </div>
          
          <h1 className="font-heading text-6xl md:text-8xl lg:text-[6.5rem] font-bold tracking-tighter leading-[1.1] mb-8 bg-gradient-to-b from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent drop-shadow-sm" style={{ WebkitTextStroke: '2px rgba(0,0,0,0.1)' }}>
            Aprenda Código.<br />
            <span className="text-white drop-shadow-md" style={{ WebkitTextStroke: '0px' }}>Suba de Nível.</span>
          </h1>
          
          <p className="text-slate-300 text-lg md:text-2xl max-w-2xl mb-12 leading-relaxed font-semibold">
            O Devvo transforma a lógica de programação em uma aventura épica. Ganhe XP, conquiste badges e evolua do zero!
          </p>

          <div className="flex justify-center mb-16">
            <a 
              href="https://play.google.com/store/apps/details?id=com.avizdev.devvo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-game btn-game-primary group gap-3"
            >
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white group-hover:scale-110 transition-transform">
                <path d="M5 3.5l14.2 8.5-14.2 8.5v-17z" />
              </svg>
              <span className="tracking-tight text-xl">Start Game</span>
            </a>
          </div>
        </div>

        {/* Phone Container Area */}
        <div className="w-full flex items-center justify-center perspective-1500 pointer-events-none mt-10">
          
          {/* Desktop: Premium 3D Floating Animation (Visible only on md+) */}
          <div 
            className="hidden md:block relative transform-3d transition-all duration-1000 ease-out scale-100" 
            style={{ 
              animation: 'phone-float 8s ease-in-out infinite',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* The Main 3D Phone Device */}
            <div className="relative w-[360px] h-[760px] transform-3d z-20 transition-transform duration-500 hover:scale-105">
              {[...Array(25)].map((_, i) => (
                <div 
                  key={i} 
                  className={`absolute inset-0 rounded-[3.5rem] border-[16px] ${i === 24 ? 'bg-zinc-900 border-zinc-700 shadow-[0_60px_120px_rgba(0,0,0,0.8)]' : 'bg-black border-[#222225]'}`}
                  style={{ transform: `translateZ(-${i + 1}px)` }}
                ></div>
              ))}
              <div className="absolute inset-0 bg-black rounded-[3.5rem] border-[16px] border-[#18181b] overflow-hidden transform-3d outline outline-1 outline-white/10">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-40 pointer-events-none animate-pulse"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-[#18181b] rounded-b-3xl z-30 shadow-md"></div>
                <div className="relative w-full h-full bg-[#09090b]">
                  <video src="/video.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-[100px] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-black/60 blur-3xl transform-3d rounded-full" style={{ transform: 'translateZ(-200px)' }}></div>
          </div>

          {/* Mobile: Lightweight 2D Phone Frame (Hidden on md+) */}
          <div className="block md:hidden relative w-[280px] h-[580px] scale-90">
             <div className="absolute inset-0 bg-black rounded-[3rem] border-[12px] border-[#18181b] shadow-2xl overflow-hidden ring-1 ring-white/10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80px] h-[20px] bg-[#18181b] rounded-b-2xl z-30"></div>
                <video src="/video.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
             </div>
             {/* Simple shadow for mobile */}
             <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-black/40 blur-2xl rounded-full"></div>
          </div>
        </div>

        {/* Gamified Features Section */}
        <div className="w-full max-w-6xl px-6 py-32 grid grid-cols-1 md:grid-cols-4 gap-8 text-slate-300 relative z-20">
          <div className="card-game flex flex-col items-center gap-4 text-center group">
            <div className="w-16 h-16 rounded-3xl bg-purple-500/20 border-2 border-purple-400/50 flex items-center justify-center text-white mb-2 transition-all group-hover:bg-purple-500/40 group-hover:scale-110 group-hover:rotate-12">
              <Zap className="w-8 h-8 text-purple-400 fill-purple-400/50" />
            </div>
            <h3 className="font-heading font-bold text-white text-xl tracking-tight">Do Zero ao Código</h3>
            <p className="text-sm font-medium leading-relaxed opacity-90">Aprenda os fundamentos da programação sem complicação.</p>
          </div>

          <div className="card-game flex flex-col items-center gap-4 text-center group">
            <div className="w-16 h-16 rounded-3xl bg-orange-500/20 border-2 border-orange-400/50 flex items-center justify-center text-white mb-2 transition-all group-hover:bg-orange-500/40 group-hover:scale-110 group-hover:-rotate-12">
              <Layers className="w-8 h-8 text-orange-400 fill-orange-400/50" />
            </div>
            <h3 className="font-heading font-bold text-white text-xl tracking-tight">Evolução RPG</h3>
            <p className="text-sm font-medium leading-relaxed opacity-90">Evolua seu personagem conforme domina novas linguagens.</p>
          </div>

          <div className="card-game flex flex-col items-center gap-4 text-center group">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border-2 border-emerald-400/50 flex items-center justify-center text-white mb-2 transition-all group-hover:bg-emerald-500/40 group-hover:scale-110 group-hover:rotate-12">
              <Code className="w-8 h-8 text-emerald-400 fill-emerald-400/50" />
            </div>
            <h3 className="font-heading font-bold text-white text-xl tracking-tight">Boss Battles</h3>
            <p className="text-sm font-medium leading-relaxed opacity-90">Resolva problemas lógicos complexos como se estivesse jogando.</p>
          </div>

          <div className="card-game flex flex-col items-center gap-4 text-center group">
            <div className="w-16 h-16 rounded-3xl bg-sky-500/20 border-2 border-sky-400/50 flex items-center justify-center text-white mb-2 transition-all group-hover:bg-sky-500/40 group-hover:scale-110 group-hover:-rotate-12">
              <Database className="w-8 h-8 text-sky-400 fill-sky-400/50" />
            </div>
            <h3 className="font-heading font-bold text-white text-xl tracking-tight">100% Free 2 Play</h3>
            <p className="text-sm font-medium leading-relaxed opacity-90">Sua jornada de desenvolvedor começa agora sem custos.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-transparent py-10 z-20 relative">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
           <img src="/icon.png" alt="Devvo Icon" className="w-8 h-8 rounded-xl shadow-lg border border-white/10" />
           <span className="font-heading font-semibold text-zinc-400 tracking-tight text-lg">Devvo.</span>
        </div>
        
        <p className="text-zinc-600 text-sm font-medium">
          &copy; {new Date().getFullYear()} Devvo. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link to="/help" className="hover:text-zinc-300 transition-colors">Central de Ajuda</Link>
          <Link to="/privacy-policy" className="hover:text-zinc-300 transition-colors">Privacidade e Termos</Link>
        </div>
      </div>
    </footer>
  );
}

function Help() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Central de Ajuda - Devvo';
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-green-500/30 overflow-hidden relative">
      <BackgroundGridEffect />
      <InteractiveGlow />
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

      <main className="relative mx-auto pt-20 md:pt-28 pb-40 min-h-screen flex flex-col items-center text-center z-10 w-full max-w-5xl px-6">
        <Link to="/" className="text-zinc-500 hover:text-white transition-all mb-12 flex items-center font-medium group">
          <span className="mr-2 transition-transform group-hover:-translate-x-1 text-lg">&larr;</span> Voltar para a Home
        </Link>
        
        <header className="mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            Suporte ao Usuário
          </div>
          <h1 className="font-heading text-6xl md:text-8xl font-bold tracking-tighter leading-[0.95] mb-8 bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent">
            Suporte & <br />
            <span className="text-zinc-600">Conta.</span>
          </h1>
          <p className="text-zinc-400 text-xl md:text-2xl max-w-2xl font-light leading-relaxed">
            Encontre orientações sobre o uso do Devvo e gerenciamento dos seus dados.
          </p>
        </header>
        
        <div className="w-full text-left">
          <section className="p-10 md:p-16 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl relative overflow-hidden group hover:border-white/10 transition-all duration-500 shadow-2xl">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] -z-10 rounded-full group-hover:bg-purple-500/10 transition-all duration-500"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-10 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
              <Zap className="w-8 h-8 text-purple-400" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white tracking-tighter font-heading">Exclusão de Conta e Dados.</h2>
            <p className="text-zinc-400 text-xl leading-relaxed mb-12 max-w-3xl">
              No <strong className="text-white font-semibold">Devvo</strong>, respeitamos sua privacidade e damos total controle sobre seus dados. Se você deseja encerrar sua jornada conosco, siga as instruções abaixo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  step: 1,
                  title: "Pelo App",
                  desc: "Acesse seu Perfil > Editar Perfil > Zone de Perigo > Excluir Conta."
                },
                {
                  step: 2,
                  title: "Aguarde",
                  desc: "Sua conta será desativada. A exclusão definitiva ocorre após 20 dias."
                },
                {
                  step: 3,
                  title: "Recupere",
                  desc: "Faça login novamente em até 20 dias se mudar de ideia."
                }
              ].map((item) => (
                <div key={item.step} className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 group/step hover:bg-white/[0.05] transition-all">
                  <div className="text-4xl font-heading font-black text-white/5 mb-4 group-hover/step:text-purple-500/20 transition-colors">0{item.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight font-heading">{item.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-16 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-white mb-8 tracking-tight font-heading">Lidamos com seus dados respeitosamente.</h3>
                <p className="text-zinc-500 mb-8 leading-relaxed">Iniciamos um processo de limpeza automática garantindo conformidade total com a LGPD após a expiração do prazo de segurança.</p>
              </div>
              <ul className="space-y-6">
                {[
                  { label: "Portabilidade", text: "Arquivo completo enviado por e-mail." },
                  { label: "Remoção Permanente", text: "Progresso, XP e conquistas apagados." },
                  { label: "Segurança", text: "Retenção de 10 dias extras em backups criptografados." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                    <div className="mt-1 w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                       <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                    </div>
                    <div>
                      <strong className="block text-white text-sm mb-1 font-heading">{item.label}</strong>
                      <p className="text-zinc-500 text-xs leading-relaxed">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
