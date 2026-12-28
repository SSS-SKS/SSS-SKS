(()=>{
'use strict';
const id=x=>document.getElementById(x),status=id('status'),stage=id('product'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const {PI,cos,sin,min,max,abs}=Math;
function press(buttons,i){buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))}
function group(selector,act){
 const buttons=[...document.querySelectorAll(selector)];
 const choose=i=>{press(buttons,i);act(i);if(!reduced.matches&&buttons[0].closest('.switch'))stage.animate([{opacity:.55},{opacity:1}],{duration:310})};
 buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
 return choose
}
let pose=0,turn=0,paint=()=>{},pending=false;
function tick(){
 pending=false;
 document.querySelector('.progress').style.transform='scaleX('+min(1,max(0,scrollY/max(1,document.documentElement.scrollHeight-innerHeight)))+')';
 const box=stage.getBoundingClientRect();
 if(box.bottom<0||box.top>innerHeight)return;
 pose=reduced.matches?0:min(1,scrollY/(box.top+scrollY+box.height));
 stage.style.transform='translateY('+pose*21+'px) scale('+(1-.065*pose)+')';
 paint()
}
function update(){if(!pending){pending=true;requestAnimationFrame(tick)}}
window.addEventListener('scroll',update,{passive:true});
reduced.addEventListener('change',update);window.addEventListener('resize',update);
function canvas(){
 const g=stage.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,720,526);return g
}
function path(g,points,color,width=1,fill){
 g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));
 if(fill){g.fillStyle=fill;g.fill()}
 if(color){g.lineWidth=width;g.strokeStyle=color;g.stroke()}
}
if(document.body.classList.contains('vessel')){
 let mode=0,down=null;
 const rows=[...document.querySelectorAll('tr[id^="p"]')];
 const peaks=rows.map(r=>Number(r.cells[6].textContent));
 const pics=['Refinedmesh3d','Refineddispl','Refinedstress','FineStack'];
 const labels=['三角形壳单元数，颜色表示单元质量。','最大总位移，云图单位为 mm。','第一层中面纤维方向正应力，单位 MPa。','厚度显示倍率，颜色表示层内剪应力（MPa）。'];
 const render=window.makeVessel(stage);
 if(!render){
   const img=new Image();img.src='FineStack.png';img.alt='COMSOL 分层剖视，厚度放大六倍';
   stage.replaceWith(img);document.querySelector('.switch').style.display='none';document.querySelector('.artwork figcaption').textContent='COMSOL 层内剪应力（MPa）';
 }
 paint=()=>render?.(mode,.38+.69*sin(turn+pose*.65),.31+.05*pose);
 const choose=group('.switch button',i=>{
   mode=i;
   status.textContent=render?['外半径 32 mm · 直筒纹理表示最外层纤维方向','剖去四分之一壳体 · 实际壁厚 2 mm','内半径不变 · 仅将八层厚度放大 6 倍'][i]:'分层剖视 · 厚度放大 6 倍';
   update()
 });
 choose(0);
 stage.onpointerdown=e=>{if(e.isPrimary){down=[turn,e.clientX];stage.setPointerCapture(e.pointerId)}};
 stage.onpointermove=e=>{if(down&&e.isPrimary){turn=down[0]+(e.clientX-down[1])*5/stage.clientWidth;update()}};
 stage.onpointerup=stage.onlostpointercapture=stage.onpointercancel=()=>{down=null};
 stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();turn=e.key==='Home'?0:turn+(e.key==='ArrowRight' ? .25 : -.25);update()}};
 const tools=[...document.querySelectorAll('#modes button')],layers=[...id('layers').children],bars=[...id('bars').children];
 function image(name,alt){id('full').href=id('fig').src=name+'.png';id('fig').alt=alt;if(!reduced.matches)id('fig').animate([{opacity:.65},{opacity:1}],{duration:230})}
 function select(i){
  press(layers,i);press(bars,i);press(tools,-1);
  rows.forEach((r,k)=>r.classList.toggle('active',k===i));
  id('peak').textContent=peaks[i].toFixed(4);
  id('layer').textContent='第 '+(i+1)+' 层  ·  '+rows[i].cells[1].textContent+'  ·  中面最大指标';
  id('noteV').textContent='各层采用统一的 0–0.35 色标。点击云图查看 COMSOL 原图。';
  image('Ply'+(i+1),'第 '+(i+1)+' 层 Hashin 损伤起始指标')
 }
 bars.forEach((b,i)=>{b.setAttribute('aria-label','第 '+(i+1)+' 层，峰值 '+peaks[i].toFixed(4));b.style.height=(peaks[i]/.35*100)+'%';b.onclick=layers[i].onclick=()=>select(i)});
 tools.forEach((b,i)=>b.onclick=()=>{
  press(tools,i);press(layers,-1);press(bars,-1);
  rows.forEach(r=>r.classList.remove('active'));
  id('layer').textContent=b.textContent;
  id('peak').textContent=['11,772','0.45776 mm','第 1 层','×6'][i];
  image(pics[i],labels[i]);id('noteV').textContent=labels[i]+' 柱图仍显示各层 Hashin 峰值。';
 });
 select(0);
}
if(document.body.classList.contains('mars')){
 const th=window.thermal,ts=th.timeseries,range=id('cursor'),output=id('ageout'),plot=id('timeline');
 let radial=false,k=0;
 const series=()=>radial?th.radial[String(th.radial.ages[k].age)]:ts;
 function display(){
  const m=Number(range.value),d=series(),v=radial?d.T[m]:ts.qsurf[m];
  const where=radial?'半径 '+d.r[m].toFixed(1)+' km':ts.age[m]===0?'现今':Number((ts.age[m]*10).toFixed(2))+' 亿年前';
  output.textContent=v.toFixed(2)+(radial?' K':' mW/m²');id('when').textContent=where;
  range.setAttribute('aria-valuetext',where+'，'+output.textContent);
  const g=plot.getContext('2d'),width=plot.clientWidth,height=plot.clientHeight;
  if(!width||!height)return;
  plot.width=width*2;plot.height=height*2;g.scale(2,2);
  const values=radial?d.T:ts.qsurf,top=radial?2400:60;
  const x=i=>44+(width-62)*i/(values.length-1),y=v=>14+(height-33)*(1-v/top);
  g.font='13px Arial';g.fillStyle='#595964';g.textAlign='right';
  for(let i=0;i<=4;i++){let v=top*i/4;path(g,[[44,y(v)],[width-18,y(v)]],'#e1e2e6');g.fillText(String(v),37,y(v)+4)}
  const points=values.map((v,i)=>[x(i),y(v)]);
  path(g,[...points,[width-18,y(0)],[44,y(0)]],null,0,'#fc8f421c');
  path(g,points,'#bf4e17',2.6);path(g,[[x(m),14],[x(m),height-19]],'#893818',1);
  g.fillStyle='#bf4e17';g.beginPath();g.arc(x(m),y(v),6,0,PI*2);g.fill()
 }
 function scale(){
  radial=id('radial').checked;id('epochs').hidden=!radial;
  range.max=radial?100:180;range.value=radial?0:id('epoch').value;
  id('bounds').innerHTML=radial?'<span>地心 · 0 km</span><span>地表 · 3389.5 km</span>':'<span>45 亿年前</span><span>现今</span>';
  const title=radial?'径向温度 / K':'表面热流密度 / mW m⁻²';
  id('chartTitle').textContent=title;plot.setAttribute('aria-label',title);range.setAttribute('aria-label',radial?'采样半径':'距今时间');
  display()
 }
 const chooseEpoch=group('#ages button',i=>{k=i;display()});
 const choose=group('.switch button',i=>{
  const j=i*90;stage.src='section-'+i+'.png';stage.alt=['初始','22.5 亿年前','现今'][i]+'温度剖面';
  status.textContent='表面热流密度　'+ts.qsurf[j].toFixed(2)+' mW/m²';
  id('epoch').value=j;chooseEpoch([0,2,5][i]);if(!radial)range.value=j;display()
 });
 id('radial').onchange=scale;range.oninput=display;
 plot.onpointerdown=e=>{plot.setPointerCapture(e.pointerId);move(e)};
 function move(e){range.value=Math.round(max(0,min(1,(e.clientX-plot.getBoundingClientRect().left-44)/(plot.clientWidth-62)))*range.max);display()}
 plot.onpointermove=e=>{if(plot.hasPointerCapture(e.pointerId))move(e)};
 window.addEventListener('resize',display);choose(0);scale()
}
if(document.body.classList.contains('eis')){
 let index=1;
 paint=()=>{
  const g=canvas(),d=data[index],x=d.times.map(Math.log10),v=d.total[1],peak=max(...v);
  g.translate(342,282);g.rotate(-.15+.08*pose);
  for(let j=0;j<48;j++){
   const u=j/47,dx=(u-.5)*(140+40*pose),dy=(u-.5)*164;
   const points=x.map((t,i)=>[dx+(t+2.5)*66,dy+105-265*v[i]/peak]);
   path(g,points,'hsla('+(254-u*66)+',95%,'+(62+17*u)+'%,.94)',j===47?3:1.45,'rgba(17,42,93,.18)')
  }
 };
 function set(i){
  index=i;status.textContent='归一化复残差 RMS　'+data[i].rms_pct.toFixed(3)+'%';
  for(const b of document.querySelectorAll('[data-rq]'))b.setAttribute('aria-pressed',String(+b.dataset.rq===i));
  update()
 }
 const hero=Array.from(document.querySelectorAll('.switch button'));
 hero.forEach((b,i)=>b.addEventListener('click',()=>set(i)));
 document.querySelectorAll('[data-rq]').forEach(b=>b.onclick=()=>hero[+b.dataset.rq].click());
 set(1)
}
update()
})();