import { useState } from 'react'
import './App.css'

function App() {
  const [form, setForm] = useState({ name: '', phone: '', income: '', marks: '', category: 'OBC' })
  const [result, setResult] = useState([])
  const [sms, setSms] = useState('')
  const [loading, setLoading] = useState(false)

  const check = async () => {
    if(!form.name || !form.phone || !form.income || !form.marks){ alert('Pehle pura form bharo'); return }
    setLoading(true)
    const res = await fetch('https://scholarship-matcher-backend-xb2q.onrender.com/match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, phone: form.phone, income: Number(form.income), marks: Number(form.marks), category: form.category })
    })
    const data = await res.json()
    setResult(data.matched); setSms(data.sms); setLoading(false)
  }

  const input = {display:'block',width:'100%',padding:'12px',margin:'10px 0',borderRadius:'8px',border:'1px solid #ccc',boxSizing:'border-box',fontSize:'16px'}

  return (
    <div style={{fontFamily:'sans-serif',background:'#f0f4f8',minHeight:'100vh',color:'black'}}>
      <div style={{background:'linear-gradient(135deg,#1565c0,#2e7d32)',color:'white',padding:'40px 20px',textAlign:'center'}}>
        <h1 style={{margin:0,fontSize:'36px'}}>🎓 Scholarship Matcher</h1>
        <p>Underprivileged Students ke liye sahi scholarship, SMS alert ke saath</p>
      </div>

      <div style={{maxWidth:'650px',margin:'-20px auto 40px',background:'white',padding:'25px',borderRadius:'15px',boxShadow:'0 4px 20px rgba(0,0,0,0.1)'}}>
        <h2>Apni Jaankari Bharo</h2>
        <input placeholder="Apna Naam" style={input} onChange={e=>setForm({...form,name:e.target.value})} />
        <input placeholder="Mobile Number (SMS ke liye)" style={input} onChange={e=>setForm({...form,phone:e.target.value})} />
        <input placeholder="Parivaar ki Saal ki Income (jaise 150000)" type="number" style={input} onChange={e=>setForm({...form,income:e.target.value})} />
        <input placeholder="Marks % (jaise 72)" type="number" style={input} onChange={e=>setForm({...form,marks:e.target.value})} />
        <select style={input} onChange={e=>setForm({...form,category:e.target.value})}>
          <option>OBC</option><option>SC</option><option>ST</option><option>General</option>
        </select>
        <button onClick={check} style={{background:'#2e7d32',color:'white',padding:'14px',width:'100%',border:'none',borderRadius:'8px',fontSize:'18px',cursor:'pointer'}}>
          {loading ? 'Dhundh raha hai...' : '🔍 Scholarship Dhundho'}
        </button>

        {sms && <div style={{background:'#e8f5e9',color:'black',padding:'15px',margin:'20px 0',borderRadius:'10px',border:'1px solid #2e7d32'}}>📱 <b>SMS Bheja Gaya:</b><br/>{sms}</div>}

        <h2>Tumhare liye {result.length} Scholarship mili:</h2>
        {result.map(s => (
          <div key={s.id} style={{borderLeft:'5px solid #1565c0',background:'#f9f9f9',padding:'15px',margin:'12px 0',borderRadius:'10px'}}>
            <h3 style={{margin:'0 0 5px'}}>{s.name}</h3>
            <p style={{margin:0}}>💰 Amount: <b>₹{s.amount}</b> &nbsp;|&nbsp; 📅 Last Date: <b>{s.last_date}</b></p>
          </div>
        ))}
      </div>
      <p style={{textAlign:'center',color:'#666',paddingBottom:'20px'}}>Made for Students | Python + React + SMS</p>
    </div>
  )
}
export default App