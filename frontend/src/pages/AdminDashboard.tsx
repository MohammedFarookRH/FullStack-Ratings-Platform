import React, { useEffect, useState } from 'react';

export default function AdminDashboard(){
  const [stats,setStats]=useState({users:0,stores:0,ratings:0} as any);
  const [users,setUsers]=useState<any[]>([]);
  const [q,setQ]=useState('');
  const [err,setErr]=useState('');
  async function loadStats(){
    try{
      const token = localStorage.getItem('token')||'';
      const res = await fetch('http://localhost:4000/api/admin/stats',{headers:{Authorization:'Bearer '+token}});
      const data = await res.json();
      if (!res.ok) return setErr(data.message||'Failed');
      setStats(data);
    }catch(err:any){ setErr(err.message||'Err') }
  }
  async function loadUsers(){
    try{
      const token = localStorage.getItem('token')||'';
      const res = await fetch('http://localhost:4000/api/admin/users?q='+encodeURIComponent(q),{headers:{Authorization:'Bearer '+token}});
      const data = await res.json();
      if (!res.ok) return setErr(data.message||'Failed');
      setUsers(data);
    }catch(err:any){ setErr(err.message||'Err') }
  }
  useEffect(()=>{ loadStats(); loadUsers(); },[]);

  return (
    <div className="container">
      <div className="topbar">
        <h2>Admin Dashboard</h2>
        <div>
          <a className="btn" onClick={()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.href = '/'; }}>Logout</a>
        </div>
      </div>
      <div style={{display:'flex', gap:12}}>
        <div className="card" style={{flex:1}}><h3>Total Users</h3><div style={{fontSize:28,fontWeight:700}}>{stats.users}</div></div>
        <div className="card" style={{flex:1}}><h3>Total Stores</h3><div style={{fontSize:28,fontWeight:700}}>{stats.stores}</div></div>
        <div className="card" style={{flex:1}}><h3>Total Ratings</h3><div style={{fontSize:28,fontWeight:700}}>{stats.ratings}</div></div>
      </div>
      <div style={{marginTop:18}}>
        <h3>Users</h3>
        <input placeholder="Search by name/email/address" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn" onClick={loadUsers} style={{marginLeft:8}}>Search</button>
        <div style={{marginTop:12}}>
          {users.map(u=>(
            <div key={u.id} className="store-card" style={{marginBottom:8}}>
              <div>
                <div style={{fontWeight:700}}>{u.name}</div>
                <div className="small">{u.email} • {u.address}</div>
              </div>
              <div className="small">{u.role}</div>
            </div>
          ))}
        </div>
      </div>
      {err && <div className="error">{err}</div>}
    </div>
  )
}
