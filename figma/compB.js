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
const page=await goPage("Components"); const ids={};
let {grid}=section(page,"Components / Display","情報を詰め込まず、主役を大きく。",2668);
function simple(name,desc,story,tokens,build,vertical){
  const {stage}=card(grid,name,desc,story,tokens);
  if(vertical){stage.layoutMode="VERTICAL";stage.counterAxisAlignItems="MIN";}
  const c=build(stage); ids[name]=c.id;
}
simple("Chip","soft / outline / solid、selectedトグル、削除ボタン。","components-display-chip","radius/full, color/action-primary",stage=>{
  const list=[];
  for(const [v,fill,fg,stroke] of [["soft","color/surface-soft","color/text-primary",null],["outline",null,"color/text-primary","color/border-strong"],
    ["solid","color/action-primary","color/on-action-primary",null],["selected","color/action-primary","color/on-action-primary",null]]){
    const b=comp("variant="+v,"Chip "+v,"HORIZONTAL",6,0,14); b.resize(110,36); b.cornerRadius=999;
    if(fill)bindFill(b,fill); else b.fills=[]; if(stroke){bindStroke(b,stroke);b.strokeWeight=1;}
    T(b,v,14,"Medium",fg); list.push(b); }
  const set=variants(stage,list); set.name="Chip"; return set;});
simple("Badge","6トーン × soft / solid。状態のラベル。","components-display-badge","color/*-soft",stage=>{
  const list=[];
  for(const [v,fill,fg] of [["neutral","color/surface-soft","color/text-secondary"],["accent","color/accent-soft","color/accent"],
    ["success","color/success-soft","color/success"],["warning","color/warning-soft","color/warning"],
    ["danger","color/danger-soft","color/danger"],["info","color/info-soft","color/info"]]){
    const b=comp("tone="+v,"Badge "+v,"HORIZONTAL",0,0,10); b.resize(86,26); b.cornerRadius=999; bindFill(b,fill);
    T(b,v,12,"Bold",fg); list.push(b); }
  const set=variants(stage,list); set.name="Badge"; return set;});
simple("Card","surface / soft / outline。hrefで全体リンク＋hover浮上。","components-display-card","radius/card, shadow/card",stage=>{
  const c=comp("Card","Card","VERTICAL",10,24,24); c.counterAxisAlignItems="MIN"; c.resize(420,190);
  bindFill(c,"color/surface"); c.cornerRadius=24; shadow(c);
  T(c,"カードの見出し",20,"Bold","color/text-primary");
  T(c,"主役の内容を大きく置き、枠やラベルは引かせる。",14,"Regular","color/text-secondary",1.7);
  const b=F(c,"btn",150,40,"HORIZONTAL",0,0); b.primaryAxisAlignItems="CENTER"; b.counterAxisAlignItems="CENTER";
  b.cornerRadius=999; bindFill(b,"color/action-primary"); T(b,"詳しくはこちら",14,"Bold","color/on-action-primary");
  place(stage,c); return c;});
simple("Avatar","画像・頭文字フォールバック・状態ドット。","components-display-avatar","color/accent-soft",stage=>{
  const c=comp("Avatar","Avatar sizes","HORIZONTAL",16,8,8); c.fills=[];
  for(const s of [32,44,64,96]){ const a=F(c,"a"+s,s,s,"HORIZONTAL",0,0); a.primaryAxisAlignItems="CENTER"; a.counterAxisAlignItems="CENTER";
    a.cornerRadius=999; bindFill(a,"color/accent-soft"); T(a,"Z",Math.round(s*0.4),"Bold","color/accent"); }
  place(stage,c); return c;});
simple("Divider","区切りの罫線。ラベル付き・縦方向。","components-display-divider","color/border",stage=>{
  const c=comp("Divider","Divider","VERTICAL",16,8,8); c.counterAxisAlignItems="MIN"; c.fills=[]; c.resize(460,90);
  R(c,"line",440,1,0,"color/border-strong");
  const row=F(c,"label",440,24,"HORIZONTAL",14,0); row.counterAxisAlignItems="CENTER";
  R(row,"l",180,1,0,"color/border-strong"); T(row,"または",12,"Bold","color/text-secondary"); R(row,"r",180,1,0,"color/border-strong");
  place(stage,c); return c;},true);
simple("Skeleton","読み込み中の型。シマー、reduced-motion対応。","components-display-skeleton","color/surface-soft",stage=>{
  const c=comp("Skeleton","Skeleton","VERTICAL",12,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  const row=F(c,"row",440,64,"HORIZONTAL",16,0); row.counterAxisAlignItems="CENTER";
  R(row,"circle",56,56,999,"color/surface-soft");
  const col=F(row,"col",340,52,"VERTICAL",10,0); R(col,"l1",300,16,999,"color/surface-soft"); R(col,"l2",210,16,999,"color/surface-soft");
  R(c,"rect",440,90,16,"color/surface-soft"); place(stage,c); return c;},true);
simple("Table","列定義・空状態・縞模様・横スクロール。","components-display-table","radius/card, color/border",stage=>{
  const c=comp("Table","Table","VERTICAL",0,0,0); c.counterAxisAlignItems="MIN"; c.resize(520,190);
  bindFill(c,"color/surface"); c.cornerRadius=16; bindStroke(c,"color/border"); c.strokeWeight=1; c.clipsContent=true;
  const rows=[["部品","状態","件数"],["Button","Stable","9 stories"],["Input","Stable","6 stories"],["Dialog","Stable","5 stories"]];
  rows.forEach((r,i)=>{ const row=F(c,"row"+i,520,46,"HORIZONTAL",0,18); row.counterAxisAlignItems="CENTER";
    if(i===0)bindFill(row,"color/accent-soft"); else if(i%2===0)bindFill(row,"color/surface-soft");
    for(const cell of r){ const t=T(row,cell,14,i===0?"Bold":"Regular",i===0?"color/text-secondary":"color/text-primary"); t.resize(150,20);} });
  place(stage,c); return c;},true);
// FEEDBACK
let sec=section(page,"Components / Feedback","結果と進行を、邪魔にならない形で伝える。",4660); grid=sec.grid;
simple("Alert","info / success / warning / danger。閉じるボタン付き。","components-feedback-alert","color/*-soft",stage=>{
  const list=[];
  for(const [v,fill,fg,msg] of [["info","color/info-soft","color/info","お知らせがあります"],["success","color/success-soft","color/success","保存しました"],
    ["warning","color/warning-soft","color/warning","確認してください"],["danger","color/danger-soft","color/danger","エラーが発生しました"]]){
    const b=comp("tone="+v,"Alert "+v,"HORIZONTAL",12,16,18); b.resize(480,64); b.primaryAxisAlignItems="MIN";
    bindFill(b,fill); b.cornerRadius=16; T(b,"●",14,"Bold",fg); T(b,msg,15,"Bold","color/text-primary"); list.push(b); }
  stage.layoutMode="VERTICAL"; stage.counterAxisAlignItems="MIN";
  const set=variants(stage,list); set.name="Alert"; set.layoutMode="VERTICAL"; return set;},true);
simple("Toast","ToastProvider＋useToast。5秒で自動消去、最大4件。","components-feedback-toast","shadow/raised, radius/card",stage=>{
  const c=comp("Toast","Toast","HORIZONTAL",12,16,18); c.resize(420,76); c.primaryAxisAlignItems="MIN";
  bindFill(c,"color/surface"); c.cornerRadius=16; shadow(c,true);
  T(c,"✓",16,"Bold","color/success");
  const col=F(c,"texts",320,48,"VERTICAL",4,0); T(col,"保存しました",15,"Bold","color/text-primary");
  T(col,"変更は自動で反映されます。",13,"Regular","color/text-secondary"); T(c,"×",16,"Bold","color/text-secondary");
  place(stage,c); return c;});
simple("Progress","確定・不定、4トーン、百分率表示。","components-feedback-progress","color/action-primary",stage=>{
  const c=comp("Progress","Progress","VERTICAL",14,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  for(const [label,pct,fill] of [["アップロード",72,"color/action-primary"],["完了",100,"color/success"]]){
    const head=F(c,"h",440,22,"HORIZONTAL",0,0); head.primaryAxisAlignItems="SPACE_BETWEEN";
    T(head,label,14,"Medium","color/text-primary"); T(head,pct+"%",14,"Medium","color/text-secondary");
    const track=F(c,"track",440,10,"HORIZONTAL",0,0); track.cornerRadius=999; bindFill(track,"color/surface-soft");
    R(track,"bar",440*pct/100,10,999,fill); }
  place(stage,c); return c;},true);
simple("Spinner","読み上げラベル付き。reduced-motionではゆっくり。","components-feedback-spinner","color/accent",stage=>{
  const c=comp("Spinner","Spinner sizes","HORIZONTAL",24,8,8); c.fills=[];
  for(const s of [20,32,48]){ const ring=figma.createEllipse(); ring.name="ring"+s; ring.resize(s,s);
    ring.fills=[]; bindStroke(ring,"color/accent"); ring.strokeWeight=s/10; ring.arcData={startingAngle:0.6,endingAngle:5.6,innerRadius:0.78};
    c.appendChild(ring); }
  place(stage,c); return c;});
return ids;
