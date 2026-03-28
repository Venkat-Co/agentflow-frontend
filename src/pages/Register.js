import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh',background:'#0f0f1a',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{background:'#1a1a2e',padding:'40px',borderRadius:'16px',width:'360px',border:'1px solid #0f3460'}}>
        <h1 style={{color:'#00d4ff',textAlign:'center',margin:'0 0 8px'}}>⚡ AgentFlow</h1>
        <p style={{color:'#aaa',textAlign:'center',margin:'0 0 24px',fontSize:'14px'}}>Create your account</p>
        {error && <div style={{background:'#ff3d3d22',border:'1px solid #ff3d3d',color:'#ff3d3d',padding:'10px',borderRadius:'6px',marginBottom:'16px',fontSize:'14px'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input style={{width:'100%',padding:'12px',marginBottom:'12px',background:'#0f0f1a',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px',boxSizing:'border-box'}} type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input style={{width:'100%',padding:'12px',marginBottom:'12px',background:'#0f0f1a',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px',boxSizing:'border-box'}} type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input style={{width:'100%',padding:'12px',marginBottom:'12px',background:'#0f0f1a',border:'1px solid #0f3460',borderRadius:'8px',color:'white',fontSize:'14px',boxSizing:'border-box'}} type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          <button style={{width:'100%',padding:'12px',background:'#00d4ff',color:'#0f0f1a',border:'none',borderRadius:'8px',fontWeight:'bold',fontSize:'16px',cursor:'pointer'}} type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
        </form>
        <p style={{color:'#aaa',textAlign:'center',marginTop:'16px',fontSize:'14px'}}>Have an account? <Link to="/login" style={{color:'#00d4ff'}}>Sign in</Link></p>
      </div>
    </div>
  );
}
