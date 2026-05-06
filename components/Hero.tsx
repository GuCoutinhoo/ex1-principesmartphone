
import React from 'react';
import { Smartphone, ChevronRight, Crown } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid -z-10 opacity-30"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500 rounded-full blur-[180px] opacity-[0.07] -z-10 animate-pulse"></div>

      <div className="container mx-auto px-8 md:px-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/5 border border-sky-400/20 text-sky-200 text-xs font-bold tracking-widest uppercase mb-6 animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300"></span>
            </span>
            Técnicos Especialistas
          </div>
          
          <h1 className="font-heading text-[clamp(2.5rem,8vw,4.5rem)] font-black mb-8 leading-[1.05] text-white">
            Seu celular quebrou?
            <div className="text-glow-wrapper block mt-4 md:mt-6">
              <div className="text-glow-bg"></div>
              <span className="text-gradient tracking-tighter">O Príncipe Smartphone's resolve.</span>
            </div>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Conserto rápido, seguro e com garantia. Não deixe seu aparelho nas mãos de qualquer um. Tecnologia e precisão para o seu dia a dia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de falar com um técnico sobre um reparo urgente na Príncipe do Smartphone.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-sky-50 text-[#0a0a0c] font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_20px_rgba(125,211,252,0.2)]"
            >
              Falar com um técnico agora
              <ChevronRight className="w-5 h-5" />
            </a>
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de solicitar um orçamento grátis na Príncipe do Smartphone para o meu aparelho.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl transition-all"
            >
              Solicitar orçamento grátis
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">5.0</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Avaliação Google</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">1h</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Média Reparo</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-white">90d</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter text-sky-400">Garantia Total</div>
            </div>
          </div>
        </div>
        
        <div className="relative hidden lg:flex justify-center items-center">
          <div className="relative z-10 animate-[float_6s_ease-in-out_infinite] w-full max-w-[300px] mx-auto">
             {/* Main Device Frame */}
             <div className="bg-gradient-to-tr from-gray-800 via-gray-900 to-black p-1.5 rounded-[3.2rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden relative group">
                <div className="bg-[#050507] rounded-[2.8rem] overflow-hidden aspect-[9/19] relative border border-white/5">
                    {/* Internal Interactive UI concept */}
                    <img src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop" alt="Smartphone Repair" className="absolute inset-0 w-full h-full object-cover opacity-20 contrast-125 scale-110 group-hover:scale-100 transition-transform duration-1000" />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-[#0a0a0c]/40"></div>
                    
                    {/* Glowing Scanlines */}
                    <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent top-1/3 opacity-20 animate-[scan_4s_linear_infinite]"></div>
                    <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent top-2/3 opacity-20 animate-[scan_4s_linear_infinite_1s]"></div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                       {/* Floating Crown Icon with multiple glows */}
                       <div className="relative flex items-center justify-center mb-8">
                          <div className="absolute inset-0 bg-sky-400 blur-3xl opacity-30 animate-pulse"></div>
                          <div className="absolute -inset-4 border border-sky-400/20 rounded-full animate-spin-slow"></div>
                          <div className="relative bg-gradient-to-b from-gray-900 to-black border border-sky-400/30 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden group-hover:border-sky-400/60 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/10 to-transparent"></div>
                            <Crown className="w-12 h-12 text-sky-300 fill-sky-300/10 drop-shadow-[0_0_15px_rgba(125,211,252,0.5)]" />
                          </div>
                       </div>
                       
                       {/* Progress/Data indicators */}
                       <div className="w-full space-y-4 px-4 overflow-hidden">
                          <div className="h-0.5 w-full bg-white/5 rounded-full relative">
                             <div className="absolute inset-y-0 left-0 bg-sky-400 w-2/3 shadow-[0_0_10px_#38bdf8]"></div>
                          </div>
                          <p className="font-heading text-2xl font-black uppercase tracking-tighter text-white">Príncipe</p>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/20 text-[8px] font-bold text-sky-300 uppercase tracking-widest">
                            Diagnostic System V.2
                          </div>
                       </div>
                    </div>
                </div>
             </div>

             {/* Floating badges around the phone */}
             <div className="absolute -right-8 top-12 bg-gray-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-sky-400/20 rounded-lg flex items-center justify-center text-sky-400">
                      <Smartphone className="w-4 h-4" />
                   </div>
                   <div className="text-left">
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Reparo</p>
                      <p className="text-xs text-white font-black">EXPRESS</p>
                   </div>
                </div>
             </div>

             <div className="absolute -left-12 bottom-20 bg-gray-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-green-400/20 rounded-lg flex items-center justify-center text-green-400">
                      <ChevronRight className="w-4 h-4" />
                   </div>
                   <div className="text-left">
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Garantia</p>
                      <p className="text-xs text-white font-black">90 DIAS</p>
                   </div>
                </div>
             </div>

             {/* Large Decorative effects */}
             <div className="absolute -top-12 -right-12 w-48 h-48 border border-sky-400/5 rounded-full animate-spin-slow"></div>
             <div className="absolute -bottom-20 -left-20 w-72 h-72 border border-sky-400/5 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;