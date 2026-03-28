import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 24px',background:'#1a1a2e',color:'white'}}>
      <Link to="/dashboard" style={{color:'#00d4ff',fontWeight:'bold',fontSize:'20px',textDecoration:'none'}}>⚡ AgentFlow</Link>
      <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
        {user && <span style={{color:'#ccc',fontSize:'14px'}}>👤 {user.name}</span>}
        <Link to="/create" style={{background:'#00d4ff',color:'#1a1a2e',padding:'8px 16px',borderRadius:'6px',textDecoration:'none',fontWeight:'bold',fontSize:'14px'}}>+ New Agent</Link>
        <button onClick={handleLogout} style={{background:'transparent',color:'#ccc',border:'1px solid #444',padding:'8px 16px',borderRadius:'6px',cursor:'pointer',fontSize:'14px'}}>Logout</button>
      </div>
    </nav>
  );
}
