import React, { useRef, useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { GraphData } from '../data/mockData';

interface GraphViewProps {
  data: GraphData;
  selectedUserSkills: Set<string>;
  hoveredNode: string | null;
  setHoveredNode: (id: string | null) => void;
  selectedCareer: string | null;
  setSelectedCareer: (id: string | null) => void;
}

const GraphView: React.FC<GraphViewProps> = ({ 
  data, 
  selectedUserSkills, 
  hoveredNode, 
  setHoveredNode,
  selectedCareer,
  setSelectedCareer
}) => {
  const fgRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth - 420, // Subtract sidebar width
        height: window.innerHeight
      });
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update d3 physics to prevent text overlap
  useEffect(() => {
    if (fgRef.current) {
      // Significantly increase repulsion
      fgRef.current.d3Force('charge').strength(-400);
      fgRef.current.d3Force('charge').distanceMax(800);
      
      // Increase link distance
      fgRef.current.d3Force('link').distance(() => {
        return 120 + Math.random() * 50; // Randomize slightly for a more organic web
      });
    }
  }, []);

  const connectedNodes = React.useMemo(() => {
    const connected = new Set<string>();
    if (selectedCareer) {
      data.links.forEach((l: any) => {
        const sourceId = typeof l.source === 'object' ? l.source.id : l.source;
        const targetId = typeof l.target === 'object' ? l.target.id : l.target;
        if (targetId === selectedCareer) connected.add(sourceId);
        else if (sourceId === selectedCareer) connected.add(targetId);
      });
    }
    return connected;
  }, [data.links, selectedCareer]);

  const paintNode = React.useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    if (node.x == null || node.y == null) return;
    const isCareer = node.type === 'career';
    const isSelected = selectedCareer === node.id;
    const isHovered = hoveredNode === node.id;
    const isConnected = selectedCareer ? connectedNodes.has(node.id) : false;
    const isOwnedSkill = selectedUserSkills.has(node.id);

    const size = isCareer ? 16 : 10;
    
    // Core visual values
    const primaryColorHex = isCareer ? '#A78BFA' : '#38BDF8';
    const highlightColorHex = isCareer ? '#EC4899' : '#10B981';
    const dimColorHex = '#374151';
    
    let mainColor = primaryColorHex;
    let glowColor = primaryColorHex;

    if (isCareer) {
      if (isSelected) {
        mainColor = highlightColorHex;
        glowColor = highlightColorHex;
      }
    } else {
      if (isOwnedSkill) {
        mainColor = highlightColorHex;
        glowColor = highlightColorHex;
      } else if (selectedCareer && !isConnected) {
        mainColor = dimColorHex;
        glowColor = 'transparent';
      }
    }

    // Convert hex to rgb string for glow wrapper
    const getRgba = (hex: string, alpha: number) => {
      if (hex === 'transparent') return 'transparent';
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const hasGlow = isSelected || isHovered || (isOwnedSkill && (isConnected || !selectedCareer)) || (isCareer && !selectedCareer);

    // Draw multi-layered glow
    if (hasGlow) {
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size + 10);
      gradient.addColorStop(0, getRgba(glowColor, 0.4));
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(node.x, node.y, size + 10, 0, 2 * Math.PI, false);
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    // Draw main circle with rich gradient
    const fillGradient = ctx.createLinearGradient(node.x - size, node.y - size, node.x + size, node.y + size);
    if (mainColor === dimColorHex) {
      fillGradient.addColorStop(0, '#4B5563');
      fillGradient.addColorStop(1, '#1F2937');
    } else {
      fillGradient.addColorStop(0, mainColor);
      fillGradient.addColorStop(1, isCareer ? (isSelected ? '#F43F5E' : '#6366F1') : (isOwnedSkill ? '#059669' : '#0284C7'));
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
    ctx.fillStyle = fillGradient;
    ctx.fill();

    // Draw thick border for glass effect
    ctx.lineWidth = 2;
    ctx.strokeStyle = hasGlow ? '#FFFFFF' : 'rgba(255, 255, 255, 0.2)';
    ctx.stroke();

    // Inner highlight for 3D gem effect
    ctx.beginPath();
    ctx.arc(node.x - size*0.3, node.y - size*0.3, size * 0.3, 0, 2 * Math.PI, false);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fill();

    // Text Label Setup
    const fontSize = isCareer ? Math.max(14 / globalScale, 6) : Math.max(11 / globalScale, 5);
    if (fontSize > 4) {
      ctx.font = `${isSelected || isHovered ? 'bold' : '500'} ${fontSize}px Outfit, sans-serif`;
      
      let textColor = 'rgba(255, 255, 255, 0.95)';
      if (selectedCareer && !isSelected && !isConnected && !isOwnedSkill) {
        textColor = 'rgba(255, 255, 255, 0.3)';
      }
      
      const label = node.name;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      // Draw text background to ensure legibility
      const textWidth = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(11, 14, 20, 0.6)';
      ctx.beginPath();
      ctx.roundRect(node.x - textWidth/2 - 4, node.y + size + 3, textWidth + 8, fontSize + 4, 4);
      ctx.fill();

      // Draw text
      ctx.fillStyle = textColor;
      ctx.fillText(label, node.x, node.y + size + 5);
    }
  }, [selectedCareer, hoveredNode, connectedNodes, selectedUserSkills]);

  return (
    <ForceGraph2D
      ref={fgRef as any}
      width={dimensions.width}
      height={dimensions.height}
      graphData={data}
      nodeCanvasObject={paintNode}
      nodePointerAreaPaint={(node: any, color, ctx) => {
        ctx.fillStyle = color;
        const size = node.type === 'career' ? 16 : 10;
        ctx.beginPath();
        ctx.arc(node.x || 0, node.y || 0, size + 4, 0, 2 * Math.PI, false);
        ctx.fill();
      }}
      linkWidth={link => {
        const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
        return targetId === selectedCareer ? 3 : 1;
      }}
      linkColor={link => {
        const sourceId = typeof link.source === 'object' ? (link.source as any).id : link.source;
        const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
        
        if (targetId === selectedCareer) {
          return selectedUserSkills.has(sourceId) ? 'rgba(52, 211, 153, 0.8)' : 'rgba(167, 139, 250, 0.8)';
        }
        return 'rgba(255, 255, 255, 0.1)';
      }}
      linkDirectionalParticles={link => {
        const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
        return targetId === selectedCareer ? 3 : 1;
      }}
      linkDirectionalParticleSpeed={link => {
        const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
        return targetId === selectedCareer ? 0.008 : 0.003;
      }}
      linkDirectionalParticleWidth={1.5}
      linkDirectionalParticleColor={() => 'rgba(255,255,255,0.7)'}
      onNodeHover={(node: any) => setHoveredNode(node ? node.id : null)}
      onNodeClick={(node: any) => {
        if (node.type === 'career') {
          setSelectedCareer(selectedCareer === node.id ? null : node.id);
        } else {
          if (fgRef.current) {
            fgRef.current.centerAt(node.x, node.y, 1000);
            fgRef.current.zoom(1.5, 1000);
          }
        }
      }}
      d3AlphaDecay={0.02}
      d3VelocityDecay={0.2}
      backgroundColor="transparent"
      cooldownTicks={100}
    />
  );
};

export default GraphView;
