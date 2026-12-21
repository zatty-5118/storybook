const fonts=[["Inter","Regular"],["Inter","Medium"],["Inter","Bold"],["Inter","Extra Bold"]];
for(const [f,s] of fonts){ try{ await figma.loadFontAsync({family:f,style:s}); }catch(e){} }
try{ await figma.loadFontAsync({family:"Noto Sans JP",style:"Regular"}); await figma.loadFontAsync({family:"Noto Sans JP",style:"Bold"});}catch(e){}
const hex=h=>{const n=parseInt(h.slice(1),16);return {r:((n>>16)&255)/255,g:((n>>8)&255)/255,b:(n&255)/255};};
// variables
let colorCol=figma.variables.getLocalVariableCollections().find(c=>c.name==="ZDS Color");
if(!colorCol){ colorCol=figma.variables.createVariableCollection("ZDS Color"); }
const lightId=colorCol.modes[0].modeId;
try{colorCol.renameMode(lightId,"Light");}catch(e){}
const darkMode={modeId:lightId}; // starter plan: 1 mode only; dark values documented on Foundations page
const colors={
 "color/bg":["#FAFAFA","#141414"],"color/surface":["#FFFFFF","#1F1F1F"],"color/surface-soft":["#F5F5F5","#2A2A2A"],
 "color/text-primary":["#141414","#FAFAFA"],"color/text-secondary":["#525252","#D4D4D4"],"color/border":["#E5E5E5","#2A2A2A"],
 "color/border-strong":["#D4D4D4","#404040"],"color/action-primary":["#1D4ED8","#60A5FA"],"color/on-action-primary":["#FFFFFF","#141414"],
 "color/accent":["#2563EB","#60A5FA"],"color/accent-soft":["#EFF6FF","#172554"],"color/success":["#14532D","#86EFAC"],
 "color/success-soft":["#F0FDF4","#052E16"],"color/warning":["#78350F","#FCD34D"],"color/warning-soft":["#FFFBEB","#451A03"],
 "color/danger":["#B91C1C","#FCA5A5"],"color/danger-soft":["#FEF2F2","#450A0A"],"color/info":["#1D4ED8","#93C5FD"],"color/info-soft":["#EFF6FF","#172554"]
};
const existing={}; for(const v of figma.variables.getLocalVariables()) existing[v.name]=v;
for(const [name,[l,d]] of Object.entries(colors)){
  let v=existing[name]||figma.variables.createVariable(name,colorCol,"COLOR");
  v.setValueForMode(lightId,{...hex(l),a:1}); v.description="Dark: "+d;
  v.scopes=["ALL_FILLS","STROKE_COLOR"];
  try{v.setVariableCodeSyntax("WEB","var(--zds-"+name.replace("color/","color-")+")");}catch(e){}
}
let sizeCol=figma.variables.getLocalVariableCollections().find(c=>c.name==="ZDS Size");
if(!sizeCol) sizeCol=figma.variables.createVariableCollection("ZDS Size");
const sizeMode=sizeCol.modes[0].modeId;
const sizes={"space/1":4,"space/2":8,"space/3":12,"space/4":16,"space/5":20,"space/6":24,"space/8":32,"space/10":40,"space/12":48,
"radius/field":4,"radius/sm":6,"radius/md":10,"radius/lg":16,"radius/xl":24,"radius/full":999,"size/control-sm":36,"size/control-md":44,"size/control-lg":52};
for(const [name,val] of Object.entries(sizes)){
  let v=existing[name]||figma.variables.createVariable(name,sizeCol,"FLOAT");
  v.setValueForMode(sizeMode,val); v.scopes=["WIDTH_HEIGHT","GAP","CORNER_RADIUS"];
  try{v.setVariableCodeSyntax("WEB","var(--zds-"+name.replace("/","-")+")");}catch(e){}
}
// text styles
const textStyles=[["ZDS/Display",56,"Extra Bold",1.3],["ZDS/Heading XL",40,"Extra Bold",1.3],["ZDS/Heading LG",32,"Bold",1.3],
["ZDS/Heading MD",24,"Bold",1.3],["ZDS/Heading SM",20,"Bold",1.3],["ZDS/Body",16,"Regular",1.8],["ZDS/Body SM",14,"Regular",1.8],
["ZDS/Caption",12,"Medium",1.6],["ZDS/Label",14,"Bold",1.3]];
const haveStyles=new Set(figma.getLocalTextStyles().map(s=>s.name));
for(const [name,size,style,lh] of textStyles){ if(haveStyles.has(name))continue;
  const st=figma.createTextStyle(); st.name=name; st.fontName={family:"Inter",style}; st.fontSize=size;
  st.lineHeight={value:lh*100,unit:"PERCENT"}; }
// effect styles
const haveFx=new Set(figma.getLocalEffectStyles().map(s=>s.name));
const fx=[["ZDS/Shadow Card",[{type:"DROP_SHADOW",color:{r:0.08,g:0.08,b:0.08,a:0.08},offset:{x:0,y:1},radius:3,spread:0,visible:true,blendMode:"NORMAL"}]],
["ZDS/Shadow Raised",[{type:"DROP_SHADOW",color:{r:0.08,g:0.08,b:0.08,a:0.16},offset:{x:0,y:16},radius:40,spread:0,visible:true,blendMode:"NORMAL"},
{type:"DROP_SHADOW",color:{r:0.08,g:0.08,b:0.08,a:0.08},offset:{x:0,y:4},radius:12,spread:0,visible:true,blendMode:"NORMAL"}]]];
for(const [name,effects] of fx){ if(haveFx.has(name))continue; const st=figma.createEffectStyle(); st.name=name; st.effects=effects; }
// pages (starter plan: 3 pages)
const wanted=["Cover & Foundations","Components","Patterns"];
figma.root.children.forEach((p,i)=>{ if(wanted[i]) p.name=wanted[i]; });
while(figma.root.children.length<3){ const p=figma.createPage(); p.name=wanted[figma.root.children.length-1]; }
return {variables:figma.variables.getLocalVariables().length,textStyles:figma.getLocalTextStyles().length,effectStyles:figma.getLocalEffectStyles().length,pages:figma.root.children.map(p=>p.name)};
