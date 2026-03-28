import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AgentCard from '../components/AgentCard';
import api from '../services/api';

export default function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { fetchAgents(); }, []);

  const fetchAgents = async () => {
    try {
      const res = await api.get('/agents');
      setAgents(res.data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh',background:'#0f0f1a'}}>
      <Navbar />
      <div style={{padding:'32px',maxWidth:'1200px',margin:'0 auto'}}>
        <div style={{display:'flex',alignItems:'center',gap:'16px',marginBottom:'24px'}}>
          <h2 style={{color:'white',margin:0}}>My Agents</h2>
          <span style={{color:'#aaa',fontSize:'14px'}}>{agents.length} agent{agents.length !== 1 ? 's' : ''}</span>
        </div>
        {loading ? <p style={{color:'#aaa'}}>Loading agents...</p>
        : agents.length === 0 ? (
          <div style={{textAlign:'center',padding:'60px'}}>
            <p style={{color:'#aaa',marginBottom:'16px'}}>No agents yet.</p>
            <button onClick={() => navigate('/create')} style={{background:'#00d4ff',color:'#0f0f1a',border:'none',padding:'12px 24px',borderRadius:'8px',fontWeight:'bold',cursor:'pointer',fontSize:'16px'}}>+ Create your first agent</button>
          </div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))',gap:'20px'}}>
            {agents.map(agent => <AgentCard key={agent._id} agent={agent} onDelete={id => setAgents(agents.filter(a => a._id !== id))} />)}
          </div>
        )}
      </div>
    </div>
  );
}
