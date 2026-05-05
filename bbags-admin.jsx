import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
//  B.bags Admin Panel  |  Login: Admin / Admin123
//  Uses window.storage shared=true → shop reads same key live
// ─────────────────────────────────────────────────────────────

const STORAGE_KEY = "bbags-products";

const INITIAL_PRODUCTS = [
  { id:"circolo-sand",   name:"Il Circolo",  variant:"Sand",           collection:"Everyday", price:245, hours:16, hex:"#C9A882", tags:["new","crossbody","neutral"], featured:true,  desc:"A quiet everyday piece built on the signature swirl flap. Hand-crocheted in sand cotton cord, closed with a brass push-lock and finished with a beaded wood and leather tassel.", mat:"Cotton cord  •  Brass push-lock  •  Cotton twill lining  •  Beaded leather tassel  •  Adjustable jacquard guitar strap", img1:"", img2:"" },
  { id:"circolo-cognac", name:"Il Circolo",  variant:"Cognac",         collection:"Everyday", price:245, hours:16, hex:"#9A5A30", tags:["crossbody","warm","brown"],   featured:true,  desc:"The Circolo in deep autumn cognac with a polished gold chain drape and a beaded butterfly charm.", mat:"Cotton cord  •  Gold-tone push-lock and curb chain  •  Cotton lining  •  Beaded tassel charm  •  Adjustable jacquard strap", img1:"", img2:"" },
  { id:"festa-emerald",  name:"La Festa",    variant:"Emerald",        collection:"Occasion", price:295, hours:22, hex:"#1F4A3A", tags:["occasion","statement","green"],featured:true,  desc:"Emerald rope shaped into generous volumes tied through with flowing red silk ribbons. Inside - a lining the colour of Tuscan sunflowers.", mat:"Heavy emerald cotton rope  •  Red silk satin ribbons  •  Sunflower-yellow lining  •  Gold-tone hardware  •  Rhinestone butterfly charm", img1:"", img2:"" },
  { id:"festa-nero",     name:"La Festa",    variant:"Nero & Fuchsia", collection:"Occasion", price:295, hours:22, hex:"#141212", tags:["occasion","statement","black"],featured:false, desc:"La Festa in deep night with flashes of fuchsia. Scattered black sequins catch candlelight.", mat:"Black rope with scattered sequins  •  Fuchsia silk satin ribbons  •  Gunmetal hardware and curb chain", img1:"", img2:"" },
  { id:"notte",          name:"La Notte",    variant:"Black Sequin",   collection:"Evening",  price:325, hours:20, hex:"#0A0A0A", tags:["evening","black","statement"], featured:true,  desc:"The atelier's purest evening bag. Beneath each sequin a single stitch - placed, not glued.", mat:"Sequin-scattered black cord  •  Gunmetal push-lock  •  Gunmetal curb chain  •  Black satin lining", img1:"", img2:"" },
  { id:"luna-bone",      name:"La Luna",     variant:"Bone",           collection:"Everyday", price:275, hours:18, hex:"#DDD2BC", tags:["new","tote","neutral"],         featured:true,  desc:"A study in cream. Three shades of undyed cotton cord for gentle dimension.", mat:"Raw cotton cord in three tonal shades  •  Ivory lining  •  Gold push-lock  •  Rope handles", img1:"", img2:"" },
  { id:"luna-burgundy",  name:"La Luna",     variant:"Burgundy",       collection:"Everyday", price:265, hours:18, hex:"#6C2A38", tags:["tote","warm","burgundy"],       featured:false, desc:"Luna in the shade of a northern Italian red.", mat:"Burgundy cotton cord  •  Gold push-lock  •  Butterfly charm  •  Rope handles", img1:"", img2:"" },
  { id:"marina-sky",     name:"La Marina",   variant:"Sky Blue",       collection:"Signature",price:285, hours:19, hex:"#7BBCD4", tags:["new","shoulder","blue"],        featured:false, desc:"The Marina silhouette in sky blue with signature swirl flap cut-outs.", mat:"Sky blue cotton rope  •  Silver push-lock  •  Geometric jacquard strap", img1:"", img2:"" },
  { id:"marina-navy",    name:"La Marina",   variant:"Navy & Ivory",   collection:"Signature",price:285, hours:19, hex:"#1B2A4A", tags:["shoulder","blue"],             featured:false, desc:"Navy and ivory in a two-tone rope construction.", mat:"Navy and ivory cotton rope  •  Silver hardware  •  Adjustable strap", img1:"", img2:"" },
  { id:"torre-lurex",    name:"La Torre",    variant:"Lurex Navy",     collection:"Evening",  price:255, hours:17, hex:"#253660", tags:["evening","tote","blue"],        featured:false, desc:"The Torre in lurex-threaded navy cord with honey-wood block handles.", mat:"Navy lurex cord  •  Honey-wood handles  •  Gold hardware", img1:"", img2:"" },
  { id:"eredita-oro",    name:"L'Eredita",   variant:"Oro",            collection:"Evening",  price:345, hours:24, hex:"#C8A84B", tags:["evening","statement","gold"],   featured:true,  desc:"The inheritance piece. Gold lurex cord frame bag with antique brass hardware.", mat:"Gold lurex cord  •  Antique brass frame and handle  •  Triple gold chain  •  Silk lining", img1:"", img2:"" },
];

const COLLECTIONS = ["Everyday","Occasion","Evening","Signature"];
const C = { bg:"#0E0C0A",sur:"#171411",sur2:"#1F1B17",brd:"#2E2822",txt:"#F0EAE0",txt2:"#B8AFA4",mid:"#7A7068",terra:"#C0501F",gold:"#C8A84B",green:"#22c55e",red:"#ef4444",blue:"#3b82f6" };
const inp = { background:C.sur2, border:`1px solid ${C.brd}`, color:C.txt, borderRadius:6, padding:"9px 12px", fontFamily:"inherit", fontSize:13, width:"100%", boxSizing:"border-box", outline:"none" };
const Btn = ({ children, onClick, bg, col="#fff", style={} }) => (
  <button onClick={onClick} style={{ background:bg, color:col, border:"none", borderRadius:6, padding:"9px 18px", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:600, ...style }}>{children}</button>
);

async function saveToStorage(products) {
  try { await window.storage.set(STORAGE_KEY, JSON.stringify(products), true); return true; }
  catch(e) { return false; }
}
async function loadFromStorage() {
  try { const r = await window.storage.get(STORAGE_KEY, true); if(r&&r.value) return JSON.parse(r.value); } catch(e) {}
  return null;
}

// ── LOGIN ─────────────────────────────────────
function Login({ onLogin }) {
  const [u, setU] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState(false); const [shake, setShake] = useState(false);
  function go() { if(u==="Admin"&&pw==="Admin123"){onLogin();}else{setErr(true);setShake(true);setTimeout(()=>setShake(false),500);} }
  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Georgia,serif" }}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}.shake{animation:shake .4s ease}input:focus{border-color:${C.terra}!important;box-shadow:0 0 0 2px ${C.terra}22}`}</style>
      <div className={shake?"shake":""} style={{ width:360, background:C.sur, border:`1px solid ${C.brd}`, borderRadius:12, padding:"44px 36px", textAlign:"center" }}>
        <div style={{ fontFamily:"Georgia,serif", fontStyle:"italic", fontSize:28, color:C.txt, marginBottom:4 }}>B_bags</div>
        <div style={{ fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", color:C.mid, marginBottom:32 }}>Admin Panel</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12, textAlign:"left" }}>
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.12em" }}>Username</label>
            <input style={inp} value={u} onChange={e=>{setU(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="Admin" /></div>
          <div><label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.12em" }}>Password</label>
            <input style={inp} type="password" value={pw} onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="••••••••" /></div>
          {err && <div style={{ fontSize:12, color:C.red, textAlign:"center" }}>Invalid credentials</div>}
          <Btn onClick={go} bg={C.terra} style={{ padding:"12px", fontSize:14, marginTop:8 }}>Sign in</Btn>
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
  const ref = useRef();
  function pick(e){ const f=e.target.files[0]; if(!f)return; const r=new FileReader(); r.onload=ev=>onChange(ev.target.result); r.readAsDataURL(f); }
  return (
    <div>
      <label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.1em" }}>{label}</label>
      <div onClick={()=>ref.current.click()} style={{ position:"relative", width:"100%", aspectRatio:"1", background:C.sur2, border:`1.5px dashed ${value?C.terra:C.brd}`, borderRadius:8, overflow:"hidden", cursor:"pointer" }}>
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
    <div>
      <label style={{ fontSize:11, color:C.mid, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>{label}</label>
      <input style={inp} type={type} value={value} onChange={e=>onChange(type==="number"?Number(e.target.value):e.target.value)} placeholder={placeholder} />
    </div>
  );
}

// ── PRODUCT FORM ──────────────────────────────
function ProductForm({ product, onSave, onCancel, isNew, saving }) {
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

// ── MAIN APP ──────────────────────────────────
export default function App() {
  const [auth, setAuth] = useState(false);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [col, setCol] = useState("All");
  const [toast, setToast] = useState(null);
  const [delId, setDelId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadFromStorage().then(d => { if(d&&Array.isArray(d)) setProducts(d); setReady(true); });
  }, []);

  function toast_(msg, type="ok") { setToast({msg,type}); setTimeout(()=>setToast(null),3000); }

  async function publish(next) {
    setSaving(true);
    const ok = await saveToStorage(next);
    setSaving(false);
    if(ok) toast_("Published — shop updated");
    else toast_("Save failed — check storage", "err");
  }

  async function saveProduct(p) {
    const next = editing==="new" ? [...products,p] : products.map(x=>x.id===p.id?p:x);
    setProducts(next); setEditing(null);
    await publish(next);
  }

  async function del(id) {
    const next = products.filter(x=>x.id!==id);
    setProducts(next); setDelId(null);
    await publish(next);
    toast_("Product deleted","err");
  }

  async function toggleFeat(idx) {
    const next = products.map((p,i)=>i===idx?{...p,featured:!p.featured}:p);
    setProducts(next); await publish(next);
  }

  async function move(idx, dir) {
    const ni = idx+dir; if(ni<0||ni>=products.length) return;
    const arr=[...products]; [arr[idx],arr[ni]]=[arr[ni],arr[idx]];
    setProducts(arr); await publish(arr);
  }

  if(!auth) return <Login onLogin={()=>setAuth(true)} />;
  if(!ready) return <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", color:C.mid }}>Loading…</div>;

  const filtered = products
    .filter(p=>col==="All"||p.collection===col)
    .filter(p=>!search||`${p.name} ${p.variant} ${p.id}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.txt, fontFamily:"Georgia,serif" }}>
      <style>{`
        @keyframes slideIn{from{transform:translateY(-10px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        select,textarea{color-scheme:dark}
        input:focus,select:focus,textarea:focus{border-color:${C.terra}!important;outline:none;box-shadow:0 0 0 2px ${C.terra}22}
        button:active{opacity:.7} ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:${C.brd};border-radius:2px}
      `}</style>

      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:1000, background:toast.type==="err"?"#2a1010":C.sur2, border:`1px solid ${toast.type==="err"?C.red:C.green}`, borderRadius:8, padding:"12px 18px", fontSize:13, color:C.txt, animation:"slideIn .2s ease", boxShadow:"0 8px 32px rgba(0,0,0,.4)", maxWidth:320 }}>
          {toast.msg}
        </div>
      )}

      {delId && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.75)", zIndex:900, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ background:C.sur, border:`1px solid ${C.brd}`, borderRadius:10, padding:"32px 28px", maxWidth:360, textAlign:"center", animation:"fadeIn .2s ease" }}>
            <div style={{ fontSize:16, color:C.txt, marginBottom:8 }}>Delete this product?</div>
            <div style={{ fontSize:13, color:C.mid, marginBottom:24 }}>It will be removed from the shop immediately.</div>
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <Btn onClick={()=>setDelId(null)} bg={C.sur2} col={C.txt2} style={{ border:`1px solid ${C.brd}`, padding:"10px 22px" }}>Cancel</Btn>
              <Btn onClick={()=>del(delId)} bg={C.red} style={{ padding:"10px 22px" }}>Delete</Btn>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <div style={{ background:C.sur, borderBottom:`1px solid ${C.brd}`, padding:"0 24px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <span style={{ fontStyle:"italic", fontSize:20, color:C.txt }}>B_bags</span>
          <span style={{ fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase", color:C.mid }}>Admin</span>
          {saving && <span style={{ fontSize:11, color:C.gold }}>● Saving…</span>}
        </div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <span style={{ fontSize:11, color:C.mid }}>Changes publish instantly</span>
          <Btn onClick={()=>setAuth(false)} bg={C.sur2} col={C.mid} style={{ border:`1px solid ${C.brd}`, fontSize:12, padding:"7px 14px" }}>Sign out</Btn>
        </div>
      </div>

      <div style={{ padding:"24px", maxWidth:1400, margin:"0 auto" }}>

        {/* Stats */}
        {!editing && (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:24 }}>
            {[["Products",products.length,C.terra],["Avg Price",`EUR ${Math.round(products.reduce((s,p)=>s+p.price,0)/Math.max(products.length,1))}`,C.gold],["Featured",products.filter(p=>p.featured).length,C.green],["Collections",[...new Set(products.map(p=>p.collection))].length,C.blue]].map(([l,v,c])=>(
              <div key={l} style={{ background:C.sur, border:`1px solid ${C.brd}`, borderRadius:8, padding:"16px 18px" }}>
                <div style={{ fontSize:24, fontWeight:700, color:c }}>{v}</div>
                <div style={{ fontSize:11, letterSpacing:"0.14em", textTransform:"uppercase", color:C.mid, marginTop:3 }}>{l}</div>
              </div>
            ))}
          </div>
        )}

        {/* Form */}
        {editing && (
          <div style={{ background:C.sur, border:`1px solid ${C.brd}`, borderRadius:10, padding:"28px 24px", marginBottom:24, animation:"fadeIn .2s ease" }}>
            <ProductForm product={editing==="new"?null:editing} onSave={saveProduct} onCancel={()=>setEditing(null)} isNew={editing==="new"} saving={saving} />
          </div>
        )}

        {/* Toolbar */}
        <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:14, flexWrap:"wrap" }}>
          <input style={{...inp,maxWidth:240}} placeholder="Search products…" value={search} onChange={e=>setSearch(e.target.value)} />
          <select style={{...inp,width:"auto"}} value={col} onChange={e=>setCol(e.target.value)}>
            <option>All</option>{COLLECTIONS.map(c=><option key={c}>{c}</option>)}
          </select>
          <div style={{ flex:1 }} />
          <span style={{ fontSize:12, color:C.mid }}>{filtered.length} / {products.length}</span>
          <Btn onClick={()=>setEditing("new")} bg={C.terra} style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:18, lineHeight:1 }}>+</span> Add Product
          </Btn>
        </div>

        {/* Table */}
        <div style={{ background:C.sur, border:`1px solid ${C.brd}`, borderRadius:8, overflow:"hidden" }}>
          <div style={{ display:"grid", gridTemplateColumns:"40px 52px 1fr 90px 60px 60px 64px 64px", gap:10, padding:"8px 14px", background:C.sur2, borderBottom:`1px solid ${C.brd}` }}>
            {["","","Product","Price","Craft","Feat.","",""].map((h,i)=><div key={i} style={{ fontSize:10, letterSpacing:"0.14em", textTransform:"uppercase", color:C.mid }}>{h}</div>)}
          </div>
          {filtered.length===0
            ? <div style={{ padding:"48px", textAlign:"center", color:C.mid }}>No products match.</div>
            : filtered.map((p,fi)=>{
                const ri = products.indexOf(p);
                return (
                  <div key={p.id} style={{ display:"grid", gridTemplateColumns:"40px 52px 1fr 90px 60px 60px 64px 64px", gap:10, alignItems:"center", padding:"10px 14px", background:fi%2===0?C.sur:C.sur2, borderBottom:`1px solid ${C.brd}` }}>
                    <div style={{ display:"flex", flexDirection:"column", gap:2, alignItems:"center" }}>
                      <button onClick={()=>move(ri,-1)} disabled={ri===0} style={{ background:"none", border:"none", cursor:ri===0?"not-allowed":"pointer", color:ri===0?C.brd:C.mid, fontSize:11, padding:0, lineHeight:1.4 }}>▲</button>
                      <button onClick={()=>move(ri,1)} disabled={ri===products.length-1} style={{ background:"none", border:"none", cursor:ri===products.length-1?"not-allowed":"pointer", color:ri===products.length-1?C.brd:C.mid, fontSize:11, padding:0, lineHeight:1.4 }}>▼</button>
                    </div>
                    <div style={{ width:44, height:44, borderRadius:4, overflow:"hidden", border:`1px solid ${C.brd}`, flexShrink:0 }}>
                      {p.img1 ? <img src={p.img1} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                        : <div style={{ width:"100%", height:"100%", background:p.hex, opacity:.8 }} />}
                    </div>
                    <div>
                      <div style={{ color:C.txt, fontWeight:500 }}>{p.name} <span style={{ color:C.mid }}>— {p.variant}</span></div>
                      <div style={{ color:C.mid, fontSize:11, marginTop:2 }}>{p.id} · {p.collection}</div>
                      <div style={{ display:"flex", gap:4, marginTop:4, flexWrap:"wrap" }}>
                        {p.tags.map(t=><span key={t} style={{ fontSize:10, background:C.sur2, border:`1px solid ${C.brd}`, borderRadius:100, padding:"1px 7px", color:C.mid }}>{t}</span>)}
                      </div>
                    </div>
                    <div style={{ color:C.txt, fontWeight:600 }}>EUR {p.price}</div>
                    <div style={{ color:C.mid, fontSize:13 }}>{p.hours}h</div>
                    <div>
                      <div onClick={()=>toggleFeat(ri)} style={{ width:36, height:20, borderRadius:10, background:p.featured?C.terra:C.brd, cursor:"pointer", position:"relative", transition:"background .2s" }}>
                        <div style={{ position:"absolute", top:2, left:p.featured?17:2, width:16, height:16, borderRadius:"50%", background:"#fff", transition:"left .2s" }} />
                      </div>
                    </div>
                    <Btn onClick={()=>setEditing(p)} bg={C.sur2} col={C.txt2} style={{ border:`1px solid ${C.brd}`, padding:"5px 10px", fontSize:12 }}>Edit</Btn>
                    <Btn onClick={()=>setDelId(p.id)} bg="#2a1010" col="#ef9090" style={{ border:"1px solid #3d1515", padding:"5px 10px", fontSize:12 }}>Delete</Btn>
                  </div>
                );
              })
          }
        </div>

        <div style={{ marginTop:20, padding:"14px 18px", background:C.sur, border:`1px solid ${C.brd}`, borderRadius:8, fontSize:12, color:C.mid, lineHeight:1.8 }}>
          <strong style={{ color:C.txt2 }}>Live publishing:</strong> Every change saves to shared storage instantly. The shop reads from the same storage on load — open the shop artifact and refresh to see your changes live. No developer or export needed.
        </div>
      </div>
    </div>
  );
}
