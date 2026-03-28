import { useEffect, useRef } from 'react';

export default function LiveLogs({ logs }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div style={{marginTop:'24px'}}>
      <h4 style={{color:'white',marginBottom:'8px'}}>🔴 Live Logs</h4>
      <div style={{background:'#0a0a1a',border:'1px solid #0f3460',borderRadius:'8px',padding:'16px',height:'300px',overflowY:'auto',fontFamily:'monospace'}}>
        {logs.length === 0 && <p style={{color:'#555',fontStyle:'italic'}}>No logs yet. Run the agent to see activity.</p>}
        {logs.map((log, i) => (
          <div key={i} style={{display:'flex',gap:'12px',marginBottom:'6px'}}>
            <span style={{color:'#555',fontSize:'12px',minWidth:'80px'}}>{new Date(log.timestamp || Date.now()).toLocaleTimeString()}</span>
            <span style={{color:'#00d4ff',fontSize:'13px'}}>{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
