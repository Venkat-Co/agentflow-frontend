import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LiveLogs from '../components/LiveLogs';
import api from '../services/api';

export default function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agent, setAgent] = useState(null);
  const [task, setTask] = useState('');
  const [logs, setLogs] = useState([]);
  const [running, setRunning] = useState(false);
  const wsRef = useRef(null);

  useEffect(() => {
    fetchAgent();
    const ws = new WebSocket('ws://localhost:5001');
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.agentId !== id) return;
      if (data.type === 'agent_log') setLogs(prev => [...prev, { message: data.message, timestamp: new Date() }]);
      if (data.type === 'agent_done') { setAgent(prev => ({ ...prev, status: 'completed', result: data.result })); setRunning(false); }
      if (data.type === 'agent_error') { setAgent(prev => ({ ...prev, status: 'failed' })); setRunning(false); }
    };
    return () => ws.close();
  }, [id]);

  const fetchAgent = async () => {
    try {
      const res = await api.get(`/agents/${id}`);
      setAgent(res.data);
      setLogs(res.data.logs || []);
    } catch (err) { navigate('/dashboard'); }
  };

  const handleRun = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    setRunning(true);
    setLogs([]);
    setAgent(prev => ({ ...prev, status: 'running', result: '' }));
    try { await api.post(`/agents/${id}/run`, { task }); }
    catch (err) { setRunning(false); }
  };

  const statusColors = { idle:'#888', running:'#f0a500', completed:'#00c853', failed:'#ff3d3d' };
  if (!agent) return <div style={{color:'white',padding:'32px'}}>Loading...</div>;

  return (
    <div style={{minHeight:'100vh',background:'#0f0f1a'}}>
      <Navbar />
      <div style={{padding:'32px',maxWidth:'800px',margin:'0 auto'}}>
        <button onClick={() => navigate('/dashboard')} style={{background:'transparent',color:'#aaa',border:'none',cursor:'pointer',fontSize:'14px',marginBottom:'16px',padding:0}}>← Back</button>
        <div style={{display:'flex',alignItems:'center',gap:'16px',marginBottom:'8px'}}>
          <h2 style={{color:'white',margin:0}}>{agent.name}</h2>
          <span style={{padding:'4px 12px',borderRadius:'20px',color:'white',fontSize:'12px',fontWeight:'bold',background:statusColors[agent.status]}}>{agent.status}</span>
        </div>
        <p style={{color:'#aaa',fontSize:'14px',marginBottom:'16px'}}>{agent.description}</p>
        <div style={{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'24px'}}>
          {agent.tools.map(t => <span key={t} style={{background:'#0f3460',color:'#00d4ff',padding:'4px 12px',borderRadius:'20px',fontSize:'12px'}}>{t}</span>)}
        </div>
        <form onSubmit={handleRun} style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          <textarea style={{padding:'12px',background:'#1a1a2e',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px',resize:'vertical'}} placeholder="Give your agent a task..." value={task} onChange={e => setTask(e.target.value)} rows={3} />
          <button style={{padding:'14px',background:'#00d4ff',color:'#0f0f1a',border:'none',borderRadius:'8px',fontWeight:'bold',fontSize:'16px',cursor:'pointer',opacity:running?0.6:1}} type="submit" disabled={running}>{running ? '⏳ Agent is thinking...' : '▶ Run Agent'}</button>
        </form>
        <LiveLogs logs={logs} />
        {agent.result && (
          <div style={{marginTop:'24px',background:'#0a1628',border:'1px solid #00c853',borderRadius:'12px',padding:'20px'}}>
            <h4 style={{color:'#00c853',margin:'0 0 12px'}}>✅ Final Answer</h4>
            <p style={{color:'white',lineHeight:'1.6',margin:0}}>{agent.result}</p>
          </div>
        )}
      </div>
    </div>
  );
}
