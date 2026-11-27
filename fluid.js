/* ASQ landing fluid: a small WebGL2 fluid solver. Returns null when WebGL2 float targets are unavailable. */
window.ASQFluid=function(canvas){
 var gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
 if(!gl||!gl.getExtension('EXT_color_buffer_float')) return null;
 gl.getExtension('OES_texture_float_linear');
 var VS='#version 300 es\nin vec2 aPos;out vec2 vUv;void main(){vUv=aPos*.5+.5;gl_Position=vec4(aPos,0.,1.);}';
 var H='#version 300 es\nprecision highp float;in vec2 vUv;out vec4 o;';
 function prog(fs){var p=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,H+fs]].forEach(function(s){var sh=gl.createShader(s[0]);gl.shaderSource(sh,s[1]);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)});gl.bindAttribLocation(p,0,'aPos');gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var nm=gl.getActiveUniform(p,i).name;u[nm]=gl.getUniformLocation(p,nm)}return {p:p,u:u}}
 var P;
 try{P={
  adv:prog('uniform sampler2D uVel,uSrc;uniform vec2 uTexel;uniform float uDt,uDiss;void main(){vec2 c=vUv-uDt*texture(uVel,vUv).xy*uTexel;o=texture(uSrc,c)/(1.+uDiss*uDt);}'),
  div:prog('uniform sampler2D uVel;uniform vec2 uTexel;void main(){float L=texture(uVel,vUv-vec2(uTexel.x,0.)).x,R=texture(uVel,vUv+vec2(uTexel.x,0.)).x,B=texture(uVel,vUv-vec2(0.,uTexel.y)).y,T=texture(uVel,vUv+vec2(0.,uTexel.y)).y;o=vec4(.5*(R-L+T-B),0.,0.,1.);}'),
  curl:prog('uniform sampler2D uVel;uniform vec2 uTexel;void main(){float L=texture(uVel,vUv-vec2(uTexel.x,0.)).y,R=texture(uVel,vUv+vec2(uTexel.x,0.)).y,B=texture(uVel,vUv-vec2(0.,uTexel.y)).x,T=texture(uVel,vUv+vec2(0.,uTexel.y)).x;o=vec4(.5*(R-L-T+B),0.,0.,1.);}'),
  vort:prog('uniform sampler2D uVel,uCurl;uniform vec2 uTexel;uniform float uDt,uAmt;void main(){float L=texture(uCurl,vUv-vec2(uTexel.x,0.)).x,R=texture(uCurl,vUv+vec2(uTexel.x,0.)).x,B=texture(uCurl,vUv-vec2(0.,uTexel.y)).x,T=texture(uCurl,vUv+vec2(0.,uTexel.y)).x,C=texture(uCurl,vUv).x;vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=uAmt*C;f.y*=-1.;o=vec4(texture(uVel,vUv).xy+f*uDt,0.,1.);}'),
  pres:prog('uniform sampler2D uPres,uDiv;uniform vec2 uTexel;void main(){float L=texture(uPres,vUv-vec2(uTexel.x,0.)).x,R=texture(uPres,vUv+vec2(uTexel.x,0.)).x,B=texture(uPres,vUv-vec2(0.,uTexel.y)).x,T=texture(uPres,vUv+vec2(0.,uTexel.y)).x;o=vec4((L+R+B+T-texture(uDiv,vUv).x)*.25,0.,0.,1.);}'),
  grad:prog('uniform sampler2D uPres,uVel;uniform vec2 uTexel;void main(){float L=texture(uPres,vUv-vec2(uTexel.x,0.)).x,R=texture(uPres,vUv+vec2(uTexel.x,0.)).x,B=texture(uPres,vUv-vec2(0.,uTexel.y)).x,T=texture(uPres,vUv+vec2(0.,uTexel.y)).x;o=vec4(texture(uVel,vUv).xy-vec2(R-L,T-B),0.,1.);}'),
  fade:prog('uniform sampler2D uSrc;uniform float uK;void main(){o=texture(uSrc,vUv)*uK;}'),
  splat:prog('uniform sampler2D uSrc;uniform vec2 uPoint;uniform vec3 uColor;uniform float uRadius,uAspect;void main(){vec2 p=vUv-uPoint;p.x*=uAspect;o=vec4(texture(uSrc,vUv).xyz+exp(-dot(p,p)/uRadius)*uColor,1.);}'),
  show:prog('uniform sampler2D uDye;uniform float uWhite,uAspect,uLight;void main(){vec3 d=texture(uDye,vUv).rgb;vec2 q=vUv-.5;q.x*=uAspect;float r=length(q);vec3 bg=mix(vec3(.168,.160,.345),vec3(.062,.056,.150),smoothstep(0.,.95,r));vec3 c=1.-exp(-d*1.15);float l=max(c.r,max(c.g,c.b));vec3 cs=clamp(mix(vec3(dot(c,vec3(.333))),c,1.45),0.,1.)*.78;vec3 col=bg*(1.-l*.4)+cs;float a=1.-exp(-max(d.r,max(d.g,d.b))*1.6);vec3 pig=d/max(max(d.r,max(d.g,d.b)),1e-4);col=mix(col,mix(vec3(1.),pig,a*.82),uLight);col+= (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;o=vec4(mix(col,vec3(1.),uWhite),1.);}')
 };}catch(e){return null}
 var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 function fbo(w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return {t:t,f:f,w:w,h:h}}
 function dbl(w,h){var a=fbo(w,h),b=fbo(w,h);return {get r(){return a},get w(){return b},swap:function(){var c=a;a=b;b=c}}}
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE&&false) return null;
 var small=Math.min(window.innerWidth,window.innerHeight)<700, SR=small?96:144, DR=small?384:768, asp=1, sw,sh,dw,dh, vel,dye,pres,divg,crl;
 function alloc(){asp=canvas.clientWidth/Math.max(1,canvas.clientHeight);if(asp>=1){sw=Math.round(SR*asp);sh=SR;dw=Math.round(DR*asp);dh=DR}else{sw=SR;sh=Math.round(SR/asp);dw=DR;dh=Math.round(DR/asp)}vel=dbl(sw,sh);dye=dbl(dw,dh);pres=dbl(sw,sh);divg=fbo(sw,sh);crl=fbo(sw,sh)}
 function resize(){var d=Math.min(1.5,window.devicePixelRatio||1),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;alloc()}}
 resize();
 var test=fbo(4,4); if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) return null;
 function use(p){gl.useProgram(p.p);return p.u}
 function tex(loc,unit,t){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform1i(loc,unit)}
 function draw(t){if(t){gl.bindFramebuffer(gl.FRAMEBUFFER,t.f);gl.viewport(0,0,t.w,t.h)}else{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height)}gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 var api={white:0,light:0};api.kill=function(){var e=gl.getExtension('WEBGL_lose_context');if(e)e.loseContext()};
 api.vort=14;api.vd=.9;api.dd=.3;api.splat=function(x,y,dx,dy,col,rad){var u=use(P.splat);gl.uniform1f(u.uAspect,asp);gl.uniform2f(u.uPoint,x,y);gl.uniform1f(u.uRadius,(rad||.0022)*(asp>1?asp:1));
  tex(u.uSrc,0,vel.r);gl.uniform3f(u.uColor,dx,dy,0);draw(vel.w);vel.swap();
  if(col){tex(u.uSrc,0,dye.r);gl.uniform3f(u.uColor,col[0],col[1],col[2]);draw(dye.w);dye.swap()}};
 api.step=function(dt){resize();var u,tx=1/sw,ty=1/sh;
  u=use(P.curl);gl.uniform2f(u.uTexel,tx,ty);tex(u.uVel,0,vel.r);draw(crl);
  u=use(P.vort);gl.uniform2f(u.uTexel,tx,ty);gl.uniform1f(u.uDt,dt);gl.uniform1f(u.uAmt,api.vort);tex(u.uVel,0,vel.r);tex(u.uCurl,1,crl);draw(vel.w);vel.swap();
  u=use(P.div);gl.uniform2f(u.uTexel,tx,ty);tex(u.uVel,0,vel.r);draw(divg);
  u=use(P.fade);gl.uniform1f(u.uK,.8);tex(u.uSrc,0,pres.r);draw(pres.w);pres.swap();
  u=use(P.pres);gl.uniform2f(u.uTexel,tx,ty);tex(u.uDiv,1,divg);for(var i=0;i<18;i++){tex(u.uPres,0,pres.r);draw(pres.w);pres.swap()}
  u=use(P.grad);gl.uniform2f(u.uTexel,tx,ty);tex(u.uPres,0,pres.r);tex(u.uVel,1,vel.r);draw(vel.w);vel.swap();
  u=use(P.adv);gl.uniform2f(u.uTexel,tx,ty);gl.uniform1f(u.uDt,dt);gl.uniform1f(u.uDiss,api.vd);tex(u.uVel,0,vel.r);tex(u.uSrc,1,vel.r);draw(vel.w);vel.swap();
  gl.uniform1f(u.uDiss,api.dd);tex(u.uVel,0,vel.r);tex(u.uSrc,1,dye.r);draw(dye.w);dye.swap();
  u=use(P.show);gl.uniform1f(u.uWhite,api.white);gl.uniform1f(u.uLight,api.light);gl.uniform1f(u.uAspect,asp);tex(u.uDye,0,dye.r);draw(null)};
 api.aspect=function(){return asp};
 return api;
};
