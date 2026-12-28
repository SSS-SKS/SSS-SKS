// Parallel projection. Depth is an ordered category, not interpolated oxygen pressure.
window.drawRelaxation=function(canvas,rows,selected,angle=0,compact=false){
 const g=canvas.getContext('2d'),W=720,H=526;
 g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 g.clearRect(0,0,W,H);
 const dx=31+angle*14,dy=43-5*angle,span=585-dx*4;
 const x=(log,k)=>72+dx*(4-k)+span*(log+6.5)/8.05;
 const y=(value,k)=>445-dy*(4-k)-value*32;
 const line=(a,b,c,d,color='#95b6df50',width=1.3)=>{
   g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()
 };
 const label=(t,a,b,align='center',color='#d3e1f4',size=19)=>{
   g.font='500 '+size+'px Arial';g.fillStyle=color;g.textAlign=align;g.fillText(t,a,b)
 };
 const active='#68f4de';
 for(let j=-6;j<=1;j++) {
   line(x(j,0),y(0,0),x(j,4),y(0,4));
   if(!compact)label(String(j).replace('-','−'),x(j,4),y(0,4)+29)
 }
 for(let v=0;v<=7;v+=1){
   const left=x(-6.5,0);
   line(left,y(v,0),x(1.55,0),y(v,0),'#b9d3ff29');
   if(!compact&&v%2===0)label(String(v),left-15,y(v,0)+6,'right')
 }
 line(x(-6.5,0),y(0,0),x(-6.5,0),y(7,0));
 if(!compact){
   label('γ  /  Ω cm²',x(-6.5,0)-8,34,'center','#c6d3ee',21);
   label('log₁₀ (τ / s)',x(-2.5,4),511,'center','#e2eafa',22)
 }
 const shades=['#ac9afb','#a8afff','#87b8ff','#81c9ff','#a9e0ff'];
 rows.forEach(({o2,times,values},k)=>{
   const selectedRow=k===selected, c=selectedRow?active:shades[k];
   const pts=times.map((t,j)=>[x(Math.log10(t),k),y(values[j],k)]);
   line(x(-6.5,k),y(0,k),x(1.55,k),y(0,k),c+'60');
   const ridge=new Path2D();pts.forEach(([a,b])=>ridge.lineTo(a,b));
   const area=new Path2D(ridge);
   area.lineTo(pts.at(-1)[0],y(0,k));area.lineTo(pts[0][0],y(0,k));area.closePath();
   const fill=g.createLinearGradient(0,y(Math.max(...values),k),0,y(0,k));
   fill.addColorStop(0,c+'a0');fill.addColorStop(1,c+'17');
   g.fillStyle=fill;g.fill(area);
   g.lineJoin='round';g.lineWidth=selectedRow?4.6:2.6;g.strokeStyle=c;g.stroke(ridge);
   label(o2+'%',x(1.55,k)+9,y(0,k)+6,'left',c,selectedRow?23:20);
   if(selectedRow){
     const [px,py]=pts[values.indexOf(Math.max(...values))];
     g.fillStyle=active;g.beginPath();g.arc(px,py,5,0,Math.PI*2);g.fill()
   }
 })
};