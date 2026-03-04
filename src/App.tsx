import React, { useState, useMemo } from 'react';
import { 
  Wifi, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Filter, 
  Zap, 
  ShieldCheck, 
  Globe,
  MessageCircle,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface InternetPlan {
  id: string;
  provider: string;
  name: string;
  speed: number; // in Mbps
  price: number;
  features: string[];
  isPopular?: boolean;
  logo: string;
  type: 'Fibra' | 'Cabo' | '5G';
}

// --- Mock Data (Porto Alegre Region) ---
const PLANS: InternetPlan[] = [
  {
    id: 'vivo-1',
    provider: 'Vivo Fibra',
    name: 'Essencial',
    speed: 300,
    price: 110.00,
    features: ['Wi-Fi 6 Grátis', 'Vivo Play App', 'Instalação Grátis'],
    logo: 'https://logodownload.org/wp-content/uploads/2014/04/vivo-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'vivo-2',
    provider: 'Vivo Fibra',
    name: 'Avançado',
    speed: 500,
    price: 130.00,
    features: ['Wi-Fi 6 Grátis', 'Assinatura Disney+ inclusa', 'Suporte 24h'],
    isPopular: true,
    logo: 'https://logodownload.org/wp-content/uploads/2014/04/vivo-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'claro-1',
    provider: 'Claro',
    name: 'Net Virtua',
    speed: 500,
    price: 119.90,
    features: ['Wi-Fi Plus', 'Claro TV+ App', 'Ponto Ultra'],
    logo: 'https://logodownload.org/wp-content/uploads/2014/07/claro-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'claro-2',
    provider: 'Claro',
    name: 'Ultra Speed',
    speed: 1000,
    price: 199.90,
    features: ['Wi-Fi 6', 'Globoplay incluso', 'Instalação Prioritária'],
    logo: 'https://logodownload.org/wp-content/uploads/2014/07/claro-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'oi-1',
    provider: 'Oi Fibra',
    name: 'Oi Fibra 400',
    speed: 400,
    price: 99.90,
    features: ['Oi Expert', 'Wi-Fi de alta performance', 'Sem fidelidade'],
    logo: 'https://logodownload.org/wp-content/uploads/2014/04/oi-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'tim-1',
    provider: 'TIM Ultrafibra',
    name: 'TIM 500MB',
    speed: 500,
    price: 125.00,
    features: ['Paramount+ incluso', 'Deezer Premium', 'TIM Games'],
    logo: 'https://logodownload.org/wp-content/uploads/2014/05/tim-logo-1.png',
    type: 'Fibra'
  },
  {
    id: 'vero-1',
    provider: 'Vero Internet',
    name: 'Vero 300',
    speed: 300,
    price: 95.00,
    features: ['Vero Vídeo', 'Vero Criança', 'Suporte Local'],
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Vero_Internet_Logo.png/1200px-Vero_Internet_Logo.png',
    type: 'Fibra'
  },
  {
    id: 'desktop-1',
    provider: 'Desktop',
    name: 'Desktop 600',
    speed: 600,
    price: 109.90,
    features: ['Wi-Fi Grátis', 'App Desktop', 'Alta Estabilidade'],
    logo: 'https://logodownload.org/wp-content/uploads/2021/07/desktop-internet-logo.png',
    type: 'Fibra'
  }
];

// --- Components ---

const PlanCard = ({ plan }: { plan: InternetPlan }) => {
  return (
    <div className={`relative flex flex-col h-full bg-white rounded-3xl border ${plan.isPopular ? 'border-indigo-500 shadow-xl ring-1 ring-indigo-500' : 'border-slate-200 shadow-sm'} overflow-hidden transition-all hover:shadow-md`}>
      {plan.isPopular && (
        <div className="absolute top-0 right-0 bg-indigo-500 text-white px-4 py-1 text-xs font-bold rounded-bl-xl uppercase tracking-wider">
          Mais Popular
        </div>
      )}
      
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className="h-10 w-24 flex items-center justify-start">
            <img 
              src={plan.logo} 
              alt={plan.provider} 
              className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{plan.type}</span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-1 font-display">{plan.provider}</h3>
        <p className="text-slate-500 text-sm mb-4">{plan.name}</p>

        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-4xl font-black text-slate-900 font-display">{plan.speed}</span>
          <span className="text-lg font-bold text-slate-500">Mega</span>
        </div>

        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 pt-0 mt-auto">
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-sm font-semibold text-slate-500">R$</span>
          <span className="text-3xl font-bold text-slate-900">{plan.price.toFixed(2).replace('.', ',')}</span>
          <span className="text-sm font-medium text-slate-400">/mês</span>
        </div>
        
        <a 
          href={`https://wa.me/5553984782570?text=Olá! Gostaria de saber mais sobre o plano ${plan.provider} de ${plan.speed} Mega.`}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold transition-all ${
            plan.isPopular 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200' 
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          Contratar Agora
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(200);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredPlans = useMemo(() => {
    return PLANS.filter(plan => {
      const matchesSearch = plan.provider.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            plan.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = plan.price <= maxPrice;
      return matchesSearch && matchesPrice;
    }).sort((a, b) => a.price - b.price);
  }, [searchTerm, maxPrice]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900 font-display">
                PIETRA'S <span className="text-indigo-600">COMPARE</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#plans" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Planos</a>
              <a href="#benefits" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Benefícios</a>
              <a href="#contact" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Contato</a>
              <a 
                href="tel:53984782570" 
                className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-sm font-bold text-slate-900 hover:bg-slate-200 transition-all"
              >
                <Phone className="w-4 h-4" />
                (53) 98478-2570
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="p-4 space-y-4">
                <a href="#plans" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-900">Planos</a>
                <a href="#benefits" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-900">Benefícios</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-900">Contato</a>
                <div className="pt-4 border-t border-slate-100">
                  <a href="tel:53984782570" className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold">
                    <Phone className="w-5 h-5" />
                    Ligar Agora
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-100 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-600 bg-indigo-50 rounded-full uppercase">
                Porto Alegre & Região
              </span>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight font-display leading-[1.1]">
                A Internet Perfeita <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  Pelo Menor Preço.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                Comparamos as melhores operadoras de Porto Alegre para você economizar tempo e dinheiro. Fibra ótica de alta velocidade com instalação grátis.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#plans" className="w-full sm:w-auto px-8 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                  Ver Planos Disponíveis
                </a>
                <a href="#contact" className="w-full sm:w-auto px-8 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                  Falar com Especialista
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section id="plans" className="py-12 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="flex-1 max-w-xl">
                <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Compare e Escolha</h2>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Busque por operadora (Vivo, Claro, Oi...)"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-full sm:w-64">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-600">Preço Máximo</span>
                    <span className="text-sm font-bold text-indigo-600">R$ {maxPrice}</span>
                  </div>
                  <input 
                    type="range" 
                    min="80" 
                    max="250" 
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                  <Filter className="w-4 h-4" />
                  <span>{filteredPlans.length} planos encontrados</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredPlans.map((plan) => (
                  <motion.div 
                    key={plan.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="h-full"
                  >
                    <PlanCard plan={plan} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredPlans.length === 0 && (
              <div className="text-center py-20">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Nenhum plano encontrado</h3>
                <p className="text-slate-500">Tente ajustar seus filtros ou busca.</p>
              </div>
            )}
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4 font-display">Por que escolher com a Pietra?</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Oferecemos consultoria gratuita para garantir que você tenha a melhor conexão possível.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Zap className="w-8 h-8 text-amber-500" />,
                  title: "Velocidade Real",
                  desc: "Garantia de entrega da velocidade contratada com tecnologia de fibra ótica de ponta."
                },
                {
                  icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
                  title: "Suporte Local",
                  desc: "Atendimento humanizado e rápido para resolver qualquer problema na sua região."
                },
                {
                  icon: <Globe className="w-8 h-8 text-indigo-500" />,
                  title: "Melhor Cobertura",
                  desc: "Mapeamos a disponibilidade de todas as operadoras no seu endereço exato."
                }
              ].map((benefit, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                  <div className="mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">{benefit.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-indigo-600 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black mb-6 font-display leading-tight">Dúvidas sobre qual plano escolher?</h2>
                  <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
                    Nossa equipe está pronta para analisar sua necessidade e indicar o plano com melhor custo-benefício para sua casa ou empresa.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href="https://wa.me/5553984782570" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all"
                    >
                      <MessageCircle className="w-6 h-6" />
                      WhatsApp: (53) 98478-2570
                    </a>
                    <a 
                      href="tel:53984782570" 
                      className="flex items-center gap-3 bg-indigo-500 text-white border border-indigo-400 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-400 transition-all"
                    >
                      <Phone className="w-6 h-6" />
                      Ligar Agora
                    </a>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-indigo-100 uppercase tracking-wider">Status do Sistema</p>
                        <p className="text-xl font-bold">Operadoras Online</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {['Vivo Fibra', 'Claro nxt', 'Oi Fibra', 'TIM Ultrafibra'].map((op, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                          <span className="font-medium">{op}</span>
                          <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-md uppercase">Disponível</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-6 h-6 text-indigo-500" />
                <span className="text-xl font-black tracking-tighter text-white font-display uppercase">
                  PIETRA'S <span className="text-indigo-500">COMPARE</span>
                </span>
              </div>
              <p className="max-w-sm mb-6">
                Sua parceira na busca pela melhor conexão. Atuamos em toda a região de Porto Alegre com as melhores ofertas do mercado.
              </p>
              <div className="flex gap-4">
                {/* Social icons could go here */}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Navegação</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#plans" className="hover:text-white transition-colors">Planos</a></li>
                <li><a href="#benefits" className="hover:text-white transition-colors">Benefícios</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Contato Direto</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-indigo-500" />
                  <span>(53) 98478-2570</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-indigo-500" />
                  <span>WhatsApp Disponível</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium uppercase tracking-widest">
            <p>© 2024 PIETRA'S COMPARE YOUR BEST INTERNET. TODOS OS DIREITOS RESERVADOS.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
