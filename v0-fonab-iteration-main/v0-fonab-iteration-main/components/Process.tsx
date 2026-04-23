'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

const Process = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [nodes, setNodes] = useState([
    { id: 'wn-1', step: 'STEP 01', title: 'Diagnose', desc: 'Map exactly where enquiries leak out of your business.', icon: 'search', class: 'wf-pos-1' },
    { id: 'wn-2', step: 'STEP 02', title: 'Capture', desc: 'Install intelligent 24/7 lead capture and booking funnels.', icon: 'message', class: 'wf-pos-2' },
    { id: 'wn-3', step: 'STEP 03', title: 'Demand', desc: 'Launch automated video pipelines to attract qualified attention.', icon: 'video', class: 'wf-pos-3' },
    { id: 'wn-4', step: 'STEP 04', title: 'Multiply', desc: 'Optimize sequences for maximum customer lifetime value.', icon: 'activity', class: 'wf-pos-4' },
  ]);

  const connections = [
    { from: 'wn-1', to: 'wn-2' },
    { from: 'wn-2', to: 'wn-3' },
    { from: 'wn-3', to: 'wn-4' }
  ];

  const drawConnections = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    
    let pathHtml = '';
    connections.forEach(conn => {
      const n1 = document.getElementById(conn.from);
      const n2 = document.getElementById(conn.to);
      if (n1 && n2) {
        const startX = n1.offsetLeft + n1.offsetWidth;
        const startY = n1.offsetTop + (n1.offsetHeight / 2);
        const endX = n2.offsetLeft;
        const endY = n2.offsetTop + (n2.offsetHeight / 2);

        const cp1X = startX + (endX - startX) * 0.5;
        const cp2X = endX - (endX - startX) * 0.5;

        pathHtml += `<path d="M${startX},${startY} C${cp1X},${startY} ${cp2X},${endY} ${endX},${endY}" stroke="var(--tx2)" strokeWidth="2" fill="none" strokeDasharray="8 6" opacity="0.35" />`;
      }
    });
    svg.innerHTML = pathHtml;
  }, []);

  useEffect(() => {
    drawConnections();
    window.addEventListener('resize', drawConnections);
    return () => window.removeEventListener('resize', drawConnections);
  }, [drawConnections]);

  const [draggingNode, setDraggingNode] = useState<string | null>(null);
  const dragInfo = useRef({ startX: 0, startY: 0, startLeft: 0, startTop: 0 });

  const handleStart = (e: React.MouseEvent | React.TouchEvent, id: string) => {
    const node = document.getElementById(id);
    if (!node) return;
    
    setDraggingNode(id);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    dragInfo.current = {
      startX: clientX,
      startY: clientY,
      startLeft: node.offsetLeft,
      startTop: node.offsetTop
    };
  };

  const handleMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!draggingNode) return;
    const node = document.getElementById(draggingNode);
    if (!node) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
    
    const dx = clientX - dragInfo.current.startX;
    const dy = clientY - dragInfo.current.startY;
    
    node.style.left = `${Math.max(0, dragInfo.current.startLeft + dx)}px`;
    node.style.top = `${Math.max(0, dragInfo.current.startTop + dy)}px`;
    
    drawConnections();
  }, [draggingNode, drawConnections]);

  const handleEnd = useCallback(() => {
    setDraggingNode(null);
  }, []);

  useEffect(() => {
    if (draggingNode) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('touchmove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchend', handleEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [draggingNode, handleMove, handleEnd]);

  return (
    <section id="process">
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }} className="rv">
        <div className="ew" style={{ justifyContent: 'center' }}>The Installation</div>
        <h2>How Infrastructure Is Installed.</h2>
      </div>
      
      <div className="wf-wrapper rv d1">
        <div className="wf-header">
          <div className="wf-h-left">
            <span className="wf-badge-active">Active</span>
            <span className="wf-title-text">Workflow Builder</span>
          </div>
          <button className="wf-add-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Node
          </button>
        </div>

        <div className="wf-canvas">
          <div className="wf-content" ref={containerRef}>
            <svg className="wf-svg" ref={svgRef}></svg>
            
            {nodes.map(node => (
              <div 
                key={node.id} 
                id={node.id} 
                className={`wf-node ${node.class} ${draggingNode === node.id ? 'dragging' : ''}`}
                onMouseDown={(e) => handleStart(e, node.id)}
                onTouchStart={(e) => handleStart(e, node.id)}
              >
                <div className="wf-n-head">
                  <div className="wf-n-icon">
                    {node.icon === 'search' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    )}
                    {node.icon === 'message' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    )}
                    {node.icon === 'video' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
                    )}
                    {node.icon === 'activity' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                    )}
                  </div>
                  <div>
                    <div className="wf-n-badge">{node.step}</div>
                    <div className="wf-n-title">{node.title}</div>
                  </div>
                </div>
                <div className="wf-n-desc">{node.desc}</div>
                <div className="wf-n-foot">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                  Connected
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wf-footer">
          <div className="wf-f-stats">
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--g1)' }}></div> 4 Nodes
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--tx)' }}></div> 3 Connections
            </span>
          </div>
          <div className="wf-f-hint">Drag nodes to reposition</div>
        </div>
      </div>
    </section>
  );
};

export default Process;
