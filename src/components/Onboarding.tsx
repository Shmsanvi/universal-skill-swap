import React from 'react';
import type { GraphData } from '../data/mockData';
import { Cpu, Target, CheckCircle2, Circle } from 'lucide-react';

interface OnboardingProps {
  data: GraphData;
  selectedUserSkills: Set<string>;
  selectedCareer: string | null;
  onToggleSkill: (id: string) => void;
  onSelectCareer: (id: string) => void;
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ 
  data, 
  selectedUserSkills, 
  selectedCareer, 
  onToggleSkill,
  onSelectCareer,
  onComplete 
}) => {
  const careers = data.nodes.filter(n => n.type === 'career');
  const skills = data.nodes.filter(n => n.type === 'skill');

  return (
    <div style={{
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '40px',
      overflowY: 'auto'
    }}>
      <div className="card" style={{ maxWidth: 800, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ 
            background: 'rgba(99, 102, 241, 0.1)', 
            width: 64, height: 64, borderRadius: 20, 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            margin: '0 auto 24px',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)'
          }}>
            <Cpu size={32} color="#818CF8" />
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>Initialize GNN Pathway</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto' }}>
            Configure your input features and target node to run a message-passing simulation on the Universal Skill-Swap network.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Target Output */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: '#F43F5E' }}>
              <Target size={20} /> Target Output Node
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Select the career you want to transition to.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto', paddingRight: '8px' }}>
              {careers.map(career => (
                <div 
                  key={career.id}
                  onClick={() => onSelectCareer(career.id)}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: selectedCareer === career.id ? 'rgba(244, 63, 94, 0.15)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${selectedCareer === career.id ? '#F43F5E' : 'rgba(255,255,255,0.05)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span style={{ fontWeight: selectedCareer === career.id ? 600 : 400, color: selectedCareer === career.id ? 'white' : 'var(--text-primary)' }}>{career.name}</span>
                  {selectedCareer === career.id && <CheckCircle2 size={18} color="#F43F5E" />}
                </div>
              ))}
            </div>
          </div>

          {/* Input Features */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: '#38BDF8' }}>
              <Cpu size={20} /> Input Feature Vector
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Select the skills you already possess.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto', paddingRight: '8px' }}>
              {skills.map(skill => {
                const isSelected = selectedUserSkills.has(skill.id);
                return (
                  <div 
                    key={skill.id}
                    onClick={() => onToggleSkill(skill.id)}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      background: isSelected ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isSelected ? '#38BDF8' : 'rgba(255,255,255,0.05)'}`,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    {isSelected ? <CheckCircle2 size={18} color="#38BDF8" /> : <Circle size={18} color="rgba(255,255,255,0.2)" />}
                    <span style={{ fontWeight: isSelected ? 600 : 400, color: isSelected ? 'white' : 'var(--text-secondary)' }}>{skill.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <button 
            className="btn btn-primary" 
            style={{ padding: '16px 40px', fontSize: '1.2rem', opacity: selectedCareer ? 1 : 0.5, pointerEvents: selectedCareer ? 'auto' : 'none' }}
            onClick={onComplete}
          >
            Run Forward Pass (Generate Graph)
          </button>
          {!selectedCareer && <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Please select a target career to continue.</p>}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
