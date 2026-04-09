import React, { useMemo } from 'react';
import type { GraphData, Course } from '../data/mockData';
import { Target, CheckCircle2, Circle, GraduationCap, Compass, ExternalLink } from 'lucide-react';

interface SidebarProps {
  data: GraphData;
  selectedUserSkills: Set<string>;
  selectedCareer: string | null;
  onToggleSkill: (id: string) => void;
  onBack: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ data, selectedUserSkills, selectedCareer, onToggleSkill, onBack }) => {
  const careers = useMemo(() => data.nodes.filter(n => n.type === 'career'), [data]);
  const skills = useMemo(() => data.nodes.filter(n => n.type === 'skill'), [data]);

  const readinessData = useMemo(() => {
    if (!selectedCareer) return null;
    let totalReqWeight = 0;
    let userOwnedWeight = 0;
    const requiredSkills: { id: string, name: string, owned: boolean, weight: number, courses?: Course[] }[] = [];

    data.links.forEach(l => {
      const targetId = typeof l.target === 'object' ? (l.target as any).id : l.target;
      const sourceId = typeof l.source === 'object' ? (l.source as any).id : l.source;
      
      if (targetId === selectedCareer) {
        totalReqWeight += l.value;
        const isOwned = selectedUserSkills.has(sourceId);
        if (isOwned) {
          userOwnedWeight += l.value;
        }
        
        const sourceNode = data.nodes.find(n => n.id === sourceId);
        if (sourceNode) {
          requiredSkills.push({
            id: sourceNode.id,
            name: sourceNode.name,
            owned: isOwned,
            weight: l.value,
            courses: sourceNode.courses
          });
        }
      }
    });

    requiredSkills.sort((a, b) => {
      if (a.owned === b.owned) return b.weight - a.weight;
      return a.owned ? 1 : -1;
    });

    const percentage = totalReqWeight > 0 ? Math.round((userOwnedWeight / totalReqWeight) * 100) : 0;
    
    return {
      percentage,
      requiredSkills,
      totalReqWeight
    };
  }, [selectedCareer, selectedUserSkills, data]);

  const careerNode = careers.find(c => c.id === selectedCareer);

  return (
    <div className="sidebar">
      <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.6rem' }}>
            <Target size={28} color="var(--accent-primary)" />
            Your Path
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: '1.5' }}>
            GNN Output Layer Inference
          </p>
        </div>
        <button className="btn-secondary" onClick={onBack} style={{ padding: '8px 12px', fontSize: '0.8rem', borderRadius: '8px' }}>
          Restart
        </button>
      </div>

      <div className="sidebar-content">
        {selectedCareer && careerNode && readinessData ? (
          <div className="card" style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h2 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '1.8rem' }}>{careerNode.name}</h2>
              {readinessData.percentage >= 80 && (
                <div className="badge success">Ready</div>
              )}
            </div>
            
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.5' }}>
              {careerNode.description}
            </p>
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Match Score</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.2rem' }}>{readinessData.percentage}%</span>
              </div>
              <div className="progress-container">
                <div 
                  className="progress-bar" 
                  style={{ 
                    width: `${readinessData.percentage}%`, 
                    background: readinessData.percentage >= 80 ? 'linear-gradient(90deg, #10B981, #34D399)' : 'linear-gradient(90deg, #4F46E5, #8B5CF6)' 
                  }}
                ></div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)' }}>
                <Compass size={22} color="var(--accent-primary)" /> Required Skillset
              </h4>
              <div className="checkbox-list">
                {readinessData.requiredSkills.map(skill => (
                  <div 
                    key={skill.id} 
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                    className={`checkbox-item ${skill.owned ? 'completed' : 'missing'}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      {skill.owned ? (
                        <CheckCircle2 size={24} color="var(--accent-success)" style={{ flexShrink: 0 }} />
                      ) : (
                        <Circle size={24} color="#4B5563" style={{ flexShrink: 0 }} />
                      )}
                      <span style={{ 
                        fontSize: '1.05rem', 
                        fontWeight: skill.owned ? 600 : 500,
                        color: skill.owned ? 'var(--text-primary)' : 'var(--text-secondary)'
                      }}>
                        {skill.name}
                      </span>
                    </div>

                    {/* Learning Path Sub-section for missing skill! */}
                    {!skill.owned && skill.courses && skill.courses.length > 0 && (
                      <div style={{ 
                        marginLeft: '40px', 
                        padding: '12px 16px', 
                        background: 'rgba(255, 255, 255, 0.03)', 
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderLeft: '2px solid var(--accent-primary)',
                        borderRadius: '0 12px 12px 0'
                      }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                          <GraduationCap size={16} /> Recommended Courses
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {skill.courses.map((course, idx) => (
                            <a 
                              key={idx} 
                              href={course.url} 
                              target="_blank"
                              rel="noreferrer"
                              style={{ 
                                color: '#60A5FA', 
                                textDecoration: 'none', 
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'color 0.2s'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.color = '#93C5FD'}
                              onMouseLeave={(e) => e.currentTarget.style.color = '#60A5FA'}
                            >
                              {course.title}
                              <ExternalLink size={14} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px 30px', marginBottom: '32px', background: 'rgba(255,255,255,0.02)', border: 'none' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', width: 80, height: 80, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
              <Target size={40} color="rgba(255,255,255,0.2)" />
            </div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '1.4rem' }}>Select your goal</h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Click on a purple career node in the graph to discover what skills you need.
            </p>
          </div>
        )}

        <h4 style={{ fontSize: '1.2rem', marginBottom: '12px', fontFamily: 'Outfit' }}>What skills do you have?</h4>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.5' }}>
          Select the things you already know to see how they connect to new careers.
        </p>
        
        <div className="node-tags">
          {skills.map(skill => (
            <div 
              key={skill.id} 
              className={`node-tag ${selectedUserSkills.has(skill.id) ? 'selected' : ''}`}
              onClick={() => onToggleSkill(skill.id)}
            >
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
