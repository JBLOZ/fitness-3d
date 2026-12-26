/* Fitness 3D · P01 Press plano */
(()=>{const ut="P01",ht='.fv{width:100%;font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}.fv *{box-sizing:border-box}.fv-e{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#1b252c;color:#eef1f2;text-shadow:0 1px 6px #10181dcc}.fv canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}.fv-t,.fv-f{position:absolute;padding:16px 20px;pointer-events:none}.fv-t{top:0;left:0}.fv-f{right:0;bottom:0;text-align:right}.fv-t b{display:block;font-size:24px;line-height:1.2;font-weight:650;letter-spacing:-.02em}.fv-f b{display:block;font-size:18px;line-height:1.3;font-weight:600}.fv-t span,.fv-f span{font-size:13px;color:#cbd4d9}.fv-m{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin-top:12px}.fv-p{display:flex;gap:3px;padding:3px;border-radius:11px;background:#8882}.fv button{font:inherit;color:inherit;background:none;border:0;border-radius:8px;padding:7px 14px;min-height:36px;cursor:pointer}.fv button:hover{background:#8882}.fv button:focus-visible{outline:2px solid #ee8630}.fv button[aria-selected=true]{background:#8886;font-weight:600}.fv .fv-b{background:#8882;border-radius:11px;min-height:42px;min-width:98px}.fv label{display:flex;gap:9px;align-items:center}.fv input{width:104px;accent-color:#ef4a34}.fv-l{gap:4px 18px}.fv-l i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}@media(max-width:520px){.fv-e{aspect-ratio:1}}';try{(()=>{const Q=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],v0=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],j=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],D0=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],a0=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],B0=e=>Math.hypot(e[0],e[1],e[2]),h=e=>{const t=B0(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},E=(e,t,o)=>e+(t-e)*o,o0=(e,t,o)=>[E(e[0],t[0],o),E(e[1],t[1],o),E(e[2],t[2],o)],K=(e,t,o)=>Math.min(o,Math.max(t,e)),x0=e=>(e=K(e,0,1),e*e*e*(e*(e*6-15)+10)),R=e=>e*Math.PI/180,s0=(e,t)=>[e[0][0]*t[0]+e[1][0]*t[1]+e[2][0]*t[2],e[0][1]*t[0]+e[1][1]*t[1]+e[2][1]*t[2],e[0][2]*t[0]+e[1][2]*t[1]+e[2][2]*t[2]],q0=(e,t)=>[s0(e,t[0]),s0(e,t[1]),s0(e,t[2])],U0=(e,t)=>{e=h(e);const o=h(a0(e,t));return[o,e,a0(o,e)]},i0=(e,t)=>{e=h(e);const o=h(a0(t,e));return[a0(e,o),e,o]},r0=e=>{const t=Math.cos(R(e)),o=Math.sin(R(e));return[[1,0,0],[0,t,o],[0,-o,t]]},l1=e=>{const t=Math.cos(R(e)),o=Math.sin(R(e));return[[t,0,-o],[0,1,0],[o,0,t]]},Z1=e=>{const t=Math.cos(R(e)),o=Math.sin(R(e));return[[t,o,0],[-o,t,0],[0,0,1]]},l0={pelvis:[0,.95,0],lumbar:[0,1.08,-.03],torax:[0,1.22,-.03],cuello:[0,1.49,-.045],cabeza:[0,1.6,-.015],escapula:[.19,1.43,-.012],humero:[.19,1.43,-.012],antebrazo:[.19,1.13,-.012],mano:[.19,.87,-.012],femur:[.095,.93,0],tibia:[.095,.5,0],pie:[.095,.08,-.01]},A0=new Set(["escapula","humero","antebrazo","mano","femur","tibia","pie"]),b0=(e,t)=>[e[0]*t,e[1],e[2]],I1=.3,C1=.26,f0=.43,g0=.42;class G0{constructor(){this.h={}}pon(t,o,s,n){this.h[t+o]={P:s,R:n,J:A0.has(t)?b0(l0[t],o):l0[t]}}de(t,o){return this.h[A0.has(t)?t+o:t+0]}pt(t,o,s){const n=this.de(t,o);return Q(n.P,s0(n.R,v0(s,n.J)))}dir(t,o,s){return s0(this.de(t,o).R,s)}hijo(t,o,s,n,r){const c=this.de(t,s),u=A0.has(o)?b0(l0[o],s):l0[o];let v=this.pt(t,s,u);r&&(v=Q(v,s0(c.R,r))),this.pon(o,s,v,n?q0(c.R,n):c.R)}tronco(t,o,s){this.pon("pelvis",0,t,o),this.hijo("pelvis","lumbar",0,s.lumbar),this.hijo("lumbar","torax",0,s.torax),this.hijo("torax","cuello",0,s.cuello),this.hijo("cuello","cabeza",0,s.cabeza,[0,-.024,.004])}brazo(t,{desp:o=[0,0,0],giro:s=null,u:n,f:r,palma:c,muneca:u=0}){this.hijo("torax","escapula",t,s,o);const v=this.de("escapula",t).P;n=h(n),r=h(r);const P=U0(j(n,-1),v0(r,j(n,D0(r,n))));this.pon("humero",t,v,P);const T=Q(v,j(n,I1)),y=i0(j(r,-1),P[0]);this.pon("antebrazo",t,T,y),this.pon("mano",t,Q(T,j(r,C1)),q0(U0(j(r,-1),c),r0(u)))}pierna(t,{tobillo:o,polo:s,punta:n}){this.hijo("pelvis","femur",t);const r=this.de("femur",t).P;let c=v0(o,r),u=Math.min(B0(c),f0+g0-.002);c=h(c);const v=(f0*f0-g0*g0+u*u)/(2*u),P=Math.sqrt(Math.max(0,f0*f0-v*v)),T=h(v0(s,j(c,D0(s,c)))),y=Q(r,Q(j(c,v),j(T,P))),n0=h(v0(y,r)),u0=h(v0(Q(r,j(c,u)),y)),e0=U0(j(n0,-1),T);this.pon("femur",t,r,e0),this.pon("tibia",t,y,i0(j(u0,-1),e0[0])),this.pon("pie",t,Q(y,j(u0,g0)),U0([0,1,0],n))}}const J={piel:0,pectoral:1,deltAnt:2,deltLat:3,deltPost:4,triceps:5,biceps:6,antebrazo:7,trapecio:8,dorsal:9,espaldaMedia:10,erector:11,recto:12,oblicuo:13,serrato:14,gluteo:15,cuadriceps:16,isquios:17,aductor:18,gemelo:19,tibial:20,cuello:21,hueso:22,short:24,zapato:25,suela:26,tapizado:27,acero:28,goma:29,cromo:30},z0=[],l=(e,t,o,s,n,r,c={})=>{const u=c.centro?[0]:[1,-1];for(const v of u)z0.push({g:J[e],ha:t,hb:s,s:v,A:v<0?b0(o,-1):o,B:v<0?b0(n,-1):n,r,f:c.f??1,n:v<0?b0(c.n??[0,0,1],-1):c.n??[0,0,1],arco:v<0?b0(c.arco??[0,0,0],-1):c.arco??[0,0,0],k:c.k??.012,sk:c.s??1,pf:c.pf??.5,fib:c.fib??(J[e]>0&&J[e]<22?1:0),env:c.env??0,tipo:c.tipo??0,L0:c.L0??B0(v0(o,n)),vol:c.vol??.5})},V=(e,t,o,s,n,r={})=>l(e,t,o,t,s,n,{centro:1,...r});function G1(){V("piel","torax",[0,1.375,-.022],[0,1.23,-.006],[.118,.128,0],{f:.74,k:.05}),l("piel","torax",[.06,1.42,-.02],"torax",[.115,1.425,-.02],[.055,.045,0],{f:.8,k:.06}),l("piel","torax",[0,1.21,-.004],"pelvis",[0,1,-.004],[.118,.122,-.008],{centro:1,f:.72,k:.05}),V("piel","pelvis",[-.05,.945,-.006],[.05,.945,-.006],[.105,.105,0],{f:.86,k:.05}),l("piel","torax",[0,1.45,-.035],"cabeza",[0,1.61,-.012],[.054,.05,0],{centro:1,k:.05}),V("piel","cabeza",[0,1.71,-.034],[0,1.704,.012],[.0775,.0735,0],{n:[1,0,0],f:.95,k:.03}),V("piel","cabeza",[0,1.7235,-.014],[0,1.7235,-.006],[.0655,.0655,0],{k:.045}),V("piel","cabeza",[0,1.672,.034],[0,1.612,.046],[.053,.034,0],{f:.92,k:.045}),l("piel","cabeza",[.05,1.645,-.004],"cabeza",[.02,1.594,.055],[.016,.013,0],{k:.045}),l("piel","cabeza",[.038,1.668,.05],"cabeza",[.054,1.675,.018],[.014,.013,0],{k:.045}),V("piel","cabeza",[-.03,1.7,.075],[.03,1.7,.075],[.012,.012,0],{arco:[0,.002,.009],k:.03}),l("piel","cabeza",[.031,1.68,.1],"cabeza",[.036,1.68,.097],[.0125,.0125,0],{k:-.034}),l("piel","cabeza",[.03,1.6785,.0695],"cabeza",[.036,1.678,.068],[.0125,.012,0],{k:.014}),V("piel","cabeza",[0,1.692,.084],[0,1.656,.103],[.0065,.0095,0],{k:.02}),V("piel","cabeza",[-.009,1.652,.092],[.009,1.652,.092],[.006,.006,0],{k:.014}),V("piel","cabeza",[-.01,1.625,.07],[.01,1.625,.07],[.0185,.0185,0],{k:.03}),V("piel","cabeza",[-.02,1.624,.088],[.02,1.624,.088],[8e-4,8e-4,.0012],{arco:[0,-.001,.005],k:-.007}),V("piel","cabeza",[-.008,1.598,.079],[.008,1.598,.079],[.012,.012,0],{k:.026}),l("piel","cabeza",[.0795,1.692,-.016],"cabeza",[.0755,1.655,-.006],[.015,.01,0],{n:[1,0,.35],f:.38,k:.008}),l("piel","cabeza",[.0875,1.688,-.013],"cabeza",[.084,1.668,-.007],[.0055,.0045,0],{k:-.006}),l("cuello","torax",[.014,1.462,.03],"cabeza",[.058,1.632,-.022],[.008,.012,.005],{k:.012,arco:[.006,0,.004]}),l("cuello","torax",[.055,1.468,.012],"cabeza",[.05,1.62,-.03],[.014,.014,.004],{k:.022}),l("hueso","torax",[.018,1.458,.038],"escapula",[.162,1.474,.004],[.0085,.009,0],{k:.016,arco:[0,.003,.012]}),l("piel","torax",[.04,1.468,-.042],"escapula",[.138,1.456,-.038],[.036,.028,0],{k:.03}),l("erector","pelvis",[.03,.985,-.07],"torax",[.03,1.33,-.098],[.02,.016,.012],{k:.018,s:.7,f:.7}),l("piel","torax",[.085,1.365,-.004],"escapula",[.15,1.385,-.012],[.052,.036,0],{k:.03}),l("piel","torax",[.112,1.332,.014],"humero",[.172,1.368,0],[.044,.022,0],{k:.03}),l("dorsal","torax",[.106,1.33,-.046],"torax",[.104,1.17,-.034],[.044,.03,.002],{f:.72,n:[.6,0,-.8],k:.03,fib:.5});for(const[o,s,n,r,c,u,v]of[[.02,1.255,-.096,.118,1.352,-.07,.024],[.022,1.195,-.092,.13,1.334,-.056,.029],[.03,1.13,-.082,.137,1.316,-.042,.031],[.046,1.068,-.07,.14,1.296,-.03,.03],[.068,1.012,-.052,.139,1.272,-.02,.025]])l("dorsal","torax",[o,s,n],"torax",[r,c,u],[v*.9,v*.75,v*.35],{f:.4,n:[.55,0,-.83],arco:[.02,-.012,-.016],k:.014,s:.9});l("dorsal","torax",[.128,1.3,-.04],"humero",[.184,1.372,0],[.026,.011,.01],{f:.7,n:[.6,0,-.8],arco:[.01,-.004,-.01],k:.02,s:.7,pf:.1}),l("dorsal","torax",[.12,1.335,-.056],"humero",[.186,1.386,-.004],[.026,.011,.012],{f:.7,n:[.4,0,-.9],arco:[.008,-.002,-.012],k:.018,s:.7,pf:.1}),l("trapecio","torax",[.03,1.405,-.094],"torax",[.095,1.425,-.084],[.036,.026,0],{f:.42,n:[0,0,-1],k:.02,fib:.5}),l("espaldaMedia","escapula",[.09,1.33,-.082],"escapula",[.13,1.39,-.076],[.034,.032,0],{f:.55,n:[.2,0,-1],k:.02,fib:.5}),l("espaldaMedia","escapula",[.075,1.375,-.09],"humero",[.196,1.425,-.04],[.024,.012,.016],{f:.6,n:[0,0,-1],arco:[0,0,-.012],k:.012}),l("espaldaMedia","escapula",[.085,1.335,-.092],"humero",[.2,1.405,-.034],[.018,.01,.013],{f:.7,n:[0,0,-1],arco:[.004,0,-.012],k:.01}),l("espaldaMedia","escapula",[.095,1.298,-.086],"humero",[.182,1.375,-.004],[.02,.01,.017],{f:.8,n:[.3,0,-1],arco:[.018,0,-.014],k:.01}),l("trapecio","torax",[.008,1.25,-.106],"escapula",[.085,1.425,-.085],[.01,.014,.022],{f:.4,n:[0,0,-1],arco:[-.006,0,-.004],k:.012}),l("trapecio","torax",[.01,1.36,-.105],"escapula",[.12,1.446,-.074],[.024,.014,.016],{f:.42,n:[0,0,-1],arco:[0,0,-.008],k:.012}),l("trapecio","torax",[.01,1.43,-.094],"escapula",[.14,1.462,-.058],[.026,.013,.014],{f:.5,n:[0,0,-1],arco:[0,.004,-.008],k:.012}),l("trapecio","cuello",[.016,1.56,-.052],"escapula",[.15,1.476,-.028],[.018,.014,.02],{f:.78,n:[0,.6,-.8],arco:[-.02,-.004,.002],k:.018}),V("recto","torax",[0,1.275,.044],[0,1.17,.044],[.066,.068,0],{f:.46,k:.03,fib:0}),l("recto","torax",[0,1.17,.044],"pelvis",[0,.99,.04],[.068,.06,0],{centro:1,f:.46,k:.03,fib:0});for(const[o,s,n,r,c,u]of[[1.268,.058,.098,1.1,.06,.082],[1.24,.036,.12,1.062,.054,.097],[1.212,.008,.128,1.03,.04,.111],[1.176,-.02,.124,1.005,.01,.12]])l("oblicuo","torax",[n,o,s],"pelvis",[u,r,c],[.022,.027,.008],{f:.42,n:[.8,0,.6],arco:[.004,0,.004],k:.015});for(let o=0;o<4;o++)l("serrato","torax",[.12+.003*o,1.318-.028*o,.054-.005*o],"torax",[.134,1.338-.026*o,.004],[.01,.013,.004],{f:.7,n:[1,0,.4],arco:[.006,0,.003],k:.014});const e=[[1.249,.0845,.03,"torax"],[1.194,.0855,.03,"torax"],[1.139,.081,.03,"lumbar"],[1.072,.074,.0385,"lumbar"]];for(const[o,s,n,r]of e)l("recto",r,[.0305,o,s],r,[.055,o+.003,s-.008],[n,n*.96,.001],{f:.5,k:.008,fib:0});l("recto","lumbar",[.026,1.05,.062],"pelvis",[.02,.95,.064],[.03,.014,0],{f:.5,k:.02,fib:0}),l("pectoral","torax",[.05,1.38,.06],"torax",[.112,1.385,.044],[.054,.046,0],{f:.48,n:[.25,0,1],k:.02,fib:.6}),l("pectoral","torax",[.045,1.444,.03],"torax",[.135,1.448,.014],[.024,.024,0],{k:.02,fib:.6});const t=[[.1,1.448,.046,1.328,.016,.01,.011,.018],[.05,1.44,.056,1.335,.021,.01,.013,.025],[.022,1.418,.066,1.343,.023,.01,.015,.029],[.017,1.388,.077,1.351,.023,.01,.017,.031],[.017,1.357,.085,1.359,.023,.01,.019,.032],[.022,1.327,.089,1.367,.022,.01,.021,.031],[.038,1.3,.088,1.374,.018,.01,.022,.028]];for(const[o,s,n,r,c,u,v,P]of t)l("pectoral","torax",[o,s,n],"humero",[.186,r,.014],[c,u,v],{f:.62,n:[.25,0,1],arco:[0,-.006,P],k:.013,s:.9,env:1,pf:.25,L0:.185});l("piel","humero",[.188,1.432,-.01],"humero",[.198,1.36,-.01],[.042,.03,0],{k:.03}),l("deltPost","escapula",[.128,1.456,-.062],"humero",[.206,1.285,-.012],[.014,.009,.024],{f:.8,n:[.4,0,-1],arco:[.03,.006,-.022],k:.012,s:.8}),l("deltLat","escapula",[.18,1.474,-.03],"humero",[.21,1.275,-.008],[.016,.009,.024],{f:.8,n:[1,0,-.2],arco:[.034,.01,-.006],k:.012,s:.75}),l("deltLat","escapula",[.178,1.476,-.004],"humero",[.21,1.278,-.004],[.015,.009,.022],{f:.8,n:[1,0,.2],arco:[.034,.01,.008],k:.01,s:.75}),l("deltAnt","escapula",[.138,1.47,.02],"humero",[.206,1.282,.002],[.014,.009,.024],{f:.8,n:[.45,0,1],arco:[.026,.004,.026],k:.01,s:.8}),l("piel","humero",[.19,1.38,-.012],"humero",[.19,1.14,-.012],[.028,.026,0],{k:.02}),l("biceps","humero",[.176,1.375,.014],"antebrazo",[.18,1.085,.006],[.011,.007,.024],{f:.92,arco:[-.006,0,.02],k:.012,s:1.15}),l("biceps","humero",[.198,1.38,.014],"antebrazo",[.186,1.085,.006],[.011,.007,.023],{f:.92,arco:[.006,0,.02],k:.008,s:1.1}),l("biceps","humero",[.206,1.28,.002],"antebrazo",[.192,1.105,.006],[.014,.012,.014],{arco:[.008,0,.004],k:.012,s:1.1}),l("triceps","escapula",[.156,1.392,-.03],"antebrazo",[.186,1.132,-.036],[.013,.009,.026],{f:.85,n:[-.3,0,-1],arco:[-.008,0,-.024],k:.012,s:.72}),l("triceps","humero",[.212,1.365,-.026],"antebrazo",[.194,1.134,-.036],[.012,.009,.022],{f:.85,n:[.5,0,-1],arco:[.012,0,-.02],k:.009,s:.72}),l("triceps","humero",[.176,1.245,-.022],"antebrazo",[.186,1.138,-.03],[.016,.012,.012],{arco:[-.008,0,-.004],k:.012}),l("piel","antebrazo",[.19,1.135,-.018],"antebrazo",[.19,1.1,-.014],[.026,.028,0],{k:.02,f:.85}),l("piel","antebrazo",[.19,1.1,-.012],"mano",[.19,.872,-.01],[.028,.0195,0],{k:.02,f:.8,pf:.8}),l("antebrazo","humero",[.212,1.185,-.002],"mano",[.214,.885,-.006],[.009,.008,.017],{arco:[.012,0,.012],k:.01,s:.62}),l("antebrazo","humero",[.214,1.14,-.014],"mano",[.2,.88,-.022],[.01,.008,.018],{arco:[.012,0,-.012],k:.01,s:.6}),l("antebrazo","antebrazo",[.196,1.115,-.036],"mano",[.182,.882,-.022],[.008,.007,.014],{arco:[.002,0,-.014],k:.009,s:.65}),l("antebrazo","humero",[.168,1.145,-.006],"mano",[.196,.885,.002],[.011,.007,.017],{arco:[-.002,0,.014],k:.01,s:.6}),l("antebrazo","humero",[.166,1.14,-.012],"mano",[.176,.885,-.002],[.011,.007,.018],{arco:[-.012,0,.004],k:.01,s:.6}),l("piel","mano",[.18,.872,-.01],"mano",[.172,.8,-.008],[.02,.021,0],{f:.62,k:.014}),l("piel","mano",[.2,.872,-.01],"mano",[.207,.802,-.008],[.02,.021,0],{f:.62,k:.014}),l("piel","mano",[.206,.865,-.004],"mano",[.224,.825,.012],[.014,.014,.004],{k:.018});for(let o=0;o<4;o++){const s=.1625+o*.0192,n=[.92,1,1,.94][3-o],r=.0098*[.9,1,1.02,.98][o];l("piel","mano",[s,.797,-.01],"mano",[s,.768,.01],[r*1.12,r*1.06,0],{k:.007}),l("piel","mano",[s,.768,.01],"mano",[s,.774,.042],[r*1.06,r,0],{k:.005}),l("piel","mano",[s,.774,.042],"mano",[s,.798,.05*n],[r,r*.86,0],{k:.005})}l("piel","mano",[.226,.825,.012],"mano",[.222,.793,.042],[.0125,.0108,0],{k:.01}),l("piel","mano",[.222,.793,.042],"mano",[.203,.776,.06],[.0108,.0092,0],{k:.006}),l("piel","femur",[.095,.9,0],"femur",[.095,.53,.004],[.066,.044,0],{k:.03}),l("gluteo","pelvis",[.05,.985,-.058],"femur",[.12,.85,-.03],[.045,.03,.03],{f:.85,n:[.2,0,-1],arco:[.012,0,-.022],k:.025}),l("gluteo","pelvis",[.105,1.02,-.012],"femur",[.15,.905,-.004],[.028,.022,.014],{f:.7,n:[1,0,0],arco:[.012,0,0],k:.02}),l("aductor","pelvis",[.03,.905,-.002],"femur",[.066,.62,.004],[.034,.012,.022],{arco:[-.004,0,.004],k:.02,s:.7}),l("isquios","pelvis",[.07,.9,-.044],"tibia",[.128,.465,-.02],[.022,.009,.028],{arco:[.012,0,-.026],k:.012}),l("isquios","pelvis",[.062,.9,-.044],"tibia",[.064,.46,-.014],[.022,.009,.028],{arco:[-.002,0,-.028],k:.012}),l("cuadriceps","femur",[.14,.86,.01],"tibia",[.114,.52,.038],[.026,.012,.032],{arco:[.012,0,.012],k:.012,s:1.05}),l("cuadriceps","femur",[.072,.78,.026],"tibia",[.074,.52,.034],[.014,.014,.03],{arco:[-.006,0,.012],k:.012,s:1.7}),l("cuadriceps","pelvis",[.098,.965,.04],"tibia",[.096,.53,.05],[.015,.012,.032],{arco:[.002,0,.032],k:.01}),l("piel","tibia",[.095,.512,.036],"tibia",[.095,.492,.036],[.026,.022,0],{k:.024}),l("piel","tibia",[.095,.47,.004],"tibia",[.095,.1,-.008],[.04,.026,0],{k:.02}),l("gemelo","femur",[.074,.515,-.026],"pie",[.09,.12,-.044],[.014,.009,.031],{arco:[-.012,0,-.024],k:.01,s:.62}),l("gemelo","femur",[.118,.515,-.026],"pie",[.098,.12,-.044],[.014,.009,.028],{arco:[.012,0,-.022],k:.008,s:.6}),l("gemelo","tibia",[.118,.4,-.012],"pie",[.1,.12,-.036],[.018,.01,.014],{arco:[.008,0,-.004],k:.012}),l("tibial","tibia",[.116,.465,.016],"pie",[.09,.115,.01],[.012,.009,.017],{arco:[.008,0,.01],k:.012,s:.65}),V("short","pelvis",[-.06,.945,-.01],[.06,.945,-.01],[.122,.122,.078],{f:.95,k:.004,fib:0,tipo:5}),V("short","pelvis",[-.035,1,-.004],[.035,1,-.004],[.112,.112,.023],{f:.9,k:.03,fib:0,tipo:5}),l("short","femur",[.092,.9,.004],"femur",[.102,.7,.01],[.11,.11,0],{k:.006,fib:0,tipo:4}),l("zapato","pie",[.095,.05,-.034],"pie",[.094,.046,.06],[.038,.038,0],{k:.02,fib:0}),l("zapato","pie",[.09,.036,.07],"pie",[.091,.03,.132],[.041,.032,0],{f:.85,n:[0,1,0],k:.03,fib:0}),l("zapato","pie",[.095,.1,-.014],"pie",[.095,.065,-.018],[.037,.038,0],{k:.02,fib:0}),l("suela","pie",[.095,.013,-.036],"pie",[.09,.013,.132],[.036,.04,0],{n:[0,1,0],f:.36,k:.002,fib:0})}const j0=.4,A={nombre:"Press plano",material:"Mancuernas y banco plano",musculos:[["Pectoral mayor","principal"],["Tríceps","secundario"],["Deltoides anterior","secundario"]],activos:{pectoral:[1,0],triceps:[.72,1],deltAnt:[.78,1]},ciclo:5,camara:{centro:[0,.6,-.27],dist:2.6,az:130,el:39},vistas:{Pecho:[130,39],Lateral:[90,10],Frontal:[32,42]},fase(e){return e<.1?{a:1,e:.66,x:["Arriba","Brazos casi extendidos"]}:e<.52?{a:1-x0((e-.1)/.42),e:E(.66,.78,x0((e-.1)/.42)),x:["Baja","Inspira y controla"]}:e<.58?{a:0,e:E(.78,1,(e-.52)/.06),x:["Abajo","Antebrazos verticales"]}:e<.9?{a:x0((e-.58)/.32),e:E(1,.8,x0((e-.58)/.32)),x:["Sube","Espira y empuja"]}:{a:1,e:E(.8,.66,(e-.9)/.1),x:["Arriba","Brazos casi extendidos"]}},pose(e,t){const{a:o}=this.fase(t),s=Math.sin(Math.PI*o);e.tronco([0,j0+.112,0],q0([[1,0,0],[0,0,-1],[0,1,0]],r0(7)),{lumbar:r0(-4),torax:r0(-8-(1-o)*1.5),cuello:r0(2),cabeza:r0(4)});for(const n of[1,-1]){const r=R(E(-10,81,o)),c=R(E(30,20,o)),u=R(E(20,4,o));e.brazo(n,{desp:[n*E(0,-.006,o),0,E(-.012,.012,o)],u:[n*Math.cos(r)*Math.cos(c),Math.sin(r),Math.cos(r)*Math.sin(c)],f:[n*E(.02,-.17,o),1,E(-.03,-.05,o)],palma:[n*Math.sin(u),0,Math.cos(u)],muneca:-6}),e.pierna(n,{tobillo:[n*.285,.085,.355],polo:[n*.3,.7,.6],punta:[n*.36,0,1]})}},objetos(e,t,o,s){t("tapizado",[0,j0-.035,-.93],[0,j0-.035,.1],.135,.035,[0,1,0],.018),t("acero",[0,j0-.09,-.86],[0,j0-.09,.03],.024,.018,[0,1,0],.004);for(const n of[-.76,-.07]){t("acero",[0,.02,n],[0,j0-.1,n],.022,.022,[0,0,1],.004),t("acero",[-.2,.018,n],[.2,.018,n],.022,.016,[0,1,0],.004);for(const r of[1,-1])t("goma",[r*.17,.018,n],[r*.215,.018,n],.026,.0175,[0,1,0],.005)}for(const n of[1,-1]){const r=e.pt("mano",n,b0([.191,.797,.022],n)),c=e.dir("mano",n,[1,0,0]),u=e.dir("mano",n,[0,1,0]),v=P=>Q(r,j(c,P));o("cromo",v(-.08),v(.08),.0145,.003);for(const P of[1,-1])s("goma",v(P*.072),v(P*.158),.052,.008,u),o("cromo",v(P*.156),v(P*.1595),.026,.001)}}},k0=6,f1=384,I=16,L=1024,E0=new Float32Array(k0*4*f1);let O0=0;const H0=(...e)=>{E0.set(e,O0*k0*4),O0++},S1=(e,t,o,s,n,r,c)=>{const u=Math.hypot(s,n);H0(...t,u,...o,0,s,n,c,0,0,0,0,1,...r,1,J[e],0,u,0)},H1=(e,t,o,s,n)=>H0(...t,s*1.02,...o,0,s,0,n,0,0,0,0,1,0,1,0,2,J[e],0,s*1.02,0),I0=(e,t,o,s,n,r)=>H0(...t,s*1.2,...o,0,s,0,n,0,0,0,0,1,...r,3,J[e],0,s*1.2,0);function V1(e,t,o){O0=0;const s=t.fase?t.fase(o).e:0,n=new Float32Array(64);for(const c in t.activos)n[J[c]*2]=t.activos[c][0]*s,n[J[c]*2+1]=t.activos[c][1];const r=e.de("torax",0);for(const c of z0){const u=e.pt(c.ha,c.s,c.A),v=e.pt(c.hb,c.s,c.B),P=e.de(c.ha,c.s).R,T=e.de(c.hb,c.s).R;let y=o0(s0(P,c.arco),s0(T,c.arco),c.pf),n0=h(o0(s0(P,c.n),s0(T,c.n),c.pf));if(c.env){const m=Q(o0(u,v,.5),y),d=v0(m,r.P),p=[D0(d,r.R[0]),D0(d,r.R[1]),D0(d,r.R[2])],b=.016,g=Math.hypot(p[0]/.128,(p[2]-b)/.094);if(g<1.02){const x=1.02/Math.max(g,.2)-1;y=Q(y,Q(j(r.R[0],p[0]*x),j(r.R[2],(p[2]-b)*x)))}}const u0=B0(v0(v,u))||1e-4;let e0=c.fib?K(Math.pow(c.L0/u0,c.vol),.84,1.25)*(1+.07*n[c.g*2]):1;const[a1,a,i]=c.r,f=(Math.max(a1,a)+Math.max(i,0))*e0*Math.max(1,c.f)+B0(y);H0(...u,f+Math.abs(c.k)+(c.g===J.short?.035:0),...v,c.k,a1*e0,a*e0,i*e0,c.f,...y,c.sk,...n0,c.tipo,c.g,c.fib,f,/pelvis|lumbar|femur/.test(c.ha)?1:0)}return t.objetos&&t.objetos(e,S1,H1,I0),n}const Y=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`,$=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp usampler2D;
uniform sampler2D uP;uniform int uN;
uniform vec3 uO,uX,uY,uZ;uniform vec3 uT;uniform vec2 uR; /* cámara: tan x, tan y, ortográfica */
void rayo(vec2 px,out vec3 ro,out vec3 rd){vec2 q=(px/uR*2.-1.)*uT.xy;
  if(uT.z>.5){ro=uO+uX*q.x+uY*q.y;rd=uZ;}else{ro=uO;rd=normalize(uZ+uX*q.x+uY*q.y);}}
vec4 P(int i,int j){return texelFetch(uP,ivec2(j,i),0);}
`,y0=$+`
uniform float uM;
layout(location=0) out uvec4 a;layout(location=1) out uvec4 b;layout(location=2) out uvec4 c4;layout(location=3) out uvec2 z;
void main(){
  vec3 ro,rd;vec2 c=gl_FragCoord.xy*${I}.;rayo(c,ro,rd);
  float ap=length(uT.xy/uR)*${I}.*1.08,fix=0.;if(uT.z>.5){fix=ap;ap=0.;}
  uint w[12];for(int i=0;i<12;i++)w[i]=0u;float nr=1e9,fr=0.;
  for(int i=0;i<uN;i++){
    vec4 A=P(i,0),B=P(i,1);float R=uM>0.?P(i,5).z+uM:A.w+.002;
    vec3 ba=B.xyz-A.xyz,o=ro-A.xyz;float bb=dot(rd,ba),cc=dot(ba,ba),d=dot(rd,o),e=dot(ba,o),D=cc-bb*bb;
    float u=D<1e-9?0.:clamp((e-bb*d)/D,0.,1.),s=u*bb-d;
    if(length(o+rd*s-ba*u)<R+fix+ap*(max(s,0.)+R)){
      w[i>>5]|=1u<<uint(i&31);float sa=-d,sb=sa+bb;nr=min(nr,min(sa,sb)-R);fr=max(fr,max(sa,sb)+R);}
  }
  a=uvec4(w[0],w[1],w[2],w[3]);b=uvec4(w[4],w[5],w[6],w[7]);c4=uvec4(w[8],w[9],w[10],w[11]);z=uvec2(floatBitsToUint(max(nr,.0)),floatBitsToUint(fr));
}`,c0=`
uniform usampler2D uA,uB,uK,uD;
uint W[12];
void lee(uvec4 a,uvec4 b,uvec4 c){W[0]=a.x;W[1]=a.y;W[2]=a.z;W[3]=a.w;W[4]=b.x;W[5]=b.y;W[6]=b.z;W[7]=b.w;W[8]=c.x;W[9]=c.y;W[10]=c.z;W[11]=c.w;}
void losa(ivec2 c,out float nr,out float fr){lee(texelFetch(uA,c,0),texelFetch(uB,c,0),texelFetch(uK,c,0));
  uvec2 z=texelFetch(uD,c,0).xy;nr=uintBitsToFloat(z.x);fr=uintBitsToFloat(z.y);}
int bajo(uint l){return (floatBitsToInt(float(l))>>23)-127;}
float gt,gw,gc;vec3 gs;
float huso(vec3 p,vec3 A,vec3 B,vec4 r,vec4 bw,vec3 n){
  vec3 ba=B-A;float t=clamp(dot(p-A,ba)/dot(ba,ba),0.,1.);
  vec3 c=A+ba*t+bw.xyz*(4.*t*(1.-t)),g=ba+bw.xyz*(4.*(1.-2.*t));
  t=clamp(t+dot(p-c,g)/dot(g,g),0.,1.);
  c=A+ba*t+bw.xyz*(4.*t*(1.-t));g=ba+bw.xyz*(4.*(1.-2.*t));
  vec3 d=p-c;vec3 gn=normalize(g+1e-6);n=normalize(n-gn*dot(n,gn));
  float tt=pow(t,bw.w),be=4.*tt*(1.-tt);be*=.45+.55*be;
  float R=mix(r.x,r.y,t)+r.z*be,f=r.w,dn=dot(d,n);vec3 dp=d-n*dn;float pp=dot(dp,dp);
  float k0=sqrt(pp+dn*dn/(f*f))/R,k1=sqrt(pp+dn*dn/(f*f*f*f))/(R*R);
  gt=t;gs=cross(gn,n);gw=dot(d,gs)/R;
  return k1<1e-3?-R*f:k0*(k0-1.)/k1;
}
float solido(int tipo,vec3 p,vec3 A,vec3 B,vec4 r,vec3 n){
  vec3 ba=B-A;float L=length(ba);vec3 x=ba/L,d=p-(A+B)*.5;float rd=r.z;
  if(tipo==1){vec3 q=abs(vec3(dot(d,cross(n,x)),dot(d,n),dot(d,x)))-vec3(r.x,r.y,L*.5)+rd;
    return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-rd;}
  float a=dot(d,x);vec2 q;
  if(tipo==2)q=vec2(length(d-x*a)-r.x,abs(a)-L*.5)+rd;
  else{vec2 h=abs(vec2(dot(d,cross(n,x)),dot(d,n)));const vec3 k=vec3(-.8660254,.5,.57735);
    h-=2.*min(dot(k.xy,h),0.)*k.xy;float rr=r.x-rd;h-=vec2(clamp(h.x,-k.z*rr,k.z*rr),rr);
    q=vec2(length(h)*sign(h.y),abs(a)-L*.5+rd);}
  return min(max(q.x,q.y),0.)+length(max(q,0.))-rd;
}
float pieza(int i,vec3 p,vec4 A,vec4 B){
  vec4 r=P(i,2),n=P(i,4);int tipo=int(n.w+.5);gt=.5;gw=0.;
  if(tipo==0||tipo>3){vec3 x=normalize(B.xyz-A.xyz);float c=r.z;if(tipo==5)r.z=0.;
    float d=huso(p,A.xyz,B.xyz,r,P(i,3),n.xyz);gc=-1.;
    if(tipo==4)gc=dot(p-B.xyz,x);else if(tipo==5)gc=dot(p-(A.xyz+B.xyz)*.5,cross(n.xyz,x))-c; /* corte recto de la tela */
    return tipo>3?max(d,gc):d;}
  return solido(tipo,p,A.xyz,B.xyz,r,n.xyz);
}
float segm(vec3 p,vec3 A,vec3 B){vec3 q=p-A,b=B-A;return length(q-b*clamp(dot(q,b)/dot(b,b),0.,1.));}
float mapa(vec3 p,float lim){ /* lo que quede más lejos de lim ni se evalúa */
  float d=1e3;
  for(int j=0;j<uN+31>>5;j++){uint w=W[j];while(w!=0u){uint l=w&(~w+1u);w^=l;int i=j*32+bajo(l);
    vec4 A=P(i,0),B=P(i,1);if(segm(p,A.xyz,B.xyz)-A.w>min(d,lim))continue;
    float b=pieza(i,p,A,B),k=B.w;
    if(k<0.){float h=max(-k-abs(-b-d),0.)/-k;d=max(d,-b)-h*h*k*.25;}
    else{float h=k>0.?max(k-abs(d-b),0.)/k:0.;d=min(d,b)-h*h*k*.25;}
  }}return min(d,lim);
}
float mapaR(vec3 p,float lim){
  float d=1e3;
  for(int j=0;j<uN+31>>5;j++){uint w=W[j];while(w!=0u){uint l=w&(~w+1u);w^=l;int i=j*32+bajo(l);
    vec4 A=P(i,0),B=P(i,1);float q=segm(p,A.xyz,B.xyz)-A.w;if(q>min(d,lim))continue;if(q>.02){d=q;continue;}
    float b=pieza(i,p,A,B),k=B.w;
    if(k<0.){float h=max(-k-abs(-b-d),0.)/-k;d=max(d,-b)-h*h*k*.25;}
    else{float h=k>0.?max(k-abs(d-b),0.)/k:0.;d=min(d,b)-h*h*k*.25;}
  }}return min(d,lim);
}
float marcha(vec3 ro,vec3 rd,float nr,float fr,float px,int N){
  float t=nr,d=1e3;for(int i=0;i<N;i++){d=mapaR(ro+rd*t,d*2.+.01);if(d<px*t+1e-4)return t;t+=max(d*.86,px*t*.7);if(t>fr)return -1.;}
  return d<px*t*1.5?t:-1.; /* rayos rasantes que agotan los pasos */
}
`,y1=$+c0+`
layout(location=0) out uint o;
void main(){float nr,fr;losa(ivec2(gl_FragCoord.xy)/${I},nr,fr);o=floatBitsToUint(1e6);if(fr<=0.)return;
  vec3 ro,rd;rayo(gl_FragCoord.xy,ro,rd);float t=marcha(ro,rd,nr,fr,.0004,40);if(t>0.)o=floatBitsToUint(t);}`,M1=$+c0+`
layout(location=0) out uint o;
void main(){vec2 c=floor(gl_FragCoord.xy)*4.+2.;float nr,fr;losa(ivec2(c)/${I},nr,fr);o=floatBitsToUint(-1.);if(fr<=0.)return;
  vec3 ro,rd;rayo(c,ro,rd);float t=marcha(ro,rd,nr,fr,uT.y/uR.y*6.4,64);if(t>0.)o=floatBitsToUint(t);}`,u1=$+c0+`
uniform usampler2D uQ,uS,wA,wB,wK,wD;
bool ancha(ivec2 c){if(uintBitsToFloat(texelFetch(wD,c,0).y)<=0.)return false;lee(texelFetch(wA,c,0),texelFetch(wB,c,0),texelFetch(wK,c,0));return true;}
uniform vec3 lO,lX,lY,lZ;uniform float lT;
uniform vec3 uC[32];uniform vec2 uE[32];uniform vec2 uPul;
out vec4 o;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 normal(vec3 p,float e){vec2 k=vec2(1,-1);
  return normalize(k.xyy*mapa(p+k.xyy*e,.06)+k.yyx*mapa(p+k.yyx*e,.06)+k.yxy*mapa(p+k.yxy*e,.06)+k.xxx*mapa(p+k.xxx*e,.06));}
/* material: color mezclado en las uniones y dirección de la fibra del músculo dominante */
vec3 mCol;float mAct,mFib,mT,mW,mSur;vec3 mS;int mId;float mPz,mCub;
void material(vec3 p){
  float d=1e3;mCol=uC[0];mAct=0.;mFib=0.;mT=.5;mW=0.;mSur=0.;mS=vec3(1,0,0);mId=0;mPz=0.;mCub=1.;
  for(int j=0;j<uN+31>>5;j++){uint w=W[j];while(w!=0u){uint l=w&(~w+1u);w^=l;int i=j*32+bajo(l);
    vec4 A=P(i,0),B=P(i,1);if(segm(p,A.xyz,B.xyz)-A.w>d)continue;
    float b=pieza(i,p,A,B),k=B.w;
    if(k<0.){float h=max(-k-abs(-b-d),0.)/-k;d=max(d,-b)-h*h*k*.25;continue;}
    vec4 q=P(i,5);int id=int(q.x+.5);
    float h=k>0.?max(k-abs(d-b),0.)/k:0.,m=.5*h*h,f=b<d?1.-m:m;bool dom=b<d;
    if(id==24){dom=dom||(mCub>.5&&b<.034&&gc<.0005);f=dom?1.:0.;}
    vec2 e=uE[id];float ten=smoothstep(.0,.16,gt)*smoothstep(1.,.80,gt);
    if(id==1)ten=smoothstep(-.10,.05,gt)*smoothstep(1.02,.86,gt);
    if(q.y<.9)ten=1.;
    float ac=e.x*mix(.25,1.,ten);
    vec3 c=uC[id];if(id>0&&id<22){c=mix(uC[0],c,.35+.65*ten);
      c=mix(c,mix(vec3(.50,.010,.010),vec3(.66,.125,.012),e.y),clamp(ac*1.12,0.,1.));}
    mCol=mix(mCol,c,f);mAct=mix(mAct,ac,f);
    mSur=max(mSur*(1.-f),id==24?0.:h*h*(1.-abs(2.*f-1.)));
    if(dom){mCub=q.w;mFib=q.y;mT=gt;mW=gw;mS=gs;mId=id;mPz=float(i);}
    d=min(d,b)-h*h*k*.25;
  }}
}
float sombra(vec3 p,vec3 n,float ig){
  p+=n*.006;vec3 q=p-lO;float z=dot(q,lZ);vec2 c=(vec2(dot(q,lX),dot(q,lY))/lT*.5+.5)*${L}.;
  if(any(lessThan(c,vec2(32)))||any(greaterThan(c,vec2(${L-32}))))return 1.;
  float esc=${L}./(2.*lT),bs=0.,bn=0.;float a0=ig*6.2831;
  for(int i=0;i<10;i++){float r=sqrt((float(i)+.5)/10.)*.075*esc,a=a0+float(i)*2.39996;
    float s=uintBitsToFloat(texelFetch(uS,ivec2(c+r*vec2(cos(a),sin(a))),0).x);if(s<z-.004){bs+=s;bn+=1.;}}
  if(bn<.5)return 1.;
  float pen=clamp((z-bs/bn)*.13,.0065,.075)*esc,l=0.;
  for(int i=0;i<20;i++){float r=sqrt((float(i)+.5)/20.)*pen,a=a0+float(i)*2.39996;
    float s=uintBitsToFloat(texelFetch(uS,ivec2(c+r*vec2(cos(a),sin(a))),0).x);l+=s<z-.004-r/esc*.6?0.:1.;}
  return l/20.;
}
float oclusion(vec3 p,vec3 n){float a=0.,s=1.;for(int i=1;i<=5;i++){float h=.006+.0026*float(i*i);a+=(h-mapa(p+n*h,h))*s;s*=.72;}
  return clamp(1.-a*9.,0.,1.);}
vec3 estudio(vec3 r){float s=smoothstep(.55,.8,r.y)*smoothstep(-.7,-.1,r.x)*smoothstep(.75,.3,r.x);
  return mix(vec3(.018,.022,.026),vec3(.11,.13,.15),smoothstep(-.4,.9,r.y))+vec3(1.5,1.42,1.3)*s+vec3(.5,.62,.75)*smoothstep(.75,.95,-r.z*.8+r.x*.6);}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
void main(){
  vec3 ro,rd;rayo(gl_FragCoord.xy,ro,rd);float nr,fr;losa(ivec2(gl_FragCoord.xy)/${I},nr,fr);
  float px=uT.y/uR.y,t0=fr>0.?uintBitsToFloat(texelFetch(uQ,ivec2(gl_FragCoord.xy)/4,0).x):-1.,
    t=t0>0.?marcha(ro,rd,t0*(1.-px*7.),fr,px*.6,110):-1.;
  float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float ts=rd.y<0.?-ro.y/rd.y:-1.;bool suelo=ts>0.&&(t<0.||ts<t);
  vec2 v=gl_FragCoord.xy/uR;
  vec3 fondo=mix(vec3(.0100,.0150,.0190),vec3(.030,.043,.052),smoothstep(1.05,.15,length((v-vec2(.5,.52))*vec2(1.25,1.))));
  vec3 L=-lZ,col=fondo;
  if(suelo){
    vec3 p=ro+rd*ts,n=vec3(0,1,0);float s=sombra(p,n,ig),ao=ancha(ivec2(gl_FragCoord.xy)/${I})?oclusion(p,n):1.;
    float r=length(p.xz-vec2(0,-.3));float luz=smoothstep(2.5,.2,r);
    vec3 base=vec3(.050,.066,.076)*(1.+.10*(ruido(p.xz*340.)-.5));
    vec3 c=base*(luz*1.9*mix(.24,1.,s)+.10)*mix(.35,1.,ao);
    col=mix(fondo,c,smoothstep(3.1,.9,r));
  }else if(t>0.){
    vec3 p=ro+rd*t;material(p);
    vec3 n=normal(p,max(.0007,px*t*.8));ancha(ivec2(gl_FragCoord.xy)/${I});float ao=oclusion(p,n);
    float rug=.52,esp=.035;vec3 base=mCol;
    if(mId<23){
      /* estrías de la fibra muscular */
      float am=mFib*(.30+.70*clamp(mAct*1.4,0.,1.))*smoothstep(.0,.12,mT)*smoothstep(1.,.86,mT);
      if(am>0.){float fr=mId==1?15.:19.;vec2 q=vec2(mW*fr*.5+mPz*3.7+sin(mT*7.)*.10,mT*3.2);float e=.10;
        float a=ruido(q)+.5*ruido(q*vec2(2.7,1.6)+9.),b=ruido(q+vec2(e,0))+.5*ruido((q+vec2(e,0))*vec2(2.7,1.6)+9.);
        float vis=smoothstep(.0045,.0012,px*t);
        n=normalize(n-mS*(b-a)/e*.20*am*vis);base*=1.+(a-.75)*mix(.45,.85,clamp(mAct,0.,1.))*am*vis;}
      base*=1.-.30*mSur;rug=mix(.50,.40,mAct);esp=.032;
    }else if(mId==24){rug=.85;esp=.02;base*=.92+.16*ruido(p.xy*900.);}
    else if(mId==27){rug=.62;esp=.03;}
    else if(mId==28){rug=.40;esp=.05;}
    else if(mId==29){rug=.55;esp=.045;base*=.9+.2*ruido(p.xz*700.);}
    float nl=dot(n,L),s=nl>-.2?sombra(p,n,ig):0.;vec3 V=-rd,H=normalize(L+V);float nv=max(dot(n,V),0.);
    bool cuerpo=mId<23;
    vec3 env=cuerpo?(mId==0?vec3(.16,.09,.07):vec3(.26,.10,.06)):vec3(0.);
    vec3 dif=clamp((vec3(nl)+env)/(1.+env),0.,1.)*mix(s,1.,0.);
    dif=mix(dif,dif*vec3(1.0,.92,.88),.0);
    vec3 luz=vec3(1.68,1.55,1.40)*dif;
    vec3 cielo=mix(vec3(.10,.085,.08),vec3(.20,.245,.29),n.y*.5+.5);
    vec3 rel=normalize(uX*.75+uY*.15-uZ*.55);                       /* relleno pegado a la cámara */
    luz+=cielo*ao+vec3(.34,.33,.32)*max(dot(n,rel),0.)*ao;
    vec3 oc=mix(cuerpo?vec3(ao)*mix(vec3(1.),vec3(1.0,.93,.90),1.-ao):vec3(ao),vec3(1.),.0);
    col=base*luz*mix(vec3(1.),oc,.72);
    float fz=pow(1.-nv,5.);
    col+=vec3(1.9,1.8,1.7)*ggx(max(dot(n,H),0.),rug*rug)*(esp+(1.-esp)*pow(1.-max(dot(H,V),0.),5.))*max(nl,0.)*s*.9;
    vec3 r2=reflect(rd,n);
    if(mId==30)col=estudio(r2)*vec3(.80,.82,.85)*mix(.3,1.,ao)*(.75+.25*s)*1.25;
    else col+=estudio(r2)*(esp+.35*fz)*ao*(cuerpo?.55:.9);
    float con=pow(1.-nv,3.)*max(dot(n,normalize(vec3(-lX.x*.2-.55,.55,-.75))),0.);
    col+=(cuerpo?mix(vec3(.55,.66,.74),vec3(1.0,.42,.30),clamp(mAct,0.,1.)):vec3(.25,.31,.36))*con*1.15*ao;
    col+=base*clamp(mAct,0.,1.)*uPul.x*.30*(.4+.6*ao);               /* brillo del músculo que trabaja */
  }
  col*=1.12;col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1);
}`,w1=`#version 300 es
precision highp float;uniform sampler2D uI;uniform vec2 uR;out vec4 o;
float l(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 e=1./vec2(textureSize(uI,0)),u=gl_FragCoord.xy/uR;vec3 m=texture(uI,u).rgb;
  float a=l(texture(uI,u+vec2(-1,-1)*e).rgb),b=l(texture(uI,u+vec2(1,-1)*e).rgb),c=l(texture(uI,u+vec2(-1,1)*e).rgb),d=l(texture(uI,u+vec2(1,1)*e).rgb),g=l(m);
  float mn=min(g,min(min(a,b),min(c,d))),mx=max(g,max(max(a,b),max(c,d)));
  vec2 v=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);
  v=clamp(v/(min(abs(v.x),abs(v.y))+r),-8.,8.)*e;
  vec3 A=.5*(texture(uI,u+v*(1./3.-.5)).rgb+texture(uI,u+v*(2./3.-.5)).rgb),B=A*.5+.25*(texture(uI,u-v*.5).rgb+texture(uI,u+v*.5).rgb);
  float k=l(B);o=vec4(mx-mn<.02?m:(k<mn||k>mx?A:B),1);
  o.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}`,V0=e=>[1,3,5].map(t=>Math.pow(parseInt(e.slice(t,t+2),16)/255,2.2)),m1=new Float32Array(96),Z=(e,t)=>m1.set(V0(t),J[e]*3);for(let e=0;e<22;e++)m1.set(V0("#985c4d"),e*3);Z("piel","#b9aa9d"),Z("hueso","#b9aa9d"),Z("cuello","#b39486"),Z("short","#26323a"),Z("zapato","#39464e"),Z("suela","#d9d5cb"),Z("tapizado","#2a343a"),Z("acero","#6b767c"),Z("goma","#23282b"),Z("cromo","#cfd6da");class _1{constructor(t){const o=this.gl=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!o)throw Error("sin WebGL 2");this.lienzo=t,o.bindVertexArray(o.createVertexArray()),this.pr={losa:this.prog(y0),sombra:this.prog(y1),cono:this.prog(M1),final:this.prog(u1),aa:this.prog(w1)},this.tP=this.tex(o.RGBA32F,k0,f1);const s=L/I;this.lS=this.losas(s,s),this.sm=this.destino([[o.R32UI,L,L]])}prog(t){const o=this.gl,s=o.createProgram();for(const[r,c]of[[o.VERTEX_SHADER,Y],[o.FRAGMENT_SHADER,t]]){const u=o.createShader(r);if(o.shaderSource(u,c),o.compileShader(u),!o.getShaderParameter(u,o.COMPILE_STATUS))throw Error(o.getShaderInfoLog(u));o.attachShader(s,u)}if(o.linkProgram(s),!o.getProgramParameter(s,o.LINK_STATUS))throw Error(o.getProgramInfoLog(s));const n={};for(let r=0,c=o.getProgramParameter(s,o.ACTIVE_UNIFORMS);r<c;r++){const u=o.getActiveUniform(s,r).name;n[u.replace("[0]","")]=o.getUniformLocation(s,u)}return{p:s,u:n}}tex(t,o,s,n){const r=this.gl,c=r.createTexture();r.bindTexture(r.TEXTURE_2D,c),r.texStorage2D(r.TEXTURE_2D,1,t,o,s);for(const u of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,u,n||r.NEAREST);for(const u of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,u,r.CLAMP_TO_EDGE);return c}destino(t){const o=this.gl,s=o.createFramebuffer(),n=t.map(r=>this.tex(...r));return o.bindFramebuffer(o.FRAMEBUFFER,s),n.forEach((r,c)=>o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+c,o.TEXTURE_2D,r,0)),o.drawBuffers(n.map((r,c)=>o.COLOR_ATTACHMENT0+c)),{f:s,t:n,w:t[0][1],h:t[0][2]}}losas(t,o){const s=this.gl;return this.destino([[s.RGBA32UI,t,o],[s.RGBA32UI,t,o],[s.RGBA32UI,t,o],[s.RG32UI,t,o]])}libera(t){t&&(t.t.forEach(o=>this.gl.deleteTexture(o)),this.gl.deleteFramebuffer(t.f))}medida(t,o){if(this.w===t&&this.h===o)return;const s=this.gl;this.w=t,this.h=o,this.libera(this.lC),this.libera(this.lW),this.libera(this.lQ),this.libera(this.img),this.lC=this.losas(Math.ceil(t/I),Math.ceil(o/I)),this.lW=this.losas(this.lC.w,this.lC.h),this.lQ=this.destino([[s.R32UI,Math.ceil(t/4),Math.ceil(o/4)]]),this.img=this.destino([[s.RGBA8,t,o,s.LINEAR]])}pasa(t,o,s,n){const r=this.gl,{p:c,u}=this.pr[t];r.useProgram(c),r.bindFramebuffer(r.FRAMEBUFFER,o?o.f:null);const v=o?o.w:this.lienzo.width,P=o?o.h:this.lienzo.height;r.viewport(0,0,v,P),s.forEach(([T,y],n0)=>{r.activeTexture(r.TEXTURE0+n0),r.bindTexture(r.TEXTURE_2D,y),r.uniform1i(u[T],n0)}),u.uN&&r.uniform1i(u.uN,O0);for(const T in n)if(u[T]){const y=n[T];typeof y=="number"?r.uniform1f(u[T],y):T==="uC"?r.uniform3fv(u[T],y):T==="uE"||y.length===2?r.uniform2fv(u[T],y):r.uniform3fv(u[T],y)}r.drawArrays(r.TRIANGLES,0,3)}dibuja(t,o,s){const n=this.gl,{w:r,h:c}=this;n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tP),n.texSubImage2D(n.TEXTURE_2D,0,0,0,k0,f1,n.RGBA,n.FLOAT,E0);const u=h([.95,-1,-.3]),v=h(a0([0,0,1],u)),P=a0(u,v),T=1.45,y=v0(t.foco,j(u,3)),n0={uO:y,uX:v,uY:P,uZ:u,uT:[T,T,1],uR:[L,L]},u0=(a1,a=["uA","uB","uK","uD"])=>a.map((i,f)=>[i,a1.t[f]]);this.pasa("losa",this.lS,[["uP",this.tP]],{...n0,uM:0}),this.pasa("sombra",this.sm,[["uP",this.tP],...u0(this.lS)],n0);const e0={uO:t.O,uX:t.X,uY:t.Y,uZ:t.Z,uT:[t.tan*r/c,t.tan,0],uR:[r,c]};this.pasa("losa",this.lC,[["uP",this.tP]],{...e0,uM:0}),this.pasa("losa",this.lW,[["uP",this.tP]],{...e0,uM:.072}),this.pasa("cono",this.lQ,[["uP",this.tP],...u0(this.lC)],e0),this.pasa("final",this.img,[["uP",this.tP],...u0(this.lC),...u0(this.lW,["wA","wB","wK","wD"]),["uS",this.sm.t[0]],["uQ",this.lQ.t[0]]],{...e0,lO:y,lX:v,lY:P,lZ:u,lT:T,uC:m1,uE:o,uPul:[s,0]}),this.pasa("aa",null,[["uI",this.img.t[0]]],{uR:[this.lienzo.width,this.lienzo.height]})}}const A1=(e,t,o,s,n)=>{const r=R(o),c=R(s),u=[Math.sin(r)*Math.cos(c),Math.sin(c),Math.cos(r)*Math.cos(c)],v=j(u,-1),P=h(a0(v,[0,1,0]));return{O:Q(e,j(u,t)),X:P,Y:a0(P,v),Z:v,tan:n,foco:e}},D=A,X0=D.camara,Q0=document.getElementById(ut)||document.body.appendChild(document.createElement("div")),L1={principal:"#ef4a34",secundario:"#ee8630"};Q0.innerHTML="<style>"+ht+'</style><div class="fv"><div class="fv-e"><canvas role="img" aria-label="Maniquí anatómico: '+D.nombre+'"></canvas><div class="fv-t"><b>'+D.nombre+"</b><span>"+D.material+'</span></div><div class="fv-f"><b></b><span></span></div></div><div class="fv-m"><button class="fv-b" type="button">Pausar</button><div class="fv-p" role="tablist" aria-label="Vista">'+Object.keys(D.vistas).map((e,t)=>'<button type="button" role="tab" aria-selected="'+!t+'">'+e+"</button>").join("")+'</div><label>Velocidad <input type="range" min=".5" max="2" step=".25" value="1"></label></div><div class="fv-m fv-l">'+D.musculos.map(([e,t])=>'<span><i style="background:'+L1[t]+'"></i>'+e+"</span>").join("")+"</div></div>";const W0=e=>Q0.querySelector(e),t0=W0("canvas"),D1=[...Q0.querySelectorAll("[role=tab]")],p1=W0("input"),R1=e=>((e+180)%360+360)%360-180;let K0=!1,J0=!0,t1=0,h1=0,R0=X0.az,d1=X0.el,T1=R0,v1=d1,N0=null,P1=!1,U1="",b1=1,Y0=0,F1=0,j1=1,B1=1;const Q1={Lateral:1.06,Frontal:1.2},e1=new _1(t0),O1=new G0;G1(),W0(".fv-b").onclick=e=>{K0=!K0,e.currentTarget.textContent=K0?"Reanudar":"Pausar"};const X1=e=>D1.forEach((t,o)=>t.setAttribute("aria-selected",o===e));D1.forEach((e,t)=>e.onclick=()=>{const[o,s]=D.vistas[e.textContent];T1=R0+R1(o-R0),v1=s,j1=Q1[e.textContent]||1,P1=!1,X1(t)}),t0.onpointerdown=e=>{N0=[e.clientX,e.clientY],t0.setPointerCapture(e.pointerId)},t0.onpointermove=e=>{N0&&(T1-=(e.clientX-N0[0])*.4,v1=K(v1+(e.clientY-N0[1])*.3,3,86),N0=[e.clientX,e.clientY],P1=!0,X1(-1))},t0.onpointerup=t0.onpointercancel=()=>N0=null,"IntersectionObserver"in window&&new IntersectionObserver(e=>J0=e[e.length-1].isIntersecting).observe(Q0);const W1=e=>{requestAnimationFrame(W1);const t=e-h1,o=Math.min(t,100);if(h1=e,K0||(t1+=o/1e3*p1.value),!J0)return;const s=t1/D.ciclo%1,n=D.fase(s);n.x[0]!==U1&&(U1=n.x[0],W0(".fv-f b").textContent=n.x[0],W0(".fv-f span").textContent=n.x[1]),++F1>40&&t<250&&(t>25?Y0++:Y0>0&&(Y0-=.2),Y0>14&&b1>.4&&(b1*=.84,Y0=0));const r=t0.getBoundingClientRect(),c=Math.min(devicePixelRatio||1,2),u=Math.round(r.width*c),v=Math.round(r.height*c);if(u<32||v<32)return;(t0.width!==u||t0.height!==v)&&(t0.width=u,t0.height=v);const P=b1*Math.min(1,Math.sqrt(2e6/(u*v)));e1.medida(Math.max(16,Math.round(u*P)),Math.max(16,Math.round(v*P)));const T=1-Math.exp(-o*.008);R0+=(T1-R0)*T,d1+=(v1-d1)*T,B1+=(j1-B1)*T,D.pose(O1,s);const y=V1(O1,D,s);e1.dibuja(A1(X0.centro,B1*X0.dist*Math.max(1,1.15/(u/v)),R0+(P1?0:5*Math.sin(t1*.3)),d1,Math.tan(R(15))),y,(n.e-.66)/.34)};requestAnimationFrame(W1)})()}catch(Q){console.warn("Fitness 3D: sin WebGL 2, paso a la versión 2D",Q);const v0=document.getElementById(ut)||document.body.appendChild(document.createElement("div"));v0.innerHTML='<style>#fv3d{font:14px/1.5 system-ui}#fv3d .e{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#1b252c;color:#eef1f2;text-shadow:0 1px 6px #10181d}#fv3d canvas{width:100%;height:100%;display:block}#fv3d .t,#fv3d .p{position:absolute;padding:16px 20px;font-size:17px;font-weight:600}#fv3d .t{top:0;font-size:24px;line-height:1.2}#fv3d .p{right:0;bottom:0;text-align:right}#fv3d small{display:block;font-size:13px;font-weight:400}#fv3d .m{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin-top:12px}#fv3d button{font:inherit;color:inherit;background:#8883;border:0;border-radius:9px;padding:9px 14px}#fv3d input{vertical-align:middle;width:110px;accent-color:#ef4a34}@media(max-width:520px){#fv3d .e{aspect-ratio:1}}</style><div id="fv3d"><div class="e"><canvas role="img" aria-label="Maniquí anatómico haciendo press plano con mancuernas"></canvas><div class="t">Press plano<small>Mancuernas y banco plano</small></div><div class="p"><span data-f="f"></span><small data-f="d"></small></div></div><div class="m"><button data-f="p">Pausar</button><button data-f="v">Cambiar vista</button><label>Cámara <input data-f="c" type="range" min="-180" max="180" value="130"></label><label>Velocidad <input data-f="s" type="range" min=".5" max="2" step=".25" value="1"></label></div><div class="m"><span><b style="color:#ef4a34">● </b>Pectoral mayor</span><span><b style="color:#ee8630">● </b>Tríceps y deltoides anterior</span></div></div>',(()=>{const j=document.getElementById("fv3d"),D0=a=>j.querySelector(a),a0=D0("canvas"),B0=a0.getContext("2d"),h=(a,i,f=1)=>[a[0]+i[0]*f,a[1]+i[1]*f,a[2]+i[2]*f],E=(a,i)=>a[0]*i[0]+a[1]*i[1]+a[2]*i[2],o0=(a,i)=>[a[1]*i[2]-a[2]*i[1],a[2]*i[0]-a[0]*i[2],a[0]*i[1]-a[1]*i[0]],K=(a,i)=>[a[0]*i,a[1]*i,a[2]*i],x0=a=>Math.hypot(...a),R=a=>K(a,1/(x0(a)||1)),s0=(a,i)=>R(h(a,i,-E(a,i))),q0=(a,i)=>h(h(K(a[0],i[0]),a[1],i[1]),a[2],i[2]),U0=(a,i)=>i.map(f=>q0(a,f)),i0=(a,i,f)=>a+(i-a)*f,r0=(a,i=0,f=1)=>a<i?i:a>f?f:a,l1=(a,i,f)=>(f=r0((f-a)/(i-a)),f*f*(3-2*f)),Z1=a=>a*a*a*(a*(a*6-15)+10),l0=Math.PI/180,A0=(a,i=Math.cos(a*l0),f=Math.sin(a*l0))=>[[1,0,0],[0,i,f],[0,-f,i]],b0=(a,i,f)=>(a=R(a),f=R(o0(a,i)),[f,a,o0(f,a)]),I1=(a,i,f)=>(a=R(a),f=R(o0(i,a)),[o0(a,f),a,f]),C1={p:[0,.95,0],l:[0,1.08,-.03],t:[0,1.22,-.03],k:[0,1.49,-.045],c:[0,1.6,-.015],e:[.19,1.43,-.012],h:[.19,1.43,-.012],a:[.19,1.13,-.012],m:[.19,.87,-.012],f:[.095,.93,0],i:[.095,.5,0],z:[.095,.08,-.01]};let f0={};const g0=(a,i)=>[a[0]*i,a[1],a[2]],G0=(a,i)=>f0[a+i]||f0[a],J=(a,i,f)=>{const m=G0(a,i);return h(m.P,q0(m.R,h(f,m.J,-1)))},z0=(a,i,f,m)=>f0[a+i]={P:f,R:m,J:g0(C1[a],i||1)},l=(a,i,f,m,d)=>{const p=G0(a,f),b=J(a,f,g0(C1[i],f||1));z0(i,f,d?h(b,q0(p.R,d)):b,m?U0(p.R,m):p.R)},V=(a,i,f,m,d)=>{l("t","e",a,0,i);const p=f0["e"+a].P,b=b0(K(f=R(f),-1),h(m=R(m),f,-E(m,f))),g=h(p,f,.3),x=K(m,-1);z0("h",a,p,b),z0("a",a,g,I1(x,b[0])),z0("m",a,h(g,m,.26),U0(b0(x,d),A0(-6)))},G1=(a,i,f,m)=>{l("p","f",a);const d=f0["f"+a].P;let p=h(i,d,-1),b=Math.min(x0(p),.848),g;p=R(p),g=(.0085+b*b)/2/b;const x=h(h(d,p,g),R(h(f,p,-E(f,p))),Math.sqrt(Math.max(0,.1849-g*g))),M=R(h(h(d,p,b),x,-1)),C=b0(h(d,x,-1),f);z0("f",a,d,C),z0("i",a,x,I1(K(M,-1),C[0])),z0("z",a,h(x,M,.42),b0([0,1,0],m))},j0=`0 tt. 0 1375 -22 0 1230 -6 118 128 0 74
0 tp. 0 1210 -4 0 1000 -4 118 122 -8 72
0 tc. 0 1450 -35 0 1610 -12 54 50
0 cc. 0 1710 -34 0 1704 12 78 74 0 95 0 0 0 0 1
0 cc. 0 1724 -14 0 1724 -6 66 66
0 cc. 0 1672 34 0 1612 46 53 34 0 92
0 cc 50 1645 -4 20 1594 55 16 13
0 cc. 0 1692 84 0 1656 103 7 10
0 cc. -10 1625 70 10 1625 70 19 19
0 cc 80 1692 -16 76 1655 -6 15 10 0 38 0 0 0 0 1 0 0.35
1 tc 14 1462 30 58 1632 -22 8 12 5 0 0 6 0 4
1 tc 55 1468 12 50 1620 -30 14 14 4
0 te 18 1458 38 162 1474 4 9 9 0 0 0 0 3 12
0 te 40 1468 -42 138 1456 -38 36 28
1 pt 30 985 -70 30 1330 -98 20 16 12 70 70
0 th 112 1332 14 172 1368 0 44 22
1 tt 46 1068 -70 140 1296 -30 27 23 10 40 90 20 -12 -16 0.55 0 -0.83
1 tt 68 1012 -52 139 1272 -20 23 19 9 40 90 20 -12 -16 0.55 0 -0.83
1 th 128 1300 -40 184 1372 0 26 11 10 70 70 10 -4 -10 0.6 0 -0.8
1 eh 95 1298 -86 182 1375 -4 20 10 17 80 0 18 0 -14 0.3 0 -1
1 te 10 1430 -94 140 1462 -58 26 13 14 50 0 0 4 -8 0 0 -1
1 ke 16 1560 -52 150 1476 -28 18 14 20 78 0 -20 -4 2 0 0.6 -0.8
1 tt. 0 1275 44 0 1170 44 68 70 0 46
1 tp 98 1268 58 82 1100 60 22 27 8 42 0 4 0 4 0.8 0 0.6
1 tp 120 1240 36 97 1062 54 22 27 8 42 0 4 0 4 0.8 0 0.6
1 tp 128 1212 8 111 1030 40 22 27 8 42 0 4 0 4 0.8 0 0.6
1 tp 124 1176 -20 120 1005 10 22 27 8 42 0 4 0 4 0.8 0 0.6
1 tt 129 1234 39 134 1260 4 10 13 4 70 0 6 0 3 1 0 0.4
1 tt 31 1249 83 55 1252 77 31 29 2 42
1 tt 31 1194 84 55 1197 78 31 29 2 42
1 ll 31 1139 79 55 1142 73 31 29 2 42
1 ll 31 1072 72 55 1075 66 40 38 2 42
2 tt 50 1380 60 112 1385 44 54 46 0 48 0 0 0 0 0.25 0 1
2 tt 45 1444 30 135 1448 14 24 24
2 th 100 1448 46 186 1328 14 16 10 11 62 90 0 -6 18 0.25 0 1
2 th 50 1440 56 186 1335 14 21 10 13 62 90 0 -6 25 0.25 0 1
2 th 22 1418 66 186 1343 14 23 10 15 62 90 0 -6 29 0.25 0 1
2 th 17 1388 77 186 1351 14 23 10 17 62 90 0 -6 31 0.25 0 1
2 th 17 1357 85 186 1359 14 23 10 19 62 90 0 -6 32 0.25 0 1
2 th 22 1327 89 186 1367 14 22 10 21 62 90 0 -6 31 0.25 0 1
2 th 38 1300 88 186 1374 14 18 10 22 62 90 0 -6 28 0.25 0 1
0 hh 188 1432 -10 198 1360 -10 42 30
1 eh 128 1456 -62 206 1285 -12 14 9 24 80 80 30 6 -22 0.4 0 -1
1 eh 180 1474 -30 210 1275 -8 16 9 24 80 75 34 10 -6 1 0 -0.2
1 eh 178 1476 -4 210 1278 -4 15 9 22 80 75 34 10 8 1 0 0.2
3 eh 138 1470 20 206 1282 2 14 9 24 80 80 26 4 26 0.45 0 1
0 hh 190 1380 -12 190 1140 -12 28 26
1 ha 176 1375 14 180 1085 6 11 7 24 92 115 -6 0 20
1 ha 198 1380 14 186 1085 6 11 7 23 92 110 6 0 20
1 ha 206 1280 2 192 1105 6 14 12 14 0 110 8 0 4
3 ea 156 1392 -30 186 1132 -36 13 9 26 85 72 -8 0 -24 -0.3 0 -1
3 ha 212 1365 -26 194 1134 -36 12 9 22 85 72 12 0 -20 0.5 0 -1
3 ha 176 1245 -22 186 1138 -30 16 12 12 0 0 -8 0 -4
0 aa 190 1135 -18 190 1100 -14 26 28 0 85
0 am 190 1100 -12 190 872 -10 28 20 0 80
1 hm 212 1185 -2 214 885 -6 9 8 17 0 62 12 0 12
1 hm 214 1140 -14 200 880 -22 10 8 18 0 60 12 0 -12
1 am 196 1115 -36 182 882 -22 8 7 14 0 65 2 0 -14
1 hm 168 1145 -6 196 885 2 11 7 17 0 60 -2 0 14
1 hm 166 1140 -12 176 885 -2 11 7 18 0 60 -12 0 4
0 mm 180 872 -10 172 800 -8 20 21 0 62
0 mm 200 872 -10 207 802 -8 20 21 0 62
0 mm 206 865 -4 224 825 12 14 14 4
0 mm 226 825 12 222 793 42 13 11
0 mm 222 793 42 203 776 60 11 9
0 ff 95 900 0 95 530 4 66 44
1 pf 30 905 -2 66 620 4 34 12 22 0 70 -4 0 4
1 pi 70 900 -44 128 465 -20 22 9 28 0 0 12 0 -26
1 pi 62 900 -44 64 460 -14 22 9 28 0 0 -2 0 -28
1 fi 140 860 10 114 520 38 26 12 32 0 105 12 0 12
1 fi 72 780 26 74 520 34 14 14 30 0 170 -6 0 12
1 pi 98 965 40 96 530 50 15 12 32 0 0 2 0 32
0 ii 95 512 36 95 492 36 26 22
0 ii 95 470 4 95 100 -8 40 26
1 fz 74 515 -26 90 120 -44 14 9 31 0 62 -12 0 -24
1 fz 118 515 -26 98 120 -44 14 9 28 0 60 12 0 -22
1 iz 118 400 -12 100 120 -36 18 10 14 0 0 8 0 -4
1 iz 116 465 16 90 115 10 12 9 17 0 65 8 0 10
5 zz 95 50 -34 94 46 60 38 38
5 zz 90 36 70 91 30 132 41 32 0 85 0 0 0 0 0 1
5 zz 95 100 -14 95 65 -18 37 38
6 zz 95 13 -36 90 13 132 36 40 0 36 0 0 0 0 0 1
4 pp. 0 890 -6 0 1022 -2 150 134 0 80
4 ff 88 905 4 103 700 8 104 106`.trim().split(`
`).concat(...[0,1,2,3].map(a=>{const i=162+a*19;return[`0 mm ${i} 797 -10 ${i} 768 10 11 10`,`0 mm ${i} 768 10 ${i} 774 42 10 10`,`0 mm ${i} 774 42 ${i} 798 49 10 8`]})).map(a=>{const[i,f,...m]=a.split(" "),d=m.map(Number),p=(b,g=1e3)=>[0,1,2].map(x=>(d[b+x]||0)/g);return{c:+i,a:f[0],b:f[1],z:f[2],A:p(0),B:p(3),r:p(6),f:(d[9]||100)/100,s:(d[10]||100)/100,q:p(11),n:d[14]||d[15]||d[16]?p(14,1):[0,0,1],L:x0(h(p(0),p(3),-1))}}),A=new Float32Array(4e5),k0=new Uint16Array(3e5),f1=new Uint8Array(1e5),I=new Float32Array(2e5);let L,E0;const O0=(a,i,f,m)=>{f1[E0]=m,k0[E0*3]=a,k0[E0*3+1]=i,k0[E0++*3+2]=f},H0=[1,.71,.02],S1=[0,.7,1];function H1(a,i,f,m,d,p,b,g,x){const M=h(f,i,-1),C=!m[2]&&!x0(b),S=C?2:7,F=Math.max(m[0],m[1],m[2]),U=F>.03?14:F>.012?10:7,q=w=>{const _=w**g,G=4*_*(1-_);return i0(m[0],m[1],w)+m[2]*G*(.45+.55*G)};for(let w=-2;w<=S+2;w++){const _=r0(w/S),G=w<0?-w:w>S?w-S:0,x1=h(M,b,4-8*_),o1=x0(x1),$0=R(x1),i1=s0(p,$0),g1=o0($0,i1),T0=q(_),M0=Math.sign(w-_*S),C0=h(h(h(i,M,_),b,4*_*(1-_)),$0,M0*T0*S1[G]*(a==4&&M0>0?.1:1)),S0=T0*H0[G],z1=(q(Math.min(1,_+.05))-q(Math.max(0,_-.05)))/o1*10,Z0=G?M0*S1[G]:-r0(z1,-.6,.6),r1=H0[G],m0=m[2]<.002?1:l1(0,.16,_)*l1(1,.8,_);for(let H=0;H<U;H++){const k=H/U*6.2832,z=Math.cos(k),O=Math.sin(k),p0=z*S0,h0=O*S0*d,w0=z*r1,_0=O*r1/d,W=L*8;let X=0;for(let B=0;B<3;B++){A[W+B]=C0[B]+g1[B]*p0+i1[B]*h0;const N=A[W+3+B]=g1[B]*w0+i1[B]*_0+$0[B]*Z0;X+=N*N}if(X=1/Math.sqrt(X),A[W+3]*=X,A[W+4]*=X,A[W+5]*=X,A[W+6]=z+x,A[W+7]=m0,w>-2){const B=(H+1)%U-H,N=L-U;O0(N,N+B,L,a),O0(N+B,L+B,L,a)}L++}}}function I0(a,i,f,m,d,p,b){const g=R(h(f,i,-1)),x=s0(p,g),M=o0(g,x),C=b==4?1.4142:1,S=(U,q)=>h(h(U,M,Math.cos(q)*m*C),x,Math.sin(q)*d*C),F=(U,...q)=>{q.map(w=>{A.set(w,L*8),A.set(U,L*8+3),L++});for(let w=2;w<q.length;w++)O0(L-q.length,L-q.length+w-1,L-q.length+w,a)};for(let U=0;U<b;U++){const q=6.2832/b,w=(U+(b==4)/2)*q,_=w+q,G=w+q/2;F(R(h(K(M,Math.cos(G)),x,Math.sin(G))),S(i,w),S(i,_),S(f,_),S(f,w)),F(K(g,-1),i,S(i,_),S(i,w)),F(g,f,S(f,w),S(f,_))}}function V1(a){L=E0=0,j0.forEach((i,f)=>{for(const m of i.z?[1]:[1,-1]){const d=J(i.a,m,g0(i.A,m)),p=J(i.b,m,g0(i.B,m)),b=G0(i.a,m).R,g=G0(i.b,m).R,x=i.c==2&&i.b=="h"?.25:.5,M=F=>h(K(q0(b,g0(F,m)),1-x),q0(g,g0(F,m)),x);let C=M(i.q);if(x<.5){const F=f0.t,U=h(h(h(d,h(p,d,-1),.5),C),F.P,-1),q=E(U,F.R[0]),w=E(U,F.R[2])-.016,_=Math.hypot(q/.128,w/.094);if(_<1.02){const G=1.02/Math.max(_,.2)-1;C=h(h(C,F.R[0],q*G),F.R[2],w*G)}}const S=i.c>0&&i.c<4?r0(Math.sqrt((x<.5?.185:i.L)/x0(h(p,d,-1))),.84,1.25)*(i.c>1?1+.06*a:1):1;H1(i.c,d,p,i.r.map(F=>F*S),i.f,M(i.n),C,i.s,f*2.7)}}),e()}let Y=0,$=0,y0,c0,y1,M1,u1,w1,V0=document.createElement("canvas"),m1=V0.getContext("2d"),Z=document.createElement("canvas"),_1=Z.getContext("2d"),A1;const D=512,X0=new Float32Array(D*D);function Q0(a,i,f,m){for(let d=0;d<E0;d++){const p=k0[d*3],b=k0[d*3+1],g=k0[d*3+2],x=I[p*3],M=I[p*3+1],C=I[b*3]-x,S=I[b*3+1]-M,F=I[g*3]-x,U=I[g*3+1]-M,q=C*U-F*S;if(m?q==0:q<=0)continue;const w=Math.max(0,Math.ceil(x+Math.min(0,C,F))),_=Math.min(i-1,Math.floor(x+Math.max(0,C,F))),G=Math.max(0,Math.ceil(M+Math.min(0,S,U))),x1=Math.min(f-1,Math.floor(M+Math.max(0,S,U))),o1=I[p*3+2],$0=I[b*3+2]-o1,i1=I[g*3+2]-o1,g1=f1[d],T0=p*8,M0=b*8,C0=g*8;for(let S0=G;S0<=x1;S0++){const z1=S0-M;for(let Z0=w;Z0<=_;Z0++){const r1=Z0-x,m0=(r1*U-F*z1)/q,H=(C*z1-r1*S)/q;if(m0<0||H<0||m0+H>1)continue;const k=o1+$0*m0+i1*H,z=S0*i+Z0;if(k<=a[z]||(a[z]=k,m))continue;const O=1-m0-H,p0=z*3;u1[z]=g1,c0[p0]=A[T0+3]*O+A[M0+3]*m0+A[C0+3]*H,c0[p0+1]=A[T0+4]*O+A[M0+4]*m0+A[C0+4]*H,c0[p0+2]=A[T0+5]*O+A[M0+5]*m0+A[C0+5]*H,y1[z]=A[T0+6]*O+A[M0+6]*m0+A[C0+6]*H,M1[z]=A[T0+7]*O+A[M0+7]*m0+A[C0+7]*H}}}}const L1=Float32Array.from({length:512},(a,i)=>i*i*.618%1),W0=Uint8Array.from({length:4096},(a,i)=>{let f=i/1024*1.12;return 255*r0(f*(2.51*f+.03)/(f*(2.43*f+.59)+.14))**(1/2.2)}),t0=a=>W0[Math.min(4095,a*1024|0)],D1=[[.49,.4,.33],[.32,.108,.075],[.6,.018,.014],[.66,.15,.018],[.019,.032,.042],[.04,.062,.075],[.68,.65,.59],[.023,.034,.041],[.15,.18,.2],[.017,.02,.023],[.6,.65,.68]],p1=R([-.95,1,.3]),R1=R(o0([0,0,1],p1)),K0=o0(p1,R1),J0=D/2.9,[t1,h1,R0]=p1,[d1,T1,v1]=R1,[N0,P1,U1]=K0,b1=[],Y0=[];for(let a=0;a<8;a++){const i=Math.sqrt((a+.5)/8);b1.push(i*Math.cos(a*2.4)),Y0.push(i*Math.sin(a*2.4))}function F1(a,i,f,m,d){f+=.27;const p=(a*d1+i*T1+f*v1)*J0+D/2,b=(a*N0+i*P1+f*U1)*J0+D/2,g=a*t1+i*h1+f*R0+d;let x=0;for(let M=0;M<8;M++)X0[(b+m*Y0[M]|0)*D+(p+m*b1[M]|0)]>g||x++;return x/8}function j1(a,i){const f=a*l0,m=i*l0,d=[Math.sin(f)*Math.cos(m),Math.sin(m),Math.cos(f)*Math.cos(m)],p=h(B1,d,Q1*Math.max(1,1.15*$/Y)),b=K(d,-1),g=R(o0(b,[0,1,0])),x=o0(g,b),M=$/2/Math.tan(15*l0);if(u0&1){for(let k=0;k<L;k++){const z=[A[k*8],A[k*8+1],A[k*8+2]+.27];I[k*3]=E(z,R1)*J0+D/2,I[k*3+1]=E(z,K0)*J0+D/2,I[k*3+2]=E(z,p1)}X0.fill(-9),Q0(X0,D,D,1)}else{const k=Z.width,z=Z.height,O=A1.data;for(let p0=0,h0=0;p0<z;p0++)for(let w0=0;w0<k;w0++,h0+=4){const _0=(w0+.5)*Y/k-Y/2,W=$/2-(p0+.5)*$/z,X=h(h(h([0,0,0],b,M),g,_0),x,W),B=-p[1]/X[1],N=1.05-.9*l1(.15,1.05,Math.hypot(w0/k-.5,p0/z-.5)*1.2),P0=h(p,X,B),q1=Math.hypot(P0[0],P0[2]+.3),E1=(1-l1(.2,2.5,q1))*1.9*i0(.2,1,(F1(P0[0],0,P0[2],4,.02)+F1(P0[0],0,P0[2],12,.02))/2)+.1,c1=B>0?1-l1(.9,3.1,q1):0,n1=[.05,.066,.076].map(d0=>i0(d0*.65*N,d0*E1,c1));for(let d0=0;d0<3;d0++)O[h0+d0]=W0[n1[d0]*1024|0];O[h0+3]=255}_1.putImageData(A1,0,0)}for(let k=0;k<L;k++){const z=[A[k*8]-p[0],A[k*8+1]-p[1],A[k*8+2]-p[2]],O=1/E(z,b);I[k*3]=Y/2+E(z,g)*M*O,I[k*3+1]=$/2-E(z,x)*M*O,I[k*3+2]=O}y0.fill(0),Q0(y0,Y,$,0);const C=w1.data,S=R(h(h(K(g,.75),x,.15),b,-.55)),F=R(h(h(K(g,-.6),x),b,.9)),U=Math.max(1,Y/420),q=[],[w,_,G]=b,[x1,,o1]=g,[$0,i1,g1]=x,[T0,M0,C0]=p,[S0,z1,Z0]=S,[r1,m0,H]=F;for(let k=0;k<8;k++){const z=U*(k&1?2.6:1.1);q.push(Math.round(z*Math.sin(k*.785+.3))*Y+Math.round(z*Math.cos(k*.785+.3)))}C.fill(0);for(let k=0,z=0;k<$;k++)for(let O=0;O<Y;O++,z++){const p0=y0[z];if(!p0)continue;const h0=u1[z],w0=1/p0,_0=h0<4;let W=c0[z*3],X=c0[z*3+1],B=c0[z*3+2],N=0;if(O>8&&k>8&&O<Y-9&&k<$-9)for(let k1=0;k1<8;k1++){const L0=z+q[k1],$1=y0[L0];if(!$1)continue;const F0=w0-1/$1;if(F0>.004&&(N+=r0(F0*28)*r0((.2-F0)*9)),_0&&u1[L0]<4&&F0<.012&&F0>-.012){const s1=h0?.42:.9;W+=c0[L0*3]*s1,X+=c0[L0*3+1]*s1,B+=c0[L0*3+2]*s1}}let P0=1/Math.sqrt(W*W+X*X+B*B);W*=P0,X*=P0,B*=P0,N=1-N*.115,N<.15&&(N=.15);const q1=(O-Y/2)/M,E1=($/2-k)/M,c1=w+x1*q1+$0*E1,n1=_+i1*E1,d0=G+o1*q1+g1*E1,dt=T0+c1*w0,vt=M0+n1*w0,bt=C0+d0*w0,N1=1/Math.sqrt(c1*c1+n1*n1+d0*d0),K1=W*t1+X*h1+B*R0,mt=K1>-.2?F1(dt+W*.01,vt+X*.01,bt+B*.01,3.2,.008):0,xt=Math.max(0,-(W*c1+X*n1+B*d0)*N1);let J1=D1[h0],tt=J1[0],et=J1[1],at=J1[2];if(h0&&_0){const k1=y1[z]*14+400,L0=k1|0,$1=k1-L0,F0=.3+.7*M1[z],s1=F0*(1+(i0(L1[L0&511],L1[L0+1&511],$1)-.5)*(h0>1?.55:.4));tt=.44*(1-F0)+tt*s1,et=.34*(1-F0)+et*s1,at=.28*(1-F0)+at*s1}const ot=t1-c1*N1,it=h1-n1*N1,rt=R0-d0*N1,gt=Math.max(0,(W*ot+X*it+B*rt)/Math.sqrt(ot*ot+it*it+rt*rt)),zt=(h0==10?2:h0==7?.02:_0?.18:.1)*gt**20*Math.max(0,K1)*mt*2,ct=Math.max(0,W*S0+X*z1+B*Z0)*.34*N,nt=(1-xt)**3*Math.max(0,W*r1+X*m0+B*H)*(_0?.6:.25)*N+zt,st=X*.5+.5,pt=_0?.15:0,lt=Math.max(0,K1+pt)/(1+pt)*mt,ft=.3+.7*N,Y1=z*4;C[Y1]=t0(tt*(1.75*lt+(.1+.1*st)*N+ct)*ft+nt),C[Y1+1]=t0(et*(1.6*lt+(.085+.16*st)*N+ct)*ft+nt*.85),C[Y1+2]=t0(at*(1.44*lt+(.08+.21*st)*N+ct)*ft+nt*.85),C[Y1+3]=55+50*(!!y0[z-1]+!!y0[z+1]+!!y0[z-Y]+!!y0[z+Y])}m1.putImageData(w1,0,0)}const B1=[0,.6,-.27],Q1=2.6,e1=[[130,39],[90,10],[32,42]],O1=5,X1=a=>a<.1?[1,.66,"Arriba","Brazos casi extendidos"]:a<.52?[1-Z1((a-.1)/.42),.72,"Baja","Inspira y controla"]:a<.58?[0,.9,"Abajo","Antebrazos verticales"]:a<.9?[Z1((a-.58)/.32),1,"Sube","Espira y empuja"]:[1,.7,"Arriba","Brazos casi extendidos"];function W1(a){f0={},z0("p","",[0,.512,0],U0([[1,0,0],[0,0,-1],[0,1,0]],A0(7))),l("p","l","",A0(-4)),l("l","t","",A0(a*1.5-9.5)),l("t","k","",A0(2)),l("k","c","",A0(4),[0,-.024,.004]);for(const i of[1,-1]){const f=i0(-10,81,a)*l0,m=i0(30,20,a)*l0,d=i0(20,4,a)*l0;V(i,[i*-.006*a,0,i0(-.012,.012,a)],[i*Math.cos(f)*Math.cos(m),Math.sin(f),Math.cos(f)*Math.sin(m)],[i*i0(.02,-.17,a),1,i0(-.03,-.05,a)],[i*Math.sin(d),0,Math.cos(d)]),G1(i,[i*.285,.085,.355],[i*.3,.7,.6],[i*.36,0,1])}}function e(){const a=[0,1,0];I0(7,[0,.365,-.93],[0,.365,.1],.135,.035,a,4),I0(8,[0,.31,-.86],[0,.31,.03],.024,.018,a,4);for(const i of[-.76,-.07])I0(8,[0,.02,i],[0,.3,i],.022,.022,[0,0,1],4),I0(8,[-.2,.018,i],[.2,.018,i],.022,.016,a,4);for(const i of[1,-1]){const f=J("m",i,[.191*i,.797,.022]),m=G0("m",i).R,d=p=>h(f,m[0],p);I0(10,d(-.08),d(.08),.0145,.0145,m[1],12);for(const p of[1,-1]){const b=d(p*.072),g=d(p*.158);I0(9,b,g,.058,.058,m[1],6),I0(10,d(p*.15),d(p*.16),.024,.024,m[1],12)}}}const t=a=>D0("[data-f="+a+"]");let o=0,s=0,n=0,r=e1[0][0],c=e1[0][1],u=r,v=c,P=0,T=1,y=.8,n0=0,u0=0;const e0=a=>((a+180)%360+360)%360-180;t("p").onclick=a=>{o=!o,a.target.textContent=o?"Reanudar":"Pausar"},t("v").onclick=()=>{const a=e1[P=(P+1)%e1.length];u=r+e0(a[0]-r),v=a[1],t("c").value=a[0]},t("c").oninput=a=>u=r+e0(a.target.value-r),new IntersectionObserver(a=>T=a[a.length-1].isIntersecting).observe(a0);function a1(a){requestAnimationFrame(a1);const i=Math.min(a-n,100);if(n=a,!T)return;o||(s+=i/1e3*t("s").value);const f=a0.getBoundingClientRect(),m=Math.min(devicePixelRatio||1,2),d=Math.round(f.width*m),p=Math.round(f.height*m);if(d<40||p<40)return;const b=y*Math.min(1,1400/d),g=Math.round(d*b),x=Math.round(p*b);if(Y!=g||$!=x){a0.width=d,a0.height=p,Y=V0.width=g,$=V0.height=x;const F=Y*$;y0=new Float32Array(F),c0=new Float32Array(F*3),y1=new Float32Array(F),M1=new Float32Array(F),u1=new Uint8Array(F),w1=m1.createImageData(Y,$),Z.width=Math.ceil(Y/6),Z.height=Math.ceil($/6),A1=_1.createImageData(Z.width,Z.height)}const M=X1(s/O1%1),C=1-Math.exp(-i*.008);r+=(u+7*Math.sin(s*.22)-r)*C,c+=(v-c)*C,t("f").textContent=M[2],t("d").textContent=M[3];const S=performance.now();u0++,W1(M[0]),V1(M[1]),j1(r,c),B0.imageSmoothingQuality="high",B0.drawImage(Z,0,0,d,p),B0.drawImage(V0,0,0,d,p),n0=i0(n0||9,performance.now()-S,.08),u0%30==0&&(n0>15&&y>.35?y*=.88:n0<10&&y<.95&&(y*=1.07))}requestAnimationFrame(a1)})()}})();
