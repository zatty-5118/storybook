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
  if(parent)parent.appendChild(f); f.resize(w,h); return f; }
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
  const grid=F(s,"grid",1312,100,"HORIZONTAL",24,0); grid.layoutWrap="WRAP"; grid.counterAxisSpacing=24;
  return {s,grid};
}
function card(grid,name,desc,story,tokens){
  const c=F(grid,name+" card",644,100,"VERTICAL",16,28); bindFill(c,"color/surface"); c.cornerRadius=24; shadow(c);
  const head=F(c,"head",588,40,"HORIZONTAL",12,0); head.counterAxisAlignItems="CENTER";
  T(head,name,22,"Extra Bold","color/text-primary",1.2);
  const badge=F(head,"status",86,26,"HORIZONTAL",0,0); badge.primaryAxisAlignItems="CENTER"; badge.counterAxisAlignItems="CENTER";
  bindFill(badge,"color/success-soft"); badge.cornerRadius=999; T(badge,"● Stable",11,"Bold","color/success");
  T(c,desc,14,"Regular","color/text-secondary",1.65);
  const stage=F(c,"stage",588,100,"HORIZONTAL",14,24); bindFill(stage,"color/bg"); stage.cornerRadius=16;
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
const page=await goPage("Components"); clearPage(page);
const ids={};
// ACTIONS
let {grid}=section(page,"Components / Actions","主役の操作。色・角丸・影はテーマが決める。",0);
// Button variants
{
 const {stage}=card(grid,"Button","variant 5種 × size 3種。loading・disabledは実際に効かせる。hrefでリンク描画。",
  "components-actions-button","color/action-primary, radius/control, shadow/card");
 const list=[];
 for(const [v,fill,fg,stroke] of [["primary","color/action-primary","color/on-action-primary",null],
   ["secondary","color/surface-soft","color/text-primary","color/border"],["outline",null,"color/text-primary","color/border-strong"],
   ["ghost",null,"color/text-primary",null],["danger","color/danger","color/on-action-primary",null]]){
   const b=comp("variant="+v,"Button "+v+". Storybook: components-actions-button","HORIZONTAL",8,0,20);
   b.resize(160,44); b.cornerRadius=999; if(fill)bindFill(b,fill); else b.fills=[];
   if(stroke){bindStroke(b,stroke);b.strokeWeight=1;} shadow(b); T(b,v==="primary"?"詳しくはこちら":v,15,"Bold",fg); list.push(b);
 }
 for(const [s,h] of [["sm",36],["md",44],["lg",52]]){
   const b=comp("size="+s,"Button size "+s,"HORIZONTAL",8,0,18); b.resize(120,h); b.cornerRadius=999;
   bindFill(b,"color/action-primary"); shadow(b); T(b,"Button "+s,14,"Bold","color/on-action-primary"); list.push(b);
 }
 const dis=comp("state=disabled","Button disabled","HORIZONTAL",8,0,20); dis.resize(150,44); dis.cornerRadius=999;
 bindFill(dis,"color/action-primary"); dis.opacity=0.5; T(dis,"disabled",15,"Bold","color/on-action-primary"); list.push(dis);
 const set=variants(stage,list); set.name="Button"; ids.Button=set.id;
}
// IconButton
{
 const {stage}=card(grid,"IconButton","アイコンのみの操作。label（読み上げ名）は必須。36/44/52px。",
  "components-actions-iconbutton","radius/control, color/surface-soft");
 const list=[];
 for(const [glyph,label] of [["＋","追加"],["⌕","検索"],["☰","メニュー"],["♥","お気に入り"]]){
   const b=comp("icon="+label,"IconButton "+label,"HORIZONTAL",0,0,0); b.resize(44,44); b.cornerRadius=999;
   bindFill(b,"color/surface-soft"); T(b,glyph,18,"Bold","color/text-primary"); list.push(b);
 }
 const set=variants(stage,list); set.name="IconButton"; ids.IconButton=set.id;
}
// Link
{
 const {stage}=card(grid,"Link","default / subtle / nav。externalは新タブ＋アイコン。",
  "components-actions-link","color/accent");
 const list=[];
 for(const [v,col] of [["default","color/accent"],["subtle","color/text-secondary"],["nav","color/text-primary"]]){
   const b=comp("variant="+v,"Link "+v,"HORIZONTAL",4,4,2); const t=T(b,v+" link",15,v==="nav"?"Bold":"Medium",col);
   t.textDecoration="UNDERLINE"; list.push(b);
 }
 const set=variants(stage,list); set.name="Link"; ids.Link=set.id;
}
// Text
{
 const {stage}=card(grid,"Text","display〜captionのvariant＋as＋tone。見出しは別部品にしない。",
  "components-typography-text","font-size/*, line-height/*");
 stage.layoutMode="VERTICAL"; stage.counterAxisAlignItems="MIN";
 const c=comp("Text","Text variants","VERTICAL",8,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
 T(c,"Display 56",40,"Extra Bold","color/text-primary",1.2);
 T(c,"Heading MD 24",24,"Bold","color/text-primary",1.3);
 T(c,"Body 16 — 本文は行間1.8で読みやすく。",16,"Regular","color/text-primary",1.8);
 T(c,"Body SM 14 / Caption 12",13,"Regular","color/text-secondary",1.6);
 place(stage,c); ids.Text=c.id;
}
// INPUTS
let sec2=section(page,"Components / Inputs","フォーム部品の角丸は全テーマ共通4px。伸縮しても形が崩れない。",1750);
grid=sec2.grid;
function fieldCard(name,desc,story,build){
  const {stage}=card(grid,name,desc,story,"radius/field (4px), color/border-strong, shadow/focus");
  stage.layoutMode="VERTICAL"; stage.counterAxisAlignItems="MIN";
  const c=build(); place(stage,c); ids[name]=c.id;
}
fieldCard("FormField","ラベル・必須・説明・エラーを1組に。idとariaを子へ自動注入。","components-inputs-formfield",()=>{
  const c=comp("FormField","FormField","VERTICAL",8,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  T(c,"メールアドレス *",14,"Bold","color/text-primary");
  const box=F(c,"input",420,44,"HORIZONTAL",0,14); box.counterAxisAlignItems="CENTER"; bindFill(box,"color/surface");
  box.cornerRadius=4; bindStroke(box,"color/border-strong"); box.strokeWeight=1; T(box,"name@example.com",15,"Regular","color/text-secondary");
  T(c,"● 正しい形式で入力してください",12,"Medium","color/danger"); return c;});
fieldCard("Input","36/44/52px、左右アイコン、invalid、disabled。","components-inputs-input",()=>{
  const c=comp("Input","Input states","VERTICAL",12,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  for(const [label,stroke] of [["⌕  検索キーワード","color/border-strong"],["フォーカス中","color/accent"],["エラー","color/danger"]]){
    const box=F(c,label,420,44,"HORIZONTAL",0,14); box.counterAxisAlignItems="CENTER"; bindFill(box,"color/surface");
    box.cornerRadius=4; bindStroke(box,stroke); box.strokeWeight=stroke==="color/border-strong"?1:2;
    T(box,label,15,"Regular","color/text-secondary"); }
  return c;});
fieldCard("Textarea","複数行。角丸4pxなので縦に伸ばしても形が崩れない。","components-inputs-textarea",()=>{
  const c=comp("Textarea","Textarea","VERTICAL",0,14,14); c.counterAxisAlignItems="MIN"; c.resize(460,120);
  bindFill(c,"color/surface"); c.cornerRadius=4; bindStroke(c,"color/border-strong"); c.strokeWeight=1;
  T(c,"感想を入力してください。\n角丸は4pxです。",15,"Regular","color/text-secondary",1.8); return c;});
fieldCard("Select","ネイティブselect。options配列とplaceholder。","components-inputs-select",()=>{
  const c=comp("Select","Select","HORIZONTAL",0,0,14); c.resize(420,44); c.primaryAxisAlignItems="SPACE_BETWEEN";
  bindFill(c,"color/surface"); c.cornerRadius=4; bindStroke(c,"color/border-strong"); c.strokeWeight=1;
  T(c,"カテゴリを選択",15,"Regular","color/text-secondary"); T(c,"⌄",18,"Bold","color/text-secondary"); return c;});
fieldCard("Checkbox","indeterminate対応。角丸4px。","components-inputs-checkbox",()=>{
  const c=comp("Checkbox","Checkbox states","VERTICAL",14,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  for(const [mark,label,on] of [["✓","選択済み",true],["−","一部選択",true],["","未選択",false]]){
    const row=F(c,label,300,28,"HORIZONTAL",12,0); row.counterAxisAlignItems="CENTER";
    const box=F(row,"box",20,20,"HORIZONTAL",0,0); box.primaryAxisAlignItems="CENTER"; box.counterAxisAlignItems="CENTER";
    box.cornerRadius=4; if(on)bindFill(box,"color/action-primary"); else {bindFill(box,"color/surface");bindStroke(box,"color/border-strong");box.strokeWeight=1.5;}
    if(mark)T(box,mark,13,"Bold","color/on-action-primary"); T(row,label,14,"Medium","color/text-primary"); }
  return c;});
fieldCard("Radio","同じnameでグループ化。","components-inputs-radio",()=>{
  const c=comp("Radio","Radio states","VERTICAL",14,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  for(const [label,on] of [["選択肢A",true],["選択肢B",false]]){
    const row=F(c,label,300,28,"HORIZONTAL",12,0); row.counterAxisAlignItems="CENTER";
    const dot=F(row,"dot",20,20,"HORIZONTAL",0,0); dot.primaryAxisAlignItems="CENTER"; dot.counterAxisAlignItems="CENTER";
    dot.cornerRadius=999; bindFill(dot,"color/surface"); bindStroke(dot,on?"color/action-primary":"color/border-strong"); dot.strokeWeight=on?6:1.5;
    T(row,label,14,"Medium","color/text-primary"); }
  return c;});
fieldCard("Switch","role=switch。即時反映用。送信確定はCheckboxと使い分け。","components-inputs-switch",()=>{
  const c=comp("Switch","Switch on/off","VERTICAL",16,8,8); c.counterAxisAlignItems="MIN"; c.fills=[];
  for(const [label,on] of [["通知を受け取る",true],["自動保存",false]]){
    const row=F(c,label,320,32,"HORIZONTAL",14,0); row.counterAxisAlignItems="CENTER";
    const track=F(row,"track",48,28,"HORIZONTAL",0,3); track.cornerRadius=999;
    bindFill(track,on?"color/action-primary":"color/border-strong");
    track.primaryAxisAlignItems=on?"MAX":"MIN"; track.counterAxisAlignItems="CENTER";
    const thumb=R(track,"thumb",22,22,999,"color/surface"); shadow(thumb);
    T(row,label,14,"Medium","color/text-primary"); }
  return c;});
return ids;
