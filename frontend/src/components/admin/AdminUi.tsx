import { useState, useRef } from "react";
import { C, COLLECTIONS, inp } from "./adminConfig";
import type { AdminCredentials } from "../../api/adminCatalogApi";
import { Button, TextField } from "../../design-system";
import type { Product } from "../../types/product";

const Btn = ({ children, onClick, bg, col="#fff", style={} }) => (
  <Button onClick={onClick} style={{ background:bg, color:col, ...style }} variant="custom">
    {children}
  </Button>
);

type LoginProps = {
  onLogin: (credentials: AdminCredentials) => Promise<void>;
};

// ── LOGIN ─────────────────────────────────────
function Login({ onLogin }: LoginProps) {
  const [u, setU] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [shake, setShake] = useState(false); const [loading, setLoading] = useState(false);
  async function go() {
    if (!u.trim() || !pw) {
      setErr("Enter username and password");
      setShake(true);
      setTimeout(()=>setShake(false),500);
      return;
    }
    setLoading(true);
    try {
      await onLogin({ username: u.trim(), password: pw });
    } catch {
      setErr("Invalid credentials");
      setShake(true);
      setTimeout(()=>setShake(false),500);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--ds-font-body)" }}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}.shake{animation:shake .4s ease}input:focus{border-color:${C.terra}!important;box-shadow:0 0 0 2px ${C.terra}22}`}</style>
      <div className={shake?"shake":""} style={{ width:360, background:C.sur, border:`1px solid ${C.brd}`, borderRadius:12, padding:"44px 36px", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--ds-font-heading)", fontStyle:"italic", fontSize:30, color:C.txt, marginBottom:4 }}>B_bags</div>
        <div style={{ fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", color:C.mid, marginBottom:32 }}>Admin Panel</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12, textAlign:"left" }}>
          <TextField label="Username" value={u} onChange={e=>{setU(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="Admin" />
          <TextField label="Password" type="password" value={pw} onChange={e=>{setPw(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="••••••••" />
          {err && <div style={{ fontSize:12, color:C.red, textAlign:"center" }}>{err}</div>}
          <Btn onClick={go} bg={C.terra} style={{ padding:"12px", fontSize:14, marginTop:8, opacity:loading?.7:1 }}>{loading ? "Signing in..." : "Sign in"}</Btn>
        </div>
      </div>
    </div>
  );
}

// ── TAG INPUT ─────────────────────────────────
function TagInput({ tags, onChange }) {
  const [input, setInput] = useState("");
  function add(){ const t=input.trim().toLowerCase(); if(t&&!tags.includes(t)) onChange([...tags,t]); setInput(""); }
  return (
    <div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:6 }}>
        {tags.map(t=><span key={t} style={{ background:C.sur2, border:`1px solid ${C.brd}`, borderRadius:100, padding:"3px 10px", fontSize:11, color:C.txt2, display:"flex", alignItems:"center", gap:5 }}>
          {t}<span onClick={()=>onChange(tags.filter(x=>x!==t))} style={{ cursor:"pointer", color:C.mid, fontSize:13 }}>×</span></span>)}
      </div>
      <div style={{ display:"flex", gap:6 }}>
        <input style={{...inp,flex:1}} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();add();}}} placeholder="Type tag, press Enter" />
        <Btn onClick={add} bg={C.sur2} col={C.txt2} style={{ border:`1px solid ${C.brd}`, padding:"9px 14px" }}>+</Btn>
      </div>
    </div>
  );
}

// ── IMAGE UPLOAD ──────────────────────────────
function ImgUpload({ value, onChange, label }) {
  const ref = useRef<HTMLInputElement>(null);
  function pick(e){ const f=e.target.files[0]; if(!f)return; const r=new FileReader(); r.onload=ev=>onChange(ev.target.result); r.readAsDataURL(f); }
  return (
    <div>
      <label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.1em" }}>{label}</label>
      <div onClick={()=>ref.current?.click()} style={{ position:"relative", width:"100%", aspectRatio:"1", background:C.sur2, border:`1.5px dashed ${value?C.terra:C.brd}`, borderRadius:8, overflow:"hidden", cursor:"pointer" }}>
        {value ? <img src={value} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          : <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100%", gap:8, color:C.mid }}>
              <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x={3} y={3} width={18} height={18} rx={2}/><circle cx={8.5} cy={8.5} r={1.5}/><path d="M21 15l-5-5L5 21"/></svg>
              <span style={{ fontSize:11 }}>Click to upload</span>
            </div>}
        {value && <button onClick={e=>{e.stopPropagation();onChange("");}} style={{ position:"absolute", top:6, right:6, background:"rgba(0,0,0,.75)", color:"#fff", border:"none", borderRadius:4, width:24, height:24, cursor:"pointer", fontSize:14, lineHeight:"24px", padding:0 }}>×</button>}
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display:"none" }} onChange={pick} />
    </div>
  );
}

// ── FIELD ─────────────────────────────────────
function Field({ label, value, onChange, type="text", placeholder="" }) {
  return (
    <TextField label={label} type={type} value={value} onChange={e=>onChange(type==="number"?Number(e.target.value):e.target.value)} placeholder={placeholder} />
  );
}

// ── PRODUCT FORM ──────────────────────────────
function ProductForm({ product, onSave, onCancel, isNew, saving }: { product: Product | null; onSave: (product: Product) => void; onCancel: () => void; isNew: boolean; saving: boolean }) {
  const [p, setP] = useState(product || { id:"", name:"", variant:"", collection:"Everyday", price:0, hours:0, hex:"#C9A882", tags:[], featured:false, desc:"", mat:"", img1:"", img2:"" });
  const S = (k,v) => setP(prev=>({...prev,[k]:v}));
  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:10 }}>
        <div style={{ fontStyle:"italic", fontSize:20, color:C.txt }}>{isNew?"New Product":`Editing: ${p.name} — ${p.variant}`}</div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          {saving && <span style={{ fontSize:12, color:C.gold }}>Saving…</span>}
          <Btn onClick={onCancel} bg={C.sur2} col={C.txt2} style={{ border:`1px solid ${C.brd}` }}>Cancel</Btn>
          <Btn onClick={()=>onSave(p)} bg={C.terra} style={{ minWidth:140 }}>{isNew?"Create & Publish":"Save & Publish"}</Btn>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Field label="Product Name" value={p.name} onChange={v=>S("name",v)} placeholder="Il Circolo" />
          <Field label="Variant / Color" value={p.variant} onChange={v=>S("variant",v)} placeholder="Sand" />
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Collection</label>
            <select style={inp} value={p.collection} onChange={e=>S("collection",e.target.value)}>{COLLECTIONS.map(c=><option key={c}>{c}</option>)}</select></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Field label="Price (EUR)" value={p.price} onChange={v=>S("price",v)} type="number" />
            <Field label="Hours of craft" value={p.hours} onChange={v=>S("hours",v)} type="number" />
          </div>
          <div>
            <label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Swatch Color</label>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <input type="color" value={p.hex} onChange={e=>S("hex",e.target.value)} style={{ width:44, height:44, border:`1px solid ${C.brd}`, borderRadius:6, cursor:"pointer", padding:2, background:"none" }} />
              <input style={{...inp,flex:1}} value={p.hex} onChange={e=>S("hex",e.target.value)} />
              <div style={{ width:36, height:36, borderRadius:"50%", background:p.hex, border:`2px solid ${C.brd}`, flexShrink:0 }} />
            </div>
          </div>
          <Field label="Product ID (URL slug)" value={p.id} onChange={v=>S("id",v.toLowerCase().replace(/\s+/g,"-"))} placeholder="circolo-sand" />
          <label style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
            <div onClick={()=>S("featured",!p.featured)} style={{ width:40, height:22, borderRadius:11, background:p.featured?C.terra:C.brd, transition:"background .2s", position:"relative", flexShrink:0 }}>
              <div style={{ position:"absolute", top:3, left:p.featured?20:3, width:16, height:16, borderRadius:"50%", background:"#fff", transition:"left .2s" }} />
            </div>
            <span style={{ fontSize:13, color:C.txt2 }}>Featured on homepage</span>
          </label>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Description</label>
            <textarea style={{...inp,height:90,resize:"vertical"}} value={p.desc} onChange={e=>S("desc",e.target.value)} /></div>
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Materials</label>
            <textarea style={{...inp,height:70,resize:"vertical"}} value={p.mat} onChange={e=>S("mat",e.target.value)} /></div>
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Tags</label>
            <TagInput tags={p.tags} onChange={v=>S("tags",v)} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <ImgUpload label="Photo 1 — Main" value={p.img1} onChange={v=>S("img1",v)} />
            <ImgUpload label="Photo 2 — Secondary" value={p.img2} onChange={v=>S("img2",v)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Btn, Login, ProductForm };
