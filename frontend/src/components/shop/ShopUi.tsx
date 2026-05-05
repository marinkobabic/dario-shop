import React, { useEffect, useRef, useState } from "react";
import { imageSrc } from "../../lib/imageSrc";

function Swirl(props){
  var s=props.s||20;var color=props.color||"currentColor";var speed=props.speed||30;
  return React.createElement("svg",{width:s,height:s,viewBox:"0 0 40 40",fill:"none",stroke:color,strokeWidth:"1.2",style:{animation:"spin "+speed+"s linear infinite",flexShrink:0}},
    React.createElement("circle",{cx:"20",cy:"20",r:"4"}),
    React.createElement("circle",{cx:"20",cy:"20",r:"9"}),
    React.createElement("circle",{cx:"20",cy:"20",r:"14"}),
    React.createElement("circle",{cx:"20",cy:"20",r:"19"})
  );
}

function Logo(props){
  var h=props.h||28;var C=props.C;
  var fontSize=Math.round(h*0.82);
  return React.createElement("div",{style:{height:h,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}},
    React.createElement("span",{
      className:"pf",
      style:{
        fontStyle:"italic",fontSize:fontSize,fontWeight:400,
        color:C.txt,letterSpacing:"-.01em",lineHeight:1,
        whiteSpace:"nowrap",userSelect:"none"
      }
    },"B_bags")
  );
}

function Kick(props){
  var C=props.C;var light=props.light;var txt=props.txt;
  return React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14}},
    React.createElement("div",{style:{width:22,height:1,background:light?"rgba(237,232,220,.3)":C.terra,flexShrink:0}}),
    React.createElement("span",{style:{fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:light?"rgba(237,232,220,.5)":C.mid,fontWeight:500}},txt)
  );
}

function Btn(props){
  var ch=props.ch;var onClick=props.onClick;var variant=props.variant||"dk";var full=props.full;var C=props.C;
  var hov=useState(false);var h=hov[0],sh=hov[1];
  var bg,color,border;
  if(variant==="dk"){bg=h?C.terra:C.txt;color=C.bg;border="none";}
  else if(variant==="ol"){bg=h?C.txt:"transparent";color=h?C.bg:C.txt;border="1.5px solid "+C.txt;}
  else if(variant==="tr"){bg=h?"#922f0e":C.terra;color="#fff";border="none";}
  else{bg="transparent";color=h?C.terra:C.txt;border="1.5px solid "+C.brd;}
  return React.createElement("button",{onClick:onClick,onMouseEnter:function(){sh(true);},onMouseLeave:function(){sh(false);},
    style:{padding:"13px 24px",fontSize:11.5,letterSpacing:"0.18em",textTransform:"uppercase",fontWeight:500,
      fontFamily:"Montserrat,sans-serif",cursor:"pointer",transition:"all .3s",width:full?"100%":"auto",
      display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,
      background:bg,color:color,border:border}},ch);
}

function FImg(props){
  return React.createElement("img",Object.assign({},props,{style:Object.assign({filter:"contrast(1.05) saturate(1.1) brightness(1.01)"},props.style)}));
}

function Lightbox(props){
  var imgs=props.imgs;var start=props.start;var onClose=props.onClose;
  var si=useState(start);var i=si[0],setI=si[1];
  var n=imgs.length;
  var tx=useRef(null);
  useEffect(function(){
    function h(e){if(e.key==="Escape")onClose();if(e.key==="ArrowLeft")setI(function(x){return Math.max(0,x-1);});if(e.key==="ArrowRight")setI(function(x){return Math.min(n-1,x+1);});}
    window.addEventListener("keydown",h);return function(){window.removeEventListener("keydown",h);};
  },[n,onClose,setI]);
  return React.createElement("div",{onClick:onClose,style:{position:"fixed",inset:0,background:"rgba(0,0,0,.96)",zIndex:300,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}},
    React.createElement("button",{onClick:onClose,style:{position:"absolute",top:16,right:18,background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,.7)",fontSize:30,lineHeight:1,zIndex:1}},"x"),
    React.createElement("div",{style:{position:"absolute",top:22,left:"50%",transform:"translateX(-50%)",color:"rgba(255,255,255,.4)",fontSize:11,letterSpacing:"0.2em"}},(i+1)+" / "+n),
    React.createElement("div",{onClick:function(e){e.stopPropagation();},style:{maxWidth:"90vw",maxHeight:"80vh"},
      onTouchStart:function(e){tx.current=e.touches[0].clientX;},
      onTouchEnd:function(e){if(!tx.current)return;var dx=e.changedTouches[0].clientX-tx.current;if(dx>50)setI(function(x){return Math.max(0,x-1);});if(dx<-50)setI(function(x){return Math.min(n-1,x+1);});tx.current=null;}} as any,
      React.createElement("img",{src:imageSrc(imgs[i]),style:{maxWidth:"90vw",maxHeight:"80vh",objectFit:"contain"},alt:""})
    ),
    i>0&&React.createElement("button",{onClick:function(e){e.stopPropagation();setI(function(x){return x-1;});},style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",background:"rgba(255,255,255,.12)",border:"none",cursor:"pointer",color:"#fff",width:50,height:50,borderRadius:"50%",fontSize:26,display:"flex",alignItems:"center",justifyContent:"center"}} as any,"<"),
    i<n-1&&React.createElement("button",{onClick:function(e){e.stopPropagation();setI(function(x){return x+1;});},style:{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(255,255,255,.12)",border:"none",cursor:"pointer",color:"#fff",width:50,height:50,borderRadius:"50%",fontSize:26,display:"flex",alignItems:"center",justifyContent:"center"}} as any,">"),
    n>1&&React.createElement("div",{style:{position:"absolute",bottom:16,display:"flex",gap:6}},
      imgs.map(function(_,x){return React.createElement("button",{key:x,onClick:function(e){e.stopPropagation();setI(x);},style:{width:x===i?28:8,height:8,borderRadius:4,background:x===i?"#fff":"rgba(255,255,255,.3)",border:"none",cursor:"pointer",padding:0,transition:"all .3s"}});})
    )
  );
}

function ProductCard(props){
  var p=props.p;var onClick=props.onClick;var mob=props.mob;var C=props.C;
  var hov=useState(false);var h=hov[0],sh=hov[1];
  return React.createElement("div",{style:{cursor:"pointer"},onMouseEnter:function(){sh(true);},onMouseLeave:function(){sh(false);},onClick:onClick},
    React.createElement("div",{style:{aspectRatio:"4/5",overflow:"hidden",position:"relative",background:C.sur2}},
      p.imgs&&React.createElement("img",{src:imageSrc(p.imgs[0]),alt:p.n||"",style:{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0,transition:"opacity .8s,transform 2s",opacity:h&&p.imgs[1]?0:1,transform:h?"scale(1.04)":"scale(1)",filter:"contrast(1.05) saturate(1.1)"}}),
      p.imgs[1]&&React.createElement("img",{src:imageSrc(p.imgs[1]),alt:"",style:{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0,transition:"opacity .8s",opacity:h?1:0,filter:"contrast(1.05) saturate(1.1)"}}),
      p.tags.includes("new")&&React.createElement("span",{style:{position:"absolute",top:10,left:10,background:C.sur,color:C.txt,fontSize:9,letterSpacing:"0.2em",textTransform:"uppercase",padding:"4px 8px",fontWeight:500}},"New")
    ),
    React.createElement("div",{style:{padding:"12px 0 0"}},
      React.createElement("div",{style:{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",color:C.mid,marginBottom:3}},p.col),
      React.createElement("div",{className:"pf",style:{fontSize:mob?16:18,color:C.txt}},p.n),
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginTop:5}},
        React.createElement("span",{style:{fontSize:12.5,color:C.mid}},p.v),
        React.createElement("span",{style:{fontSize:13.5,fontWeight:500,color:C.txt}},"EUR "+p.price)
      )
    )
  );
}

export { Btn, FImg, Kick, Lightbox, Logo, ProductCard, Swirl };
