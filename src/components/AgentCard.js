import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const statusColors = { idle:'#888', running:'#f0a500', completed:'#00c853', failed:'#ff3d3d' };

export default function AgentCard({ agent, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete ${agent.name}?`)) {
      await api.delete(`/agents/${agent._id}`);
      onDelete(agent._id);
    }
  };

  return (
    <div onClick={() => navigate(`/agent/${agent._id}`)} style={{background:'#16213e',border:'1px solid #0f3460',borderRadius:'12px',padding:'20px',cursor:'pointer'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}}>
        <h3 style={{color:'white',margin:0,fontSize:'18px'}}>{agent.name}</h3>
        <span style={{padding:'4px 10px',borderRadius:'20px',color:'white',fontSize:'12px',fontWeight:'bold',background:statusColors[agent.status]}}>{agent.status}</span>
      </div>
      <p style={{color:'#aaa',fontSize:'14px',margin:'8px 0'}}>{agent.description || 'No description'}</p>
      <div style={{display:'flex',gap:'6px',flexWrap:'wrap',margin:'12px 0'}}>
        {agent.tools.map(t => <span key={t} style={{background:'#0f3460',color:'#00d4ff',padding:'3px 10px',borderRadius:'20px',fontSize:'12px'}}>{t}</span>)}
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'12px'}}>
        <span style={{color:'#666',fontSize:'12px'}}>{new Date(agent.createdAt).toLocaleDateString()}</span>
        <button onClick={handleDelete} style={{background:'transparent',color:'#ff3d3d',border:'1px solid #ff3d3d',padding:'4px 12px',borderRadius:'6px',cursor:'pointer',fontSize:'12px'}}>Delete</button>
      </div>
    </div>
  );
}
