import { Video, FileText, Users } from 'lucide-react';
import { programData } from '@/content';

const icons = { 1: Video, 2: FileText, 3: Users };

export const Weapons = () => {
  const weapons = programData.weapons;

  return (
    <section className="py-24 bg-bg-cream">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-baum-500 font-bold tracking-widest text-sm uppercase bg-bg-orange-light px-3 py-1 rounded-full">3 Pillars</span>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mt-6">{programData.title}</h2>
          <p className="text-text-tertiary mt-4 text-lg max-w-2xl mx-auto">{programData.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {weapons.map((weapon, idx) => {
            const Icon = icons[weapon.id as keyof typeof icons];
            const colors = ['from-baum-500 to-baum-600', 'from-baum-600 to-baum-700', 'from-baum-400 to-baum-500'];
            
            return (
              <div key={weapon.id} className="bg-white rounded-xl shadow-card border border-baum-100 overflow-hidden hover-lift animate-fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`p-6 bg-gradient-to-br ${colors[idx]} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center border border-white/30">
                      <Icon size={28} />
                    </div>
                    <div>
                      <span className="text-white/70 text-xs font-bold">0{weapon.id}</span>
                      <h3 className="font-bold text-xl">{weapon.name}</h3>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-sm text-text-tertiary mb-6">{weapon.description}</p>
                  
                  <div className="bg-bg-orange-light rounded-xl p-4 border border-baum-100">
                    {weapon.themes && (
                      <>
                        <p className="text-xs font-bold text-baum-600 mb-2">テーマ例</p>
                        <ul className="space-y-1">
                          {weapon.themes.slice(0, 4).map((theme, i) => (
                            <li key={i} className="text-xs text-text-secondary flex items-start">
                              <span className="text-baum-500 mr-2">✓</span>{theme}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {weapon.benefits && (
                      <>
                        <p className="text-xs font-bold text-baum-600 mb-2">メリット</p>
                        <ul className="space-y-1">
                          {weapon.benefits.slice(0, 4).map((b, i) => (
                            <li key={i} className="text-xs text-text-secondary flex items-start">
                              <span className="text-baum-500 mr-2">✓</span>{b}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {weapon.categories && (
                      <div className="grid grid-cols-2 gap-2">
                        {weapon.categories.map((cat, i) => (
                          <span key={i} className="text-xs text-text-secondary bg-white px-2 py-1 rounded">{cat}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  {weapon.features && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {weapon.features.map((f, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-text-tertiary px-2 py-1 rounded-full">{f}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center animate-fade-up">
          <div className="inline-block gradient-cta rounded-xl p-1">
            <div className="bg-white rounded-lg px-8 py-4">
              <p className="text-lg font-bold text-text-primary">月額5,500円で、すべてにアクセス。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
