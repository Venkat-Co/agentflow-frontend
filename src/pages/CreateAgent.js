import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const AVAILABLE_TOOLS = ['web_search', 'calculator', 'get_datetime', 'summarize'];

export default function CreateAgent() {
  const [form, setForm] = useState({ name: '', description: '', tools: [] });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleTool = (tool) => {
    setForm(f => ({ ...f, tools: f.tools.includes(tool) ? f.tools.filter(t => t !== tool) : [...f.tools, tool] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.tools.length === 0) return setError('Select at least one tool');
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/agents', form);
      navigate(`/agent/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create agent');
    }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh',background:'#0f0f1a'}}>
      <Navbar />
      <div style={{padding:'32px',maxWidth:'600px',margin:'0 auto'}}>
        <h2 style={{color:'white',marginBottom:'24px'}}>Create New Agent</h2>
        {error && <div style={{background:'#ff3d3d22',border:'1px solid #ff3d3d',color:'#ff3d3d',padding:'10px',borderRadius:'6px',marginBottom:'16px',fontSize:'14px'}}>{error}</div>}
        <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:'8px'}}>
          <label style={{color:'#aaa',fontSize:'14px'}}>Agent Name</label>
          <input style={{padding:'12px',background:'#1a1a2e',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px'}} type="text" placeholder="e.g. ResearchBot" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <label style={{color:'#aaa',fontSize:'14px',marginTop:'8px'}}>Description</label>
          <textarea style={{padding:'12px',background:'#1a1a2e',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px',height:'100px',resize:'vertical'}} placeholder="What does this agent do?" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <label style={{color:'#aaa',fontSize:'14px',marginTop:'8px'}}>Select Tools</label>
          <div style={{display:'flex',flexDirection:'column',gap:'8px',margin:'8px 0'}}>
            {AVAILABLE_TOOLS.map(tool => (
              <div key={tool} onClick={() => toggleTool(tool)} style={{padding:'12px 16px',background:'#1a1a2e',border:`1px solid ${form.tools.includes(tool) ? '#00d4ff' : '#0f3460'}`,borderRadius:'8px',color:form.tools.includes(tool) ? '#00d4ff' : '#aaa',cursor:'pointer',fontSize:'14px'}}>
                {form.tools.includes(tool) ? '✅' : '⬜'} {tool}
              </div>
            ))}
          </div>
          <button style={{padding:'14px',background:'#00d4ff',color:'#0f0f1a',border:'none',borderRadius:'8px',fontWeight:'bold',fontSize:'16px',cursor:'pointer',marginTop:'16px'}} type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Agent'}</button>
        </form>
      </div>
    </div>
  );
}
