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
const page=await goPage("Cover & Foundations"); clearPage(page);
// Cover
const cover=F(page,"Cover",1440,900,"VERTICAL",28,72);
cover.fills=[{type:"GRADIENT_LINEAR",gradientTransform:[[0.8,0.6,0],[-0.6,0.8,0.2]],
 gradientStops:[{position:0,color:{...hex("#EFF6FF"),a:1}},{position:0.55,color:{...hex("#FFFFFF"),a:1}},{position:1,color:{...hex("#F0FDF4"),a:1}}]}];
cover.x=0;cover.y=0;
const eyebrow=T(cover,"ZATTY  DESIGN  SYSTEM  —  v1.0.0",14,"Bold","color/accent"); eyebrow.letterSpacing={value:18,unit:"PERCENT"};
T(cover,"zatty Design System",72,"Extra Bold","color/text-primary",1.15);
T(cover,"見た目はサイトごとに変わっても、部品の名前・状態・使い方は揃える。\nportfolio / blog 共通の土台を、Figmaとコードで同じ名前で管理する。",20,"Regular","color/text-secondary",1.7);
const stats=F(cover,"Stats",1200,150,"HORIZONTAL",20,0);
for(const [n,l] of [["30","Components"],["12","Patterns"],["8","Foundations"],["37","Variables"]]){
  const c=F(stats,l,280,150,"VERTICAL",6,24); bindFill(c,"color/surface"); c.cornerRadius=24; shadow(c);
  T(c,n,48,"Extra Bold","color/accent",1.1); T(c,l,14,"Bold","color/text-secondary"); }
const princ=F(cover,"Principles",1296,190,"HORIZONTAL",20,0);
for(const [t,d] of [["01 柔らかい土台に、はっきりした主役","面は淡く、主役は強く"],["02 主役を大きく、脇役は気配で","詰め込みでリッチに見せない"],
["03 動きは主役級の場面に","ホバーは触れる場所だけ"],["04 見た目は変わっても、使い方は同じ","テーマで色も形も変えてよい"]]){
  const c=F(princ,t,309,170,"VERTICAL",10,22); bindFill(c,"color/surface"); c.cornerRadius=20; shadow(c);
  T(c,t,16,"Bold","color/text-primary",1.45); T(c,d,14,"Regular","color/text-secondary",1.6); }
T(cover,"Workflow:  Figma Variables  ⇄  tokens.css（--zds-*）  ⇄  React Components  ⇄  Storybook     |     Storybook: zatty-5118.github.io/storybook",14,"Medium","color/text-secondary");
// Foundations specimen
const found=F(page,"Foundations",1440,1500,"VERTICAL",36,72); found.x=0; found.y=980; bindFill(found,"color/bg");
T(found,"Foundations",44,"Extra Bold","color/text-primary",1.2);
T(found,"色は意味の層だけを部品から参照する。文字を載せる面はコントラスト4.5:1以上。ダーク値は変数の説明とtokens.cssに記録（Starterプランのモード上限のため）。",16,"Regular","color/text-secondary",1.7);
const sw=F(found,"Color swatches",1296,420,"HORIZONTAL",16,0); sw.layoutWrap="WRAP"; sw.counterAxisSpacing=16;
for(const name of ["color/bg","color/surface-soft","color/text-primary","color/text-secondary","color/action-primary","color/accent","color/accent-soft","color/success","color/warning","color/danger","color/info","color/border-strong"]){
  const c=F(sw,name,200,120,"VERTICAL",8,14); bindFill(c,"color/surface"); c.cornerRadius=16; shadow(c);
  const chip=R(c,"chip",172,52,10,name); bindStroke(chip,"color/border"); chip.strokeWeight=1;
  T(c,name.replace("color/",""),13,"Bold","color/text-primary"); }
const type=F(found,"Typography",1296,430,"VERTICAL",14,28); bindFill(type,"color/surface"); type.cornerRadius=24; shadow(type);
T(type,"Typography — Noto Sans JP / Zen Kaku Gothic New + Archivo",18,"Bold","color/accent");
for(const [s,t] of [[56,"Display 56"],["40","Heading XL 40"],[32,"Heading LG 32"],[24,"Heading MD 24"],[20,"Heading SM 20"],[16,"Body 16 — 本文は行間1.8"],[14,"Body SM 14"],[12,"Caption 12"]])
  T(type,t+"　あいうえお漢字",Number(s),s>=24?"Extra Bold":"Regular","color/text-primary",1.3);
const misc=F(found,"Spacing Radius Shadow",1296,300,"HORIZONTAL",20,0);
const sp=F(misc,"Spacing",420,300,"VERTICAL",12,24); bindFill(sp,"color/surface"); sp.cornerRadius=24; shadow(sp);
T(sp,"Spacing（4px刻み）",18,"Bold","color/accent");
for(const v of [4,8,12,16,24,32,48,64]){ const row=F(sp,"s"+v,360,24,"HORIZONTAL",12,0); R(row,"bar",v*3,14,4,"color/accent"); T(row,String(v),13,"Medium","color/text-secondary"); }
const rd=F(misc,"Radius",420,300,"VERTICAL",12,24); bindFill(rd,"color/surface"); rd.cornerRadius=24; shadow(rd);
T(rd,"Radius",18,"Bold","color/accent");
const rdRow=F(rd,"row",372,120,"HORIZONTAL",14,0);
for(const [v,l] of [[4,"field 4"],[10,"md 10"],[16,"lg 16"],[24,"xl 24"]]){
  const c=F(rdRow,l,82,110,"VERTICAL",8,0); const b=R(c,"box",72,72,v,"color/accent-soft"); bindStroke(b,"color/accent"); b.strokeWeight=1.5;
  T(c,l,12,"Bold","color/text-secondary"); }
T(rd,"フォーム部品は全テーマ共通4px。伸縮しても形が崩れない。",13,"Regular","color/text-secondary",1.6);
const sh=F(misc,"Shadow Motion",416,300,"VERTICAL",16,24); bindFill(sh,"color/surface"); sh.cornerRadius=24; shadow(sh);
T(sh,"Shadow / Motion",18,"Bold","color/accent");
const shRow=F(sh,"row",368,110,"HORIZONTAL",20,8);
for(const [l,r] of [["Card",false],["Raised",true]]){ const c=F(shRow,l,150,90,"VERTICAL",0,16); bindFill(c,"color/surface"); c.cornerRadius=16; shadow(c,r); T(c,l,14,"Bold","color/text-secondary"); }
T(sh,"150 / 250 / 400 / 600ms\ncubic-bezier(.22, 1, .36, 1)\nprefers-reduced-motionで停止",14,"Regular","color/text-secondary",1.7);
return {cover:cover.id,foundations:found.id};
