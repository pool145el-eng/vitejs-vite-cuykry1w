import { useState, useEffect, useRef } from "react";

const AVATAR_COLORS = ["#818cf8","#22c55e","#f87171","#facc15","#fb923c","#38bdf8","#e879f9","#34d399"];

const SECTIONS = {
  income:   { label:"รายได้",          icon:"↑", color:"#22c55e" },
  expenses: { label:"รายจ่าย",         icon:"↓", color:"#f87171" },
  savings:  { label:"เป้าหมายการออม", icon:"◎", color:"#facc15" },
  debts:    { label:"หนี้สิน",          icon:"⚠", color:"#fb923c" },
  assets:   { label:"ทรัพย์สิน",       icon:"◆", color:"#818cf8" },
};

const FIELD_MAP = {
  income:   [["name","ชื่อ","text"],["amount","จำนวน (บาท)","number"],["frequency","ความถี่","text"]],
  expenses: [["name","ชื่อ","text"],["amount","จำนวน (บาท)","number"],["category","หมวด","text"]],
  savings:  [["name","ชื่อ","text"],["current","ปัจจุบัน (บาท)","number"],["goal","เป้าหมาย (บาท)","number"]],
  debts:    [["name","ชื่อ","text"],["remaining","ยอดคงเหลือ (บาท)","number"],["monthly","ผ่อน/เดือน (บาท)","number"],["interest","ดอกเบี้ย (%)","number"]],
  assets:   [["name","ชื่อ","text"],["value","มูลค่า (บาท)","number"]],
};

const STR_FIELDS = ["name","frequency","category"];

const makeBlankItem = (section) => {
  const id = Date.now() + Math.random();
  const map = {
    income:   { id, name:"รายได้ใหม่",    amount:0,    frequency:"ต่อเดือน" },
    expenses: { id, name:"รายจ่ายใหม่",   amount:0,    category:"อื่นๆ" },
    savings:  { id, name:"เป้าหมายใหม่",  current:0,   goal:100000 },
    debts:    { id, name:"หนี้ใหม่",       remaining:0, monthly:0, interest:0 },
    assets:   { id, name:"ทรัพย์สินใหม่", value:0 },
  };
  return map[section];
};

const makeDefaultData = (seed=1) => ({
  income: seed===1
    ? [{id:1,name:"เงินเดือน",amount:45000,frequency:"ต่อเดือน"},{id:2,name:"Freelance",amount:8000,frequency:"ต่อเดือน"}]
    : [{id:1,name:"รายได้หลัก",amount:30000,frequency:"ต่อเดือน"}],
  expenses: seed===1
    ? [{id:1,name:"ค่าเช่า",amount:8000,category:"ที่อยู่อาศัย"},{id:2,name:"ค่าอาหาร",amount:6000,category:"อาหาร"},{id:3,name:"ค่าเดินทาง",amount:3000,category:"เดินทาง"},{id:4,name:"Netflix",amount:500,category:"บันเทิง"}]
    : [{id:1,name:"ค่าอาหาร",amount:5000,category:"อาหาร"}],
  savings: seed===1
    ? [{id:1,name:"กองทุนฉุกเฉิน",current:120000,goal:200000},{id:2,name:"เกษียณอายุ",current:350000,goal:5000000}]
    : [{id:1,name:"กองทุนฉุกเฉิน",current:20000,goal:150000}],
  debts: seed===1 ? [{id:1,name:"สินเชื่อรถ",remaining:180000,monthly:6500,interest:3.5}] : [],
  assets: seed===1
    ? [{id:1,name:"บัญชีออมทรัพย์",value:250000},{id:2,name:"กองทุนรวม",value:180000}]
    : [{id:1,name:"บัญชีออมทรัพย์",value:80000}],
});

const INITIAL_USERS = [{ id:"u1", name:"ฉัน", color:AVATAR_COLORS[0], data:makeDefaultData(1) }];

const fmt = (n) => (n||0).toLocaleString("th-TH");

// ── Avatar ──
function Avatar({ name="?", color="#818cf8", size=36 }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background:color+"28", border:`2px solid ${color}`,
      display:"flex", alignItems:"center", justifyContent:"center",
      color, fontWeight:700, fontSize:size*0.38, flexShrink:0,
    }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

// ── Progress Bar ──
function ProgressBar({ value, max, color }) {
  const pct = max>0 ? Math.min(100,(value/max)*100) : 0;
  return (
    <div style={{ background:"#ffffff15", borderRadius:4, height:6, overflow:"hidden" }}>
      <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:4, transition:"width .5s ease" }} />
    </div>
  );
}

// ── Section Edit Modal ──
function SectionModal({ section, data, onClose, onSave }) {
  const [items, setItems] = useState(() => JSON.parse(JSON.stringify(data)));
  const cfg = SECTIONS[section];
  const update = (id,field,val) => setItems(p=>p.map(i=>i.id===id?{...i,[field]:STR_FIELDS.includes(field)?val:Number(val)||0}:i));
  const add    = () => setItems(p=>[...p, makeBlankItem(section)]);
  const remove = (id) => setItems(p=>p.filter(i=>i.id!==id));

  return (
    <div style={{ position:"fixed",inset:0,background:"#000000b0",display:"flex",alignItems:"center",justifyContent:"center",zIndex:120,padding:16 }}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:"#111827",border:`1px solid ${cfg.color}44`,borderRadius:18,width:"100%",maxWidth:540,maxHeight:"88vh",overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:`0 0 50px ${cfg.color}18` }}>
        <div style={{ padding:"18px 22px",borderBottom:"1px solid #ffffff10",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <div style={{ width:36,height:36,borderRadius:10,background:cfg.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,color:cfg.color }}>{cfg.icon}</div>
            <span style={{ color:"#fff",fontWeight:700,fontSize:17 }}>{cfg.label}</span>
          </div>
          <button onClick={onClose} style={{ background:"#ffffff14",border:"none",color:"#9ca3af",width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:15 }}>✕</button>
        </div>
        <div style={{ overflowY:"auto",padding:"14px 22px",flex:1 }}>
          {items.length===0 && <div style={{ color:"#374151",textAlign:"center",padding:"32px 0",fontSize:14 }}>ยังไม่มีรายการ</div>}
          {items.map((item,idx)=>(
            <div key={item.id} style={{ background:"#1f2937",borderRadius:12,padding:14,marginBottom:10,border:"1px solid #ffffff08" }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10 }}>
                <span style={{ color:cfg.color,fontSize:11,fontWeight:600 }}>#{idx+1}</span>
                <button onClick={()=>remove(item.id)} style={{ background:"#f8717115",border:"1px solid #f8717130",color:"#f87171",padding:"2px 9px",borderRadius:6,cursor:"pointer",fontSize:11 }}>ลบ</button>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:9 }}>
                {FIELD_MAP[section].map(([field,label,type])=>(
                  <div key={field} style={{ gridColumn:field==="name"?"1/-1":undefined }}>
                    <label style={{ color:"#6b7280",fontSize:10,display:"block",marginBottom:3 }}>{label}</label>
                    <input type={type} value={item[field]??""} onChange={e=>update(item.id,field,e.target.value)}
                      style={{ width:"100%",background:"#111827",border:"1px solid #374151",borderRadius:7,padding:"7px 10px",color:"#fff",fontSize:13,outline:"none",boxSizing:"border-box" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button onClick={add} style={{ width:"100%",background:"transparent",border:`2px dashed ${cfg.color}40`,color:cfg.color,borderRadius:12,padding:"11px",cursor:"pointer",fontSize:13,marginTop:2 }}>
            + เพิ่มรายการใหม่
          </button>
        </div>
        <div style={{ padding:"14px 22px",borderTop:"1px solid #ffffff10",display:"flex",gap:9 }}>
          <button onClick={onClose} style={{ flex:1,background:"#ffffff10",border:"none",color:"#9ca3af",borderRadius:9,padding:"11px",cursor:"pointer",fontSize:13 }}>ยกเลิก</button>
          <button onClick={()=>onSave(items)} style={{ flex:2,background:cfg.color,border:"none",color:"#000",borderRadius:9,padding:"11px",cursor:"pointer",fontSize:13,fontWeight:700 }}>บันทึก</button>
        </div>
      </div>
    </div>
  );
}

// ── User Manager Modal ──
function UserManagerModal({ users, currentId, onSelect, onClose, onAdd, onDelete, onRename, onChangeColor }) {
  const [addingName, setAddingName] = useState("");
  const [showAdd, setShowAdd]       = useState(false);
  const [renamingId, setRenamingId] = useState(null);
  const [renameVal, setRenameVal]   = useState("");
  const [confirmDel, setConfirmDel] = useState(null);
  const addRef = useRef(null);

  useEffect(()=>{ if(showAdd) setTimeout(()=>addRef.current?.focus(),50); },[showAdd]);

  const handleAdd = () => {
    if(!addingName.trim()) return;
    onAdd(addingName.trim()); setAddingName(""); setShowAdd(false);
  };
  const handleRename = (id) => {
    if(!renameVal.trim()) return;
    onRename(id, renameVal.trim()); setRenamingId(null);
  };

  return (
    <div style={{ position:"fixed",inset:0,background:"#000000b0",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16 }}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:"#111827",border:"1px solid #ffffff18",borderRadius:20,width:"100%",maxWidth:440,overflow:"hidden",boxShadow:"0 0 60px #00000099" }}>
        
        {/* Header */}
        <div style={{ padding:"20px 22px 14px",borderBottom:"1px solid #ffffff0e",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div>
            <div style={{ fontSize:17,fontWeight:700,color:"#fff" }}>👥 จัดการผู้ใช้</div>
            <div style={{ fontSize:11,color:"#6b7280",marginTop:3 }}>เพิ่ม · เปลี่ยนชื่อ · เปลี่ยนสี · ลบโปรไฟล์</div>
          </div>
          <button onClick={onClose} style={{ background:"#ffffff14",border:"none",color:"#9ca3af",width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:15 }}>✕</button>
        </div>

        {/* User List */}
        <div style={{ padding:"12px 22px",maxHeight:360,overflowY:"auto" }}>
          {users.map(u=>(
            <div key={u.id} style={{
              display:"flex",alignItems:"center",gap:10,padding:"10px 12px",
              borderRadius:12,marginBottom:8,
              background:u.id===currentId?u.color+"18":"#1f2937",
              border:u.id===currentId?`1px solid ${u.color}55`:"1px solid #ffffff08",
              transition:"all .15s",
            }}>
              {/* Clickable area → switch user */}
              <div onClick={()=>{ onSelect(u.id); onClose(); }} style={{ flex:1,display:"flex",alignItems:"center",gap:10,cursor:"pointer",minWidth:0 }}>
                <Avatar name={u.name} color={u.color} size={38} />
                <div style={{ flex:1,minWidth:0 }}>
                  {renamingId===u.id ? (
                    <input ref={r=>r?.focus()} value={renameVal} onChange={e=>setRenameVal(e.target.value)}
                      onKeyDown={e=>{ if(e.key==="Enter")handleRename(u.id); if(e.key==="Escape")setRenamingId(null); }}
                      onClick={e=>e.stopPropagation()}
                      style={{ background:"#111827",border:"1px solid #374151",borderRadius:6,padding:"4px 8px",color:"#fff",fontSize:13,outline:"none",width:"100%" }} />
                  ) : (
                    <div style={{ fontWeight:600,color:"#fff",fontSize:14,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{u.name}</div>
                  )}
                  {u.id===currentId && <div style={{ fontSize:10,color:u.color,marginTop:1 }}>● กำลังใช้งาน</div>}
                </div>
              </div>

              {/* Color picker */}
              <div style={{ display:"flex",gap:4,flexShrink:0 }}>
                {AVATAR_COLORS.map(c=>(
                  <div key={c} onClick={e=>{e.stopPropagation();onChangeColor(u.id,c);}}
                    style={{ width:12,height:12,borderRadius:"50%",background:c,cursor:"pointer",opacity:u.color===c?1:0.3,border:u.color===c?"2px solid #fff":"2px solid transparent",transition:"all .15s",flexShrink:0 }} />
                ))}
              </div>

              {/* Actions */}
              <div style={{ display:"flex",gap:5,flexShrink:0 }}>
                {renamingId===u.id ? (
                  <>
                    <button onClick={e=>{e.stopPropagation();handleRename(u.id);}} style={{ background:"#22c55e22",border:"1px solid #22c55e44",color:"#22c55e",padding:"4px 8px",borderRadius:6,cursor:"pointer",fontSize:11 }}>✓</button>
                    <button onClick={e=>{e.stopPropagation();setRenamingId(null);}} style={{ background:"#ffffff0e",border:"none",color:"#6b7280",padding:"4px 7px",borderRadius:6,cursor:"pointer",fontSize:11 }}>✕</button>
                  </>
                ) : (
                  <>
                    <button onClick={e=>{e.stopPropagation();setRenamingId(u.id);setRenameVal(u.name);}}
                      style={{ background:"#ffffff0e",border:"none",color:"#9ca3af",width:28,height:28,borderRadius:7,cursor:"pointer",fontSize:13 }} title="เปลี่ยนชื่อ">✎</button>
                    {users.length>1 && (
                      confirmDel===u.id ? (
                        <div style={{ display:"flex",gap:4 }} onClick={e=>e.stopPropagation()}>
                          <button onClick={()=>{onDelete(u.id);setConfirmDel(null);}}
                            style={{ background:"#f87171",border:"none",color:"#fff",padding:"4px 8px",borderRadius:6,cursor:"pointer",fontSize:11,fontWeight:700 }}>ลบ!</button>
                          <button onClick={()=>setConfirmDel(null)}
                            style={{ background:"#ffffff0e",border:"none",color:"#6b7280",padding:"4px 7px",borderRadius:6,cursor:"pointer",fontSize:11 }}>ยกเลิก</button>
                        </div>
                      ) : (
                        <button onClick={e=>{e.stopPropagation();setConfirmDel(u.id);}}
                          style={{ background:"#f8717114",border:"1px solid #f8717130",color:"#f87171",width:28,height:28,borderRadius:7,cursor:"pointer",fontSize:13 }} title="ลบ">✕</button>
                      )
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add User */}
        <div style={{ padding:"4px 22px 20px" }}>
          {showAdd ? (
            <div style={{ display:"flex",gap:8 }}>
              <input ref={addRef} placeholder="ชื่อผู้ใช้ใหม่..." value={addingName}
                onChange={e=>setAddingName(e.target.value)}
                onKeyDown={e=>{ if(e.key==="Enter")handleAdd(); if(e.key==="Escape")setShowAdd(false); }}
                style={{ flex:1,background:"#1f2937",border:"1px solid #374151",borderRadius:10,padding:"9px 12px",color:"#fff",fontSize:13,outline:"none" }} />
              <button onClick={handleAdd} style={{ background:"#818cf8",border:"none",color:"#fff",borderRadius:10,padding:"9px 15px",cursor:"pointer",fontWeight:700,fontSize:13 }}>เพิ่ม</button>
              <button onClick={()=>setShowAdd(false)} style={{ background:"#ffffff0e",border:"none",color:"#6b7280",borderRadius:10,padding:"9px 11px",cursor:"pointer",fontSize:14 }}>✕</button>
            </div>
          ) : (
            <button onClick={()=>setShowAdd(true)}
              style={{ width:"100%",background:"transparent",border:"2px dashed #ffffff18",color:"#6b7280",borderRadius:12,padding:"11px",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}
              onMouseEnter={e=>e.currentTarget.style.borderColor="#ffffff30"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="#ffffff18"}>
              <span style={{ fontSize:18,lineHeight:1 }}>＋</span> เพิ่มผู้ใช้ใหม่
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main App ──
export default function App() {
  const [users, setUsers]           = useState(INITIAL_USERS);
  const [currentId, setCurrentId]   = useState("u1");
  const [activeSection, setSection] = useState(null);
  const [showMgr, setShowMgr]       = useState(false);

  // Ensure currentId is always valid
  useEffect(()=>{
    if(!users.find(u=>u.id===currentId)) setCurrentId(users[0]?.id);
  },[users]);

  const cu   = users.find(u=>u.id===currentId) || users[0];
  const data = cu?.data;
  if(!cu || !data) return null;

  // ── User CRUD ──
  const addUser = (name) => {
    const id = "u_"+Date.now();
    const color = AVATAR_COLORS[users.length % AVATAR_COLORS.length];
    setUsers(p=>[...p,{id,name,color,data:makeDefaultData(2)}]);
    setCurrentId(id);
  };
  const deleteUser    = (id) => setUsers(p=>{const n=p.filter(u=>u.id!==id);if(currentId===id)setCurrentId(n[0]?.id);return n;});
  const renameUser    = (id,name) => setUsers(p=>p.map(u=>u.id===id?{...u,name}:u));
  const changeColor   = (id,color) => setUsers(p=>p.map(u=>u.id===id?{...u,color}:u));
  const saveSection   = (section,items) => { setUsers(p=>p.map(u=>u.id===cu.id?{...u,data:{...u.data,[section]:items}}:u)); setSection(null); };

  // ── Computed totals ──
  const totalIncome   = data.income.reduce((s,i)=>s+i.amount,0);
  const totalExpenses = data.expenses.reduce((s,i)=>s+i.amount,0);
  const totalDebts    = data.debts.reduce((s,i)=>s+i.remaining,0);
  const totalAssets   = data.assets.reduce((s,i)=>s+i.value,0);
  const totalSavings  = data.savings.reduce((s,i)=>s+i.current,0);
  const netCash       = totalIncome - totalExpenses;
  const netWorth      = totalAssets + totalSavings - totalDebts;
  const ring          = totalIncome>0 ? Math.min(100,(totalExpenses/totalIncome)*100) : 0;
  const C             = 2*Math.PI*40;

  return (
    <div style={{ minHeight:"100vh",background:"#080d18",fontFamily:"Prompt,sans-serif",color:"#fff",padding:"22px 16px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;600;700;900&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#0d1220}::-webkit-scrollbar-thumb{background:#1f2937;border-radius:4px}
        .card{transition:all .2s ease;cursor:pointer}
        .card:hover{transform:translateY(-2px);box-shadow:0 10px 36px #00000055!important}
        .elbl{opacity:0;transition:opacity .15s}.card:hover .elbl{opacity:1}
        .uc{transition:opacity .15s;cursor:pointer}.uc:hover{opacity:.75}
        @keyframes fi{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.fi{animation:fi .4s ease both}
        input:focus{border-color:#818cf8!important;outline:none}
        button:active{transform:scale(.97)}
      `}</style>

      <div style={{ maxWidth:920,margin:"0 auto" }}>

        {/* ══ HEADER ══ */}
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24,flexWrap:"wrap",gap:14 }}>
          <div>
            <div style={{ fontSize:10,color:"#374151",letterSpacing:3,textTransform:"uppercase",marginBottom:5 }}>PERSONAL FINANCE</div>
            <div style={{ fontSize:26,fontWeight:900,background:"linear-gradient(135deg,#fff 0%,#818cf8 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>
              ภาพรวมทางการเงิน
            </div>
          </div>

          {/* ── User Bar ── */}
          <div style={{ display:"flex",alignItems:"center",gap:8,flexWrap:"wrap" }}>
            {/* Other users as pill chips */}
            {users.filter(u=>u.id!==cu.id).map(u=>(
              <div key={u.id} className="uc" onClick={()=>setCurrentId(u.id)}
                style={{ background:"#111827",border:`1px solid ${u.color}30`,borderRadius:24,padding:"5px 12px 5px 7px",display:"flex",alignItems:"center",gap:7 }}>
                <Avatar name={u.name} color={u.color} size={22} />
                <span style={{ color:"#9ca3af",fontSize:12 }}>{u.name}</span>
              </div>
            ))}
            {/* Current user */}
            <div className="uc" onClick={()=>setShowMgr(true)}
              style={{ background:cu.color+"1a",border:`1.5px solid ${cu.color}55`,borderRadius:28,padding:"6px 14px 6px 8px",display:"flex",alignItems:"center",gap:9 }}>
              <Avatar name={cu.name} color={cu.color} size={30} />
              <span style={{ color:"#fff",fontSize:14,fontWeight:700 }}>{cu.name}</span>
              <span style={{ color:cu.color,fontSize:10 }}>▾</span>
            </div>
            {/* Add user button */}
            <button onClick={()=>setShowMgr(true)}
              style={{ background:"#111827",border:"1px solid #ffffff14",borderRadius:"50%",width:38,height:38,color:"#6b7280",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}
              title="จัดการผู้ใช้">＋</button>
          </div>
        </div>

        {/* ══ NET WORTH HERO ══ */}
        <div className="fi" style={{ background:"linear-gradient(135deg,#1a1740 0%,#0d1220 100%)",borderRadius:20,padding:26,marginBottom:14,border:`1px solid ${cu.color}30`,position:"relative",overflow:"hidden" }}>
          <div style={{ position:"absolute",top:-50,right:-50,width:220,height:220,background:cu.color+"08",borderRadius:"50%",pointerEvents:"none" }} />
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:18 }}>
            <div>
              <div style={{ fontSize:11,color:cu.color,letterSpacing:2,marginBottom:7,opacity:.8 }}>NET WORTH — {cu.name}</div>
              <div style={{ fontSize:38,fontWeight:900,color:"#fff",lineHeight:1 }}>฿{fmt(netWorth)}</div>
              <div style={{ color:"#4b5563",fontSize:12,marginTop:7 }}>ทรัพย์สิน + เงินออม − หนี้สิน</div>
            </div>
            <div style={{ display:"flex",gap:22,alignItems:"center" }}>
              <div>
                <div style={{ fontSize:10,color:"#4b5563",marginBottom:3,letterSpacing:1 }}>CASHFLOW/เดือน</div>
                <div style={{ fontSize:22,fontWeight:800,color:netCash>=0?"#22c55e":"#f87171" }}>
                  {netCash>=0?"+":""}฿{fmt(netCash)}
                </div>
              </div>
              <div style={{ width:1,height:50,background:"#ffffff10" }} />
              <div style={{ textAlign:"center" }}>
                <svg width="82" height="82" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="40" fill="none" stroke="#ffffff0d" strokeWidth="8"/>
                  <circle cx="45" cy="45" r="40" fill="none"
                    stroke={ring>80?"#f87171":ring>60?"#facc15":"#22c55e"}
                    strokeWidth="8" strokeDasharray={C} strokeDashoffset={C-(ring/100)*C}
                    strokeLinecap="round" transform="rotate(-90 45 45)"
                    style={{ transition:"stroke-dashoffset .6s ease" }}/>
                  <text x="45" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff" fontFamily="Prompt">{Math.round(ring)}%</text>
                </svg>
                <div style={{ fontSize:9,color:"#4b5563",marginTop:-6,letterSpacing:1 }}>% ใช้จ่าย</div>
              </div>
            </div>
          </div>
        </div>

        {/* ══ SUMMARY ROW ══ */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:14 }}>
          {[
            ["รายได้รวม",   totalIncome,   "#22c55e", "/เดือน"],
            ["รายจ่ายรวม",  totalExpenses, "#f87171", "/เดือน"],
            ["หนี้คงเหลือ", totalDebts,    "#fb923c", "ทั้งหมด"],
          ].map(([label,val,col,sub],i)=>(
            <div key={i} className="fi" style={{ background:"#111827",borderRadius:13,padding:"14px 16px",border:"1px solid #ffffff08",animationDelay:`${i*.06}s` }}>
              <div style={{ fontSize:10,color:"#4b5563",marginBottom:5 }}>{label}</div>
              <div style={{ fontSize:19,fontWeight:800,color:col }}>฿{fmt(val)}</div>
              <div style={{ fontSize:10,color:"#1a2035",marginTop:2 }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* ══ SECTION CARDS ══ */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>

          {/* Income & Expenses */}
          {[
            { key:"income",   icon:"↑",color:"#22c55e",title:"รายได้",   total:totalIncome,   rows:data.income.map(i=>[i.name,fmt(i.amount)]) },
            { key:"expenses", icon:"↓",color:"#f87171",title:"รายจ่าย",  total:totalExpenses, rows:data.expenses.map(i=>[i.name,fmt(i.amount)]) },
          ].map((s,si)=>(
            <div key={s.key} className="card fi" onClick={()=>setSection(s.key)}
              style={{ background:"#111827",borderRadius:16,padding:18,border:`1px solid ${s.color}18`,animationDelay:`${.08+si*.05}s` }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
                <div>
                  <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:3 }}>
                    <span style={{ color:s.color,fontSize:15 }}>{s.icon}</span>
                    <span style={{ fontWeight:700,fontSize:15 }}>{s.title}</span>
                  </div>
                  <div style={{ fontSize:22,fontWeight:900,color:s.color }}>฿{fmt(s.total)}</div>
                </div>
                <span className="elbl" style={{ background:`${s.color}18`,color:s.color,fontSize:10,padding:"3px 9px",borderRadius:20,border:`1px solid ${s.color}33`,whiteSpace:"nowrap" }}>แก้ไข</span>
              </div>
              {s.rows.length===0 && <div style={{ color:"#374151",fontSize:12 }}>ยังไม่มีรายการ</div>}
              {s.rows.slice(0,4).map(([lbl,val],i)=>(
                <div key={i} style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
                  <span style={{ color:"#6b7280",fontSize:12 }}>{lbl}</span>
                  <span style={{ color:"#fff",fontSize:12,fontWeight:600 }}>฿{val}</span>
                </div>
              ))}
              {s.rows.length>4 && <div style={{ color:"#374151",fontSize:11,marginTop:2 }}>+{s.rows.length-4} รายการอื่น</div>}
            </div>
          ))}

          {/* Savings */}
          <div className="card fi" onClick={()=>setSection("savings")}
            style={{ background:"#111827",borderRadius:16,padding:18,border:"1px solid #facc1518",animationDelay:".18s" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
              <div>
                <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:3 }}>
                  <span style={{ color:"#facc15",fontSize:15 }}>◎</span>
                  <span style={{ fontWeight:700,fontSize:15 }}>เป้าหมายการออม</span>
                </div>
                <div style={{ fontSize:22,fontWeight:900,color:"#facc15" }}>฿{fmt(totalSavings)}</div>
              </div>
              <span className="elbl" style={{ background:"#facc1518",color:"#facc15",fontSize:10,padding:"3px 9px",borderRadius:20,border:"1px solid #facc1533" }}>แก้ไข</span>
            </div>
            {data.savings.length===0 && <div style={{ color:"#374151",fontSize:12 }}>ยังไม่มีเป้าหมาย</div>}
            {data.savings.slice(0,3).map(i=>(
              <div key={i.id} style={{ marginBottom:11 }}>
                <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                  <span style={{ color:"#6b7280",fontSize:11 }}>{i.name}</span>
                  <span style={{ color:"#facc15",fontSize:11,fontWeight:600 }}>{i.goal>0?Math.round((i.current/i.goal)*100):0}%</span>
                </div>
                <ProgressBar value={i.current} max={i.goal} color="#facc15" />
                <div style={{ display:"flex",justifyContent:"space-between",marginTop:3 }}>
                  <span style={{ color:"#374151",fontSize:10 }}>฿{fmt(i.current)}</span>
                  <span style={{ color:"#374151",fontSize:10 }}>฿{fmt(i.goal)}</span>
                </div>
              </div>
            ))}
            {data.savings.length>3 && <div style={{ color:"#374151",fontSize:11 }}>+{data.savings.length-3} เป้าหมายอื่น</div>}
          </div>

          {/* Debts */}
          <div className="card fi" onClick={()=>setSection("debts")}
            style={{ background:"#111827",borderRadius:16,padding:18,border:"1px solid #fb923c18",animationDelay:".22s" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
              <div>
                <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:3 }}>
                  <span style={{ color:"#fb923c",fontSize:15 }}>⚠</span>
                  <span style={{ fontWeight:700,fontSize:15 }}>หนี้สิน</span>
                </div>
                <div style={{ fontSize:22,fontWeight:900,color:"#fb923c" }}>฿{fmt(totalDebts)}</div>
              </div>
              <span className="elbl" style={{ background:"#fb923c18",color:"#fb923c",fontSize:10,padding:"3px 9px",borderRadius:20,border:"1px solid #fb923c33" }}>แก้ไข</span>
            </div>
            {data.debts.length===0
              ? <div style={{ color:"#22c55e",fontSize:13,display:"flex",alignItems:"center",gap:6 }}>🎉 ไม่มีหนี้สิน</div>
              : data.debts.map(i=>(
                  <div key={i.id} style={{ marginBottom:11 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                      <span style={{ color:"#6b7280",fontSize:12 }}>{i.name}</span>
                      <span style={{ color:"#fff",fontSize:12,fontWeight:600 }}>฿{fmt(i.remaining)}</span>
                    </div>
                    <div style={{ display:"flex",gap:12 }}>
                      <span style={{ color:"#374151",fontSize:10 }}>ผ่อน ฿{fmt(i.monthly)}/ด.</span>
                      <span style={{ color:"#fb923c",fontSize:10 }}>{i.interest}% ต่อปี</span>
                    </div>
                  </div>
                ))
            }
          </div>

          {/* Assets (full-width) */}
          <div className="card fi" onClick={()=>setSection("assets")}
            style={{ background:"#111827",borderRadius:16,padding:18,border:"1px solid #818cf818",gridColumn:"1/-1",animationDelay:".26s" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
              <div>
                <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:3 }}>
                  <span style={{ color:"#818cf8",fontSize:15 }}>◆</span>
                  <span style={{ fontWeight:700,fontSize:15 }}>ทรัพย์สิน</span>
                </div>
                <div style={{ fontSize:22,fontWeight:900,color:"#818cf8" }}>฿{fmt(totalAssets)}</div>
              </div>
              <span className="elbl" style={{ background:"#818cf818",color:"#818cf8",fontSize:10,padding:"3px 9px",borderRadius:20,border:"1px solid #818cf833" }}>แก้ไข</span>
            </div>
            {data.assets.length===0 && <div style={{ color:"#374151",fontSize:12 }}>ยังไม่มีทรัพย์สิน</div>}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:9 }}>
              {data.assets.map(i=>(
                <div key={i.id} style={{ background:"#1a2035",borderRadius:10,padding:"11px 13px" }}>
                  <div style={{ color:"#6b7280",fontSize:11,marginBottom:3 }}>{i.name}</div>
                  <div style={{ color:"#818cf8",fontWeight:700,fontSize:15 }}>฿{fmt(i.value)}</div>
                  <div style={{ color:"#1f2937",fontSize:10,marginTop:2 }}>{totalAssets>0?Math.round((i.value/totalAssets)*100):0}% ของทรัพย์สิน</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign:"center",marginTop:20,color:"#111827",fontSize:11 }}>ข้อมูลเก็บใน session นี้เท่านั้น</div>
      </div>

      {activeSection && (
        <SectionModal section={activeSection} data={data[activeSection]}
          onClose={()=>setSection(null)} onSave={items=>saveSection(activeSection,items)} />
      )}
      {showMgr && (
        <UserManagerModal users={users} currentId={cu.id}
          onSelect={id=>setCurrentId(id)} onClose={()=>setShowMgr(false)}
          onAdd={addUser} onDelete={deleteUser} onRename={renameUser} onChangeColor={changeColor} />
      )}
    </div>
  );
}
