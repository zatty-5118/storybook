for(const s of ["Regular","Medium","Bold","Extra Bold"]){ try{await figma.loadFontAsync({family:"Inter",style:s});}catch(e){} }
const V={}; for(const v of figma.variables.getLocalVariables()) V[v.name]=v;
const hex=h=>{const n=parseInt(h.slice(1),16);return {r:((n>>16)&255)/255,g:((n>>8)&255)/255,b:(n&255)/255};};
const paint=c=>({type:"SOLID",color:typeof c==="string"?hex(c):c});
function bindFill(node,varName){ const v=V[varName]; if(!v){node.fills=[paint("#888888")];return;}
  node.fills=[figma.variables.setBoundVariableForPaint(paint("#000000"),"color",v)]; }
function bindStroke(node,varName){ const v=V[varName]; if(v) node.strokes=[figma.variables.setBoundVariableForPaint(paint("#000000"),"color",v)]; }
function T(parent,text,size=16,style="Regular",colorVar="color/text-primary",lh=1.5){
  const t=figma.createText(); t.fontName={family:"Inter",style}; t.characters=text; t.fontSize=size;
  t.lineHeight={value:lh*100,unit:"PERCENT"}; bindFill(t,colorVar); parent.appendChild(t); return t; }
function F(parent,name,w,h,dir="VERTICAL",gap=16,pad=0){
  const f=figma.createFrame(); f.name=name; f.layoutMode=dir; f.itemSpacing=gap;
  f.paddingTop=f.paddingBottom=f.paddingLeft=f.paddingRight=pad; f.fills=[];
  if(parent)parent.appendChild(f); f.resize(w,h); f.primaryAxisSizingMode="AUTO"; return f; }
function R(parent,name,w,h,radius,fillVar){
  const r=figma.createRectangle(); r.name=name; r.resize(w,h); r.cornerRadius=radius;
  if(fillVar)bindFill(r,fillVar); parent.appendChild(r); return r; }
function shadow(node,raised){ const st=figma.getLocalEffectStyles().find(s=>s.name===(raised?"ZDS/Shadow Raised":"ZDS/Shadow Card"));
  if(st) node.effectStyleId=st.id; }
function clearPage(page){ for(const n of [...page.children]) n.remove(); }
async function goPage(name){ const p=figma.root.children.find(p=>p.name===name); await figma.setCurrentPageAsync(p); return p; }
function section(parent,title,sub,y){
  const s=F(parent,title,1440,100,"VERTICAL",24,64); s.x=0;s.y=y; bindFill(s,"color/bg");
  T(s,title,36,"Extra Bold","color/text-primary",1.2); T(s,sub,15,"Regular","color/text-secondary",1.6);
  const grid=F(s,"grid",1312,100,"HORIZONTAL",24,0); grid.primaryAxisSizingMode="FIXED"; grid.counterAxisSizingMode="AUTO"; grid.layoutWrap="WRAP"; grid.counterAxisSpacing=24;
  return {s,grid};
}
function card(grid,name,desc,story,tokens){
  const c=F(grid,name+" card",644,100,"VERTICAL",16,28); bindFill(c,"color/surface"); c.cornerRadius=24; shadow(c);
  const head=F(c,"head",588,40,"HORIZONTAL",12,0); head.counterAxisAlignItems="CENTER";
  T(head,name,22,"Extra Bold","color/text-primary",1.2);
  const badge=F(head,"status",86,26,"HORIZONTAL",0,0); badge.primaryAxisAlignItems="CENTER"; badge.counterAxisAlignItems="CENTER";
  bindFill(badge,"color/success-soft"); badge.cornerRadius=999; T(badge,"● Stable",11,"Bold","color/success");
  T(c,desc,14,"Regular","color/text-secondary",1.65);
  const stage=F(c,"stage",588,100,"HORIZONTAL",14,24); stage.primaryAxisSizingMode="FIXED"; stage.counterAxisSizingMode="AUTO"; bindFill(stage,"color/bg"); stage.cornerRadius=16;
  stage.layoutWrap="WRAP"; stage.counterAxisSpacing=14; stage.counterAxisAlignItems="CENTER";
  T(c,"Tokens: "+tokens,12,"Medium","color/accent",1.6);
  T(c,"Storybook: "+story,12,"Regular","color/text-secondary",1.6);
  return {c,stage};
}
function comp(name,desc,dir="HORIZONTAL",gap=8,padV=0,padH=0){
  const c=figma.createComponent(); c.name=name; c.description=desc;
  c.layoutMode=dir; c.itemSpacing=gap; c.paddingTop=c.paddingBottom=padV; c.paddingLeft=c.paddingRight=padH;
  c.primaryAxisAlignItems="CENTER"; c.counterAxisAlignItems="CENTER";
  c.primaryAxisSizingMode="AUTO"; c.counterAxisSizingMode="AUTO"; return c;
}
function place(stage,node){ stage.appendChild(node); return node; }
function variants(stage,list){ // list of components already named prop=value
  const set=figma.combineAsVariants(list,stage); set.layoutMode="HORIZONTAL"; set.itemSpacing=14;
  set.layoutWrap="WRAP"; set.counterAxisSpacing=14; set.fills=[]; return set;
}
