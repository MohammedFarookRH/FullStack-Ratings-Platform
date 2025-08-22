import React, { useEffect, useState } from 'react';

export default function StoreOwnerDashboard(){
  const [data,setData]=useState<any>(null);
  const [err,setErr]=useState('');
  async function load(){
    try{
      const token = localStorage.getItem('token')||'';
      const res = await fetch('http://localhost:4000/api/storeowner/ratings',{headers:{Authorization:'Bearer '+token}});
      const json = await res.json();
      if (!res.ok) return setErr(json.message || 'Failed');
      setData(json);
    }catch(err:any){ setErr(err.message||'Err') }
  }
  useEffect(()=>{ load(); },[]);
  return (
    <div className="container">
      <div className="topbar">
        <h2>Store Owner</h2>
        <div><a className="btn" onClick={()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.href = '/'; }}>Logout</a></div>
      </div>
      <div style={{marginTop:12}}>
        <h3>Your Stores</h3>
        {data && data.stores.map((s:any)=> (<div key={s.id} className="card"><div style={{fontWeight:700}}>{s.name}</div><div className="small">Average: {data.averages?.[s.id] ?? '—'}</div></div>))}
      </div>
      <div style={{marginTop:12}}>
        <h3>Recent Ratings</h3>
        {data && data.ratings.map((r:any)=> (<div key={r.id} className="store-card"><div><div style={{fontWeight:700}}>{r.user_name}</div><div className="small">{r.rating} • {new Date(r.created_at).toLocaleString()}</div></div></div>))}
      </div>
      {err && <div className="error">{err}</div>}
    </div>
  )
}
