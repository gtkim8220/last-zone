// ===== 🦁🐋 진짜 같은 동물들 (동물원·아쿠아리움): 이음매 없는 몸 + 뼈대 + 털 겹 + 무늬 + 발이 안 미끄러지는 걸음 =====
const ANX={C:{},V:'1',tm:{value:0},ca:{value:0},n:0,
 load(k){return this.C[k]||(this.C[k]=fetch('ani/'+k+'.bin?v='+this.V).then(r=>{if(!r.ok)throw new Error('ani '+k+' '+r.status);return r.arrayBuffer()}).then(b=>this.parse(b)).catch(e=>{console.warn(e);delete this.C[k];throw e}))},
 parse(b){const hl=new Uint32Array(b,0,1)[0],H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl))),o=4+hl;H.geo=H.lods.map(L=>{const n=L.n,P=new Int16Array(b,o+L.P,n*4),N=new Int8Array(b,o+L.N,n*4),C=new Uint8Array(b,o+L.C,n*4),p=new Float32Array(n*3),nr=new Float32Array(n*3),u=new Float32Array(n*2);for(let i=0;i<n;i++){for(let k=0;k<3;k++){p[i*3+k]=P[i*4+k]/H.q;nr[i*3+k]=N[i*4+k]/127}u[i*2]=P[i*4+3]/100;u[i*2+1]=N[i*4+3]/127}
   const g=new V.BufferGeometry(),A=(k,a,s,z)=>g.setAttribute(k,new V.BufferAttribute(a,s,z));A('position',p,3);A('normal',nr,3);A('aU',u,2);A('aC',C,4,true);if(H.sk){A('skinIndex',new Uint8Array(b,o+L.J,n*4),4);A('skinWeight',new Uint8Array(b,o+L.W,n*4),4,true)}g.setIndex(new V.BufferAttribute(new Uint16Array(b,o+L.I,L.i),1));g.computeBoundingSphere();g.boundingSphere.radius*=1.25;return g});return H},
 // 무늬·털·주름을 화소마다 그려요
 gl:`float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 vor(vec3 x){vec3 b=floor(x-.5),f=x-b;float d1=9.,d2=9.;for(int i=0;i<2;i++)for(int j=0;j<2;j++)for(int k=0;k<2;k++){vec3 g=vec3(float(i),float(j),float(k)),c=b+g;vec3 o=.5+.62*(vec3(h1(c),h1(c+7.7),h1(c+3.3))-.5);vec3 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return sqrt(vec2(d1,d2));}
// 등딱지 조각
vec2 scu(vec3 p){float a=abs(p.z),v=atan(a,p.y-8.5)*13.,d1=99.,d2=99.;if(v>17.){float t=atan(a/15.5,p.x/19.)/3.1416*12.,f=abs(fract(t)-.5);return vec2(f*5.,min((.5-f)*7.,v-17.));}for(int i=0;i<9;i++){float d;if(i<5){vec2 q=vec2(p.x-(float(i)-2.)*7.4,v);d=max(abs(q.x)*1.05,v*.92)*.5+length(q)*.5;}else d=length(vec2(p.x-(float(i-5)-1.5)*7.8,v-11.));if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return vec2(d1,min(d2-d1,17.-v));}
// 뱀 비늘: 마름모꼴
vec3 snk(vec3 p,vec3 n){float an=atan(n.z,n.y)/6.2832;vec2 q=vec2(p.x*uL.x*.5,an*uL.z),g=vec2(q.x+q.y,q.x-q.y);vec2 f=abs(fract(g)-.5)*2.;return vec3(max(f.x,f.y),abs(an)*2.,h1(vec3(floor(g),1.)));}
float gH(vec3 p,vec3 n,float m){
#if PAT==10
 vec2 v=vor(p*uL.x);return smoothstep(.02,.42,v.y-v.x)*.55/uL.x+vn(p*.9)*.12;
#elif PAT==11
 if(m<.5){vec2 v=vor(p*1.9);return smoothstep(.02,.35,v.y-v.x)*.12;}vec3 k=snk(p,n);return (1.-smoothstep(.55,1.,k.x))*.24/uL.x*1.6;
#elif PAT==12
 if(m<.4){vec2 v=vor(p*1.05);return smoothstep(.02,.4,v.y-v.x)*.42+vn(p*2.)*.1;}vec2 k=scu(p);return sin(k.x*7.+vn(p*.7)*1.2)*.035*smoothstep(.2,1.,k.y)+vn(p*3.)*.04;
#endif
#if PAT==5
 float a=vn(p*vec3(.55,1.5,1.5))*.5+vn(p*vec3(1.6,3.4,3.4))*.35;vec2 v=vor(p*.95+vn(p*.6)*.8);return a*.5-smoothstep(.2,.0,v.y-v.x)*.15;
#elif PAT==6
 vec2 v=vor(p*vec3(.95,.95,1.1));return smoothstep(.02,.4,v.y-v.x)*.75;
#elif PAT==8
 return vn(p*3.)*.12;
#elif PAT==9
 vec2 q=p.xy*66./uL.y;return (abs(sin(q.x+q.y))*abs(sin(q.x-q.y))*m+(1.-m)*abs(sin(q.x*2.1-q.y*.6))*.7)*uL.y*.0022;
#elif SEA>0
 return vn(p*1.1)*.05;
#else
 return vn(p*vec3(1.7,7.,7.))*.16+vn(p*vec3(3.,13.,13.))*.09;
#endif
}
vec3 pat(vec3 c,vec3 p,vec3 n,float s,float m){
#if PAT==10
 vec2 v=vor(p*uL.x);float e=smoothstep(.0,.2,v.y-v.x);if(uL.y>2.5){float k=smoothstep(.25,.75,.5+.5*sin(uT*.3+p.x*.07+p.y*.05)),k2=smoothstep(.45,.9,.5+.5*sin(uT*.17+2.+p.x*.05));c=mix(c,vec3(c.g*1.05,c.r*.75+c.b*.12,c.b*.55),k*.9);c=mix(c,vec3(c.b*.5,c.g*.8+.02,c.g*.95+c.b*.4),k2*(1.-k)*.85);}return c*mix(.42,1.12,e)*(.8+.4*h1(floor(p*uL.x)))*(.85+.3*vn(p*.8));
#endif
#if PAT==11
 if(m<.5){vec2 v=vor(p*1.9);return c*mix(.62,1.08,smoothstep(.0,.2,v.y-v.x));}vec3 k=snk(p,n);float d=k.y;
 if(uL.y<1.5){float w=vn(p*.28)*2.4,q=sin(p.x*.5+w)*.5+.5,tp=smoothstep(.62,.5,d+(vn(p*.5)-.5)*.2);float b=smoothstep(.36,.46,q)*tp,rim=smoothstep(.2,.3,q)*smoothstep(.46,.36,q)*tp;float sd=smoothstep(.5,.62,sin(p.x*.5+w+3.1416)*.5+.5)*smoothstep(.16,.05,abs(d-.52));vec3 dk=mix(vec3(.055,.024,.01),vec3(.2,.1,.035),smoothstep(.5,.05,abs(q-.75)*2.)*.55);c=mix(c,vec3(.62,.48,.25),rim*.7);c=mix(c,dk,max(b,sd));}
 else{float b=smoothstep(.8,.95,sin(p.x*1.05+vn(p*.4)*1.2+d*.8));c=mix(c,vec3(.5,.42,.2),b*smoothstep(.75,.6,d)*.75);c*=mix(1.,.55,smoothstep(-60.,-92.,p.x));}
 float bl=smoothstep(.72,.8,d);c*=mix(mix(1.1,.45,smoothstep(.72,1.,k.x)),.8+.25*abs(sin(p.x*uL.x)),bl)*(.86+.28*k.z);return c;
#endif
#if PAT==12
 if(m<.4){vec2 v=vor(p*1.05);return c*mix(.5,1.1,smoothstep(.0,.22,v.y-v.x))*(.8+.4*vn(p*1.7));}vec2 k=scu(p);float rg=.5+.5*sin(k.x*7.+vn(p*.7)*1.2);vec3 q=mix(vec3(.45,.27,.1),vec3(.13,.065,.026),smoothstep(1.2,5.6,k.x+vn(p*.9)*1.4));q*=.78+.34*rg;q=mix(vec3(.035,.02,.012),q,smoothstep(.05,.55,k.y));return mix(c,q,smoothstep(.4,.7,m))*(.8+.4*vn(p*2.2));
#endif
#if PAT==1
 float w=vn(p*.23)*2.6+vn(p*.6)*1.1,q=s*1.22+w+sin(p.y*.33)*.8;float t=abs(sin(q)),br=vn(vec3(floor(q/3.14159),p.y*.16,p.z*.05+3.));float wd=mix(.3,.05,br)+.12*n.y;wd*=smoothstep(-.75,.1,n.y+ .35);if(p.x>19.5){float r=length(p-vec3(29.5,22.6,0.));q=r*1.75+vn(p*1.1)*1.5+abs(p.z)*.5;t=abs(sin(q));wd=mix(.3,.12,vn(p*.8))*smoothstep(4.8,6.2,r)*smoothstep(21.8,23.4,p.y);}float k=smoothstep(wd+.1,wd-.05,t)*m;return mix(c,vec3(.012,.009,.008),k*.95);
#elif PAT==2
 float q=s*1.42+(vn(p*.22)-.5)*2.6+(vn(p*.7)-.5)*.9;if(p.x<-6.){q+=(p.y-20.)*(-6.-p.x)*.085;}float t=sin(q);float k=smoothstep(-.1,.16,t)*m;c=mix(c,vec3(.014,.011,.011),k);return c;
#elif PAT==3
 float sc=mix(.2,.36,smoothstep(50.,84.,p.y));sc=mix(sc,.34,smoothstep(32.,14.,p.y));vec2 v=vor(p*vec3(sc,sc*.86,sc)+(vn(p*.5)-.5)*.22);float e=v.y-v.x;float k=smoothstep(.07,.13,e)*m;vec3 br=mix(vec3(.23,.075,.018),vec3(.42,.17,.05),smoothstep(.45,.1,e)*.55+vn(p*.4)*.35);return mix(c,br,k);
#elif PAT==4
 float sc=.56;vec2 v=vor(p*sc+3.);float k=smoothstep(.31,.24,v.x)*m;return mix(c,vec3(.016,.01,.007),k*.95);
#elif PAT==5
 return c*(.82+.36*vn(p*.5))*(.86+.28*vn(p*4.));
#elif PAT==6
 vec2 v=vor(p*vec3(.95,.95,1.1));return c*mix(.45,1.12,smoothstep(.02,.22,v.y-v.x))*(.8+.4*vn(p*.8));
#elif PAT==7
 vec2 v=vor(p*.33+4.);float k=smoothstep(.3,.22,v.x)*m;return mix(c,vec3(.8,.85,.85),k*.85);
#elif PAT==8
 vec2 v=vor(vec3(p.x*.3,p.z*.02,p.z*.34)+9.);float e=v.y-v.x;vec3 q=c*mix(.35,1.1,smoothstep(.0,.16,e))*(.72+.6*vn(vec3(p.xz*1.1+v.x*3.,2.)));return mix(c,q,m);
#elif PAT==9
 vec2 q=p.xy*66./uL.y;float a=abs(sin(q.x+q.y))*abs(sin(q.x-q.y));return c*mix(.78+.34*abs(sin(q.x*2.1-q.y*.6)),.92+.16*a,m);
#else
 return c;
#endif
}`,
 mat(H,sh,N){const m=H.meta,pt=m.pat||0,sea=m.sea||0,skin=pt===5||pt===6||pt>9||sea>0,M2=new V.MeshStandardMaterial({color:'#fff',roughness:m.sea?(m.ro||.34):m.wet?.42:skin?.78:.82,metalness:0,skinning:!!H.sk,side:sh?V.DoubleSide:V.FrontSide,envMapIntensity:.7});const U={uS:{value:sh?sh/N:0},uF:{value:m.f2||1},uT:this.tm,uW:{value:0},uB:{value:0},uL:{value:new V.Vector3(...(m.L||[1,1,1]))}};M2.U=U;
  M2.defines={PAT:pt,SHL:sh?1:0,SKN:skin?1:0,SEA:sea};M2.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aC;attribute vec2 aU;varying vec4 vC;varying vec3 vW;uniform float uT,uW,uB;uniform vec3 uL;varying vec2 vU;varying vec3 vR,vNr;uniform float uS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvC=aC;vU=aU;vR=position;vNr=normal;\n#if SHL==1\ntransformed+=normal*uS*aC.a*2.55*.62;transformed+=vec3(-.55,-.5,0.)*uS*uS*aC.a*2.55*.62;\n#endif\n#if SEA>0\nfloat ph=uW;\n#ifdef USE_INSTANCING\nph=uT*uL.z+float(gl_InstanceID)*1.7;\n#endif\nfloat kk=clamp((uL.x-position.x)/uL.y,0.,1.2);\n#if SEA==1\ntransformed.z+=(.012+.085*kk*kk)*uL.y*sin(4.4*kk-ph)+uB*kk*kk*uL.y*.35;\n#elif SEA==2\ntransformed.y+=(.008+.085*kk*kk)*uL.y*sin(3.4*kk-ph);transformed.z+=uB*kk*kk*uL.y*.3;\n#elif SEA==3\nfloat rr=aC.a*2.55;transformed.y+=sin(ph-rr*1.1)*pow(rr,1.35)*uL.y*.3;transformed.x-=cos(ph-rr*1.1)*rr*uL.y*.04;\n#elif SEA==4\nfloat rr=aC.a*2.55;float an=atan(position.z,position.x);transformed.y+=sin(ph*.7-rr*4.+floor(an*1.2732+.5)*2.1)*rr*rr*uL.y*.12;transformed.xz+=vec2(-sin(an),cos(an))*sin(ph*.5-rr*3.+an*3.)*rr*rr*uL.y*.12;\n#endif\n#endif\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vC;varying vec2 vU;varying vec3 vR,vNr,vW;uniform float uS,uT;uniform vec3 uL;\n'+this.gl).replace('rqF=smoothstep(','rqF=0.*smoothstep(').replace('#include <map_fragment>',`#include <map_fragment>
 float fu=vC.a*2.55;
#if SHL==1
 if(fu<.12)discard;{vec3 q=vR*6.4;vec3 c0=floor(q),fq=fract(q)-.5;float hh=h1(c0);if(uS>hh*(.75+.5*vn(vR*.9)))discard;if(dot(fq,fq)>.75-.72*uS)discard;}
#endif
 vec3 bc=pow(vC.rgb,vec3(2.2));bc=pat(bc,vR,vNr,vU.x,vU.y);
#if SKN==0
 float st=vn(vR*vec3(1.5,6.5,6.5))*.6+vn(vR*vec3(3.4,15.,15.))*.4;bc*=mix(1.,.66+.68*st,clamp(fu*1.4,0.,1.));
#endif
#if SHL==1
 bc*=.72+.5*uS;
#endif
 diffuseColor.rgb*=bc;`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
#if SHL==0
 {float dc=length(vViewPosition);float fd=clamp(1.3-dc/130.,0.,1.)*smoothstep(.08,.45,dot(normal,normalize(vViewPosition)));
#if PAT==5||PAT==6||PAT>9
fd*=smoothstep(.3,.08,length(fwidth(vR)));
#endif
if(fd>0.){float hs=SKN==1?1.:clamp(fu*1.5,.0,1.),h0=gH(vR,vNr,vU.y);const float ee=.07;vec3 hg=vec3(gH(vR+vec3(ee,0,0),vNr,vU.y),gH(vR+vec3(0,ee,0),vNr,vU.y),gH(vR+vec3(0,0,ee),vNr,vU.y))-h0;hg*=hs/ee;vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 qa=cross(dy,normal),qb=cross(normal,dx);float dt=dot(dx,qa);vec3 gr=sign(dt)*(dot(hg,dFdx(vR))*qa+dot(hg,dFdy(vR))*qb);normal=normalize(abs(dt)*normal-gr*fd*(SKN==1?.9:.75));}}
#endif`).replace('#include <tonemapping_fragment>',`#if SEA>0
 {vec2 q=vW.xz*.075+vW.y*.03;float a=vn(vec3(q,uT*.55)),b=vn(vec3(q*1.9+5.,uT*.7));float cs=pow(1.-abs(a-b)*1.6,9.);float upn=clamp((viewMatrix*vec4(0.,1.,0.,0.)).x*normal.x+(viewMatrix*vec4(0.,1.,0.,0.)).y*normal.y+(viewMatrix*vec4(0.,1.,0.,0.)).z*normal.z+.25,0.,1.);gl_FragColor.rgb+=diffuseColor.rgb*cs*upn*vec3(.7,1.,1.1)*.9;float dd=length(vViewPosition);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.02,.16,.27),1.-exp(-dd*.0022));}
#endif
#include <tonemapping_fragment>`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.45,(1.-smoothstep(.0,.2,fu))*float(SKN==0)*${m.quill?'0.':'1.'});`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if SKN==0
 {float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse*=1.+fr*1.6*clamp(fu,0.,1.);reflectedLight.directDiffuse*=1.+fr*.7*clamp(fu,0.,1.);}
#endif`)};
  M2.customProgramCacheKey=()=>'anx'+pt+'w'+sea+(sh?'s':'')+(skin?'k':'')+(H.sk?1:0)+(m.quill?'q':'');return M2},
 eyeT(c,p){const k='E'+c+p;if(this[k])return this[k];const a=document.createElement('canvas');a.width=256;a.height=128;const x=a.getContext('2d');x.fillStyle='#17100c';x.fillRect(0,0,256,128);const cx=64,cy=64,r=39,g=x.createRadialGradient(cx,cy,4,cx,cy,r);const q=new V.Color(c);g.addColorStop(0,c);g.addColorStop(.55,c);g.addColorStop(.86,'#'+q.clone().multiplyScalar(.45).getHexString());g.addColorStop(1,'#0a0605');x.save();x.translate(cx,cy);x.scale(.94,1);x.translate(-cx,-cy);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();for(let i=0;i<90;i++){const t=i/90*6.283,l=.5+((i*37)%17)/34;x.strokeStyle=i%2?'rgba(255,230,170,.2)':'rgba(20,8,0,.28)';x.lineWidth=1;x.beginPath();x.moveTo(cx+Math.cos(t)*13,cy+Math.sin(t)*13);x.lineTo(cx+Math.cos(t)*r*l*1.25,cy+Math.sin(t)*r*l*1.25);x.stroke()}x.fillStyle='#030202';x.beginPath();if(p==='horiz')x.ellipse(cx,cy,24,11,0,0,7);else if(p==='slit')x.ellipse(cx,cy,5,28,0,0,7);else x.arc(cx,cy,15,0,7);x.fill();x.restore();const t=new V.CanvasTexture(a);t.encoding=V.sRGBEncoding;return this[k]=t},
 // 한 마리 만들기
 make(H,o={}){const u=new V.Group(),m=H.meta,sc=(m.sc||1)*(o.s||1),bones=H.bones.map(b=>{const q=new V.Bone();q.name=b.n;return q});H.bones.forEach((b,i)=>{const p=b.p<0?null:H.bones[b.p];bones[i].position.set(b.x-(p?p.x:0),b.y-(p?p.y:0),b.z-(p?p.z:0));bones[i].r0=bones[i].position.clone();if(p)bones[b.p].add(bones[i])});const rt=new V.Group();u.add(rt);rt.add(bones[0]);rt.scale.setScalar(sc);const inv=H.bones.map(b=>new V.Matrix4().makeTranslation(-b.x,-b.y,-b.z)),sk=new V.Skeleton(bones,inv);
  H.mt=H.mt||this.mat(H,0,1);const mk=(g,mt)=>{const q=new V.SkinnedMesh(g,mt);q.bind(sk,new V.Matrix4());q.__nm=true;q.frustumCulled=true;rt.add(q);return q};const hi=mk(H.geo[0],H.mt),lo=mk(H.geo[1],H.mt);hi.castShadow=true;hi.receiveShadow=true;lo.visible=false;
  const B={};H.bones.forEach((b,i)=>B[b.n]=bones[i]);const ey=[],hb=H.bones.find(b=>b.n==='head');for(const e of H.eyes)for(const s of[1,-1]){H.em=H.em||{};const k=e.c+e.p,mt=H.em[k]||(H.em[k]=new V.MeshStandardMaterial({map:this.eyeT(e.c,e.p),roughness:.06,metalness:0,envMapIntensity:1.6}));const q=new V.Mesh(this.eg||(this.eg=new V.SphereGeometry(1,20,14)),mt);const g=new V.Group();g.position.set(e.x-hb.x,e.y-hb.y,s*(e.z+e.r*.22));g.rotation.y=1.5708-s*e.yaw;q.scale.setScalar(e.r);q.__nm=true;g.add(q);const lid=new V.Mesh(this.lg||(this.lg=new V.SphereGeometry(1.07,14,8,0,6.2832,0,1.5708)),H.lm||(H.lm=new V.MeshStandardMaterial({color:m.lidc||'#1c130d',roughness:.8})));lid.scale.setScalar(e.r);lid.__nm=true;g.add(lid);g.lid=lid;B.head.add(g);ey.push(g)}
  if(m.whisk){const w=m.whisk,p=[];for(const s of[1,-1])for(let i=0;i<7;i++){const y=w.y+(i%3-1)*.35-hb.y,x=w.x-hb.x-(i%4)*.4;p.push(x,y,s*w.z,x-1.2-(i%3)*.5,y+(i%3-1)*.8-.2,s*(w.z+3.4+(i%2)*.8))}const g=H.wg||(H.wg=new V.BufferGeometry().setAttribute('position',new V.Float32BufferAttribute(p,3)));const l=new V.LineSegments(g,H.wm||(H.wm=new V.LineBasicMaterial({color:'#f6f0e4',transparent:true,opacity:.75})));B.head.add(l);ey.push(l)}
  let q0,q1,tg;if(m.quill){const qm=ANX.qm||(ANX.qm=new V.MeshStandardMaterial({vertexColors:true,roughness:.42,skinning:true,side:V.DoubleSide,envMapIntensity:.6}));q0=mk(this.quill(H,0),qm);q1=mk(this.quill(H,1),qm);q0.receiveShadow=true;q0.castShadow=!this.low;q1.visible=false}
  if(m.tongue){const w=m.tongue,g=H.tg||(H.tg=(()=>{const L=w.l,P=[],I=[],st=(x0,z0,x1,z1,a,b)=>{const n=P.length/3;for(const[x,z,q]of[[x0,z0,a],[x1,z1,b]])P.push(x,0,z-q,x,.12*L/6,z,x,0,z+q);I.push(n,n+1,n+3,n+1,n+4,n+3,n+1,n+2,n+4,n+2,n+5,n+4,n,n+3,n+2,n+2,n+3,n+5)};const s=L/6;if(w.cham){st(0,0,L*.92,0,.34,.3);st(L*.92,0,L,0,.95,.8)}else{st(0,0,L*.62,0,.17*s,.14*s);st(L*.62,0,L,-.55*s,.1*s,.03*s);st(L*.62,0,L,.55*s,.1*s,.03*s)}const g=new V.BufferGeometry();g.setAttribute('position',new V.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})());tg=new V.Mesh(g,H.tm2||(H.tm2=new V.MeshStandardMaterial({color:w.c,roughness:.3,side:V.DoubleSide})));tg.position.set(w.x-hb.x,w.y-hb.y,0);tg.scale.x=.01;tg.visible=false;tg.__nm=true;B.head.add(tg)}
  return{u,rt,H,B,hi,lo,q0,q1,tg,shy:0,shT:-1,sh0:0,dc:999,sh:[],ey,sc,sk,ph:Math.random(),mv:0,t0:Math.random()*99,lie:0,gz:0,sit:0,bl:2,lk:0,lkT:0}},
 // 고슴도치 가시: 몸 겉면에 진짜 가시를 하나하나 심어요 (갈색 띠가 있어요)
 quill(H,far){const k=far?'q1':'q0';if(H[k])return H[k];const Q=H.meta.quill,g=H.geo[0],P=g.attributes.position,N=g.attributes.normal,U=g.attributes.aU,J=g.attributes.skinIndex,W=g.attributes.skinWeight,I=g.index.array,n=I.length/3,cd=new Float32Array(n);let S=0,sd=1;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},a=new V.Vector3(),b=new V.Vector3(),c=new V.Vector3(),d=new V.Vector3();for(let i=0;i<n;i++){const[x,y,z]=[I[i*3],I[i*3+1],I[i*3+2]];a.fromBufferAttribute(P,x);b.fromBufferAttribute(P,y).sub(a);c.fromBufferAttribute(P,z).sub(a);const m=(U.getY(x)+U.getY(y)+U.getY(z))/3;S+=m>.5?b.cross(c).length():0;cd[i]=S}
  const ct=Math.round(Q.n*(far?.3:this.low?.55:1)),wd=Q.r*(far?2.1:this.low?1.35:1),RG=far?[[0,1],[.62,.95],[1,.05]]:[[0,.85],[.3,1],[.62,.95],[.86,.6],[1,.05]],nr=RG.length,s=3,vp=[],vn=[],vc=[],vj=[],vw=[],ix=[];const cl=[[.13,.085,.05],[.62,.5,.34],[.11,.068,.04],[.5,.38,.24],[.86,.78,.62]],c2=[[.12,.08,.05],[.3,.21,.13],[.8,.7,.54]],e1=new V.Vector3(),e2=new V.Vector3(),o=new V.Vector3();
  for(let q=0;q<ct;q++){const f=r()*S;let l=0,h=n-1;while(l<h){const m=l+h>>1;if(cd[m]<f)l=m+1;else h=m}const x=I[l*3],y=I[l*3+1],z=I[l*3+2];let u=r(),v=r();if(u+v>1){u=1-u;v=1-v}a.fromBufferAttribute(P,x).multiplyScalar(1-u-v);b.fromBufferAttribute(P,y);a.addScaledVector(b,u);b.fromBufferAttribute(P,z);a.addScaledVector(b,v);d.fromBufferAttribute(N,x);const L=Q.L*(.72+r()*.45)*(P.getX(x)>10?.72:1);e1.set(-1,.18,0);e1.addScaledVector(d,-e1.dot(d));const el=e1.length();d.multiplyScalar(.72).addScaledVector(e1,.8*el);d.x+=(r()-.5)*.55;d.y+=(r()-.5)*.5;d.z+=(r()-.5)*.55;d.normalize();e1.set(0,1,0);if(Math.abs(d.y)>.9)e1.set(1,0,0);e1.cross(d).normalize();e2.crossVectors(d,e1);const b0=vp.length/3,tn=.85+r()*.3;
   for(let i=0;i<nr;i++){const[t,w]=RG[i],C=far?c2[i]:cl[i];for(let j=0;j<s;j++){const an=j/s*6.2832,ca=Math.cos(an),sa=Math.sin(an);o.copy(a).addScaledVector(d,t*L-.3).addScaledVector(e1,ca*w*wd).addScaledVector(e2,sa*w*wd);vp.push(o.x,o.y-t*t*.35,o.z);vn.push(e1.x*ca+e2.x*sa+d.x*.25,e1.y*ca+e2.y*sa+d.y*.25,e1.z*ca+e2.z*sa+d.z*.25);const ao=.45+.55*Math.min(1,t*1.6);vc.push(C[0]*tn*ao,C[1]*tn*ao,C[2]*tn*ao);if(J)for(let m=0;m<4;m++){vj.push(J.array[x*4+m]);vw.push(W.array[x*4+m])}if(i){const p=b0+(i-1)*s+j,p2=b0+(i-1)*s+(j+1)%s;ix.push(p,p2,p+s,p2,p2+s,p+s)}}}}
  const G=new V.BufferGeometry();G.setAttribute('position',new V.Float32BufferAttribute(vp,3));G.setAttribute('normal',new V.Float32BufferAttribute(vn,3));G.setAttribute('color',new V.Float32BufferAttribute(vc,3));if(J){G.setAttribute('skinIndex',new V.Uint8BufferAttribute(vj,4));G.setAttribute('skinWeight',new V.Uint8BufferAttribute(vw,4,true))}G.setIndex(ix);G.computeBoundingSphere();G.boundingSphere.radius*=1.3;return H[k]=G},
 // 가까우면 털 겹을 입혀요
 lod(a,d,q){const fur=!a.H.meta.pat||a.H.meta.pat<5,n=fur&&d<(q?150:60)&&!this.low?(q?10:5):0;a.hi.visible=d<340;a.lo.visible=!a.hi.visible&&d<1500;a.u.visible=d<1500;if(a.q0){a.q0.visible=d<(this.low?75:130);a.q1.visible=!a.q0.visible&&d<700}a.dc=d;if(a.ball)this.lod(a.ball,d,0);const e=d<160;for(const g of a.ey)g.visible=e;a.hi.castShadow=d<260;if(n&&!a.sh.length){const H=a.H;H.sm=H.sm||[];for(let i=1;i<=n;i++){const mt=H.sm[i]||(H.sm[i]=this.mat(H,i,n)),s=new V.SkinnedMesh(H.geo[0],mt);s.bind(a.sk,new V.Matrix4());s.__nm=true;s.receiveShadow=true;a.rt.add(s);a.sh.push(s)}}for(const s of a.sh)s.visible=n>0},
 // 다리 풀기: 발끝 위치를 정하면 관절이 따라가요
 leg(a,L,fx,fy,be,hy,hx=0){const B=a.B,[H0,K0,A0,F0]=L.j,q=L.q||(L.q=(()=>{const an=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]),d=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);const cr=(K0[0]-H0[0])*(A0[1]-H0[1])-(K0[1]-H0[1])*(A0[0]-H0[0]);return{a1:an(H0,K0),a2:an(K0,A0),l1:d(H0,K0),l2:d(K0,A0),s:cr>0?-1:1}})());const c=Math.cos(be),s=Math.sin(be),vx=A0[0]-F0[0],vy=A0[1]-F0[1],ax=F0[0]+fx+vx*c-vy*s,ay=F0[1]+fy+vx*s+vy*c,hxx=H0[0]+hx,hyy=H0[1]+hy;let dx=ax-hxx,dy=ay-hyy,D=Math.hypot(dx,dy);const mx=(q.l1+q.l2)*.999,mn=Math.abs(q.l1-q.l2)*1.02+.01,Dc=Math.max(mn,Math.min(mx,D));const g=Math.atan2(dy,dx),al=Math.acos(Math.max(-1,Math.min(1,(q.l1*q.l1+Dc*Dc-q.l2*q.l2)/(2*q.l1*Dc))));const A1=g+q.s*al*1,kx=hxx+Math.cos(A1)*q.l1,ky=hyy+Math.sin(A1)*q.l1,A2=Math.atan2(hyy+Math.sin(g)*Dc-ky,hxx+Math.cos(g)*Dc-kx);const r1=A1-q.a1,r2=A2-q.a2;B[L.b[0]].rotation.z=r1;B[L.b[1]].rotation.z=r2-r1;B[L.b[2]].rotation.z=be-r2},
 pose(a,dt,dist){const H=a.H,m=H.meta,B=a.B,t=this.tm.value+a.t0,mv=a.mv,ty=m.type,L=m.legs||[],W=(x)=>x*6.28318,ss=(e0,e1,v)=>{v=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return v*v*(3-2*v)};const lp=(k,v,r)=>a[k]=(a[k]||0)+(v-(a[k]||0))*Math.min(1,dt*r);const K=lp('mk',mv?1:0,5),G=lp('gk',a.gz&&!mv?1:0,1.6),Z=lp('zk',a.lie&&!mv?1:0,1.3),ST=lp('sk2',a.sit&&!mv?1:0,1.6);
  if(m.tongue){const w=m.tongue,q=w.cham?(t+a.t0)%11:(t+a.t0)%3.4,k=w.cham?(q<.55?Math.sin(q/.55*3.1416):0):(q<.75?Math.sin(q/.75*3.1416):0);a.tg.visible=k>.02&&a.dc<220;a.tg.scale.x=Math.max(.01,k);a.tg.rotation.z=w.cham?0:Math.sin(t*26)*.22;if(w.cham&&B.jaw)B.jaw.rotation.z=-.22*Math.min(1,k*3)}
  // 겁이 나면: 고슴도치는 몸을 말고, 거북은 머리를 넣고, 목도리도마뱀은 목도리를 펴고, 코브라는 일어서요
  if(m.shy||m.frill||m.cobra){if(a.dc<(m.shy?46:64)&&t>a.sh0){a.shT=t+4+Math.random()*3;a.sh0=t+(m.shy?20+Math.random()*22:9+Math.random()*8)}lp('shy',t<a.shT?1:0,m.shy==='shell'?2.2:7)}
  if(m.shy==='ball'){const b=a.ball,on=a.shy>.5;if(b){b.u.visible=on;a.rt.visible=!on;const q=on?Math.min(1,.72+(a.shy-.5)*.56):1;b.rt.scale.setScalar(b.sc*a.sc/(m.sc||1)*q);b.rt.rotation.x=Math.sin(t*2.1)*.02*(on?1:0);b.rt.rotation.z=Math.sin(t*1.6)*.03;const br=1+Math.sin(t*2.4)*.012;b.rt.scale.y*=br;if(on)return}a.rt.scale.setScalar(a.sc*(1-.12*a.shy))}
  if(ty==='snake'){const S=m.sn,sg=S.L/S.n,D=a.sD=(a.sD||0)+dist/a.sc/(m.cobra?.88:.82),hd=-a.u.rotation.y,HL=a.hl||(a.hl=(()=>{const o=[];const q=S.L/2+4|0,s=Math.random()<.5?1:-1;for(let i=0;i<q;i++)o.push(hd-s*(i*2)*(m.cobra?.05:.045)*(1-i/q*.35));a.hD=0;return o})());while(a.hD+2<=D){a.hD+=2;HL.unshift(hd);HL.pop()}
   const Am=m.cobra?.72:.86,kk=6.2832/(m.cobra?25:46),wv=x=>{const u=D-x,q=(x+(D-a.hD))/2,i=Math.max(0,Math.min(HL.length-2,Math.floor(q))),f=Math.max(0,Math.min(1,q-i));let h0=x<=0?hd:HL[i]+(HL[i+1]-HL[i])*f;return h0+Am*Math.min(1,.35+x/(kk*0+20))*Math.sin(kk*u)};
   let pv=wv(0);B.root.rotation.y=-(pv-hd);B.root.position.z=-(Am*.35/kk)*Math.cos(kk*D);for(let i=0;i<S.n;i++){const v=wv((i+.5)*sg);B['t'+i].rotation.y=-(v-pv);pv=v}
   if(m.cobra){const up=lp('up',a.shy>.5||(!mv&&(a.t0*7+t*.11|0)%3>0)?1:0,2.2),ho=lp('ho',a.shy>.5?1:up*.55,4),sw=Math.sin(t*1.1)*.14*up;B.n0.rotation.z=.5*up+.02;B.n1.rotation.z=.62*up;B.n2.rotation.z=.36*up;B.n3.rotation.z=-.5*up;B.head.rotation.z=-.92*up+Math.sin(t*.9)*.04;B.n0.rotation.y=(pv*0-B.root.rotation.y)*.5+sw;B.n1.rotation.y=-B.root.rotation.y*.5+sw;B.head.rotation.y=-sw*1.4;for(const n of['L','R']){B['h'+n].scale.set(1,1,.12+.88*ho)}}
   else{const c=-B.root.rotation.y,l=G*0+Math.max(0,Math.sin(t*.23+a.t0))*(1-K);B.n1.rotation.y=c*.35;B.n2.rotation.y=c*.35;B.head.rotation.y=c*.3+Math.sin(t*.5)*.12*(1-K);B.n1.rotation.z=.2*l;B.n2.rotation.z=.12*l;B.head.rotation.z=-.3*l}
   return}
  if(!L.length&&ty!=='penguin')return;const run=a.run||0;
  if(ty==='quad'){const ln=L[0].j[0][1],duty=run>.5?.42:m.gait==='trot'?.52:.64,S=ln*(run>.5?1.05:.62);a.ph=(a.ph+dist/a.sc*duty/S)%1;const D=(m.heavy?.42:.56)*L[1].j[0][1]*Z,sitR=ST*.62;const bob=Math.sin(W(a.ph*2))*ln*.012*K,br=Math.sin(t*1.7)*.012;B.root.position.y=B.root.r0.y-D+bob;B.root.rotation.z=Math.sin(W(a.ph)*2+1)*.018*K*(1+run*3);B.root.rotation.x=Math.sin(W(a.ph))*.03*K;B.chest.rotation.y=Math.sin(W(a.ph))*.05*K;B.root.rotation.y=-Math.sin(W(a.ph))*.03*K;B.chest.scale.set(1,1+br,1+br*1.4);
   for(const l of L){const of=run>.5?(l.front?(l.L?.0:.1):(l.L?.5:.6)):m.gait==='trot'?((l.front?l.L:!l.L)?0:.5):((l.L?0:.5)+(l.front?.25:0));const p=(a.ph+of)%1;let fx=0,fy=0,be=0;if(p<duty){const u=p/duty;fx=(.5-u)*S;be=-ss(.72,1,u)*.42}else{const u=(p-duty)/(1-duty);fx=(-.5+ss(0,1,u))*S;fy=Math.sin(u*3.1416)*ln*(m.heavy?.09:.15)*(1+run*.7);be=-.42*(1-ss(0,.3,u))-Math.sin(u*3.1416)*(l.front?.95:.7)*(m.heavy?.5:1)}fx*=K;fy*=K;be*=K;
    if(Z>.001){const F=l.front;fx+=(F?ln*(m.heavy?.25:.42):ln*.34)*Z;be+=(F?1.15:1.1)*Z*(m.heavy?.5:1)}
    if(m.ape&&ST>.001&&!l.front){}
    this.leg(a,l,fx,fy,be,-D+bob)}
   const hd=B.head,gz=G*(m.graze||0);const gl=m.graze?this.gzA(a):0;B.n1.rotation.z=-gl*.5*gz+Math.sin(W(a.ph*2)+.6)*.025*K+Z*.06;B.n2.rotation.z=-gl*.5*gz;hd.rotation.z=gz*(gl*.42+Math.sin(t*3.2)*.03)+Math.sin(W(a.ph*2)+1.6)*.03*K+Math.sin(t*.8)*.025}
  else if(ty==='bird'){const ln=L[0].j[0][1],duty=run>.5?.42:.6,S=ln*(run>.5?1.1:.62);a.ph=(a.ph+dist/a.sc*duty/S)%1;const one=m.stand1&&!mv&&a.lie?1:0,O=lp('ok',one,2);const bob=Math.sin(W(a.ph*2))*ln*.02*K;B.root.position.y=B.root.r0.y+bob;B.root.rotation.z=Math.sin(t*.9)*.015-run*.05;for(const l of L){const p=(a.ph+(l.L?0:.5))%1;let fx,fy=0,be=0;if(p<duty){const u=p/duty;fx=(.5-u)*S;be=-ss(.6,1,u)*.6}else{const u=(p-duty)/(1-duty);fx=(-.5+ss(0,1,u))*S;fy=Math.sin(u*3.1416)*ln*.26;be=-.6*(1-ss(0,.25,u))-Math.sin(u*3.1416)*1.1}fx*=K;fy*=K;be*=K;if(O&&l.L){fy+=ln*.46*O;fx+=1.2*O;be-=1.5*O}this.leg(a,l,fx,fy,be,bob)}
   const k=Math.sin(W(a.ph*2)+.8)*.09*K;B.n1.rotation.z=k-G*1.25+Math.sin(t*.7)*.04;B.n2.rotation.z=-k*1.4-G*.95;B.head.rotation.z=k*.5+G*.9+Math.sin(t*1.1)*.05}
  else if(ty==='penguin'){a.ph=(a.ph+dist/a.sc/7)%1;const s=Math.sin(W(a.ph));B.root.rotation.x=s*.13*K;B.root.position.y=B.root.r0.y+Math.abs(s)*.5*K;B.H0=0;for(const n of['L','R']){const g=n==='L'?1:-1,f=B['H'+n+'0'];if(f)f.rotation.z=Math.max(0,s*g)*.5*K;const w=B['F'+n+'0'];w.rotation.x=-g*(.08+.3*K+Math.max(0,Math.sin(t*.35+a.t0)-.93)*9*Math.abs(Math.sin(t*9)));w.rotation.z=.15*K}B.n1.rotation.z=Math.sin(t*.6)*.06;B.head.rotation.x=Math.sin(t*.5)*.1}
  else if(ty==='kang'){a.ph=(a.ph+dist/a.sc/46)%1;const p=a.ph,air=Math.max(0,Math.sin(W(p)))*K,h=air*11;B.root.position.y=B.root.r0.y+h-(p>.5?Math.sin((p-.5)*W(1))*1.6*K:0);B.root.rotation.z=(-.62+air*.12)*K+Math.sin(t*.8)*.02-G*.75;for(const l of L){const u=p<.5?p*2:0,q=p>=.5?(p-.5)*2:0;const fx=p<.5?(-.5+ss(0,1,u))*24*K:(.5-q)*24*K,be=(p<.5?-Math.sin(u*3.1416)*1.1-.5*(1-u):-ss(.5,1,q)*.5)*K;this.leg(a,l,fx,h*.8+(p<.5?Math.sin(u*3.1416)*3*K:0),be,h-0)}for(const n of['L','R']){B['F'+n+'0'].rotation.z=.35*K+Math.sin(t*1.3+(n==='L'?0:2))*.06;B['F'+n+'1'].rotation.z=.4*K}B.n1.rotation.z=.32*K+G*.1;B.n2.rotation.z=.2*K;B.head.rotation.z=.12*K+G*.3+Math.sin(t*.9)*.04;if(m.tail)for(let i=0;i<m.tail;i++)B['t'+i].rotation.z=(i?.1:.55)*K*(1-air*.6)+(i?0:G*.7)}
  if(m.shy==='shell'){const q=a.shy;B.n1.position.x=B.n1.r0.x-q*4.6;B.n1.position.y=B.n1.r0.y-q*2.6;B.n2.position.x=B.n2.r0.x-q*3.2;B.n2.position.y=B.n2.r0.y-q*2.2;B.head.position.x=B.head.r0.x-q*2.4;B.head.position.y=B.head.r0.y-q*2.4;B.root.position.y-=q*1.4;if(m.legs)for(const l of m.legs)this.leg(a,l,0,0,0,-q*1.4)}
  if(m.frill){const q=a.shy,s=.34+.66*q;B.frl.scale.set(1,s,s);B.frl.rotation.z=(1-q)*.5;B.jaw.rotation.z=-.42*q;B.n1.rotation.z+=.16*q;B.head.rotation.z+=.1*q}
  if(m.cham){B.root.position.x=B.root.r0.x+Math.sin(t*2.3)*.35*(.4+K);B.root.rotation.z+=Math.sin(t*2.3)*.012;a.ey.forEach((e,i)=>{const s=i?1:-1,q=t*.7+i*2.4,c=Math.floor(q),f=Math.min(1,(q-c)*6),r=n=>(Math.sin(n*91.7+i*13)*43758.5)%1;const v=n=>r(n)*.75;e.rotation.y=1.5708-(i?-1:1)*1.4+v(c-1)+(v(c)-v(c-1))*f;e.rotation.z=r(c+7)*.35})}
  // 두리번·꼬리·귀·눈 깜빡임
  if(t>a.lkT){a.lkT=t+1.8+Math.random()*4;a.lkA=(Math.random()-.5)*1.3;a.lkP=(Math.random()-.5)*.25}lp('lk',mv?0:(a.lkA||0)*(1-G)*(1-a.shy),m.shy?6:1.8);if(B.n1){B.n1.rotation.y=a.lk*.35;B.n2.rotation.y=a.lk*.35;B.head.rotation.y=a.lk*.4}
  if(m.tail&&ty!=='kang')for(let i=0;i<m.tail;i++){const b=B['t'+i];b.rotation.y=Math.sin(t*(1.3+K)-i*.7)*(.1+.05*i)*(m.croc?2*K+.3:1);b.rotation.z=m.croc?0:Math.sin(t*.6-i*.5)*.05+Z*(i?.04:.35)*(m.heavy?.3:1)}
  if(m.trunk){for(let i=0;i<5;i++){const b=B['k'+i];b.rotation.z=Math.sin(t*.9-i*.7)*.07*(i+1)*.6+G*(i<2?.22:.34);b.rotation.x=Math.sin(t*.5-i*.6)*.06}}
  const fl=m.ear===2?Math.sin(t*1.1)*.16+.1:Math.max(0,Math.sin(t*1.7+a.t0*3)-.96)*14*Math.sin(t*30);for(const n of['L','R'])if(B['e'+n]){const g=n==='L'?1:-1;if(m.ear===2)B['e'+n].rotation.y=g*fl;else B['e'+n].rotation.x=g*fl*.3*(((t*.13|0)%2)===(n==='L'?0:1)?1:0)}
  a.bl-=dt;if(a.bl<0)a.bl=2+Math.random()*4;const ld=a.bl<.16?Math.sin(a.bl/.16*3.1416):0;for(const e of a.ey)if(e.lid){if(m.cham){e.lid.visible=false;continue}e.lid.visible=ld>.05;e.lid.rotation.x=1.45*ld-.35}
  a.rt.updateMatrixWorld&&0},
 // 바다 동물 한 마리 (몸 물결은 그림칩이 해요)
 fish(H,s=1){const u=new V.Group(),mt=this.mat(H,0,1),hi=new V.Mesh(H.geo[0],mt),lo=new V.Mesh(H.geo[1],mt);for(const q of[hi,lo]){q.__nm=true;q.scale.setScalar(s);u.add(q)}lo.visible=false;for(const e of H.eyes)for(const g of[1,-1]){H.em=H.em||{};const k=e.c+e.p,m2=H.em[k]||(H.em[k]=new V.MeshStandardMaterial({map:this.eyeT(e.c,e.p),roughness:.05,envMapIntensity:1.6}));const q=new V.Mesh(this.eg||(this.eg=new V.SphereGeometry(1,20,14)),m2);q.position.set(e.x*s,e.y*s,g*(e.z+e.r*.15)*s);q.rotation.y=1.5708-g*e.yaw;q.scale.setScalar(e.r*s);q.__nm=true;u.add(q)}return{u,hi,lo,H,U:mt.U,ph:Math.random()*6}},
 schoolEye(H,n){const e=H.eyes[0],I=new V.InstancedMesh(this.eg||(this.eg=new V.SphereGeometry(1,20,14)),new V.MeshStandardMaterial({map:this.eyeT(e.c,e.p),roughness:.05,envMapIntensity:1.6}),n*2);I.__nm=true;I.frustumCulled=false;return I},
 school(H,n,hi){const I=new V.InstancedMesh(H.geo[hi?0:1],H.im||(H.im=this.mat(H,0,1)),n);I.H=H;I.__nm=true;I.frustumCulled=false;I.instanceMatrix.setUsage(V.DynamicDrawUsage);return I},
 gzA(a){const c=a.H;if(c.gA!==undefined)return c.gA;const f=n=>c.bones.find(b=>b.n===n),n1=f('n1'),h=f('head');const l=Math.hypot(h.x-n1.x,h.y-n1.y),up=Math.atan2(h.y-n1.y,h.x-n1.x),dn=Math.asin(Math.max(-.96,Math.min(.9,(l*.35-n1.y)/l)));return c.gA=(up-dn)*1.02}};
