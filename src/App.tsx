import { useState, useMemo } from 'react'
import type { GraphData } from './data/mockData';
import { initialData } from './data/mockData';
import GraphView from './components/GraphView'
import Sidebar from './components/Sidebar'
import InnovationModal from './components/InnovationModal'
import Onboarding from './components/Onboarding'
import { Network } from 'lucide-react'

function App() {
  const [data, setData] = useState<GraphData>(initialData);
  const [selectedUserSkills, setSelectedUserSkills] = useState<Set<string>>(new Set(['s8', 's9', 's10', 's11'])); // Initial mock user skills
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState<'onboarding' | 'graph'>('onboarding');

  // Toggle user skill owned
  const handleToggleSkill = (skillId: string) => {
    const newSkills = new Set(selectedUserSkills);
    if (newSkills.has(skillId)) {
      newSkills.delete(skillId);
    } else {
      newSkills.add(skillId);
    }
    setSelectedUserSkills(newSkills);
  };

  const handleAddConnection = (source: string, target: string, value: number) => {
    setData(prev => ({
      ...prev,
      links: [...prev.links, { source, target, value }]
    }));
    setIsModalOpen(false);
  };

  const subGraphData = useMemo(() => {
    if (view === 'onboarding' || !selectedCareer) return data;
    
    // Find all links related to this career
    const relevantLinks = data.links.filter(l => l.target === selectedCareer || l.source === selectedCareer);
    
    // Include node logic mapping
    const nodeIds = new Set<string>([selectedCareer]);
    relevantLinks.forEach(l => {
      nodeIds.add(typeof l.source === 'object' ? (l.source as any).id : l.source);
      nodeIds.add(typeof l.target === 'object' ? (l.target as any).id : l.target);
    });
    
    const relevantNodes = data.nodes.filter(n => nodeIds.has(n.id));
    
    return { nodes: relevantNodes, links: relevantLinks };
  }, [data, selectedCareer, view]);

  return (
    <div className="app-container">
      {view === 'onboarding' ? (
        <Onboarding 
          data={data}
          selectedUserSkills={selectedUserSkills}
          selectedCareer={selectedCareer}
          onToggleSkill={handleToggleSkill}
          onSelectCareer={setSelectedCareer}
          onComplete={() => setView('graph')}
        />
      ) : (
        <>
          {/* Main Graph Area */}
          <div className="graph-area">
            {/* Top Header Overlay */}
            <div className="top-overlay glass-panel card" style={{ padding: '12px 24px', borderRadius: '16px' }}>
              <div className="logo-section" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="logo-icon">
                  <Network size={20} color="white" />
                </div>
                <div>
                  <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'Outfit' }}>Universal Skill-Swap</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: 0 }}>GNN-Powered Transition Map</p>
                </div>
              </div>
            </div>

            {/* Action Button Overlay */}
            <div style={{ position: 'absolute', bottom: '32px', left: '32px', zIndex: 10 }}>
              <button className="btn btn-primary glass-panel" onClick={() => setIsModalOpen(true)}>
                + Propose New Connection
              </button>
            </div>

            <GraphView 
              data={subGraphData}
              selectedUserSkills={selectedUserSkills}
              hoveredNode={hoveredNode}
              setHoveredNode={setHoveredNode}
              selectedCareer={selectedCareer}
              setSelectedCareer={setSelectedCareer}
            />
          </div>

          {/* Right Sidebar Area */}
          <Sidebar 
            data={data}
            selectedUserSkills={selectedUserSkills}
            selectedCareer={selectedCareer}
            onToggleSkill={handleToggleSkill}
            onBack={() => setView('onboarding')}
          />
        </>
      )}

      {/* Innovation Modal */}
      {isModalOpen && (
        <InnovationModal 
          onClose={() => setIsModalOpen(false)}
          data={data}
          onSubmit={handleAddConnection}
        />
      )}
    </div>
  )
}

export default App
