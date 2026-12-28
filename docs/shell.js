// Orthographic shell, in mm. The two hemispheres share the cylinder's tangent circles.
window.makeVessel = function (canvas) {
  const gl = canvas.getContext('webgl2', {antialias:true,alpha:true,preserveDrawingBuffer:true});
  if (!gl) return null;
  const program = gl.createProgram();
  function shader(type,src) {
    const s=gl.createShader(type);
    gl.shaderSource(s,'#version 300 es\n'+src);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
    in vec3 pos,normal;
    in float material;
    out vec3 p,n;
    flat out float mat;
    uniform mat3 rot;
    uniform vec2 scale;
    void main(){
      p=pos; n=rot*normal; mat=material;
      vec3 q=rot*pos;
      gl_Position=vec4(q.xy*scale,-q.z/125.,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec3 p,n;
    flat in float mat;
    uniform float radius;
    out vec4 frag;
    void main(){
      vec3 N=normalize(n);
      float diffuse=max(0.,dot(N,normalize(vec3(-.34,.76,.6))));
      float spec=pow(max(0.,dot(N,normalize(vec3(-.18,.48,.86)))),32.);
      vec3 c=vec3(.16,.57,.56);
      if(mat<0.) c=vec3(.11,.27,.31);
      if(mat==0. && abs(p.x)<45.) {
        // Only the outermost ply on the barrel. Angle measured from the axis.
        float phase=(atan(p.y,p.z)-p.x*tan(radians(54.75))/radius)*48.;
        c*=.85+.15*cos(phase);
      }
      c=c*(.46+.60*diffuse)+.21*spec+vec3(.18,.28,.29)*pow(1.-abs(N.z),3.);
      if(mat>=1.) c=mix(vec3(.98,.78,.46),vec3(.47,.84,.84),mod(mat,2.))*(.78+.22*diffuse);
      if(abs(abs(p.x)-45.)<.27 && mat==0.) c=vec3(.78,.96,.94);
      frag=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  ['pos','normal','material'].forEach((key,i)=>{
    const at=gl.getAttribLocation(program,key);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at,i===2?1:3,gl.FLOAT,false,28,12*i);
  });
  const {sin,cos,PI}=Math;
  let count=0,previous=-1;
  function build(mode){
    const verts=[],cut=mode!==0,outer=mode===2?42:32;
    const start=cut?PI*.43:0, end=cut?PI*1.93:2*PI;
    const grid=(m,n,vertex)=>{
      let last;
      for(let i=0;i<=m;i++){
        const row=[];
        for(let j=0;j<=n;j++){
          row.push(vertex(i,j/n));
          if(i&&j) verts.push(...last[j-1],...row[j-1],...row[j],...last[j-1],...row[j],...last[j]);
        }
        last=row;
      }
    };
    // Endpoints of every layer use the same meridian parameters.
    function vertex(i,r,t,mat,sign){
      const a=(i<=40?i-40:i-41)*PI/80;
      const x=(i<=40?-45:45)+r*sin(a), y=cos(a)*sin(t), z=cos(a)*cos(t);
      const normal=mat>0?[0,sign*cos(t),-sign*sin(t)]:[sin(a)*sign,y*sign,z*sign];
      return [x,r*y,r*z,...normal,mat];
    }
    grid(81,160,(i,v)=>vertex(i,outer,start+v*(end-start),0,1));
    if(cut){
      grid(81,160,(i,v)=>vertex(i,30,start+v*(end-start),-1,-1));
      for(const t of [start,end]) for(let k=0;k<8;k++){
        grid(81,1,(i,v)=>vertex(i,30+(k+v)*(outer-30)/8,t,k+1,t===start?-1:1));
      }
    }
    count=verts.length/7;
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    previous=mode;
  }
  const rotation=gl.getUniformLocation(program,'rot'),scale=gl.getUniformLocation(program,'scale');
  gl.enable(gl.DEPTH_TEST);
  return function draw(mode,yaw,roll){
    if(previous!==mode) build(mode);
    const u=sin(yaw),v=cos(yaw),a=sin(roll),b=cos(roll);
    gl.uniform1f(gl.getUniformLocation(program,"radius"),mode===2?42:32);
    gl.uniformMatrix3fv(rotation,false,[v*b,v*a,-u,-a,b,0,u*b,u*a,v]);
    gl.uniform2f(scale,1/93,canvas.width/canvas.height/93);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES,0,count);
  };
};
