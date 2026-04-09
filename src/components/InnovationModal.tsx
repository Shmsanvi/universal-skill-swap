import React, { useState } from 'react';
import type { GraphData } from '../data/mockData';
import { X, Lightbulb } from 'lucide-react';

interface InnovationModalProps {
  onClose: () => void;
  data: GraphData;
  onSubmit: (source: string, target: string, value: number) => void;
}

const InnovationModal: React.FC<InnovationModalProps> = ({ onClose, data, onSubmit }) => {
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [weight, setWeight] = useState('5');
  
  const skills = data.nodes.filter(n => n.type === 'skill');
  const careers = data.nodes.filter(n => n.type === 'career');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (source && target && weight) {
      onSubmit(source, target, parseInt(weight, 10));
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: 'rgba(56, 189, 248, 0.1)', borderRadius: '14px', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lightbulb size={24} color="#38BDF8" />
            </div>
            <h2 style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>Share your idea</h2>
          </div>
          <button type="button" className="btn-secondary" style={{ padding: '8px', borderRadius: '50%' }} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '32px', lineHeight: '1.6' }}>
          Help us build the most accurate career map. Propose a new connection between a skill and a career.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
              What skill do you have in mind?
            </label>
            <select 
              className="input-field" 
              value={source} 
              onChange={e => setSource(e.target.value)}
              required
            >
              <option value="" disabled>Select a skill...</option>
              {skills.map(s => (
                <option key={s.id} value={s.id} style={{color: 'black'}}>{s.name}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
              Which career does this help with?
            </label>
            <select 
              className="input-field" 
              value={target} 
              onChange={e => setTarget(e.target.value)}
              required
            >
              <option value="" disabled>Select a career...</option>
              {careers.map(n => (
                <option key={n.id} value={n.id} style={{color: 'black'}}>{n.name}</option>
              ))}
            </select>
          </div>
          
          <div style={{ marginBottom: '40px' }}>
            <label style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
              How important is this skill? (1-10)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '16px' }}>
              <input 
                type="range" 
                min="1" max="10" 
                value={weight} 
                onChange={e => setWeight(e.target.value)}
                style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
              />
              <div style={{ 
                background: 'rgba(99, 102, 241, 0.2)', 
                color: '#A78BFA',
                fontWeight: 'bold', 
                fontSize: '1.4rem', 
                width: 48, 
                height: 48, 
                borderRadius: '16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                {weight}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ paddingLeft: 32, paddingRight: 32 }}>Add to Map</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InnovationModal;
