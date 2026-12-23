/*! ECHOVEIL | For third-party notices and license texts see licenses.txt */
(()=>{var bh=Object.create;var Zc=Object.defineProperty;var wh=Object.getOwnPropertyDescriptor;var Th=Object.getOwnPropertyNames;var Ah=Object.getPrototypeOf,Eh=Object.prototype.hasOwnProperty;var Ch=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var Rh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Th(t))!Eh.call(i,r)&&r!==e&&Zc(i,r,{get:()=>t[r],enumerable:!(n=wh(t,r))||n.enumerable});return i};var Wi=(i,t,e)=>(e=i!=null?bh(Ah(i)):{},Rh(t||!i||!i.__esModule?Zc(e,"default",{value:i,enumerable:!0}):e,i));var Bi=Ch((vc,ku)=>{(function(i,t){typeof vc=="object"?ku.exports=t():typeof define=="function"&&define.amd?define(t):i.Alea=t()})(vc,function(){"use strict";return i.importState=function(e){var n=new i;return n.importState(e),n},i;function i(){return(function(e){var n=0,r=0,s=0,o=1;e.length==0&&(e=[+new Date]);var a=t();n=a(" "),r=a(" "),s=a(" ");for(var c=0;c<e.length;c++)n-=a(e[c]),n<0&&(n+=1),r-=a(e[c]),r<0&&(r+=1),s-=a(e[c]),s<0&&(s+=1);a=null;var l=function(){var f=2091639*n+o*23283064365386963e-26;return n=r,r=s,s=f-(o=f|0)};return l.next=l,l.uint32=function(){return l()*4294967296},l.fract53=function(){return l()+(l()*2097152|0)*11102230246251565e-32},l.version="Alea 0.9",l.args=e,l.exportState=function(){return[n,r,s,o]},l.importState=function(f){n=+f[0]||0,r=+f[1]||0,s=+f[2]||0,o=+f[3]||0},l})(Array.prototype.slice.call(arguments))}function t(){var e=4022871197,n=function(r){r=r.toString();for(var s=0;s<r.length;s++){e+=r.charCodeAt(s);var o=.02519603282416938*e;e=o>>>0,o-=e,o*=e,e=o>>>0,o-=e,e+=o*4294967296}return(e>>>0)*23283064365386963e-26};return n.version="Mash 0.9",n}})});/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jc=(i,t,e=[])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e.length&&e.forEach(r=>{let s=Jc(...r);n.appendChild(s)}),n},Bo=([i,t,e])=>Jc(i,t,e);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $t={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Oo=["svg",$t,[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ko=["svg",$t,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zo=["svg",$t,[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vo=["svg",$t,[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ho=["svg",$t,[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Es=["svg",$t,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Go=["svg",$t,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wo=["svg",$t,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qo=["svg",$t,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xo=["svg",$t,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yo=["svg",$t,[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zo=["svg",$t,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jo=["svg",$t,[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ko=["svg",$t,[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cs=["svg",$t,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $o=["svg",$t,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jo=["svg",$t,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qo=["svg",$t,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Zt(i,t){let{phase:e,narrows:n}=i,r=4.8*(Math.sin(t/29+e)-Math.sin(e))+1.6*(Math.sin(t/18-e)+Math.sin(e)),s=2.1*(Math.sin(t/24-e)+Math.sin(e))+.76*Math.sin(t/15),o=0;for(let[a,c]of n)Math.abs(t-a)<20&&(o+=c*(1+Math.cos((t-a)*Math.PI/20))/2);return{x:r,y:s,rx:8.45+.75*Math.sin(t/21+e)+.52*Math.sin(t/11)-o,ry:6.45+.54*Math.cos(t/19-e)+.41*Math.sin(t/9)-o*.65}}function Rs(i){function t([n,r=0,s=0]){let{x:o,y:a}=Zt(i,n);return{s:n,x:o+r,y:a+s}}let e=i.skylights.map(([n,r])=>({from:n,to:r}));return{...i,forest:!!i.forest,skylights:e,zones:i.forest?e:[],snakes:(i.snakes||[]).map(t),checkpoints:i.checkpoints.map(n=>t([n])),moths:i.moths.map(t),spires:i.spires.map(([n,r,s,o])=>{let a=Zt(i,n),c=a.ry*Math.sqrt(1-(r/a.rx)**2),l=o>0,f=a.y+(l?-c:c);return{s:n,x:a.x+r,y:f,r:s,h:2*c*Math.abs(o),up:l}})}}var Ln=[Rs({name:"雫の洞窟",subtitle:"反響を頼りに、岩の間を飛び抜けよう",length:260,phase:0,narrows:[[58,1.25],[157,1.5],[219,1.25]],skylights:[[85,121]],checkpoints:[72,171],moths:[[18,2.3,1],[54,-2.8,-1.05],[104,1.3,-2.7],[157,2.7,1.2],[221,-3.3,1.4]],spires:[[37,-.45,4.8,.87],[58,1.4,4.4,-.81],[136,.65,5.1,.9],[157,-1.35,4.75,-.78],[190,-1.2,4.3,.87],[191,3.1,4.4,-.78],[218,.45,5.1,.91],[240,-.55,4.7,-.86]]}),Rs({name:"風切りの峡谷",subtitle:"上下から迫る岩柱の隙間を探そう",length:335,phase:1.6,narrows:[[50,1.6],[155,1.8],[266,1.5],[312,1.5]],skylights:[[76,111],[211,247]],checkpoints:[64,198],moths:[[26,-3.6,1],[92,1,-3.1],[153,3.5,1],[231,-2.7,-.3],[311,-3,-1.6]],spires:[[25,.45,5.2,.9],[51,-1,5,-.9],[128,-1.65,5.1,.92],[130,2.95,4,-.74],[155,-.4,4.6,-.91],[180,.5,5.4,.94],[265,1.05,5.25,-.92],[287,-1.7,4.5,.87],[288,2.4,4.8,-.83],[312,.35,5,-.9]]}),Rs({name:"夜明けの断崖",subtitle:"３つの天窓を抜けて、森の入口へ",length:406,phase:3.75,narrows:[[46,1.8],[147,1.8],[266,1.95],[382,2]],skylights:[[72,107],[186,222],[308,343]],checkpoints:[61,174,296],moths:[[23,3.55,-1.35],[120,-3.6,-1.4],[201,2.7,-2.95],[264,-3.55,.9],[383,3.5,1.6]],spires:[[23,-.25,5.15,-.93],[46,.85,5.5,.94],[123,.2,5.35,-.92],[146,-2.2,5,-.86],[147,1.6,4.7,.91],[166,-.45,5,-.95],[239,-1.1,5.1,.91],[240,2.65,4.25,-.79],[265,.3,5.6,.94],[286,-.35,5.2,-.94],[360,2.15,4.9,.86],[361,-1.65,4.9,-.92],[384,-.4,5.1,-.92]]}),Rs({name:"月影の森",subtitle:"鷹からは低空へ、ヘビからは左右へ",forest:!0,length:320,phase:2.4,narrows:[[79,.7],[158,.8],[182,3.1],[237,.75]],skylights:[[14,64],[95,145],[174,226],[255,306]],checkpoints:[84,151,231],moths:[[44,3.6,-2.9],[75,-3.4,1],[134,2.95,-2.9],[211,-3.75,-2.95],[294,-3.2,-2.8]],snakes:[[46,0,-2.8],[75,-3.45,-2.7],[111,2.8,-2.8],[136,-1.35,-2.9],[166,3.5,-2.7],[193,-3.75,-2.9],[219,0,-2.8],[242,3.35,-2.7],[266,-3.6,-2.8],[294,1.1,-2.9]],spires:[]})];var kt=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ir=i=>[Math.floor(i/60),Math.floor(i)%60].map(t=>String(t).padStart(2,"0")).join(":"),vi=2.4,Ph=1.2,Kn=2.45,Mn=20,tn=.38,Ge=1e-8,Ps=(i,t)=>i<=t+Ge?0:i-t;function Kc(i,t,e){let n=(e-i.y)*(i.up?1:-1),r=t-i.s;if(n>i.h+tn||Math.abs(r)>i.r+tn)return 0;let s=i.r/i.h,o=Math.hypot(1,s),a;if(n>i.h+tn*s/o)a=tn*tn-(n-i.h)**2;else{let c=Math.min(i.r+tn,(i.h-n)*s+tn*o);a=c*c}return Math.sqrt(Math.max(0,a-r*r))}function Ih(i,t,e){let n=1/0,r=i.x,s=i.y;function o(a){let c=(a-t.y)/(t.ry-tn);if(Math.abs(c)>1)return;let l=(t.rx-tn)*Math.sqrt(1-c**2),f=t.x-l,u=t.x+l,d=kt(i.x,f,u),p=d;for(let m=0;m<e.length;++m)for(let h of e){let _=Kc(h,i.s,a);Math.abs(d-h.x)<_&&(d=h.x-_-Ge),Math.abs(p-h.x)<_&&(p=h.x+_+Ge)}if(d<f&&p>u)return;let x=p>u||d>=f&&i.x-d<p-i.x?d:p,g=(x-i.x)**2+(a-i.y)**2;g<n&&(n=g,r=x,s=a)}o(i.y);for(let a=.08;a<2*t.ry&&a*a<n;a+=.08)o(i.y+a),o(i.y-a);$c(i,r,s)}function $c(i,t,e){let n=t-i.x,r=e-i.y,s=Math.hypot(n,r);if(s<Ge)return;let o=Math.min(0,(i.vx*n+i.vy*r)/s);i.vx-=o*n/s,i.vy-=o*r/s,i.x=t,i.y=e}var Is=class{constructor(t,e=()=>{}){this.index=t,this.level=Ln[t],this.emit=e,this.checkpoint=-1,this.taken=new Set,this.time=0,this.losses=0,this.pingCount=this.totalNoise=this.hits=0,this.quietGoal=[300,390,480,360][t],this.overloadCount=0,this.ended=!1,this.respawn()}get detection(){return this.danger?0:Ps(Ph,this.exposure)}get nextSnake(){return this.level.snakes.find(t=>t.s>this.p.s+Ge)??null}get awards(){return[this.taken.size===5,!this.losses&&!this.hits&&!this.overloadCount,this.totalNoise<=this.quietGoal&&!this.overloadCount&&!this.losses]}respawn(){let{x:t,y:e}=Zt(this.level,0),n=this.level.checkpoints[this.checkpoint]??{s:0,x:t,y:e};this.p={...n,vx:0,vy:0},this.hearts=3,this.invincible=1,this.touched=new Set,this.noise=this.cooldown=this.overload=this.quiet=this.danger=0,this.inRed=this.hidden=this.low=!1,this.exposure=0,this.recenter=!1,this.fall=null,this.waves=[{...n,age:0,strong:!0}],this.emit("startEcho",this.p,!0)}echo(t=!1){if(this.ended||this.fall||this.cooldown||this.overload)return!1;this.quiet=0;let e=t?60:24;if(this.totalNoise+=e,this.noise=Math.min(100,this.noise+e),this.noise===100)return this.overload=3,this.overloadCount++,this.hearts--,this.emit("overload",this.p),this.hearts||this.lose("crash"),!1;this.pingCount++,this.cooldown=t?.75:.5;let{s:n,x:r,y:s}=this.p;return this.waves.unshift({s:n,x:r,y:s,age:0,strong:t}),this.waves.length=Math.min(6,this.waves.length),this.emit("echo",this.p,t),!0}lose(t){this.fall={kind:t,t:0},this.losses++,this.emit(t,this.p)}impact(t="wall",e=this.p){this.invincible||(this.invincible=1.5,this.hits++,this.hearts--,this.recenter=t==="wall",this.emit(t,e),this.hearts||this.lose("crash"))}move(t,e,n,r){let{p:s,level:o}=this,a=Zt(o,s.s);s.s=Math.min(o.length,s.s+t*(r?4:8));let c=Zt(o,s.s);this.recenter&&this.invincible&&this.hearts<3&&!e&&!n&&(e=(a.x-s.x)*.32,n=(a.y-s.y)*.32);let l=1-Math.exp(-12*t),f=7/Math.max(1,Math.hypot(e,n));s.vx+=(f*e-s.vx)*l,s.vy+=(f*n-s.vy)*l,s.x+=c.x-a.x+s.vx*t,s.y+=c.y-a.y+s.vy*t;let u=s.x-c.x,d=s.y-c.y,p=Math.hypot(u/(c.rx-tn),d/(c.ry-tn));p>1+Ge&&($c(s,c.x+u/p,c.y+d/p),d>c.ry*.5&&(o.forest||s.s>=o.length-14||o.skylights.some(g=>s.s>=g.from-5&&s.s<=g.to+5))||this.impact());for(let x of o.spires){if(Math.abs(s.s-x.s)>x.r+tn||Math.abs(s.x-x.x)>=Kc(x,s.s,s.y))continue;let g=o.spires.filter(m=>Math.abs(s.s-m.s)<=m.r+tn);Ih(s,c,g),this.touched.has(x)||(this.touched.add(x),this.impact());break}return c}hunt(t,e,n,r){let{p:s,level:o}=this;if(!o.forest||(this.low=s.y<e.y-.24*e.ry,n&&(n.s-s.s<=Mn+Ge&&!this.touched.has(n)&&(this.touched.add(n),this.emit("hiss",n)),s.s+Ge>=n.s&&this.low&&Math.abs(s.x-n.x)<=Kn&&(this.impact("snake",n),this.fall))))return;let a=o.zones.find(c=>s.s+Ge>=c.from&&s.s+Ge<c.to);if(a&&!this.inRed&&(this.emit("warn",s),t*=kt((s.s-a.from)/(s.s-r))),this.inRed=!!a,this.hidden=this.inRed&&this.low,!a||this.hidden){this.hidden&&this.danger>0&&this.emit("shelter",s),this.danger=this.exposure=0;return}if(!this.danger){if(this.noise<=40){let c=this.detection;if(this.exposure+=t,t+Ge<c)return;t=Math.max(0,t-c)}this.emit("hawk",s)}this.danger=kt(this.danger+t,Number.EPSILON,vi),this.danger>=vi-Ge&&this.lose("caught")}step(t,e=0,n=0,r=!1){let s=Math.ceil(t*60);for(let o=0;o<s&&!this.ended;o++)this.advance(t/s,e,n,r)}advance(t,e,n,r){this.fall||(t=Math.min(t,(this.level.length-this.p.s)/(r?4:8))),this.time+=t;for(let u of this.waves)u.age+=t;if(this.waves=this.waves.filter(u=>u.age<(u.strong?6.5:3)),this.fall){this.fall.t+=t,this.fall.t>=2.1-Ge&&(this.respawn(),this.emit("respawn",this.p));return}if(this.invincible=Ps(this.invincible,t),this.cooldown=Ps(this.cooldown,t),this.overload)this.overload=Ps(this.overload,t),this.overload||(this.noise=0);else{this.quiet+=t;let u=kt(this.quiet-.8,0,t);this.noise=Math.max(0,this.noise-17*u)}let{p:s,level:o}=this,a=this.nextSnake,c=s.s,l=this.move(t,e,n,r);if(this.fall||(this.hunt(t,l,a,c),this.fall))return;for(let[u,d]of o.moths.entries())this.taken.has(u)||Math.hypot(s.s-d.s,s.x-d.x,s.y-d.y)>1.55||(this.taken.add(u),this.hearts=Math.min(3,this.hearts+1),this.noise=Math.max(0,this.noise-20),this.emit("moth",d,this.taken.size));let f=o.checkpoints[this.checkpoint+1];f&&s.s>=f.s-Ge&&(this.checkpoint++,this.emit("crystal",f,this.checkpoint)),s.s>=o.length-Ge&&(s.s=o.length,this.ended=!0,this.emit("clear",s))}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vf=0,Nl=1,yf=2;var Bl=1,Mf=2,wn=3,zn=0,qe=1,de=2,Xn=0,Ti=1,Ol=2,kl=3,zl=4,Sf=5,si=100,bf=101,wf=102,Tf=103,Af=104,Ef=200,Cf=201,Rf=202,Pf=203,js=204,Qs=205,If=206,Df=207,Lf=208,Uf=209,Ff=210,Nf=211,Bf=212,Of=213,kf=214,ba=0,wa=1,Ta=2,Ai=3,Aa=4,Ea=5,Ca=6,Ra=7,Pa=0,zf=1,Vf=2,Yn=0,Hf=1,Gf=2,Wf=3,qf=4,Xf=5,Yf=6,Zf=7;var Vl=300,Ri=301,Pi=302,Ia=303,Da=304,ss=306,ai=1e3,ri=1001,ta=1002,Ze=1003,Jf=1004;var as=1005;var an=1006,La=1007;var Tn=1008;var _n=1009,Hl=1010,Gl=1011,ur=1012,Ua=1013,di=1014,An=1015,hr=1016,Fa=1017,Na=1018,dr=1020,Wl=35902,ql=35899,Xl=1021,Yl=1022,hn=1023,rr=1026,pr=1027,Zl=1028,Ba=1029,Jl=1030,Oa=1031;var ka=1033,os=33776,ls=33777,cs=33778,fs=33779,za=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,qa=37492,Xa=37496,Ya=37808,Za=37809,Ja=37810,Ka=37811,$a=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,ro=37819,so=37820,ao=37821,oo=36492,lo=36494,co=36495,fo=36283,uo=36284,ho=36285,po=36286;var Or=2300,ea=2301,$s=2302,Cl=2400,Rl=2401,Pl=2402;var Kf=3200,$f=3201;var mo=0,jf=1,Zn="",rn="srgb",Ei="srgb-linear",kr="linear",ae="srgb";var wi=7680;var Il=519,Qf=512,tu=513,eu=514,Kl=515,nu=516,iu=517,ru=518,su=519,Dl=35044,Ii=35048;var $l="300 es",xn=2e3,zr=2001;var Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,na=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Dh(i,t){return(i%t+t)%t}function el(i,t,e){return(1-e)*i+e*t}function Dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3],d=s[o+0],p=s[o+1],x=s[o+2],g=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==p||f!==x){let m=1-a,h=c*d+l*p+f*x+u*g,_=h>=0?1:-1,S=1-h*h;if(S>Number.EPSILON){let E=Math.sqrt(S),w=Math.atan2(E,h*_);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let v=a*_;if(c=c*m+d*v,l=l*m+p*v,f=f*m+x*v,u=u*m+g*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],u=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+f*u+c*p-l*d,t[e+1]=c*x+f*d+l*u-a*p,t[e+2]=l*x+f*p+a*d-c*u,t[e+3]=f*x-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),u=a(s/2),d=c(n/2),p=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=d*f*u+l*p*x,this._y=l*p*u-d*f*x,this._z=l*f*x+d*p*u,this._w=l*f*u-d*p*x;break;case"YXZ":this._x=d*f*u+l*p*x,this._y=l*p*u-d*f*x,this._z=l*f*x-d*p*u,this._w=l*f*u+d*p*x;break;case"ZXY":this._x=d*f*u-l*p*x,this._y=l*p*u+d*f*x,this._z=l*f*x+d*p*u,this._w=l*f*u-d*p*x;break;case"ZYX":this._x=d*f*u-l*p*x,this._y=l*p*u+d*f*x,this._z=l*f*x-d*p*u,this._w=l*f*u+d*p*x;break;case"YZX":this._x=d*f*u+l*p*x,this._y=l*p*u+d*f*x,this._z=l*f*x-d*p*u,this._w=l*f*u-d*p*x;break;case"XZY":this._x=d*f*u-l*p*x,this._y=l*p*u-d*f*x,this._z=l*f*x+d*p*u,this._w=l*f*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),f=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*f,this.y=n+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new B,jc=new Hn,Vt=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],d=n[2],p=n[5],x=n[8],g=r[0],m=r[3],h=r[6],_=r[1],S=r[4],v=r[7],E=r[2],w=r[5],A=r[8];return s[0]=o*g+a*_+c*E,s[3]=o*m+a*S+c*w,s[6]=o*h+a*v+c*A,s[1]=l*g+f*_+u*E,s[4]=l*m+f*S+u*w,s[7]=l*h+f*v+u*A,s[2]=d*g+p*_+x*E,s[5]=d*m+p*S+x*w,s[8]=d*h+p*v+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,d=a*c-f*s,p=l*s-o*c,x=e*u+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(r*l-f*n)*g,t[2]=(a*n-r*o)*g,t[3]=d*g,t[4]=(f*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new Vt;function jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=Vr("canvas");return i.style.display="block",i}var Qc={};function sr(i){i in Qc||(Qc[i]=!0,console.warn(i))}function ou(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var tf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ae&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zn?kr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ee=Lh();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=Vr("canvas")),qi.width=t.width,qi.height=t.height;let r=qi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uh=0,ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rl(r[o].image)):s.push(rl(r[o]))}else s=rl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fh=0,sl=new B,Ie=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,r=ri,s=an,o=Tn,a=hn,c=_n,l=i.DEFAULT_ANISOTROPY,f=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=us(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Vl;Ie.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],f=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,v=(p+1)/2,E=(h+1)/2,w=(f+d)/4,A=(u+g)/4,R=(x+m)/4;return S>v&&S>E?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=A/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=R/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=A/s,r=R/s),this.set(n,r,s,e),this}let _=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-g)/_,this.z=(d-f)/_,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new Ie(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Ls.subVectors(this.max,Lr),Xi.subVectors(t.a,Lr),Yi.subVectors(t.b,Lr),Zi.subVectors(t.c,Lr),$n.subVectors(Yi,Xi),jn.subVectors(Zi,Yi),yi.subVectors(Xi,Zi);let e=[0,-$n.z,$n.y,0,-jn.z,jn.y,0,-yi.z,yi.y,$n.z,0,-$n.x,jn.z,0,-jn.x,yi.z,0,-yi.x,-$n.y,$n.x,0,-jn.y,jn.x,0,-yi.y,yi.x,0];return!al(e,Xi,Yi,Zi,Ls)||(e=[1,0,0,0,1,0,0,0,1],!al(e,Xi,Yi,Zi,Ls))?!1:(Us.crossVectors($n,jn),e=[Us.x,Us.y,Us.z],al(e,Xi,Yi,Zi,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new B,new B,new B,new B,new B,new B,new B,new B],pn=new B,Ds=new oi,Xi=new B,Yi=new B,Zi=new B,$n=new B,jn=new B,yi=new B,Lr=new B,Ls=new B,Us=new B,Mi=new B;function al(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Mi.fromArray(i,s);let a=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),f=n.dot(Mi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Nh=new oi,Ur=new B,ol=new B,li=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ur,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(ol)),this.expandByPoint(Ur.copy(t.center).sub(ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fn=new B,ll=new B,Fs=new B,Qn=new B,cl=new B,Ns=new B,fl=new B,aa=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ll.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(ll);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Fs),a=Qn.dot(this.direction),c=-Qn.dot(Fs),l=Qn.lengthSq(),f=Math.abs(1-o*o),u,d,p,x;if(f>0)if(u=o*c-a,d=o*a-c,x=s*f,u>=0)if(d>=-x)if(d<=x){let g=1/f;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ll).addScaledVector(Fs,d),p}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),r=Fn.dot(Fn)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),f>=0?(s=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,r,s){cl.subVectors(e,t),Ns.subVectors(n,t),fl.crossVectors(cl,Ns);let o=this.direction.dot(fl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);let c=a*this.direction.dot(Ns.crossVectors(Qn,Ns));if(c<0)return null;let l=a*this.direction.dot(cl.cross(Qn));if(l<0||c+l>o)return null;let f=-a*Qn.dot(fl);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,r,s,o,a,c,l,f,u,d,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,f,u,d,p,x,g,m)}set(t,e,n,r,s,o,a,c,l,f,u,d,p,x,g,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=x,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*f,p=o*u,x=a*f,g=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,p=c*u,x=l*f,g=l*u;e[0]=d+g*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=p*a-x,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,p=c*u,x=l*f,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*f,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,p=o*u,x=a*f,g=a*u;e[0]=c*f,e[4]=x*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,p=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=d*u+g,e[5]=o*f,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*f,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,Oh)}lookAt(t,e,n){let r=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ti.crossVectors(n,en),ti.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ti.crossVectors(n,en)),ti.normalize(),Bs.crossVectors(en,ti),r[0]=ti.x,r[4]=Bs.x,r[8]=en.x,r[1]=ti.y,r[5]=Bs.y,r[9]=en.y,r[2]=ti.z,r[6]=Bs.z,r[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],d=n[9],p=n[13],x=n[2],g=n[6],m=n[10],h=n[14],_=n[3],S=n[7],v=n[11],E=n[15],w=r[0],A=r[4],R=r[8],M=r[12],y=r[1],T=r[5],P=r[9],D=r[13],U=r[2],N=r[6],O=r[10],G=r[14],z=r[3],J=r[7],et=r[11],ft=r[15];return s[0]=o*w+a*y+c*U+l*z,s[4]=o*A+a*T+c*N+l*J,s[8]=o*R+a*P+c*O+l*et,s[12]=o*M+a*D+c*G+l*ft,s[1]=f*w+u*y+d*U+p*z,s[5]=f*A+u*T+d*N+p*J,s[9]=f*R+u*P+d*O+p*et,s[13]=f*M+u*D+d*G+p*ft,s[2]=x*w+g*y+m*U+h*z,s[6]=x*A+g*T+m*N+h*J,s[10]=x*R+g*P+m*O+h*et,s[14]=x*M+g*D+m*G+h*ft,s[3]=_*w+S*y+v*U+E*z,s[7]=_*A+S*T+v*N+E*J,s[11]=_*R+S*P+v*O+E*et,s[15]=_*M+S*D+v*G+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],h=t[15];return x*(+s*c*u-r*l*u-s*a*d+n*l*d+r*a*p-n*c*p)+g*(+e*c*p-e*l*d+s*o*d-r*o*p+r*l*f-s*c*f)+m*(+e*l*u-e*a*p-s*o*u+n*o*p+s*a*f-n*l*f)+h*(-r*a*f-e*c*u+e*a*d+r*o*u-n*o*d+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],h=t[15],_=u*m*l-g*d*l+g*c*p-a*m*p-u*c*h+a*d*h,S=x*d*l-f*m*l-x*c*p+o*m*p+f*c*h-o*d*h,v=f*g*l-x*u*l+x*a*p-o*g*p-f*a*h+o*u*h,E=x*u*c-f*g*c-x*a*d+o*g*d+f*a*m-o*u*m,w=e*_+n*S+r*v+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=_*A,t[1]=(g*d*s-u*m*s-g*r*p+n*m*p+u*r*h-n*d*h)*A,t[2]=(a*m*s-g*c*s+g*r*l-n*m*l-a*r*h+n*c*h)*A,t[3]=(u*c*s-a*d*s-u*r*l+n*d*l+a*r*p-n*c*p)*A,t[4]=S*A,t[5]=(f*m*s-x*d*s+x*r*p-e*m*p-f*r*h+e*d*h)*A,t[6]=(x*c*s-o*m*s-x*r*l+e*m*l+o*r*h-e*c*h)*A,t[7]=(o*d*s-f*c*s+f*r*l-e*d*l-o*r*p+e*c*p)*A,t[8]=v*A,t[9]=(x*u*s-f*g*s-x*n*p+e*g*p+f*n*h-e*u*h)*A,t[10]=(o*g*s-x*a*s+x*n*l-e*g*l-o*n*h+e*a*h)*A,t[11]=(f*a*s-o*u*s-f*n*l+e*u*l+o*n*p-e*a*p)*A,t[12]=E*A,t[13]=(f*g*r-x*u*r+x*n*d-e*g*d-f*n*m+e*u*m)*A,t[14]=(x*a*r-o*g*r-x*n*c+e*g*c+o*n*m-e*a*m)*A,t[15]=(o*u*r-f*a*r+f*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,f=o+o,u=a+a,d=s*l,p=s*f,x=s*u,g=o*f,m=o*u,h=a*u,_=c*l,S=c*f,v=c*u,E=n.x,w=n.y,A=n.z;return r[0]=(1-(g+h))*E,r[1]=(p+v)*E,r[2]=(x-S)*E,r[3]=0,r[4]=(p-v)*w,r[5]=(1-(d+h))*w,r[6]=(m+_)*w,r[7]=0,r[8]=(x+S)*A,r[9]=(m-_)*A,r[10]=(1-(d+g))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Ji.set(r[0],r[1],r[2]).length(),o=Ji.set(r[4],r[5],r[6]).length(),a=Ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],mn.copy(this);let l=1/s,f=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=f,mn.elements[5]*=f,mn.elements[6]*=f,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=xn,c=!1){let l=this.elements,f=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),p=(n+r)/(n-r),x,g;if(c)x=s/(o-s),g=o*s/(o-s);else if(a===xn)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===zr)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=xn,c=!1){let l=this.elements,f=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),p=-(n+r)/(n-r),x,g;if(c)x=1/(o-s),g=o/(o-s);else if(a===xn)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===zr)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new B,mn=new ge,Bh=new B(0,0,0),Oh=new B(1,1,1),ti=new B,Bs=new B,en=new B,nf=new ge,rf=new Hn,un=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kh=0,sf=new B,Ki=new Hn,Nn=new ge,Os=new B,Fr=new B,zh=new B,Vh=new Hn,af=new B(1,0,0),of=new B(0,1,0),lf=new B(0,0,1),cf={type:"added"},Hh={type:"removed"},$i={type:"childadded",child:null},ul={type:"childremoved",child:null},We=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new un,n=new Hn,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ge},normalMatrix:{value:new Vt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fr,Os,this.up):Nn.lookAt(Os,Fr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cf),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hh),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cf),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,zh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Vh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};We.DEFAULT_UP=new B(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new B,Bn=new B,hl=new B,On=new B,ji=new B,Qi=new B,ff=new B,dl=new B,pl=new B,ml=new B,gl=new ne,xl=new ne,_l=new ne,ii=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),gn.subVectors(t,e),r.cross(gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){gn.subVectors(r,e),Bn.subVectors(n,e),hl.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Bn),c=gn.dot(hl),l=Bn.dot(Bn),f=Bn.dot(hl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-a*f)*d,x=(o*f-a*c)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(gl,s.x),o.addScaledVector(xl,s.y),o.addScaledVector(_l,s.z),o}static isFrontFacing(t,e,n,r){return gn.subVectors(n,e),Bn.subVectors(t,e),gn.cross(Bn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;ji.subVectors(r,n),Qi.subVectors(s,n),dl.subVectors(t,n);let c=ji.dot(dl),l=Qi.dot(dl);if(c<=0&&l<=0)return e.copy(n);pl.subVectors(t,r);let f=ji.dot(pl),u=Qi.dot(pl);if(f>=0&&u<=f)return e.copy(r);let d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ji,o);ml.subVectors(t,s);let p=ji.dot(ml),x=Qi.dot(ml);if(x>=0&&p<=x)return e.copy(s);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Qi,a);let m=f*x-p*u;if(m<=0&&u-f>=0&&p-x>=0)return ff.subVectors(s,r),a=(u-f)/(u-f+(p-x)),e.copy(r).addScaledVector(ff,a);let h=1/(m+g+d);return o=g*h,a=d*h,e.copy(n).addScaledVector(ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ks={h:0,s:0,l:0};function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Dh(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vl(o,s,t+1/3),this.g=vl(o,s,t),this.b=vl(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ee.workingToColorSpace(Ne.copy(this),t),Math.round(Jt(Ne.r*255,0,255))*65536+Math.round(Jt(Ne.g*255,0,255))*256+Math.round(Jt(Ne.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,r=Ne.g,s=Ne.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=rn){ee.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,r=Ne.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ks);let n=el(ei.h,ks.h,e),r=el(ei.s,ks.s,e),s=el(ei.l,ks.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Wt;Wt.NAMES=lu;var Gh=0,Gn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Ti,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=Qs,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==js&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wr=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new B,zs=new jt,Wh=0,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),r=Ye(r,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var qr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qh=0,fn=new ge,yl=new We,tr=new B,nn=new oi,Nr=new oi,Ce=new B,Be=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jl(t)?Xr:qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(nn.min,Nr.min),nn.expandByPoint(Ce),Ce.addVectors(nn.max,Nr.max),nn.expandByPoint(Ce)):(nn.expandByPoint(Nr.min),nn.expandByPoint(Nr.max))}nn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ce.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(t,l),Ce.add(tr)),r=Math.max(r,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new B,c[R]=new B;let l=new B,f=new B,u=new B,d=new jt,p=new jt,x=new jt,g=new B,m=new B;function h(R,M,y){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),x.fromBufferAttribute(s,y),f.sub(l),u.sub(l),p.sub(d),x.sub(d);let T=1/(p.x*x.y-x.x*p.y);isFinite(T)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(T),a[R].add(g),a[M].add(g),a[y].add(g),c[R].add(m),c[M].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,M=_.length;R<M;++R){let y=_[R],T=y.start,P=y.count;for(let D=T,U=T+P;D<U;D+=3)h(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new B,v=new B,E=new B,w=new B;function A(R){E.fromBufferAttribute(r,R),w.copy(E);let M=a[R];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(w,M);let T=v.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,T)}for(let R=0,M=_.length;R<M;++R){let y=_[R],T=y.start,P=y.count;for(let D=T,U=T+P;D<U;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,f=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f),p=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*f;for(let h=0;h<f;h++)d[x++]=l[p++]}return new sn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){let d=l[f],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];f.push(p.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(e))}let s=t.morphAttributes;for(let l in s){let f=[],u=s[l];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new ge,Si=new aa,Vs=new li,hf=new B,Hs=new B,Gs=new B,Ws=new B,Ml=new B,qs=new B,df=new B,Xs=new B,we=class extends We{constructor(t=new Be,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],u=s[c];f!==0&&(Ml.fromBufferAttribute(u,t),o?qs.addScaledVector(Ml,f):qs.addScaledVector(Ml.sub(e),f))}e.add(qs)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(s),Si.copy(t.ray).recast(t.near),!(Vs.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Vs,hf)===null||Si.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(uf.copy(s).invert(),Si.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],h=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=S;v<E;v+=3){let w=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);r=Ys(this,h,t,n,l,f,u,w,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,h=g;m<h;m+=3){let _=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);r=Ys(this,o,t,n,l,f,u,_,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],h=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=S;v<E;v+=3){let w=v,A=v+1,R=v+2;r=Ys(this,h,t,n,l,f,u,w,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,h=g;m<h;m+=3){let _=m,S=m+1,v=m+2;r=Ys(this,o,t,n,l,f,u,_,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Xh(i,t,e,n,r,s,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===zn,a),c===null)return null;Xs.copy(a),Xs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xs);return l<e.near||l>e.far?null:{distance:l,point:Xs.clone(),object:i}}function Ys(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Hs),i.getVertexPosition(c,Gs),i.getVertexPosition(l,Ws);let f=Xh(i,t,e,n,Hs,Gs,Ws,df);if(f){let u=new B;ii.getBarycoord(df,Hs,Gs,Ws,u),r&&(f.uv=ii.getInterpolatedAttribute(r,a,c,l,u,new jt)),s&&(f.uv1=ii.getInterpolatedAttribute(s,a,c,l,u,new jt)),o&&(f.normal=ii.getInterpolatedAttribute(o,a,c,l,u,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};ii.getNormal(Hs,Gs,Ws,d.normal),f.face=d,f.barycoord=u}return f}var or=class i extends Be{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],f=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(u,2));function x(g,m,h,_,S,v,E,w,A,R,M){let y=v/A,T=E/R,P=v/2,D=E/2,U=w/2,N=A+1,O=R+1,G=0,z=0,J=new B;for(let et=0;et<O;et++){let ft=et*T-D;for(let yt=0;yt<N;yt++){let Ht=yt*y-P;J[g]=Ht*_,J[m]=ft*S,J[h]=U,l.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[h]=w>0?1:-1,f.push(J.x,J.y,J.z),u.push(yt/A),u.push(1-et/R),G+=1}}for(let et=0;et<R;et++)for(let ft=0;ft<A;ft++){let yt=d+ft+N*et,Ht=d+ft+N*(et+1),Xt=d+(ft+1)+N*(et+1),zt=d+(ft+1)+N*et;c.push(yt,Ht,zt),c.push(Ht,Xt,zt),z+=6}a.addGroup(p,z,M),p+=z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Di(i[e]);for(let r in n)t[r]=n[r]}return t}function Yh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var cu={clone:Di,merge:Oe},Zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new B,pf=new jt,mf=new jt,Pe=class extends Yr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},er=-90,nr=1,oa=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pe(er,nr,t,e);r.layers=this.layers,this.add(r);let s=new Pe(er,nr,t,e);s.layers=this.layers,this.add(s);let o=new Pe(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new Pe(er,nr,t,e);a.layers=this.layers,this.add(a);let c=new Pe(er,nr,t,e);c.layers=this.layers,this.add(c);let l=new Pe(er,nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,f),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zr=class extends Ie{constructor(t=[],e=Ri,n,r,s,o,a,c,l,f){super(t,e,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Zr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new or(5,5,5),s=new De({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Xn});s.uniforms.tEquirect.value=e;let o=new we(r,s),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=an),new oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},be=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kh={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),h=this._getHandJoint(l,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ci=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jr=class extends Ie{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Ze,f=Ze,u,d){super(null,o,a,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sl=new B,$h=new B,jh=new Vt,Sn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Sl.subVectors(n,e).cross($h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jh.getNormalMatrix(t),r=this.coplanarPoint(Sl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new li,Qh=new jt(.5,.5),Zs=new B,cr=class{constructor(t=new Sn,e=new Sn,n=new Sn,r=new Sn,s=new Sn,o=new Sn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],p=s[7],x=s[8],g=s[9],m=s[10],h=s[11],_=s[12],S=s[13],v=s[14],E=s[15];if(r[0].setComponents(l-o,p-f,h-x,E-_).normalize(),r[1].setComponents(l+o,p+f,h+x,E+_).normalize(),r[2].setComponents(l+a,p+u,h+g,E+S).normalize(),r[3].setComponents(l-a,p-u,h-g,E-S).normalize(),n)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,p-d,h-m,E-v).normalize();else if(r[4].setComponents(l-c,p-d,h-m,E-v).normalize(),e===xn)r[5].setComponents(l+c,p+d,h+m,E+v).normalize();else if(e===zr)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);let e=Qh.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Zs.x=r.normal.x>0?t.max.x:t.min.x,Zs.y=r.normal.y>0?t.max.y:t.min.y,Zs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends Ie{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Ie{constructor(t,e,n=di,r,s,o,a=Ze,c=Ze,l,f=rr,u=1){if(f!==rr&&f!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jr=class extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ca=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let f=n[r],d=n[r+1]-f,p=(o-f)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new jt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,r=[],s=[],o=[],a=new B,c=new ge;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Jt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Jt(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function tc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let d=(o-s)/l-(a-s)/(l+f)+(a-o)/f,p=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,p*=f,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Js=new B,bl=new tc,wl=new tc,Tl=new tc,Wn=class extends ca{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Js.subVectors(r[0],r[1]).add(r[0]),l=Js);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Js.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Js),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),bl.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,x,g,m),wl.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,x,g,m),Tl.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,x,g,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),wl.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),Tl.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return n.set(bl.calc(c),wl.calc(c),Tl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Qr=class i extends Be{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,u=t/a,d=e/c,p=[],x=[],g=[],m=[];for(let h=0;h<f;h++){let _=h*d-o;for(let S=0;S<l;S++){let v=S*u-s;x.push(v,-_,0),g.push(0,0,1),m.push(S/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){let S=_+l*h,v=_+l*(h+1),E=_+1+l*(h+1),w=_+1+l*h;p.push(S,v,w),p.push(v,E,w)}this.setIndex(p),this.setAttribute("position",new Me(x,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qn=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fi=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fa=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ci=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends Ci{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rl:s=t,a=2*e-n;break;case Pl:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,c=2*n-e;break;case Pl:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(r-e),g=x*x,m=g*x,h=-d*m+2*d*g-d*x,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,S=(-1-p)*m+(1.5+p)*g+.5*x,v=p*m-p*g;for(let E=0;E!==a;++E)s[E]=h*o[f+E]+_*o[l+E]+S*o[c+E]+v*o[u+E];return s}},da=class extends Ci{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(r-e),u=1-f;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*f;return s}},pa=class extends Ci{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case $s:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return $s}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&td(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$s,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ea;var ui=class extends on{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Or;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};ma.prototype.ValueTypeName="color";var ga=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};ga.prototype.ValueTypeName="number";var xa=class extends Ci{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let f=l+a;l!==f;l+=4)Hn.slerpFlat(s,0,o,l-a,o,l,c);return s}},ts=class extends on{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends on{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Or;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends on{constructor(t,e,n,r){super(t,e,n,r)}};_a.prototype.ValueTypeName="vector";var va=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fu=new va,ya=class{constructor(t){this.manager=t!==void 0?t:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Al=new ge,gf=new B,xf=new B,Ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _f=new ge,Br=new B,El=new B,Ll=class extends Ma{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),n.position.copy(Br),El.copy(n.position),El.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(El),n.updateMatrixWorld(),r.makeTranslation(-Br.x,-Br.y,-Br.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,n.coordinateSystem,n.reversedDepth)}},es=class extends fr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ns=class extends Yr{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends Ma{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rs=class extends fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Sa=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ec="\\[\\]\\.:\\/",ed=new RegExp("["+ec+"]","g"),nc="[^"+ec+"]",nd="[^"+ec.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",nc),rd=/(WCOD+)?/.source.replace("WCOD",nd),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),od=new RegExp("^"+id+rd+sd+ad+"$"),ld=["material","materials","bones","map"],Fl=class{constructor(t,e,n){let r=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(t){let e=od.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ld.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Fl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);function ic(i,t,e,n){let r=cd(n);switch(e){case Xl:return i*t;case Zl:return i*t/r.components*r.byteLength;case Ba:return i*t/r.components*r.byteLength;case Jl:return i*t*2/r.components*r.byteLength;case Oa:return i*t*2/r.components*r.byteLength;case Yl:return i*t*3/r.components*r.byteLength;case hn:return i*t*4/r.components*r.byteLength;case ka:return i*t*4/r.components*r.byteLength;case os:case ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cs:case fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cd(i){switch(i){case _n:case Hl:return{byteLength:1,components:1};case ur:case Gl:case hr:return{byteLength:2,components:1};case Fa:case Na:return{byteLength:2,components:4};case di:case Ua:case An:return{byteLength:4,components:1};case Wl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ud(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Td=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ad=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,am=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_m=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ym=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:hd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:vd,batching_pars_vertex:yd,batching_vertex:Md,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Pd,color_fragment:Id,color_pars_fragment:Dd,color_pars_vertex:Ld,color_vertex:Ud,common:Fd,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Bd,displacementmap_pars_vertex:Od,displacementmap_vertex:kd,emissivemap_fragment:zd,emissivemap_pars_fragment:Vd,colorspace_fragment:Hd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Xd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:rp,envmap_vertex:Zd,fog_vertex:Jd,fog_pars_vertex:Kd,fog_fragment:$d,fog_pars_fragment:jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:sp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:fp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:_p,map_pars_fragment:vp,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Ep,morphtarget_vertex:Cp,normal_fragment_begin:Rp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Dp,normal_vertex:Lp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Op,opaque_fragment:kp,packing:zp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:rm,transmission_fragment:sm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:fm,background_vert:um,background_frag:hm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:_m,distanceRGBA_vert:vm,distanceRGBA_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Em,meshlambert_frag:Cm,meshmatcap_vert:Rm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Dm,meshphong_vert:Lm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Nm,meshtoon_vert:Bm,meshtoon_frag:Om,points_vert:km,points_frag:zm,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Wm},ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},En={basic:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Oe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Oe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Oe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Oe([ht.points,ht.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Oe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Oe([ht.common,ht.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Oe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Oe([ht.sprite,ht.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Oe([ht.common,ht.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Oe([ht.lights,ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};En.physical={uniforms:Oe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var go={r:0,b:0,g:0},Li=new un,qm=new ge;function Xm(i,t,e,n,r,s,o){let a=new Wt(0),c=s===!0?0:1,l,f,u=null,d=0,p=null;function x(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function g(S){let v=!1,E=x(S);E===null?h(a,c):E&&E.isColor&&(h(E,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let E=x(v);E&&(E.isCubeTexture||E.mapping===ss)?(f===void 0&&(f=new we(new or(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Di(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Li)),f.material.toneMapped=ee.getTransfer(E.colorSpace)!==ae,(u!==E||d!==E.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new we(new Qr(2,2),new De({name:"BackgroundMaterial",uniforms:Di(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(E.colorSpace)!==ae,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function h(S,v){S.getRGB(go,Ql(i)),n.buffers.color.setClear(go.r,go.g,go.b,v,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),c=v,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,h(a,c)},render:g,addToRenderList:m,dispose:_}}function Ym(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(y,T,P,D,U){let N=!1,O=u(D,P,T);s!==O&&(s=O,l(s.object)),N=p(y,D,P,U),N&&x(y,D,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(y,T,P,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function u(y,T,P){let D=P.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let N=U[T.id];N===void 0&&(N={},U[T.id]=N);let O=N[D];return O===void 0&&(O=d(c()),N[D]=O),O}function d(y){let T=[],P=[],D=[];for(let U=0;U<e;U++)T[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:D,object:y,attributes:{},index:null}}function p(y,T,P,D){let U=s.attributes,N=T.attributes,O=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let et=U[z],ft=N[z];if(ft===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function x(y,T,P,D){let U={},N=T.attributes,O=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let et=N[z];et===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),U[z]=ft,O++}s.attributes=U,s.attributesNum=O,s.index=D}function g(){let y=s.newAttributes;for(let T=0,P=y.length;T<P;T++)y[T]=0}function m(y){h(y,0)}function h(y,T){let P=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;P[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),U[y]!==T&&(i.vertexAttribDivisor(y,T),U[y]=T)}function _(){let y=s.newAttributes,T=s.enabledAttributes;for(let P=0,D=T.length;P<D;P++)T[P]!==y[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function S(y,T,P,D,U,N,O){O===!0?i.vertexAttribIPointer(y,T,P,U,N):i.vertexAttribPointer(y,T,P,D,U,N)}function v(y,T,P,D){g();let U=D.attributes,N=P.getAttributes(),O=T.defaultAttributeValues;for(let G in N){let z=N[G];if(z.location>=0){let J=U[G];if(J===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let et=J.normalized,ft=J.itemSize,yt=t.get(J);if(yt===void 0)continue;let Ht=yt.buffer,Xt=yt.type,zt=yt.bytesPerElement,Z=Xt===i.INT||Xt===i.UNSIGNED_INT||J.gpuType===Ua;if(J.isInterleavedBufferAttribute){let K=J.data,dt=K.stride,Rt=J.offset;if(K.isInstancedInterleavedBuffer){for(let ut=0;ut<z.locationSize;ut++)h(z.location+ut,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<z.locationSize;ut++)m(z.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let ut=0;ut<z.locationSize;ut++)S(z.location+ut,ft/z.locationSize,Xt,et,dt*zt,(Rt+ft/z.locationSize*ut)*zt,Z)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)h(z.location+K,J.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let K=0;K<z.locationSize;K++)S(z.location+K,ft/z.locationSize,Xt,et,ft*zt,ft/z.locationSize*K*zt,Z)}}else if(O!==void 0){let et=O[G];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}_()}function E(){R();for(let y in n){let T=n[y];for(let P in T){let D=T[P];for(let U in D)f(D[U].object),delete D[U];delete T[P]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let P in T){let D=T[P];for(let U in D)f(D[U].object),delete D[U];delete T[P]}delete n[y.id]}function A(y){for(let T in n){let P=n[T];if(P[y.id]===void 0)continue;let D=P[y.id];for(let U in D)f(D[U].object),delete D[U];delete P[y.id]}}function R(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Zm(i,t,e){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),e.update(f,n,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];e.update(p,n,1)}function c(l,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g]*d[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==_n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function Km(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Sn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?f(null):l();else{let _=s?0:n,S=_*4,v=h.clippingState||null;c.value=v,v=f(x,d,S,p);for(let E=0;E!==S;++E)v[E]=e[E];h.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let h=p+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,v=p;S!==g;++S,v+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function $m(i){let t=new WeakMap;function e(o,a){return a===Ia?o.mapping=Ri:a===Da&&(o.mapping=Pi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ia||a===Da)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new la(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var gr=4,uu=[.125,.215,.35,.446,.526,.582],Ni=20,rc=new ns,hu=new Wt,sc=null,ac=0,oc=0,lc=!1,Fi=(1+Math.sqrt(5))/2,mr=1/Fi,du=[new B(-Fi,mr,0),new B(Fi,mr,0),new B(-mr,0,Fi),new B(mr,0,Fi),new B(0,Fi,-mr),new B(0,Fi,mr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],jm=new B,vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=jm}=s;sc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sc,ac,oc),this._renderer.xr.enabled=lc,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:hr,format:hn,colorSpace:Ei,depthBuffer:!1},r=pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(s)),this._blurMaterial=t0(s,t,e)}return r}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,n,r,s){let c=new Pe(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(hu),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new Wr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new we(new or,g),h=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,h=!0):(g.color.copy(hu),h=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[S],s.y,s.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[S]));let E=this._cubeSize;xo(r,v*E,S>2?E:0,E,E),u.setRenderTarget(r),h&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Ri||t.mapping===Pi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=du[(r-s-1)%du.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new we(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),g=s/x,m=isFinite(s)?1+Math.floor(f*g):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let h=[],_=0;for(let A=0;A<Ni;++A){let R=A/g,M=Math.exp(-R*R/2);h.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-n;let v=this._sizeLods[r],E=3*v*(r>S-gr?r-S+gr:0),w=4*(this._cubeSize-v);xo(e,E,w,3*v,2*v),c.setRenderTarget(e),c.render(u,rc)}};function Qm(i){let t=[],e=[],n=[],r=i,s=i-gr+1+uu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-gr?c=uu[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,g=3,m=2,h=1,_=new Float32Array(g*x*p),S=new Float32Array(m*x*p),v=new Float32Array(h*x*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,R=w>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(M,g*x*w),S.set(d,m*x*w);let y=[w,w,w,w,w,w];v.set(y,h*x*w)}let E=new Be;E.setAttribute("position",new sn(_,g)),E.setAttribute("uv",new sn(S,m)),E.setAttribute("faceIndex",new sn(v,h)),t.push(E),r>gr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pu(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function t0(i,t,e){let n=new Float32Array(Ni),r=new B(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function mu(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function gu(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function e0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ia||c===Da,f=c===Ri||c===Pi;if(l||f){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new vo(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(e===null&&(e=new vo(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function i0(i,t,e,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let S=0,v=_.length;S<v;S+=3){let E=_[S+0],w=_[S+1],A=_[S+2];d.push(E,w,w,A,A,E)}}else if(x!==void 0){let _=x.array;g=x.version;for(let S=0,v=_.length/3-1;S<v;S+=3){let E=S+0,w=S+1,A=S+2;d.push(E,w,w,A,A,E)}}else return;let m=new(jl(d)?Xr:qr)(d,1);m.version=g;let h=s.get(u);h&&t.remove(h),s.set(u,m)}function f(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function r0(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,s,d*o),e.update(p,n,1)}function l(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*o,x),e.update(p,n,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let h=0;h<x;h++)m+=p[h];e.update(m,n,1)}function u(d,p,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/o,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,g,0,x);let h=0;for(let _=0;_<x;_++)h+=p[_]*g[_];e.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function s0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function a0(i,t,e){let n=new WeakMap,r=new ne;function s(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*u),A=new Hr(w,v,E,u);A.type=An,A.needsUpdate=!0;let R=S*4;for(let y=0;y<u;y++){let T=m[y],P=h[y],D=_[y],U=v*E*4*y;for(let N=0;N<T.count;N++){let O=N*R;p===!0&&(r.fromBufferAttribute(T,N),w[U+O+0]=r.x,w[U+O+1]=r.y,w[U+O+2]=r.z,w[U+O+3]=0),x===!0&&(r.fromBufferAttribute(P,N),w[U+O+4]=r.x,w[U+O+5]=r.y,w[U+O+6]=r.z,w[U+O+7]=0),g===!0&&(r.fromBufferAttribute(D,N),w[U+O+8]=r.x,w[U+O+9]=r.y,w[U+O+10]=r.z,w[U+O+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:A,size:new jt(v,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function o0(i,t,e,n){let r=new WeakMap;function s(c){let l=n.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Fu=new Ie,xu=new $r(1,1),Nu=new Hr,Bu=new sa,Ou=new Zr,_u=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=_u[r];if(s===void 0&&(s=new Float32Array(r),_u[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),Ae(e,n)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Ae(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),Ae(e,n)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function b0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=Kl,s=xu):s=Fu,e.setTexture2D(t||s,r)}function w0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Bu,r)}function T0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ou,r)}function A0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Nu,r)}function E0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return f0;case 35666:return u0;case 35674:return h0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function C0(i,t){i.uniform1fv(this.addr,t)}function R0(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function I0(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function D0(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L0(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U0(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function N0(i,t){i.uniform2iv(this.addr,t)}function B0(i,t){i.uniform3iv(this.addr,t)}function O0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function z0(i,t){i.uniform2uiv(this.addr,t)}function V0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function G0(i,t,e){let n=this.cache,r=t.length,s=Mo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Fu,s[o])}function W0(i,t,e){let n=this.cache,r=t.length,s=Mo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Bu,s[o])}function q0(i,t,e){let n=this.cache,r=t.length,s=Mo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ou,s[o])}function X0(i,t,e){let n=this.cache,r=t.length,s=Mo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Nu,s[o])}function Y0(i){switch(i){case 5126:return C0;case 35664:return R0;case 35665:return P0;case 35666:return I0;case 35674:return D0;case 35675:return L0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return N0;case 35668:case 35672:return B0;case 35669:case 35673:return O0;case 5125:return k0;case 36294:return z0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return X0}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function bu(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){let n=i.name,r=n.length;for(cc.lastIndex=0;;){let s=cc.exec(n),o=cc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){bu(e,l===void 0?new fc(a,i,t):new uc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hc(a),bu(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Z0(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,K0=0;function $0(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tu=new Vt;function j0(i){ee._getMatrix(Tu,ee.workingColorSpace,i);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Au(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+$0(i.getShaderSource(t),a)}else return s}function Q0(i,t){let e=j0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Hf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case qf:e="ACESFilmic";break;case Yf:e="AgX";break;case Zf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new B;function eg(){ee.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hs(i){return i!==""}function Eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(sg,og)}var ag=new Map;function og(i,t){let e=qt[t];if(e===void 0){let n=ag.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(lg,cg)}function cg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Pi:t="ENVMAP_TYPE_CUBE";break;case ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Pi:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pa:t="ENVMAP_BLENDING_MULTIPLY";break;case zf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fg(e),l=ug(e),f=hg(e),u=dg(e),d=pg(e),p=ng(e),x=ig(s),g=r.createProgram(),m,h,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),h.length>0&&(h+=`
`)):(m=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),h=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=dc(o),o=Eu(o,e),o=Cu(o,e),a=dc(a),a=Eu(a,e),a=Cu(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=_+m+o,v=_+h+a,E=wu(r,r.VERTEX_SHADER,S),w=wu(r,r.FRAGMENT_SHADER,v);r.attachShader(g,E),r.attachShader(g,w),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(T){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(E)||"",U=r.getShaderInfoLog(w)||"",N=P.trim(),O=D.trim(),G=U.trim(),z=!0,J=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,E,w);else{let et=Au(r,E,"vertex"),ft=Au(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+et+`
`+ft)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(J=!1);J&&(T.diagnostics={runnable:z,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:h}})}r.deleteShader(E),r.deleteShader(w),R=new xr(r,g),M=rg(r,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(g,J0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var gg=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mc(t),e.set(t,n)),n}},mc=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function xg(i,t,e,n,r,s,o){let a=new Gr,c=new pc,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,T,P,D){let U=P.fog,N=D.geometry,O=M.isMeshStandardMaterial?P.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),z=G&&G.mapping===ss?G.image.height:null,J=x[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ft=et!==void 0?et.length:0,yt=0;N.morphAttributes.position!==void 0&&(yt=1),N.morphAttributes.normal!==void 0&&(yt=2),N.morphAttributes.color!==void 0&&(yt=3);let Ht,Xt,zt,Z;if(J){let se=En[J];Ht=se.vertexShader,Xt=se.fragmentShader}else Ht=M.vertexShader,Xt=M.fragmentShader,c.update(M),zt=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let K=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Rt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Yt=!!M.map,ve=!!M.matcap,L=!!G,ie=!!M.aoMap,Nt=!!M.lightMap,It=!!M.bumpMap,_t=!!M.normalMap,Gt=!!M.displacementMap,mt=!!M.emissiveMap,Et=!!M.metalnessMap,te=!!M.roughnessMap,Qt=M.anisotropy>0,I=M.clearcoat>0,b=M.dispersion>0,H=M.iridescence>0,Y=M.sheen>0,j=M.transmission>0,X=Qt&&!!M.anisotropyMap,bt=I&&!!M.clearcoatMap,at=I&&!!M.clearcoatNormalMap,Mt=I&&!!M.clearcoatRoughnessMap,Tt=H&&!!M.iridescenceMap,tt=H&&!!M.iridescenceThicknessMap,lt=Y&&!!M.sheenColorMap,At=Y&&!!M.sheenRoughnessMap,vt=!!M.specularMap,ct=!!M.specularColorMap,Bt=!!M.specularIntensityMap,F=j&&!!M.transmissionMap,nt=j&&!!M.thicknessMap,ot=!!M.gradientMap,gt=!!M.alphaMap,Q=M.alphaTest>0,$=!!M.alphaHash,St=!!M.extensions,Ot=Yn;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let oe={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Ht,fragmentShader:Xt,defines:M.defines,customVertexShaderID:zt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&D.instanceColor!==null,instancingMorph:Rt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ei,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:ve,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:Nt,bumpMap:It,normalMap:_t,displacementMap:d&&Gt,emissiveMap:mt,normalMapObjectSpace:_t&&M.normalMapType===jf,normalMapTangentSpace:_t&&M.normalMapType===mo,metalnessMap:Et,roughnessMap:te,anisotropy:Qt,anisotropyMap:X,clearcoat:I,clearcoatMap:bt,clearcoatNormalMap:at,clearcoatRoughnessMap:Mt,dispersion:b,iridescence:H,iridescenceMap:Tt,iridescenceThicknessMap:tt,sheen:Y,sheenColorMap:lt,sheenRoughnessMap:At,specularMap:vt,specularColorMap:ct,specularIntensityMap:Bt,transmission:j,transmissionMap:F,thicknessMap:nt,gradientMap:ot,opaque:M.transparent===!1&&M.blending===Ti&&M.alphaToCoverage===!1,alphaMap:gt,alphaTest:Q,alphaHash:$,combine:M.combine,mapUv:Yt&&g(M.map.channel),aoMapUv:ie&&g(M.aoMap.channel),lightMapUv:Nt&&g(M.lightMap.channel),bumpMapUv:It&&g(M.bumpMap.channel),normalMapUv:_t&&g(M.normalMap.channel),displacementMapUv:Gt&&g(M.displacementMap.channel),emissiveMapUv:mt&&g(M.emissiveMap.channel),metalnessMapUv:Et&&g(M.metalnessMap.channel),roughnessMapUv:te&&g(M.roughnessMap.channel),anisotropyMapUv:X&&g(M.anisotropyMap.channel),clearcoatMapUv:bt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&g(M.sheenRoughnessMap.channel),specularMapUv:vt&&g(M.specularMap.channel),specularColorMapUv:ct&&g(M.specularColorMap.channel),specularIntensityMapUv:Bt&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:nt&&g(M.thicknessMap.channel),alphaMapUv:gt&&g(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||Qt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Yt||gt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===ae,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===de,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:St&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&M.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function h(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)y.push(T),y.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=x[M.type],T;if(y){let P=En[y];T=cu.clone(P.uniforms)}else T=M.uniforms;return T}function E(M,y){let T;for(let P=0,D=f.length;P<D;P++){let U=f[P];if(U.cacheKey===y){T=U,++T.usedTimes;break}}return T===void 0&&(T=new mg(i,y,M,s),f.push(T)),T}function w(M){if(--M.usedTimes===0){let y=f.indexOf(M);f[y]=f[f.length-1],f.pop(),M.destroy()}}function A(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:R}}function _g(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,d,p,x,g,m){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=u.renderOrder,h.z=g,h.group=m),t++,h}function a(u,d,p,x,g,m){let h=o(u,d,p,x,g,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):e.push(h)}function c(u,d,p,x,g,m){let h=o(u,d,p,x,g,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):e.unshift(h)}function l(u,d){e.length>1&&e.sort(u||vg),n.length>1&&n.sort(d||Iu),r.length>1&&r.sort(d||Iu)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function yg(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Du,i.set(n,[o])):r>=s.length?(o=new Du,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tg(i){let t=new Mg,e=Sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new ge,o=new ge;function a(l){let f=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,g=0,m=0,h=0,_=0,S=0,v=0,E=0,w=0,A=0;l.sort(wg);for(let M=0,y=l.length;M<y;M++){let T=l[M],P=T.color,D=T.intensity,U=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=P.r*D,u+=P.g*D,d+=P.b*D;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],D);A++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,z=e.get(T);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=T.shadow.matrix,_++}n.directional[p]=O,p++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(P).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[g]=O;let G=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,G.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[g]=G.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=N,v++}g++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(P).multiplyScalar(D),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=O,m++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let G=T.shadow,z=e.get(T);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=T.shadow.matrix,S++}n.point[x]=O,x++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(D),O.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[h]=O,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==_||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=_,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=A,n.version=bg++)}function c(l,f){let u=0,d=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let h=0,_=l.length;h<_;h++){let S=l[h];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Lu(i){let t=new Tg(i),e=[],n=[];function r(f){l.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ag(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Lu(i),t.set(r,[a])):s>=o.length?(a=new Lu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rg(i,t,e){let n=new cr,r=new jt,s=new jt,o=new ne,a=new fa({depthPacking:$f}),c=new ua,l={},f=e.maxTextureSize,u={[zn]:qe,[qe]:zn,[de]:de},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Eg,fragmentShader:Cg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Be;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new we(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let h=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Xn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=h!==wn&&this.type===wn,U=h===wn&&this.type!==wn;for(let N=0,O=w.length;N<O;N++){let G=w[N],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let J=z.getFrameExtents();if(r.multiply(J),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/J.x),r.x=s.x*J.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/J.y),r.y=s.y*J.y,z.mapSize.y=s.y)),z.map===null||D===!0||U===!0){let ft=this.type!==wn?{minFilter:Ze,magFilter:Ze}:{};z.map!==null&&z.map.dispose(),z.map=new bn(r.x,r.y,ft),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let et=z.getViewportCount();for(let ft=0;ft<et;ft++){let yt=z.getViewport(ft);o.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),P.viewport(o),z.updateMatrices(G,ft),n=z.getFrustum(),v(A,R,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===wn&&_(z,R),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,T)};function _(w,A){let R=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,p,g,null)}function S(w,A,R,M){let y=null,T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)y=T;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=y.uuid,D=A.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let N=U[D];N===void 0&&(N=y.clone(),U[D]=N,A.addEventListener("dispose",E)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,M===wn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=R}return y}function v(w,A,R,M,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let D=t.update(w),U=w.material;if(Array.isArray(U)){let N=D.groups;for(let O=0,G=N.length;O<G;O++){let z=N[O],J=U[z.materialIndex];if(J&&J.visible){let et=S(w,J,M,y);w.onBeforeShadow(i,w,A,R,D,et,z),i.renderBufferDirect(R,null,D,et,w,z),w.onAfterShadow(i,w,A,R,D,et,z)}}}else if(U.visible){let N=S(w,U,M,y);w.onBeforeShadow(i,w,A,R,D,N,null),i.renderBufferDirect(R,null,D,N,w,null),w.onAfterShadow(i,w,A,R,D,N,null)}}let P=w.children;for(let D=0,U=P.length;D<U;D++)v(P[D],A,R,M,y)}function E(w){w.target.removeEventListener("dispose",E);for(let R in l){let M=l[R],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Pg={[ba]:wa,[Ta]:Ca,[Aa]:Ra,[Ai]:Ea,[wa]:ba,[Ca]:Ta,[Ra]:Aa,[Ea]:Ai};function Ig(i,t){function e(){let F=!1,nt=new ne,ot=null,gt=new ne(0,0,0,0);return{setMask:function(Q){ot!==Q&&!F&&(i.colorMask(Q,Q,Q,Q),ot=Q)},setLocked:function(Q){F=Q},setClear:function(Q,$,St,Ot,oe){oe===!0&&(Q*=Ot,$*=Ot,St*=Ot),nt.set(Q,$,St,Ot),gt.equals(nt)===!1&&(i.clearColor(Q,$,St,Ot),gt.copy(nt))},reset:function(){F=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,nt=!1,ot=null,gt=null,Q=null;return{setReversed:function($){if(nt!==$){let St=t.get("EXT_clip_control");$?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),nt=$;let Ot=Q;Q=null,this.setClear(Ot)}},getReversed:function(){return nt},setTest:function($){$?K(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function($){ot!==$&&!F&&(i.depthMask($),ot=$)},setFunc:function($){if(nt&&($=Pg[$]),gt!==$){switch($){case ba:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=$}},setLocked:function($){F=$},setClear:function($){Q!==$&&(nt&&($=1-$),i.clearDepth($),Q=$)},reset:function(){F=!1,ot=null,gt=null,Q=null,nt=!1}}}function r(){let F=!1,nt=null,ot=null,gt=null,Q=null,$=null,St=null,Ot=null,oe=null;return{setTest:function(se){F||(se?K(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(se){nt!==se&&!F&&(i.stencilMask(se),nt=se)},setFunc:function(se,Dn,yn){(ot!==se||gt!==Dn||Q!==yn)&&(i.stencilFunc(se,Dn,yn),ot=se,gt=Dn,Q=yn)},setOp:function(se,Dn,yn){($!==se||St!==Dn||Ot!==yn)&&(i.stencilOp(se,Dn,yn),$=se,St=Dn,Ot=yn)},setLocked:function(se){F=se},setClear:function(se){oe!==se&&(i.clearStencil(se),oe=se)},reset:function(){F=!1,nt=null,ot=null,gt=null,Q=null,$=null,St=null,Ot=null,oe=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,h=null,_=null,S=null,v=null,E=null,w=null,A=new Wt(0,0,0),R=0,M=!1,y=null,T=null,P=null,D=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=G>=2);let J=null,et={},ft=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Ht=new ne().fromArray(ft),Xt=new ne().fromArray(yt);function zt(F,nt,ot,gt){let Q=new Uint8Array(4),$=i.createTexture();i.bindTexture(F,$),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ot;St++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(nt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return $}let Z={};Z[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ai),It(!1),_t(Nl),K(i.CULL_FACE),ie(Xn);function K(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function dt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Rt(F,nt){return u[F]!==nt?(i.bindFramebuffer(F,nt),u[F]=nt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function ut(F,nt){let ot=p,gt=!1;if(F){ot=d.get(nt),ot===void 0&&(ot=[],d.set(nt,ot));let Q=F.textures;if(ot.length!==Q.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let $=0,St=Q.length;$<St;$++)ot[$]=i.COLOR_ATTACHMENT0+$;ot.length=Q.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function Yt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ve={[si]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};ve[Tf]=i.MIN,ve[Af]=i.MAX;let L={[Ef]:i.ZERO,[Cf]:i.ONE,[Rf]:i.SRC_COLOR,[js]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(F,nt,ot,gt,Q,$,St,Ot,oe,se){if(F===Xn){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),F!==Sf){if(F!==m||se!==M){if((h!==si||v!==si)&&(i.blendEquation(i.FUNC_ADD),h=si,v=si),se)switch(F){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,S=null,E=null,w=null,A.set(0,0,0),R=0,m=F,M=se}return}Q=Q||nt,$=$||ot,St=St||gt,(nt!==h||Q!==v)&&(i.blendEquationSeparate(ve[nt],ve[Q]),h=nt,v=Q),(ot!==_||gt!==S||$!==E||St!==w)&&(i.blendFuncSeparate(L[ot],L[gt],L[$],L[St]),_=ot,S=gt,E=$,w=St),(Ot.equals(A)===!1||oe!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,oe),A.copy(Ot),R=oe),m=F,M=!1}function Nt(F,nt){F.side===de?dt(i.CULL_FACE):K(i.CULL_FACE);let ot=F.side===qe;nt&&(ot=!ot),It(ot),F.blending===Ti&&F.transparent===!1?ie(Xn):ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),mt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function _t(F){F!==vf?(K(i.CULL_FACE),F!==T&&(F===Nl?i.cullFace(i.BACK):F===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),T=F}function Gt(F){F!==P&&(O&&i.lineWidth(F),P=F)}function mt(F,nt,ot){F?(K(i.POLYGON_OFFSET_FILL),(D!==nt||U!==ot)&&(i.polygonOffset(nt,ot),D=nt,U=ot)):dt(i.POLYGON_OFFSET_FILL)}function Et(F){F?K(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function te(F){F===void 0&&(F=i.TEXTURE0+N-1),J!==F&&(i.activeTexture(F),J=F)}function Qt(F,nt,ot){ot===void 0&&(J===null?ot=i.TEXTURE0+N-1:ot=J);let gt=et[ot];gt===void 0&&(gt={type:void 0,texture:void 0},et[ot]=gt),(gt.type!==F||gt.texture!==nt)&&(J!==ot&&(i.activeTexture(ot),J=ot),i.bindTexture(F,nt||Z[F]),gt.type=F,gt.texture=nt)}function I(){let F=et[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(F){Ht.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ht.copy(F))}function At(F){Xt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xt.copy(F))}function vt(F,nt){let ot=l.get(nt);ot===void 0&&(ot=new WeakMap,l.set(nt,ot));let gt=ot.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(nt,F.name),ot.set(F,gt))}function ct(F,nt){let gt=l.get(nt).get(F);c.get(nt)!==gt&&(i.uniformBlockBinding(nt,gt,F.__bindingPointIndex),c.set(nt,gt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},J=null,et={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,h=null,_=null,S=null,v=null,E=null,w=null,A=new Wt(0,0,0),R=0,M=!1,y=null,T=null,P=null,D=null,U=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:dt,bindFramebuffer:Rt,drawBuffers:ut,useProgram:Yt,setBlending:ie,setMaterial:Nt,setFlipSided:It,setCullFace:_t,setLineWidth:Gt,setPolygonOffset:mt,setScissorTest:Et,activeTexture:te,bindTexture:Qt,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Tt,texImage3D:tt,updateUBOMapping:vt,uniformBlockBinding:ct,texStorage2D:at,texStorage3D:Mt,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:bt,scissor:lt,viewport:At,reset:Bt}}function Dg(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,b){return p?new OffscreenCanvas(I,b):Vr("canvas")}function g(I,b,H){let Y=1,j=Qt(I);if((j.width>H||j.height>H)&&(Y=H/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(Y*j.width),bt=Math.floor(Y*j.height);u===void 0&&(u=x(X,bt));let at=b?x(X,bt):u;return at.width=X,at.height=bt,at.getContext("2d").drawImage(I,0,0,X,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+bt+")."),at}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function m(I){return I.generateMipmaps}function h(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,H,Y,j=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=b;if(b===i.RED&&(H===i.FLOAT&&(X=i.R32F),H===i.HALF_FLOAT&&(X=i.R16F),H===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.R8UI),H===i.UNSIGNED_SHORT&&(X=i.R16UI),H===i.UNSIGNED_INT&&(X=i.R32UI),H===i.BYTE&&(X=i.R8I),H===i.SHORT&&(X=i.R16I),H===i.INT&&(X=i.R32I)),b===i.RG&&(H===i.FLOAT&&(X=i.RG32F),H===i.HALF_FLOAT&&(X=i.RG16F),H===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RG8UI),H===i.UNSIGNED_SHORT&&(X=i.RG16UI),H===i.UNSIGNED_INT&&(X=i.RG32UI),H===i.BYTE&&(X=i.RG8I),H===i.SHORT&&(X=i.RG16I),H===i.INT&&(X=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RGB8UI),H===i.UNSIGNED_SHORT&&(X=i.RGB16UI),H===i.UNSIGNED_INT&&(X=i.RGB32UI),H===i.BYTE&&(X=i.RGB8I),H===i.SHORT&&(X=i.RGB16I),H===i.INT&&(X=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),H===i.UNSIGNED_INT&&(X=i.RGBA32UI),H===i.BYTE&&(X=i.RGBA8I),H===i.SHORT&&(X=i.RGBA16I),H===i.INT&&(X=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),b===i.RGBA){let bt=j?kr:ee.getTransfer(Y);H===i.FLOAT&&(X=i.RGBA32F),H===i.HALF_FLOAT&&(X=i.RGBA16F),H===i.UNSIGNED_BYTE&&(X=bt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(I,b){let H;return I?b===null||b===di||b===dr?H=i.DEPTH24_STENCIL8:b===An?H=i.DEPTH32F_STENCIL8:b===ur&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===dr?H=i.DEPTH_COMPONENT24:b===An?H=i.DEPTH_COMPONENT32F:b===ur&&(H=i.DEPTH_COMPONENT16),H}function E(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function w(I){let b=I.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&f.delete(b)}function A(I){let b=I.target;b.removeEventListener("dispose",A),y(b)}function R(I){let b=n.get(I);if(b.__webglInit===void 0)return;let H=I.source,Y=d.get(H);if(Y){let j=Y[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(I),Object.keys(Y).length===0&&d.delete(H)}n.remove(I)}function M(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let H=I.source,Y=d.get(H);delete Y[b.__cacheKey],o.memory.textures--}function y(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let j=0;j<b.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=I.textures;for(let Y=0,j=H.length;Y<j;Y++){let X=n.get(H[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(I)}let T=0;function P(){T=0}function D(){let I=T;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),T+=1,I}function U(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function N(I,b){let H=n.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,b);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function O(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function G(I,b){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function z(I,b){let H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let J={[ai]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},et={[Ze]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[as]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},ft={[Qf]:i.NEVER,[su]:i.ALWAYS,[tu]:i.LESS,[Kl]:i.LEQUAL,[eu]:i.EQUAL,[ru]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function yt(I,b){if(b.type===An&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===La||b.magFilter===as||b.magFilter===Tn||b.minFilter===an||b.minFilter===La||b.minFilter===as||b.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==as&&b.minFilter!==Tn||b.type===An&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(I,b){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",w));let Y=b.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let X=U(b);if(X!==I.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[X].usedTimes++;let bt=j[I.__cacheKey];bt!==void 0&&(j[I.__cacheKey].usedTimes--,bt.usedTimes===0&&M(b)),I.__cacheKey=X,I.__webglTexture=j[X].texture}return H}function Xt(I,b,H){return Math.floor(Math.floor(I/H)/b)}function zt(I,b,H,Y){let X=I.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,Y,b.data);else{X.sort((tt,lt)=>tt.start-lt.start);let bt=0;for(let tt=1;tt<X.length;tt++){let lt=X[bt],At=X[tt],vt=lt.start+lt.count,ct=Xt(At.start,b.width,4),Bt=Xt(lt.start,b.width,4);At.start<=vt+1&&ct===Bt&&Xt(At.start+At.count-1,b.width,4)===ct?lt.count=Math.max(lt.count,At.start+At.count-lt.start):(++bt,X[bt]=At)}X.length=bt+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let tt=0,lt=X.length;tt<lt;tt++){let At=X[tt],vt=Math.floor(At.start/4),ct=Math.ceil(At.count/4),Bt=vt%b.width,F=Math.floor(vt/b.width),nt=ct,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Bt,F,nt,ot,H,Y,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Z(I,b,H){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);let j=Ht(I,b),X=b.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+H);let bt=n.get(X);if(X.version!==bt.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let at=ee.getPrimaries(ee.workingColorSpace),Mt=b.colorSpace===Zn?null:ee.getPrimaries(b.colorSpace),Tt=b.colorSpace===Zn||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let tt=g(b.image,!1,r.maxTextureSize);tt=te(b,tt);let lt=s.convert(b.format,b.colorSpace),At=s.convert(b.type),vt=S(b.internalFormat,lt,At,b.colorSpace,b.isVideoTexture);yt(Y,b);let ct,Bt=b.mipmaps,F=b.isVideoTexture!==!0,nt=bt.__version===void 0||j===!0,ot=X.dataReady,gt=E(b,tt);if(b.isDepthTexture)vt=v(b.format===pr,b.type),nt&&(F?e.texStorage2D(i.TEXTURE_2D,1,vt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,lt,At,null));else if(b.isDataTexture)if(Bt.length>0){F&&nt&&e.texStorage2D(i.TEXTURE_2D,gt,vt,Bt[0].width,Bt[0].height);for(let Q=0,$=Bt.length;Q<$;Q++)ct=Bt[Q],F?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,At,ct.data):e.texImage2D(i.TEXTURE_2D,Q,vt,ct.width,ct.height,0,lt,At,ct.data);b.generateMipmaps=!1}else F?(nt&&e.texStorage2D(i.TEXTURE_2D,gt,vt,tt.width,tt.height),ot&&zt(b,tt,lt,At)):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,lt,At,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,vt,Bt[0].width,Bt[0].height,tt.depth);for(let Q=0,$=Bt.length;Q<$;Q++)if(ct=Bt[Q],b.format!==hn)if(lt!==null)if(F){if(ot)if(b.layerUpdates.size>0){let St=ic(ct.width,ct.height,b.format,b.type);for(let Ot of b.layerUpdates){let oe=ct.data.subarray(Ot*St/ct.data.BYTES_PER_ELEMENT,(Ot+1)*St/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ot,ct.width,ct.height,1,lt,oe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,tt.depth,lt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,vt,ct.width,ct.height,tt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,tt.depth,lt,At,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,vt,ct.width,ct.height,tt.depth,0,lt,At,ct.data)}else{F&&nt&&e.texStorage2D(i.TEXTURE_2D,gt,vt,Bt[0].width,Bt[0].height);for(let Q=0,$=Bt.length;Q<$;Q++)ct=Bt[Q],b.format!==hn?lt!==null?F?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,vt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,At,ct.data):e.texImage2D(i.TEXTURE_2D,Q,vt,ct.width,ct.height,0,lt,At,ct.data)}else if(b.isDataArrayTexture)if(F){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,vt,tt.width,tt.height,tt.depth),ot)if(b.layerUpdates.size>0){let Q=ic(tt.width,tt.height,b.format,b.type);for(let $ of b.layerUpdates){let St=tt.data.subarray($*Q/tt.data.BYTES_PER_ELEMENT,($+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,lt,At,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(b.isData3DTexture)F?(nt&&e.texStorage3D(i.TEXTURE_3D,gt,vt,tt.width,tt.height,tt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(b.isFramebufferTexture){if(nt)if(F)e.texStorage2D(i.TEXTURE_2D,gt,vt,tt.width,tt.height);else{let Q=tt.width,$=tt.height;for(let St=0;St<gt;St++)e.texImage2D(i.TEXTURE_2D,St,vt,Q,$,0,lt,At,null),Q>>=1,$>>=1}}else if(Bt.length>0){if(F&&nt){let Q=Qt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,gt,vt,Q.width,Q.height)}for(let Q=0,$=Bt.length;Q<$;Q++)ct=Bt[Q],F?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,lt,At,ct):e.texImage2D(i.TEXTURE_2D,Q,vt,lt,At,ct);b.generateMipmaps=!1}else if(F){if(nt){let Q=Qt(tt);e.texStorage2D(i.TEXTURE_2D,gt,vt,Q.width,Q.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,At,tt)}else e.texImage2D(i.TEXTURE_2D,0,vt,lt,At,tt);m(b)&&h(Y),bt.__version=X.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function K(I,b,H){if(b.image.length!==6)return;let Y=Ht(I,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let X=n.get(j);if(j.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+H);let bt=ee.getPrimaries(ee.workingColorSpace),at=b.colorSpace===Zn?null:ee.getPrimaries(b.colorSpace),Mt=b.colorSpace===Zn||bt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let $=0;$<6;$++)!Tt&&!tt?lt[$]=g(b.image[$],!0,r.maxCubemapSize):lt[$]=tt?b.image[$].image:b.image[$],lt[$]=te(b,lt[$]);let At=lt[0],vt=s.convert(b.format,b.colorSpace),ct=s.convert(b.type),Bt=S(b.internalFormat,vt,ct,b.colorSpace),F=b.isVideoTexture!==!0,nt=X.__version===void 0||Y===!0,ot=j.dataReady,gt=E(b,At);yt(i.TEXTURE_CUBE_MAP,b);let Q;if(Tt){F&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Bt,At.width,At.height);for(let $=0;$<6;$++){Q=lt[$].mipmaps;for(let St=0;St<Q.length;St++){let Ot=Q[St];b.format!==hn?vt!==null?F?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,0,0,Ot.width,Ot.height,vt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,Bt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,0,0,Ot.width,Ot.height,vt,ct,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,Bt,Ot.width,Ot.height,0,vt,ct,Ot.data)}}}else{if(Q=b.mipmaps,F&&nt){Q.length>0&&gt++;let $=Qt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Bt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){F?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,lt[$].width,lt[$].height,vt,ct,lt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,lt[$].width,lt[$].height,0,vt,ct,lt[$].data);for(let St=0;St<Q.length;St++){let oe=Q[St].image[$].image;F?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,0,0,oe.width,oe.height,vt,ct,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,Bt,oe.width,oe.height,0,vt,ct,oe.data)}}else{F?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt,ct,lt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,vt,ct,lt[$]);for(let St=0;St<Q.length;St++){let Ot=Q[St];F?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,0,0,vt,ct,Ot.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,Bt,vt,ct,Ot.image[$])}}}m(b)&&h(i.TEXTURE_CUBE_MAP),X.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function dt(I,b,H,Y,j,X){let bt=s.convert(H.format,H.colorSpace),at=s.convert(H.type),Mt=S(H.internalFormat,bt,at,H.colorSpace),Tt=n.get(b),tt=n.get(H);if(tt.__renderTarget=b,!Tt.__hasExternalTextures){let lt=Math.max(1,b.width>>X),At=Math.max(1,b.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,X,Mt,lt,At,b.depth,0,bt,at,null):e.texImage2D(j,X,Mt,lt,At,0,bt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,tt.__webglTexture,0,Gt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let Y=b.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,X=v(b.stencilBuffer,j),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Gt(b);mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,X,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,I)}else{let Y=b.textures;for(let j=0;j<Y.length;j++){let X=Y[j],bt=s.convert(X.format,X.colorSpace),at=s.convert(X.type),Mt=S(X.internalFormat,bt,at,X.colorSpace),Tt=Gt(b);H&&mt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Mt,b.width,b.height):mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);let j=Y.__webglTexture,X=Gt(b);if(b.depthTexture.format===rr)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===pr)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Yt(I){let b=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=Y}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?ut(b.__webglFramebuffer[0],I):ut(b.__webglFramebuffer,I)}else if(H){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),Rt(b.__webglDepthbuffer[Y],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rt(b.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,b,H){let Y=n.get(I);b!==void 0&&dt(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Yt(I)}function L(I){let b=I.texture,H=n.get(I),Y=n.get(b);I.addEventListener("dispose",A);let j=I.textures,X=I.isWebGLCubeRenderTarget===!0,bt=j.length>1;if(bt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,o.memory.textures++),X){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)H.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[at]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)H.__webglFramebuffer[at]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(bt)for(let at=0,Mt=j.length;at<Mt;at++){let Tt=n.get(j[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let Mt=j[at];H.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[at]);let Tt=s.convert(Mt.format,Mt.colorSpace),tt=s.convert(Mt.type),lt=S(Mt.internalFormat,Tt,tt,Mt.colorSpace,I.isXRRenderTarget===!0),At=Gt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,H.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),yt(i.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)dt(H.__webglFramebuffer[at][Mt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else dt(H.__webglFramebuffer[at],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(b)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let at=0,Mt=j.length;at<Mt;at++){let Tt=j[at],tt=n.get(Tt),lt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,tt.__webglTexture),yt(lt,Tt),dt(H.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+at,lt,0),m(Tt)&&h(lt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),yt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)dt(H.__webglFramebuffer[Mt],I,b,i.COLOR_ATTACHMENT0,at,Mt);else dt(H.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,at,0);m(b)&&h(at),e.unbindTexture()}I.depthBuffer&&Yt(I)}function ie(I){let b=I.textures;for(let H=0,Y=b.length;H<Y;H++){let j=b[H];if(m(j)){let X=_(I),bt=n.get(j).__webglTexture;e.bindTexture(X,bt),h(X),e.unbindTexture()}}}let Nt=[],It=[];function _t(I){if(I.samples>0){if(mt(I)===!1){let b=I.textures,H=I.width,Y=I.height,j=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(I),at=b.length>1;if(at)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let Mt=I.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let tt=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,j,i.NEAREST),c===!0&&(Nt.length=0,It.length=0,Nt.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Nt.push(X),It.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let tt=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Gt(I){return Math.min(r.maxSamples,I.samples)}function mt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(I){let b=o.render.frame;f.get(I)!==b&&(f.set(I,b),I.update())}function te(I,b){let H=I.colorSpace,Y=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ei&&H!==Zn&&(ee.getTransfer(H)===ae?(Y!==hn||j!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=mt}function Lg(i,t){function e(n,r=Zn){let s,o=ee.getTransfer(r);if(n===_n)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===hn)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Jl)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===os||n===ls||n===cs||n===fs)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Va||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===qa||n===Xa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===qa)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===ro||n===so||n===ao)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ya)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===oo)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===uo||n===ho||n===po)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Ug,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends Vn{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new gc,h={},_=e.getContextAttributes(),S=null,v=null,E=[],w=[],A=new jt,R=null,M=new Pe;M.viewport=new ne;let y=new Pe;y.viewport=new ne;let T=[M,y],P=new Sa,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=E[Z];return K===void 0&&(K=new lr,E[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=E[Z];return K===void 0&&(K=new lr,E[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=E[Z];return K===void 0&&(K=new lr,E[Z]=K),K.getHandSpace()};function N(Z){let K=w.indexOf(Z.inputSource);if(K===-1)return;let dt=E[K];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,l||o),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<E.length;Z++){let K=w[Z];K!==null&&(w[Z]=null,E[Z].disconnect(K))}D=null,U=null,m.reset();for(let Z in h)delete h[Z];t.setRenderTarget(S),p=null,d=null,u=null,r=null,v=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Rt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?pr:rr,Rt=_.stencil?dr:di);let Yt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Yt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new bn(d.textureWidth,d.textureHeight,{format:hn,type:_n,depthTexture:new $r(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),zt.setContext(r),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Z){for(let K=0;K<Z.removed.length;K++){let dt=Z.removed[K],Rt=w.indexOf(dt);Rt>=0&&(w[Rt]=null,E[Rt].disconnect(dt))}for(let K=0;K<Z.added.length;K++){let dt=Z.added[K],Rt=w.indexOf(dt);if(Rt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=w.length){w.push(dt),Rt=Yt;break}else if(w[Yt]===null){w[Yt]=dt,Rt=Yt;break}if(Rt===-1)break}let ut=E[Rt];ut&&ut.connect(dt)}}let z=new B,J=new B;function et(Z,K,dt){z.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(dt.matrixWorld);let Rt=z.distanceTo(J),ut=K.projectionMatrix.elements,Yt=dt.projectionMatrix.elements,ve=ut[14]/(ut[10]-1),L=ut[14]/(ut[10]+1),ie=(ut[9]+1)/ut[5],Nt=(ut[9]-1)/ut[5],It=(ut[8]-1)/ut[0],_t=(Yt[8]+1)/Yt[0],Gt=ve*It,mt=ve*_t,Et=Rt/(-It+_t),te=Et*-It;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(te),Z.translateZ(Et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ut[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Qt=ve+Et,I=L+Et,b=Gt-te,H=mt+(Rt-te),Y=ie*L/I*Qt,j=Nt*L/I*Qt;Z.projectionMatrix.makePerspective(b,H,Y,j,Qt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let K=Z.near,dt=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=y.near=M.near=K,P.far=y.far=M.far=dt,(D!==P.near||U!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,U=P.far),P.layers.mask=Z.layers.mask|6,M.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let Rt=Z.parent,ut=P.cameras;ft(P,Rt);for(let Yt=0;Yt<ut.length;Yt++)ft(ut[Yt],Rt);ut.length===2?et(P,M,y):P.projectionMatrix.copy(M.projectionMatrix),yt(Z,P,Rt)};function yt(Z,K,dt){dt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return h[Z]};let Ht=null;function Xt(Z,K){if(f=K.getViewerPose(l||o),x=K,f!==null){let dt=f.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Rt=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let L=0;L<dt.length;L++){let ie=dt[L],Nt=null;if(p!==null)Nt=p.getViewport(ie);else{let _t=u.getViewSubImage(d,ie);Nt=_t.viewport,L===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let It=T[L];It===void 0&&(It=new Pe,It.layers.enable(L),It.viewport=new ne,T[L]=It),It.matrix.fromArray(ie.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(ie.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),L===0&&(P.matrix.copy(It.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(It)}let ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<dt.length;L++){let ie=dt[L].camera;if(ie){let Nt=h[ie];Nt||(Nt=new jr,h[ie]=Nt);let It=u.getCameraImage(ie);Nt.sourceTexture=It}}}}for(let dt=0;dt<E.length;dt++){let Rt=w[dt],ut=E[dt];Rt!==null&&ut!==void 0&&ut.update(Rt,K,l||o)}Ht&&Ht(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let zt=new Uu;zt.setAnimationLoop(Xt),this.setAnimationLoop=function(Z){Ht=Z},this.dispose=function(){}}},Ui=new un,Ng=new ge;function Bg(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Ql(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,_,S,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(s(m,h),x(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),g(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,S):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===qe&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===qe&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let _=t.get(h),S=_.envMap,v=_.envMapRotation;S&&(m.envMap.value=S,Ui.copy(v),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ui)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=S*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,_){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qe&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){let _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Og(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){let v=S.program;n.uniformBlockBinding(_,v)}function l(_,S){let v=r[_.id];v===void 0&&(x(_),v=f(_),r[_.id]=v,_.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(_,E);let w=t.render.frame;s[_.id]!==w&&(d(_),s[_.id]=w)}function f(_){let S=u();_.__bindingPointIndex=S;let v=i.createBuffer(),E=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let S=r[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,A=v.length;w<A;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=R.length;M<y;M++){let T=R[M];if(p(T,w,M,E)===!0){let P=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],U=0;for(let N=0;N<D.length;N++){let O=D[N],G=g(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+U,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,S,v,E){let w=_.value,A=S+"_"+v;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{let R=E[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function x(_){let S=_.uniforms,v=0,E=16;for(let A=0,R=S.length;A<R;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,T=M.length;y<T;y++){let P=M[y],D=Array.isArray(P.value)?P.value:[P.value];for(let U=0,N=D.length;U<N;U++){let O=D[U],G=g(O),z=v%E,J=z%G.boundary,et=z+J;v+=J,et!==0&&E-et<G.storage&&(v+=E-et),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=G.storage}}}let w=v%E;return w>0&&(v+=E-w),_.__size=v,_.__cache={},this}function g(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){let S=_.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function h(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}var yo=class{constructor(t={}){let{canvas:e=au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,h=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=rn;let w=0,A=0,R=null,M=-1,y=null,T=new ne,P=new ne,D=null,U=new Wt(0),N=0,O=e.width,G=e.height,z=1,J=null,et=null,ft=new ne(0,0,O,G),yt=new ne(0,0,O,G),Ht=!1,Xt=new cr,zt=!1,Z=!1,K=new ge,dt=new B,Rt=new ne,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ve(){return R===null?z:1}let L=n;function ie(C,k){return e.getContext(C,k)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),L===null){let k="webgl2";if(L=ie(k,C),L===null)throw ie(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Nt,It,_t,Gt,mt,Et,te,Qt,I,b,H,Y,j,X,bt,at,Mt,Tt,tt,lt,At,vt,ct,Bt;function F(){Nt=new n0(L),Nt.init(),vt=new Lg(L,Nt),It=new Jm(L,Nt,t,vt),_t=new Ig(L,Nt),It.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),Gt=new s0(L),mt=new _g,Et=new Dg(L,Nt,_t,mt,It,vt,Gt),te=new $m(v),Qt=new e0(v),I=new ud(L),ct=new Ym(L,I),b=new i0(L,I,Gt,ct),H=new o0(L,b,I,Gt),tt=new a0(L,It,Et),at=new Km(mt),Y=new xg(v,te,Qt,Nt,It,ct,at),j=new Bg(v,mt),X=new yg,bt=new Ag(Nt),Tt=new Xm(v,te,Qt,_t,H,p,c),Mt=new Rg(v,H,It),Bt=new Og(L,Gt,It,_t),lt=new Zm(L,Nt,Gt),At=new r0(L,Nt,Gt),Gt.programs=Y.programs,v.capabilities=It,v.extensions=Nt,v.properties=mt,v.renderLists=X,v.shadowMap=Mt,v.state=_t,v.info=Gt}F();let nt=new xc(v,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(O,G,!1))},this.getSize=function(C){return C.set(O,G)},this.setSize=function(C,k,W=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,G=k,e.width=Math.floor(C*z),e.height=Math.floor(k*z),W===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(O*z,G*z).floor()},this.setDrawingBufferSize=function(C,k,W){O=C,G=k,z=W,e.width=Math.floor(C*W),e.height=Math.floor(k*W),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,k,W,q){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,k,W,q),_t.viewport(T.copy(ft).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,k,W,q){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,k,W,q),_t.scissor(P.copy(yt).multiplyScalar(z).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(C){_t.setScissorTest(Ht=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,W=!0){let q=0;if(C){let V=!1;if(R!==null){let it=R.texture.format;V=it===ka||it===Oa||it===Ba}if(V){let it=R.texture.type,pt=it===_n||it===di||it===ur||it===dr||it===Fa||it===Na,wt=Tt.getClearColor(),xt=Tt.getClearAlpha(),Lt=wt.r,Ft=wt.g,Pt=wt.b;pt?(x[0]=Lt,x[1]=Ft,x[2]=Pt,x[3]=xt,L.clearBufferuiv(L.COLOR,0,x)):(g[0]=Lt,g[1]=Ft,g[2]=Pt,g[3]=xt,L.clearBufferiv(L.COLOR,0,g))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT),W&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),Tt.dispose(),X.dispose(),bt.dispose(),mt.dispose(),te.dispose(),Qt.dispose(),H.dispose(),ct.dispose(),Bt.dispose(),Y.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",yn),nt.removeEventListener("sessionend",Hc),xi.stop()};function ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Gt.autoReset,k=Mt.enabled,W=Mt.autoUpdate,q=Mt.needsUpdate,V=Mt.type;F(),Gt.autoReset=C,Mt.enabled=k,Mt.autoUpdate=W,Mt.needsUpdate=q,Mt.type=V}function Q(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){let k=C.target;k.removeEventListener("dispose",$),St(k)}function St(C){Ot(C),mt.remove(C)}function Ot(C){let k=mt.get(C).programs;k!==void 0&&(k.forEach(function(W){Y.releaseProgram(W)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,W,q,V,it){k===null&&(k=ut);let pt=V.isMesh&&V.matrixWorld.determinant()<0,wt=xh(C,k,W,q,V);_t.setMaterial(q,pt);let xt=W.index,Lt=1;if(q.wireframe===!0){if(xt=b.getWireframeAttribute(W),xt===void 0)return;Lt=2}let Ft=W.drawRange,Pt=W.attributes.position,Kt=Ft.start*Lt,le=(Ft.start+Ft.count)*Lt;it!==null&&(Kt=Math.max(Kt,it.start*Lt),le=Math.min(le,(it.start+it.count)*Lt)),xt!==null?(Kt=Math.max(Kt,0),le=Math.min(le,xt.count)):Pt!=null&&(Kt=Math.max(Kt,0),le=Math.min(le,Pt.count));let ye=le-Kt;if(ye<0||ye===1/0)return;ct.setup(V,q,wt,W,xt);let ue,fe=lt;if(xt!==null&&(ue=I.get(xt),fe=At,fe.setIndex(ue)),V.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*ve()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(V.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),_t.setLineWidth(Dt*ve()),V.isLineSegments?fe.setMode(L.LINES):V.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else V.isPoints?fe.setMode(L.POINTS):V.isSprite&&fe.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Dt=V._multiDrawStarts,pe=V._multiDrawCounts,re=V._multiDrawCount,je=xt?I.get(xt).bytesPerElement:1,Gi=mt.get(q).currentProgram.getUniforms();for(let Qe=0;Qe<re;Qe++)Gi.setValue(L,"_gl_DrawID",Qe),fe.render(Dt[Qe]/je,pe[Qe])}else if(V.isInstancedMesh)fe.renderInstances(Kt,ye,V.count);else if(W.isInstancedBufferGeometry){let Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pe=Math.min(W.instanceCount,Dt);fe.renderInstances(Kt,ye,pe)}else fe.render(Kt,ye)};function oe(C,k,W){C.transparent===!0&&C.side===de&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,As(C,k,W),C.side=zn,C.needsUpdate=!0,As(C,k,W),C.side=de):As(C,k,W)}this.compile=function(C,k,W=null){W===null&&(W=C),h=bt.get(W),h.init(k),S.push(h),W.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),C!==W&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();let q=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let it=V.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){let wt=it[pt];oe(wt,W,V),q.add(wt)}else oe(it,W,V),q.add(it)}),h=S.pop(),q},this.compileAsync=function(C,k,W=null){let q=this.compile(C,k,W);return new Promise(V=>{function it(){if(q.forEach(function(pt){mt.get(pt).currentProgram.isReady()&&q.delete(pt)}),q.size===0){V(C);return}setTimeout(it,10)}Nt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let se=null;function Dn(C){se&&se(C)}function yn(){xi.stop()}function Hc(){xi.start()}let xi=new Uu;xi.setAnimationLoop(Dn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(C){se=C,nt.setAnimationLoop(C),C===null?xi.stop():xi.start()},nt.addEventListener("sessionstart",yn),nt.addEventListener("sessionend",Hc),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,k,R),h=bt.get(C,S.length),h.init(k),S.push(h),K.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xt.setFromProjectionMatrix(K,xn,k.reversedDepth),Z=this.localClippingEnabled,zt=at.init(this.clippingPlanes,Z),m=X.get(C,_.length),m.init(),_.push(m),nt.enabled===!0&&nt.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&Fo(it,k,-1/0,v.sortObjects)}Fo(C,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,et),Yt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(m,C),this.info.render.frame++,zt===!0&&at.beginShadows();let W=h.state.shadowsArray;Mt.render(W,C,k),zt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(h.setupLights(),k.isArrayCamera){let it=k.cameras;if(V.length>0)for(let pt=0,wt=it.length;pt<wt;pt++){let xt=it[pt];Wc(q,V,C,xt)}Yt&&Tt.render(C);for(let pt=0,wt=it.length;pt<wt;pt++){let xt=it[pt];Gc(m,C,xt,xt.viewport)}}else V.length>0&&Wc(q,V,C,k),Yt&&Tt.render(C),Gc(m,C,k);R!==null&&A===0&&(Et.updateMultisampleRenderTarget(R),Et.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,k),ct.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(h=S[S.length-1],zt===!0&&at.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Fo(C,k,W,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Xt.intersectsSprite(C)){q&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let pt=H.update(C),wt=C.material;wt.visible&&m.push(C,pt,wt,W,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Xt.intersectsObject(C))){let pt=H.update(C),wt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Rt.copy(pt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(wt)){let xt=pt.groups;for(let Lt=0,Ft=xt.length;Lt<Ft;Lt++){let Pt=xt[Lt],Kt=wt[Pt.materialIndex];Kt&&Kt.visible&&m.push(C,pt,Kt,W,Rt.z,Pt)}}else wt.visible&&m.push(C,pt,wt,W,Rt.z,null)}}let it=C.children;for(let pt=0,wt=it.length;pt<wt;pt++)Fo(it[pt],k,W,q)}function Gc(C,k,W,q){let V=C.opaque,it=C.transmissive,pt=C.transparent;h.setupLightsView(W),zt===!0&&at.setGlobalState(v.clippingPlanes,W),q&&_t.viewport(T.copy(q)),V.length>0&&Ts(V,k,W),it.length>0&&Ts(it,k,W),pt.length>0&&Ts(pt,k,W),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Wc(C,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new bn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?hr:_n,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let it=h.state.transmissionRenderTarget[q.id],pt=q.viewport||T;it.setSize(pt.z*v.transmissionResolutionScale,pt.w*v.transmissionResolutionScale);let wt=v.getRenderTarget(),xt=v.getActiveCubeFace(),Lt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(U),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Tt.render(W);let Ft=v.toneMapping;v.toneMapping=Yn;let Pt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),zt===!0&&at.setGlobalState(v.clippingPlanes,q),Ts(C,W,q),Et.updateMultisampleRenderTarget(it),Et.updateRenderTargetMipmap(it),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let le=0,ye=k.length;le<ye;le++){let ue=k[le],fe=ue.object,Dt=ue.geometry,pe=ue.material,re=ue.group;if(pe.side===de&&fe.layers.test(q.layers)){let je=pe.side;pe.side=qe,pe.needsUpdate=!0,qc(fe,W,q,Dt,pe,re),pe.side=je,pe.needsUpdate=!0,Kt=!0}}Kt===!0&&(Et.updateMultisampleRenderTarget(it),Et.updateRenderTargetMipmap(it))}v.setRenderTarget(wt,xt,Lt),v.setClearColor(U,N),Pt!==void 0&&(q.viewport=Pt),v.toneMapping=Ft}function Ts(C,k,W){let q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,it=C.length;V<it;V++){let pt=C[V],wt=pt.object,xt=pt.geometry,Lt=pt.group,Ft=pt.material;Ft.allowOverride===!0&&q!==null&&(Ft=q),wt.layers.test(W.layers)&&qc(wt,k,W,xt,Ft,Lt)}}function qc(C,k,W,q,V,it){C.onBeforeRender(v,k,W,q,V,it),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,k,W,q,C,it),V.transparent===!0&&V.side===de&&V.forceSinglePass===!1?(V.side=qe,V.needsUpdate=!0,v.renderBufferDirect(W,k,q,V,C,it),V.side=zn,V.needsUpdate=!0,v.renderBufferDirect(W,k,q,V,C,it),V.side=de):v.renderBufferDirect(W,k,q,V,C,it),C.onAfterRender(v,k,W,q,V,it)}function As(C,k,W){k.isScene!==!0&&(k=ut);let q=mt.get(C),V=h.state.lights,it=h.state.shadowsArray,pt=V.state.version,wt=Y.getParameters(C,V.state,it,k,W),xt=Y.getProgramCacheKey(wt),Lt=q.programs;q.environment=C.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(C.isMeshStandardMaterial?Qt:te).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Lt===void 0&&(C.addEventListener("dispose",$),Lt=new Map,q.programs=Lt);let Ft=Lt.get(xt);if(Ft!==void 0){if(q.currentProgram===Ft&&q.lightsStateVersion===pt)return Yc(C,wt),Ft}else wt.uniforms=Y.getUniforms(C),C.onBeforeCompile(wt,v),Ft=Y.acquireProgram(wt,xt),Lt.set(xt,Ft),q.uniforms=wt.uniforms;let Pt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=at.uniform),Yc(C,wt),q.needsLights=vh(C),q.lightsStateVersion=pt,q.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.directionalShadowMap.value=V.state.directionalShadowMap,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotShadowMap.value=V.state.spotShadowMap,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMap.value=V.state.pointShadowMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Ft,q.uniformsList=null,Ft}function Xc(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=xr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Yc(C,k){let W=mt.get(C);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function xh(C,k,W,q,V){k.isScene!==!0&&(k=ut),Et.resetTextureUnits();let it=k.fog,pt=q.isMeshStandardMaterial?k.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ei,xt=(q.isMeshStandardMaterial?Qt:te).get(q.envMap||pt),Lt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ft=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,le=!!W.morphAttributes.color,ye=Yn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=v.toneMapping);let ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=ue!==void 0?ue.length:0,Dt=mt.get(q),pe=h.state.lights;if(zt===!0&&(Z===!0||C!==y)){let He=C===y&&q.id===M;at.setState(q,C,He)}let re=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==pe.state.version||Dt.outputColorSpace!==wt||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==xt||q.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==Lt||Dt.vertexTangents!==Ft||Dt.morphTargets!==Pt||Dt.morphNormals!==Kt||Dt.morphColors!==le||Dt.toneMapping!==ye||Dt.morphTargetsCount!==fe)&&(re=!0):(re=!0,Dt.__version=q.version);let je=Dt.currentProgram;re===!0&&(je=As(q,k,V));let Gi=!1,Qe=!1,Pr=!1,me=je.getUniforms(),ln=Dt.uniforms;if(_t.useProgram(je.program)&&(Gi=!0,Qe=!0,Pr=!0),q.id!==M&&(M=q.id,Qe=!0),Gi||y!==C){_t.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",C.projectionMatrix),me.setValue(L,"viewMatrix",C.matrixWorldInverse);let Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(L,dt.setFromMatrixPosition(C.matrixWorld)),It.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,Qe=!0,Pr=!0)}if(V.isSkinnedMesh){me.setOptional(L,V,"bindMatrix"),me.setOptional(L,V,"bindMatrixInverse");let He=V.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),me.setValue(L,"boneTexture",He.boneTexture,Et))}V.isBatchedMesh&&(me.setOptional(L,V,"batchingTexture"),me.setValue(L,"batchingTexture",V._matricesTexture,Et),me.setOptional(L,V,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",V._indirectTexture,Et),me.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",V._colorsTexture,Et));let cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&tt.update(V,W,je),(Qe||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,me.setValue(L,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ln.envMap.value=xt,ln.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),Qe&&(me.setValue(L,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&_h(ln,Pr),it&&q.fog===!0&&j.refreshFogUniforms(ln,it),j.refreshMaterialUniforms(ln,q,z,G,h.state.transmissionRenderTarget[C.id]),xr.upload(L,Xc(Dt),ln,Et)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xr.upload(L,Xc(Dt),ln,Et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(L,"center",V.center),me.setValue(L,"modelViewMatrix",V.modelViewMatrix),me.setValue(L,"normalMatrix",V.normalMatrix),me.setValue(L,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let He=q.uniformsGroups;for(let Xe=0,No=He.length;Xe<No;Xe++){let _i=He[Xe];Bt.update(_i,je),Bt.bind(_i,je)}}return je}function _h(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function vh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,k,W){let q=mt.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=k,mt.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let W=mt.get(C);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let yh=L.createFramebuffer();this.setRenderTarget=function(C,k=0,W=0){R=C,w=k,A=W;let q=!0,V=null,it=!1,pt=!1;if(C){let xt=mt.get(C);if(xt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(xt.__webglFramebuffer===void 0)Et.setupRenderTarget(C);else if(xt.__hasExternalTextures)Et.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Pt=C.depthTexture;if(xt.__boundDepthTexture!==Pt){if(Pt!==null&&mt.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(pt=!0);let Ft=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?V=Ft[k][W]:V=Ft[k],it=!0):C.samples>0&&Et.useMultisampledRTT(C)===!1?V=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[W]:V=Ft,T.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else T.copy(ft).multiplyScalar(z).floor(),P.copy(yt).multiplyScalar(z).floor(),D=Ht;if(W!==0&&(V=yh),_t.bindFramebuffer(L.FRAMEBUFFER,V)&&q&&_t.drawBuffers(C,V),_t.viewport(T),_t.scissor(P),_t.setScissorTest(D),it){let xt=mt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,W)}else if(pt){let xt=k;for(let Lt=0;Lt<C.textures.length;Lt++){let Ft=mt.get(C.textures[Lt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,W,xt)}}else if(C!==null&&W!==0){let xt=mt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(C,k,W,q,V,it,pt,wt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){_t.bindFramebuffer(L.FRAMEBUFFER,xt);try{let Lt=C.textures[wt],Ft=Lt.format,Pt=Lt.type;if(!It.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&W>=0&&W<=C.height-V&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(k,W,q,V,vt.convert(Ft),vt.convert(Pt),it))}finally{let Lt=R!==null?mt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,k,W,q,V,it,pt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt)if(k>=0&&k<=C.width-q&&W>=0&&W<=C.height-V){_t.bindFramebuffer(L.FRAMEBUFFER,xt);let Lt=C.textures[wt],Ft=Lt.format,Pt=Lt.type;if(!It.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,it.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(k,W,q,V,vt.convert(Ft),vt.convert(Pt),0);let le=R!==null?mt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,le);let ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ou(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,it),L.deleteBuffer(Kt),L.deleteSync(ye),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,W=0){let q=Math.pow(2,-W),V=Math.floor(C.image.width*q),it=Math.floor(C.image.height*q),pt=k!==null?k.x:0,wt=k!==null?k.y:0;Et.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,pt,wt,V,it),_t.unbindTexture()};let Mh=L.createFramebuffer(),Sh=L.createFramebuffer();this.copyTextureToTexture=function(C,k,W=null,q=null,V=0,it=null){it===null&&(V!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=V,V=0):it=0);let pt,wt,xt,Lt,Ft,Pt,Kt,le,ye,ue=C.isCompressedTexture?C.mipmaps[it]:C.image;if(W!==null)pt=W.max.x-W.min.x,wt=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Ft=W.min.y,Pt=W.isBox3?W.min.z:0;else{let cn=Math.pow(2,-V);pt=Math.floor(ue.width*cn),wt=Math.floor(ue.height*cn),C.isDataArrayTexture?xt=ue.depth:C.isData3DTexture?xt=Math.floor(ue.depth*cn):xt=1,Lt=0,Ft=0,Pt=0}q!==null?(Kt=q.x,le=q.y,ye=q.z):(Kt=0,le=0,ye=0);let fe=vt.convert(k.format),Dt=vt.convert(k.type),pe;k.isData3DTexture?(Et.setTexture3D(k,0),pe=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Et.setTexture2DArray(k,0),pe=L.TEXTURE_2D_ARRAY):(Et.setTexture2D(k,0),pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let re=L.getParameter(L.UNPACK_ROW_LENGTH),je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=L.getParameter(L.UNPACK_SKIP_PIXELS),Qe=L.getParameter(L.UNPACK_SKIP_ROWS),Pr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt);let me=C.isDataArrayTexture||C.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let cn=mt.get(C),He=mt.get(k),Xe=mt.get(cn.__renderTarget),No=mt.get(He.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Xe.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,No.__webglFramebuffer);for(let _i=0;_i<xt;_i++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,V,Pt+_i),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get(k).__webglTexture,it,ye+_i)),L.blitFramebuffer(Lt,Ft,pt,wt,Kt,le,pt,wt,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||mt.has(C)){let cn=mt.get(C),He=mt.get(k);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Mh),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sh);for(let Xe=0;Xe<xt;Xe++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,V,Pt+Xe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,V),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.__webglTexture,it,ye+Xe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,He.__webglTexture,it),V!==0?L.blitFramebuffer(Lt,Ft,pt,wt,Kt,le,pt,wt,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(pe,it,Kt,le,ye+Xe,Lt,Ft,pt,wt):L.copyTexSubImage2D(pe,it,Kt,le,Lt,Ft,pt,wt);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(pe,it,Kt,le,ye,pt,wt,xt,fe,Dt,ue.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(pe,it,Kt,le,ye,pt,wt,xt,fe,ue.data):L.texSubImage3D(pe,it,Kt,le,ye,pt,wt,xt,fe,Dt,ue):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,it,Kt,le,pt,wt,fe,Dt,ue.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,it,Kt,le,ue.width,ue.height,fe,ue.data):L.texSubImage2D(L.TEXTURE_2D,it,Kt,le,pt,wt,fe,Dt,ue);L.pixelStorei(L.UNPACK_ROW_LENGTH,re),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pr),it===0&&k.generateMipmaps&&L.generateMipmap(pe),_t.unbindTexture()},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&Et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Et.setTextureCube(C,0):C.isData3DTexture?Et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Et.setTexture2DArray(C,0):Et.setTexture2D(C,0),_t.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,_t.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var yc=Wi(Bi(),1),st=(i,t,e)=>new B(i,t,e),Ee=i=>new Wt(i),{sin:Ut,cos:Le,PI:xe}=Math,ke=xe*2,Mc=[-1,1];function ze(){let i=[],t=[],e=[],n=[];function r(u,d,p=0,x=0){i.push(u.x,u.y,u.z),t.push(d.r,d.g,d.b),e.push(p,x)}function s(u,d,p){let x=i.length/3;for(let g=0;g<=d;++g)for(let m=0;m<=u;++m){let h=m/u,_=g/d,[S,v]=p(h,_);if(r(S,v,h,_),m&&g){let E=x+g*(u+1)+m;n.push(E-u-2,E-1,E-u-1,E-1,E,E-u-1)}}}function o(u,d,p,x,g){let m=i.length/3;r(u,x),r(d,x),r(p,g),n.push(m,m+1,m+2)}function a(u,d,p,x=14){s(x,Math.ceil(x*.68),(g,m)=>{let h=Le(m*xe),_=Ut(m*xe);return[st(_*Le(g*ke),h,_*Ut(g*ke)).multiply(d).add(u),Ee(p).multiplyScalar(.76+.21*h+.06*Ut(m*xe))]})}function c(u,d,p,x=p,g=12,m=6){let h=new Wn(u),_=st(0,1,0),S=st(),v=st(),E,w,A;s(m,g,(R,M)=>{if(!R){let y=h.getTangent(M);Math.abs(_.dot(y))>.999&&_.set(0,0,1),S.crossVectors(_,y).normalize(),v.crossVectors(y,S),_.copy(v),E=h.getPoint(M),A=Ee(p).lerp(Ee(x),M),w=typeof d=="number"?d:d(M)}return[E.clone().addScaledVector(S,w*Le(ke*R)).addScaledVector(v,w*Ut(ke*R)),A]})}function l(){let u=new Be;return u.setAttribute("position",new Me(i,3)),u.setAttribute("color",new Me(t,3)),u.setAttribute("uv",new Me(e,2)),u.setIndex(n),u.computeVertexNormals(),u}function f(u,d,p){let x=new we(l(),d);return x.name=p,u.add(x),x}return{triangle:o,grid:s,oval:a,tube:c,attach:f}}function ds(i={}){let t=new qn({side:de,vertexColors:!0,roughness:.83,emissive:460048,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float softness = pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
      outgoingLight += vec3(.06,.134,.31)*softness*(.63+.37*normal.y);
      #include <opaque_fragment>`)},t}function Oi(i,t,e,n,r,s,o,a){i.oval(e,n,s,20);for(let c=0;c<r;c++){let l=t()*ke,f=t()*2-1,u=Math.sqrt(1-f*f),d=st(u*Le(l),u*Ut(l),f),p=d.clone().multiply(n).add(e),x=a*(.55+.8*t()),g=st(d.y,-d.x,0).normalize(),m=p.clone().addScaledVector(d,.45*x).addScaledVector(g,x*(t()-.5)*.55);m.z+=x;let h=g.multiplyScalar(.14*x),_=.46+.55*t()+.26*d.y;i.triangle(p.clone().sub(h),p.add(h),m,Ee(s).multiplyScalar(_),Ee(o).multiplyScalar(_))}}function kg(i){let e=new Uint8Array(262144);for(let r=0;r<256;++r)for(let s=0;s<256;++s){let o=s/256,a=r/256,c=a+.014*Ut(o*17+a*ke*4)+.003*Ut(o*37+a*ke*9),l=Ut(ke*(c*37+.15*Ut(11*o)))+Ut(ke*91*c),f=Math.pow(.5+.5*Le(ke*(c*8+o*.13)),24),u=197+l*7+i()*37-f*52,d=(r*256+s)*4;e[d]=e[d+1]=e[d+2]=u,e[d+3]=255}let n=new Jr(e,256,256);return n.wrapS=n.wrapT=ai,n.minFilter=Tn,n.magFilter=an,n.generateMipmaps=!0,n.needsUpdate=!0,n}function So(i){let t=i.clone();t.scale.x=-1,i.parent.add(t);let e=i.geometry,n=e.attributes.position;return n.setUsage(Ii),e.attributes.normal.setUsage(Ii),e.computeBoundingSphere(),e.boundingSphere.radius*=2.5,{geo:e,attr:n,original:n.array.slice()}}function zg(i,t){let e=ze(),n=ze(),r=ze(),s=st(.395,.024,-.265),o=st(.135,-.04,.263),a=[[s,st(.576,.041,-.266),st(.795,.025,-.237),st(.995,-.012,-.161)],[s,st(.57,.054,-.143),st(.709,.018,.013),st(.788,-.068,.195)],[s,st(.465,.042,-.096),st(.486,.006,.09),st(.469,-.066,.295)],[s,st(.146,.037,-.165),st(.055,.018,-.056),st(.065,-.008,.095),o]],c=a.map(g=>new Wn(g)),l=[[-.078,-.047],[-.021,-.085],[.024,-.078]],f=(g,m,h)=>{let _=c[g].getPoint(m).lerp(c[g+1].getPoint(m),h),S=4*h*(1-h),v=S*m**4;_.x+=v*l[g][0],_.z+=v*l[g][1],_.y+=.031*S*Ut(xe*m)+.013*v+.0028*Ut(ke*6*h)*m*(1-.6*m);let E=Ee(3481388).lerp(Ee(11103088),.69*S*(.23+.77*m)+.085);return E.lerp(Ee(5524593),.22+.15*(1-m)).multiplyScalar(.9+t()*.14),[_,E]};for(let g=0;g<3;g++){e.grid(20,15,(h,_)=>f(g,h,_));let m=Array.from({length:15},(h,_)=>f(g,1,_/14)[0]);n.tube(m,.0037,8151158,4994637,18,5),r.tube(m.map(h=>h.clone().add(st(0,.003,0))),.0028,10056581,9414619,18,4)}for(let g=0;g<3;g++){let m=g===0?.013:.009;n.tube(a[g],h=>m*(1-.79*h),4600130,10451845,19,7),r.tube(a[g].map((h,_)=>h.clone().add(st(0,m*(1-.79*_/3),0))),h=>(g===0?.0038:.0018)*(1-.68*h),8294086,12699615,18,4)}let u=[st(.048,.013,-.112),st(.191,.043,-.045),st(.285,.049,-.13),s];n.tube(u,g=>.013+.018*(1-g),2564660,5981519,19,8),n.tube(a[3],g=>.011-.006*g,5518401,7293271,20),n.oval(s,st(.018,.017,.021),7754584,10),n.tube([s,st(.414,.051,-.305),st(.41,.067,-.34),st(.399,.055,-.349)],g=>.009*(1-g*g)+5e-4,5256507,16766898,10),r.tube(a[3].slice(0,3).map(g=>g.clone().add(st(0,.01,-.004))),.0038,12177133,7306905),e.grid(9,7,(g,m)=>{let h=st(.034,-.02,.09).lerp(o,g),_=st(0,-.01,.106+.255*g),S=h.lerp(_,m);return S.z-=.032*Ut(xe*m)*g**3,S.y-=.031*g*m+.01*Ut(m*xe),[S,Ee(5519947)]}),n.tube([st(.061,-.014,.088),st(.158,-.025,.149),o],g=>.017-.01*g,3483447,7230547);for(let g=-2;g<=2;g++)n.tube([o,st(.139+g*.006,-.059,.283),st(.14+g*.007,-.057,.3)],m=>.0032*(1-m)+6e-4,5717578,12495251,6,4);let d=kg(t),p=ds({map:d,bumpMap:d,bumpScale:.0022,transparent:!0,opacity:.91,emissive:2166297,roughness:.69});p.forceSinglePass=!0;let x=new fi({vertexColors:!0,side:de,emissive:4420523});return[So(e.attach(i,p,"Patagium")),So(n.attach(i,ds({roughness:.63}),"Digits")),So(r.attach(i,x,"Wing margins"))]}function Vg(i,t){let e=ze(),n=ze(),r=ze(),s=ze();Oi(e,t,st(0,.033,-.168),st(.085,.077,.089),1020,3549239,6902871,.022),e.oval(st(0,.014,-.246),st(.043,.032,.037),6046028),e.oval(st(0,.023,-.277),st(.023,.015,.011),3154736);for(let o of Mc){r.oval(st(o*.055,.044,-.224),st(.012,.012,.011),1513769),s.oval(st(o*.056,.048,-.233),st(.003,.003,.003),11456511,8),e.oval(st(o*.012,.02,-.286),st(.005,.006,.004),1905696,8);let a=(c,l)=>{let f=2*l-1,u=.041*(1-c)**.54*(.87+.7*Ut(xe*c)),d=o*(.058+.059*c+.012*Ut(xe*c)+f*u),p=.061+.177*c+.012*f*(1-c),x=-.164+.06*c+.024*(1-f*f)*Ut(xe*c)+.01*f-.012*f*f;return st(d,p,x)};n.grid(15,12,(c,l)=>{let f=Ee(4600901).lerp(Ee(10250856),.61*Ut(xe*l)+.25*c),u=a(c,l);return u.z+=.0025*Ut(l*8*xe)*Ut(c*xe),[u,f]});for(let c of[0,1]){let l=Array.from({length:11},(f,u)=>a(u/10,c));e.tube(l,f=>.007*(1-.72*f),3352633,12094336,14),s.tube(l.map(f=>f.clone().add(st(o*(c?.0038:-.0038),.001,0))),f=>.0027*(1-.65*f),6706792,13092051,13,4)}}e.attach(i,ds(),"Head and muzzle"),n.attach(i,ds({emissive:1575188}),"Pinnae"),r.attach(i,ds({roughness:.14}),"Eyes"),s.attach(i,new fi({vertexColors:!0,side:de,emissive:3293020}),"Ear margins")}function zu(){let i=new be,t=new be,e=new be;i.name="Bat",i.add(t),t.add(e);let n=(0,yc.default)("night-roost"),r=ze();Oi(r,n,st(0,0,.025),st(.091,.082,.191),2300,2563889,7691875,.026),Oi(r,n,st(0,.002,-.065),st(.103,.087,.095),680,3483959,5850457,.021),r.attach(t,new qn({side:de,vertexColors:!0,roughness:.88,emissive:723734}),"Velvet coat"),Vg(e,n);let s=zg(t,n);return i.userData.animate=(o,a=1)=>{let c=o*ke*3.15+.46,l=.35+a*.48*Ut(c),f=-.17+a*.65*Ut(c-.72),u=Le(l),d=Ut(l),p=Le(f),x=Ut(f),g=a*Math.max(0,Le(c-.55));t.position.y=.011*Ut(o*3)-.03*a*Ut(c-.36),t.rotation.x=.026*Le(c)*a,e.rotation.x=-t.rotation.x*.7,e.rotation.y=.059*Ut(o*2.1);for(let{geo:m,attr:h,original:_}of s){let S=h.array;for(let v=0;v<S.length;v+=3){let E=_[v],w=_[v+1],A=_[v+2],R=Math.max(0,E-.066),M=Math.max(0,E-.395),y=R-M,T=1-.57*(A+.265),P=g*M;S[v]=E+y*(u-1)+M*(p-1)-.12*P,S[v+1]=w+(y*d+M*x)*T+.063*a*Le(c)*R*(A+.12),S[v+2]=A+.2*P+.08*g*y}h.needsUpdate=!0,m.computeVertexNormals()}},i.userData.animate(0),i}function bo(i,t,e,n,r,s,o=0){let a=e.clone().sub(t),c=st(-a.z,0,a.x).normalize();i.grid(11,4,(l,f)=>{let u=2*f-1,d=n*(.34+.66*Math.sin(xe*l))*(1-l**12)**.45,p=t.clone().lerp(e,l).addScaledVector(c,u*d);p.y+=n*(Ut(xe*l)*.45-.23*Math.abs(u)+.07*u),p.z+=n*.37*Ut(xe*l);let x=o*Math.max(0,Le(11*xe*l+u))**3,g=Ee(r).lerp(Ee(s),Math.min(1,l*l+.1));return g.multiplyScalar((1-x)*(1-.12*u-.24*Math.abs(u))),u||g.lerp(Ee(16173455),.072*(1-l)),l>.92&&g.lerp(Ee(15711893),.21),[p,g]})}function Hg(i){let t=ze(),e=[[1.965,.049,-.441],[1.994,.021,-.286],[1.986,-.019,-.126],[1.955,-.047,.029],[1.903,-.074,.168],[1.811,-.096,.281],[1.703,-.113,.365],[1.582,-.12,.425],[1.455,-.108,.434],[1.324,-.093,.425],[1.204,-.086,.418]];for(let s=0;s<e.length;s++){let o=s/(e.length-1);bo(t,st(1.22-.4*o,.077-.024*o,-.31+.136*o),st(...e[s]),.139,12218424,3677724,.55)}for(let s=0;s<9;s++){let o=s/8;bo(t,st(.815-.739*o,.06-.05*o,-.189+.112*o),st(1.09-.921*o,-.078+.054*o,.425-.06*o),.121,12150320,5845022,.58)}let n=s=>st(.092+1.257*s,.073+.06*Ut(xe*s)-.036*s,-.243-.112*Ut(.93*xe*s)+.034*Ut(ke*s));t.grid(22,6,(s,o)=>{let a=n(s);return a.y+=.055*Ut(xe*o)-.07*o,a.z+=.31*o,a.x+=.065*o,[a,Ee(12019249).multiplyScalar(1.14-.7*o)]});for(let s=0;s<2;s++)for(let o=0;o<16;o++){let a=o/15,c=n(a);c.y+=.02+s*.017,c.z+=.041-s*.042;let l=st(.22+1.44*a-.193*s,.026+.045*Ut(xe*a)+.044*s,.233-.412*a**3-.158*s);bo(t,c,l,.107-.02*s,s?13600329:11821867,o%3===1?7549730:9127460,.22)}let r=new qn({side:de,vertexColors:!0,roughness:.91,emissive:3347207});return So(t.attach(i,r,"Primary and secondary feathers"))}function Vu(){let i=new be,t=new be,e=new be,n=new be;i.name="Hawk",i.add(t),t.add(e,n);let r=(0,yc.default)("reddish-brown"),s=ze(),o=ze(),a=ze(),c=ze(),l=ze();Oi(s,r,st(0,.004,.017),st(.216,.208,.482),1060,7549467,13273419,.057),Oi(s,r,st(0,-.057,-.103),st(.22,.204,.347),600,12092760,16772550,.049),Oi(a,r,st(0,.079,-.387),st(.164,.15,.189),520,12690300,16248549,.051),Oi(a,r,st(0,.14,-.394),st(.162,.119,.184),360,8535333,12151864,.037),a.tube([st(0,.073,-.529),st(0,.057,-.607),st(0,.021,-.646),st(0,-.033,-.643)],x=>.082*(1-x**1.35)+.001,16756016,3415065,12,9);for(let x of Mc){let g=(m,h,_)=>st(x*m,h,_);a.tube([g(.154,.082,-.34),g(.146,.118,-.482),g(.092,.105,-.531)],m=>.036-.012*m,5646100,2428944,12),a.tube([g(.153,.16,-.354),g(.147,.145,-.478),g(.072,.128,-.559)],m=>.019+.013*m,13800795,16766596,10),c.oval(g(.121,.106,-.509),st(.036,.028,.032),16758054,12),c.oval(g(.132,.104,-.532),st(.018,.018,.016),1248268,10),s.oval(g(.128,-.177,-.06),st(.098,.128,.128),11494196),o.tube([g(.113,-.141,-.018),g(.138,-.291,-.027),g(.166,-.364,-.16)],m=>.044-.019*m,9062427,16758073);for(let m=-1;m<=1;m++)o.tube([g(.166,-.36,-.158),g(.166+m*.058,-.365,-.25),g(.163+m*.081,-.41,-.294),g(.163+m*.08,-.459,-.277)],h=>.023*(1-h*h)+.001,16760389,2102551,11,5);o.tube([g(.166,-.36,-.158),g(.172,-.416,-.072),g(.168,-.461,-.113)],m=>.019*(1-m)+.001,15898926,2102551,9,5)}for(let x=-5;x<=5;x++){let g=x/5;bo(l,st(.062*g,.014,.212),st(.378*g,-.082,.924-.086*g*g),.082,12544561,8730395,.64)}let f=new qn({side:de,vertexColors:!0,emissive:2691078,roughness:.85});o.attach(t,f,"Talons"),s.attach(t,f,"Chest and back"),a.attach(e,f,"Head and bill"),c.attach(e,new qn({side:de,vertexColors:!0,roughness:.22,emissive:2559232}),"Eyes"),l.attach(n,f,"Steering feathers");let{geo:u,attr:d,original:p}=Hg(t);return i.userData.animate=(x,g=1)=>{let m=ke*x*1.38,h=.185+.43*Ut(m)*g,_=-.06+.47*Ut(m-.77)*g,S=Le(h),v=Ut(h),E=Le(_),w=Ut(_),A=Math.max(0,Le(m))*g,R=d.array;for(let M=0;M<R.length;M+=3){let y=p[M],T=p[M+1],P=p[M+2],D=Math.max(0,y-.135),U=Math.max(0,y-1.047),N=D-U;R[M]=y+N*(S-1)+U*(E-1)-.08*U*A,R[M+1]=T+N*v+U*w+.087*D*P*A,R[M+2]=P+.26*U*A}d.needsUpdate=!0,u.computeVertexNormals(),t.position.y=-.056*g*Ut(m),t.rotation.x=.051*g*Le(m),e.rotation.x=-t.rotation.x,e.rotation.y=.103*Ut(2.4*x),n.rotation.x=.055*Ut(m-.36),n.rotation.y=.061*Ut(x*3.1)},i.userData.animate(0),i}function Sc(){let i=new be,t=new be;i.name="Moth",i.add(t);let e=ze(),n=ze(),r=new fi({side:de,vertexColors:!0,emissive:14126382});e.oval(st(0,0,.017),st(.029,.026,.106),16768650,9),e.oval(st(0,.008,-.063),st(.033,.033,.043),16774347,8);for(let c of Mc)e.tube([st(.011*c,.02,-.081),st(.042*c,.04,-.126),st(.073*c,.036,-.148)],l=>.0036-.0016*l,11952920,16767851,5,4);e.attach(t,r,"Thorax and antennae");for(let c of[!1,!0])n.grid(11,10,(l,f)=>{let u=Ut(xe*(.015+.985*l))**.47,d=.009+l*(c?.278:.207),p=(c?.009:-.004)+.026*Ut(xe*l)-.016*f*f*u,x=c?-.031-.069*l+.202*u*(f-.43):.029+.051*l+.175*u*(f-.52),g=Math.max(0,Le(ke*(f*4+.3*l)))**6,m=Ee(16776153).lerp(Ee(16754982),.18*g+.78*l**3);return(l-.76)**2+(f-.56)**2<.011&&m.set(9913105),!c&&f>.78&&m.lerp(Ee(15033856),.56),[st(d,p,x),m]});let s=new fi({side:de,vertexColors:!0,emissive:15309331}),o=n.attach(t,s,"Golden scales"),a=o.clone();return t.add(a),a.scale.x=-1,i.userData.animate=(c,l=1)=>{let f=ke*c*3.2;o.rotation.z=.38+.92*Ut(f)*l,a.rotation.z=-o.rotation.z,t.rotation.x=.59+.112*Le(f),t.rotation.y=.26*Ut(3*c),t.position.y=.017*Ut(c*4)-.021*l*Ut(f)},i.userData.animate(0),i}var Gu=Math.sqrt(3),Wu=Math.sqrt(5),Gg=.5*(Gu-1),ps=(3-Gu)/6,Wg=1/3,Cn=1/6,Y1=(Wu-1)/4,Z1=(5-Wu)/20,ms=i=>Math.floor(i)|0,Hu=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]),bc=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function wo(i=Math.random){let t=Xu(i),e=new Float64Array(t).map(r=>Hu[r%12*2]),n=new Float64Array(t).map(r=>Hu[r%12*2+1]);return function(s,o){let a=0,c=0,l=0,f=(s+o)*Gg,u=ms(s+f),d=ms(o+f),p=(u+d)*ps,x=u-p,g=d-p,m=s-x,h=o-g,_,S;m>h?(_=1,S=0):(_=0,S=1);let v=m-_+ps,E=h-S+ps,w=m-1+2*ps,A=h-1+2*ps,R=u&255,M=d&255,y=.5-m*m-h*h;if(y>=0){let D=R+t[M],U=e[D],N=n[D];y*=y,a=y*y*(U*m+N*h)}let T=.5-v*v-E*E;if(T>=0){let D=R+_+t[M+S],U=e[D],N=n[D];T*=T,c=T*T*(U*v+N*E)}let P=.5-w*w-A*A;if(P>=0){let D=R+1+t[M+1],U=e[D],N=n[D];P*=P,l=P*P*(U*w+N*A)}return 70*(a+c+l)}}function qu(i=Math.random){let t=Xu(i),e=new Float64Array(t).map(s=>bc[s%12*3]),n=new Float64Array(t).map(s=>bc[s%12*3+1]),r=new Float64Array(t).map(s=>bc[s%12*3+2]);return function(o,a,c){let l,f,u,d,p=(o+a+c)*Wg,x=ms(o+p),g=ms(a+p),m=ms(c+p),h=(x+g+m)*Cn,_=x-h,S=g-h,v=m-h,E=o-_,w=a-S,A=c-v,R,M,y,T,P,D;E>=w?w>=A?(R=1,M=0,y=0,T=1,P=1,D=0):E>=A?(R=1,M=0,y=0,T=1,P=0,D=1):(R=0,M=0,y=1,T=1,P=0,D=1):w<A?(R=0,M=0,y=1,T=0,P=1,D=1):E<A?(R=0,M=1,y=0,T=0,P=1,D=1):(R=0,M=1,y=0,T=1,P=1,D=0);let U=E-R+Cn,N=w-M+Cn,O=A-y+Cn,G=E-T+2*Cn,z=w-P+2*Cn,J=A-D+2*Cn,et=E-1+3*Cn,ft=w-1+3*Cn,yt=A-1+3*Cn,Ht=x&255,Xt=g&255,zt=m&255,Z=.6-E*E-w*w-A*A;if(Z<0)l=0;else{let ut=Ht+t[Xt+t[zt]];Z*=Z,l=Z*Z*(e[ut]*E+n[ut]*w+r[ut]*A)}let K=.6-U*U-N*N-O*O;if(K<0)f=0;else{let ut=Ht+R+t[Xt+M+t[zt+y]];K*=K,f=K*K*(e[ut]*U+n[ut]*N+r[ut]*O)}let dt=.6-G*G-z*z-J*J;if(dt<0)u=0;else{let ut=Ht+T+t[Xt+P+t[zt+D]];dt*=dt,u=dt*dt*(e[ut]*G+n[ut]*z+r[ut]*J)}let Rt=.6-et*et-ft*ft-yt*yt;if(Rt<0)d=0;else{let ut=Ht+1+t[Xt+1+t[zt+1]];Rt*=Rt,d=Rt*Rt*(e[ut]*et+n[ut]*ft+r[ut]*yt)}return 32*(l+f+u+d)}}function Xu(i){let e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){let r=n+~~(i()*(256-n)),s=e[n];e[n]=e[r],e[r]=s}for(let n=256;n<512;n++)e[n]=e[n-256];return e}var Ac=Wi(Bi(),1);var Yu=Wi(Bi(),1);function Zu(){let i=(0,Yu.default)("lunar-silver"),t=wo(i),e=document.createElement("canvas"),n=e.width=2400,r=e.height=900,s=e.getContext("2d"),o=s.createLinearGradient(0,0,0,r);for(let[g,m]of[[0,"#010619"],[.3,"#0c2443"],[.57,"#366982"],[.77,"#75b2bb"],[1,"#17384d"]])o.addColorStop(g,m);s.fillStyle=o,s.fillRect(0,0,n,r);for(let g=0;g<3400;g++){let m=.33+Math.pow(i(),6)*1.9,h=i()*n,_=i()*r*.65;s.fillStyle=i()<.8?"#d0f7ff":"#ffd7bb",s.globalAlpha=(.15+i()*.8)*(1-_/r),s.fillRect(h,_,m,m),m>2&&(s.globalAlpha*=.32,s.fillRect(h-3,_+.6,8,.6),s.fillRect(h+.6,_-3,.6,8))}s.globalAlpha=1;let a=1130,c=330,l=54,f=s.createRadialGradient(a,c,5,a,c,387);for(let[g,m]of[[0,"#ffffff"],[.14,"#adfaffcc"],[.22,"#5ec8eb85"],[.48,"#49b0e038"],[1,"#2686cb00"]])f.addColorStop(g,m);s.fillStyle=f,s.fillRect(a-400,0,800,r),s.save(),s.beginPath(),s.arc(a,c,l,0,Math.PI*2),s.clip(),s.fillStyle="#f2ffff",s.fillRect(a-l,c-l,2*l,2*l);for(let g=-l;g<=l;g++)for(let m=-l;m<=l;m++){let h=Math.hypot(g,m)/l;if(h>1)continue;let _=Math.max(0,t(g*.04,m*.04)+.53*t(g*.12,m*.12)+.29*t(g*.31,m*.31)+.25*i());s.globalAlpha=Math.min(.48,.21*_+.13*h**6),s.fillStyle="#57849e",s.fillRect(a+g,c+m,1,1)}s.restore();let u=document.createElement("canvas");u.width=n/3,u.height=r/3;let d=u.getContext("2d"),p=d.createImageData(u.width,u.height);for(let g=0;g<u.height;g++)for(let m=0;m<u.width;m++){let h=4*(m+g*u.width),_=t(m*.008,g*.026)+t(m*.017,g*.057)*.61+t(m*.04,g*.11)*.29+t(m*.11,g*.19)*.18,S=Math.max(0,1-Math.hypot(m-a/3,g-c/3)/150);p.data.set([58+S*116,100+S*104,140+S*80,Math.max(0,_-.1)*78],h)}d.putImageData(p,0,0),s.drawImage(u,0,0,n,r);for(let g=0;g<4;g++){s.fillStyle=["#396782","#2b5671","#204966","#163649"][g],s.beginPath(),s.moveTo(0,r);for(let m=0;m<=n;m++){let h=75*t(m*.002,g)+28*t(m*.006,g)+10*t(m*.021,g)+4*t(m*.053,g),_=g>1?i()**3*13:0;s.lineTo(m,575+g*44+h-_)}s.lineTo(n,r),s.closePath(),s.fill()}let x=s.createLinearGradient(0,486,0,r);return x.addColorStop(0,"#74bac900"),x.addColorStop(.55,"#86d6df70"),x.addColorStop(1,"#0f262e"),s.fillStyle=x,s.fillRect(0,486,n,414),e}var Ju=Wi(Bi(),1);function wc(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Ku(i,t=0){let e=(0,Ju.default)("moonwood",i,t),n=(h,_)=>h+(_-h)*e(),r=i==="fern",s=i==="fir",o=wc(i==="oak"?768:512,r?256:1024),a=["#020c13","#06161c","#0a2327","#103339","#194852","#27626b","#3e8490","#6eaab5"];function c(h,_,S,v,E,w){let A=w/(Math.abs(v)+Math.abs(E)+.001),R=-E*A,M=v*A;h.moveTo(_,S),h.lineTo(_+v*.39+R,S+E*.39+M),h.lineTo(_+v,S+E),h.lineTo(_+v*.52-R,S+E*.52-M)}function l(h,_,S){o.strokeStyle=_,o.lineWidth=S,o.beginPath();for(let[v,E]of h)o.lineTo(v,E);o.stroke()}function f(h,_,S){let v=h.length-1,E=[],w=[];for(let A=0;A<=v;A++){let[R,M]=h[A],y=h[Math.max(A-1,0)],T=h[Math.min(A+1,v)],P=Math.atan2(T[1]-y[1],T[0]-y[0]),D=(_+(S-_)*A/v)*n(.85,1.15),U=Math.sin(P)*D,N=-Math.cos(P)*D;E.push([R+U,M+N]),w.push([R-U,M-N])}o.fillStyle="#061018",o.beginPath();for(let[A,R]of E)o.lineTo(A,R);for(let A=v;A>=0;A--)o.lineTo(...w[A]);if(o.fill(),_>4){let A=E[0][0]+E[0][1]*.58<w[0][0]+w[0][1]*.58?E:w;for(let R=0;R<4;R++){o.fillStyle="#41666d29",o.beginPath();let M=Math.floor(v*.14);for(let y=M;y<=v;y++)o.lineTo(...A[y]);for(let y=v;y>=M;y--){let[T,P]=h[y],D=R*.226;o.lineTo(T+(A[y][0]-T)*D,P+(A[y][1]-P)*D)}o.fill()}for(let R=0;R<Math.min(21,_);R++){let M=e(),y=h.map(([P,D],U)=>[P+(A[U][0]-P)*M+n(-3,3),D+(A[U][1]-D)*M+n(-2,2)]),T=Math.floor(e()*(v-1));l(y.slice(T,T+2+Math.floor(e()*(v-T))),M>.65?"#37626a84":"#37525c61",n(.5,3))}if(l(A,"#4d929e94",Math.min(2,_*.16)),_>9)for(let R=1;R<v;R++){let[M,y]=h[R],[T,P]=A[R],D=Math.abs(T-M)+Math.abs(P-y);for(let U=0;U<3;U++){let N=(1+U)*.25,O=M+(T-M)*N,G=y+(P-y)*N;l([[O,G],[O+(P-y)*.64,G-(T-M)*.64]],"#020b1580",D*.055)}}}}if(r){let h=function(_,S,v){for(let E=0;E<_.length;E++){o.fillStyle=_[E],o.beginPath();for(let w=0;w<S;w++){let A=e()*512,R=n(252,276),M=Math.sin(Math.PI*A/512),y=n(-45,45)*M,T=-n(.25,1)*v*(.28+.72*M),P=n(.6,4);o.moveTo(A-P,R),o.quadraticCurveTo(A+y*.2,R+T*.91,A+y,R+T),o.quadraticCurveTo(A+y*.32+P,R+T*.86,A+P,R)}o.fill()}};h([a[1],a[3],a[2],a[0]],90,137);for(let _=0;_<27;_++){let S=n(77,435),v=n(90,250)*(1-_*.019),E=e()>.5?1:-1,w=E*n(.11,1),A=n(.35,1.42),R=1+Math.floor(e()*3),M=[],y=S,T=263;for(let P=0;P<=29;P++){let D=P/29,U=w+E*A*D*D,N=Math.sin(U),O=-Math.cos(U);if(y+=N*v/29,T+=O*v/29,M.push([y,T]),P<4)continue;let G=(1-D)**.65*(.3+Math.sin(D*3))*v*.146;for(let z of[-1,1]){let J=n(.67,1.15)*G,et=J*(N*.53+O*z),ft=J*(O*.53-N*z);o.fillStyle=a[R+(et<0?2:0)+(e()>.81?1:0)],o.beginPath(),c(o,y,T,et,ft,J*.157+.7),o.fill(),et<0&&l([[y,T],[y+et,T+ft]],"#86ccdf6b",.68)}}l(M,a[R+1],1.3)}return h([a[0],a[2],a[4]],74,64),o.canvas}if(s){let h=[],_=n(-25,25),S=w=>256+_*(1-w/1024)+Math.sin(w*.011)*3;for(let w=1036;w>0;w-=28)h.push([S(w),w]);f(h,14,1);let v=[];for(let w=0;w<4;w++){let A=wc(112,80);for(let R=0;R<3;R++){A.fillStyle=a[w+R],A.beginPath();for(let M=0;M<25;M++){let y=e()*86+3,T=39-Math.sin(y*.037)*5,P=e()>.5?1:-1,D=n(10,24)*(1-y*.005),U=P*n(6,32)*(1-y*.008);c(A,y,T,D,U,3.5);for(let N=1;N<6;N++){let O=N/6;c(A,y+D*O,T+U*O,n(4,11),P*n(-4,11),1)}}A.fill()}v.push(A.canvas)}o.drawImage(v[2],S(8)-6,4,10,34);let E=[];for(let w=0;w<64;w++){let A=22+(w+e())*14,R=8+Math.pow(A/950,.83)*202,M=w%2?-1:1;E.push({y:A,side:M,len:R*n(.56,1.13),depth:e()}),e()<.46&&E.push({y:A,side:-M,len:R*n(.15,.63),depth:e()})}E.sort((w,A)=>w.depth-A.depth);for(let{y:w,side:A,len:R,depth:M}of E){let y=n(.18,.59)*(w/900+.3),T=n(.11,.22),P=[],D=Math.floor(R/10)+4;for(let N=0;N<=D;N++){let O=N/D,G=S(w)+A*Math.min(R,208)*O,z=w+Math.min(R,(988-w)/(y+.001))*(y*O-T*O**4)+n(-3,3);P.push([G,z])}l(P,a[0],1.2+R*.01);let U=A<0?1:0;for(let N=0;N<=D;N++){let[O,G]=P[N],z=N/D,J=(26+R*.22)*n(.7,1.19)*(1-.42*z),et=N%2===0?1:-1,ft=Math.min(3,Math.floor((U+e())*(et<0?1.4:.2)+M*.55+z*.37)),yt=et*n(.15,1.12)+y*.5;o.setTransform(A*Math.cos(yt),Math.sin(yt),-A*Math.sin(yt),Math.cos(yt),O,G),o.drawImage(v[ft],-J*.08,-.33*J,J,J*.71),o.resetTransform()}}return o.canvas}let u=[];for(let h=0;h<4;h++){let _=wc(148,120);for(let S=0;S<37;S++){let v=e()*Math.PI*2,E=Math.sqrt(e()),w=74+Math.cos(v)*E*54,A=60+Math.sin(v)*E*43;_.fillStyle=a[h+(w+A<105?1:0)+(e()>.7?1:0)],_.beginPath();for(let R=0;R<38;R++){let M=w+n(-12,12),y=A+n(-9,9);c(_,M,y,n(-7,7),n(-7,7),n(1.3,4.7))}_.fill()}u.push(_.canvas)}let d=[],p=[];function x(h,_,S,v,E,w){let A=[[h,_]],R=h,M=_,y=n(-.21,.23);for(let T=1;T<=7;T++){let P=T/7,D=Math.sin(Math.PI*P)*(y+n(-.065,.065));R=h+(S-h)*P+(v-_)*D,M=_+(v-_)*P-(S-h)*D,A.push([R,M])}if(f(A,E,Math.max(.45,E*.32)),E>4&&p.push(A[2],A[4],A[6]),w)for(let T of[3,5,7]){let[P,D]=A[T],U=e()<.52?-1:1,N=(S-h)*.33+U*n(20,66)*w*.5,O=Math.max(52,Math.min(716,P+N)),G=Math.max(76,D-n(26,64)*w*.76);x(P,D,O,G,E*.4,w-1)}else for(let T=0;T<3;T++){let[P,D]=A[T*2+3];if(e()<.13)continue;let U=n(16,52),N=n(-38,38);l([[P,D],[P+N*.67,D-U*.32],[P+N,D-U]],a[1],1.1),e()<.7&&d.push([P+N,D-U])}}let g=[],m=n(38,63)*(e()<.5?-1:1);for(let h=0;h<=15;h++){let _=h/15;g.push([384+m*Math.sin(_*6)*_+n(-8,8),1035-655*_])}for(let h=0;h<7;h++){let _=n(48,128)*(h%2?1:-1);f([[384,920],[384+_*.33,994],[384+_,1028]],25,8)}f(g,44,13);for(let h=0;h<12;h++){let[_,S]=g[4+h],v=h%2?-1:1,E=h<8?n(210,290):n(64,190);x(_,S,384+E*v,Math.max(206,S-n(90,280)),n(12,20),2)}x(g[15][0],g[15][1],384+n(-52,52),175,16,2);for(let[h,_]of p){if(e()<.43)continue;let S=h,v=_,E=n(4,21),w=[];for(let A=0;A<E;A++){w.push([S,v]);let R=S;S+=n(-2.4,2.4),v+=n(3,8),e()<.74&&(o.fillStyle=a[Math.floor(e()*4)],o.beginPath(),c(o,R,v-4,n(-6,6),n(5,16),2),o.fill())}l(w,a[1],n(.65,2))}for(let[h,_]of d){let S=Math.min(n(65,155),h*2,1536-h*2,_*2.4);if(S<=0)continue;let v=Math.floor(e()*1.85+(1-h/768)*1.08+Math.max(0,.9-_/460));o.drawImage(u[v],h-S*.5,_-S*.4,S,S*.81)}return o.canvas}var Tc=wo((0,Ac.default)("moss")),gs=12,qg=`
attribute float kind;
varying vec3 P;
varying vec2 st;
varying float feature;
uniform float time;
void main(){
  P=position;st=uv;feature=kind;
  if(kind>1.5)P.x+=sin(time*1.48+position.z)*.076*uv.y*uv.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Xg=`
uniform vec4 waves[6];
uniform sampler2D flora;
uniform sampler2D soil;
uniform float time;
uniform vec3 bat;
varying float feature;
varying vec2 st;
varying vec3 P;
void main(){
  vec3 pos=P-cameraPosition;
  float depth=-pos.z;
  float fog=1.-exp(-.00081*depth*depth);
  float bloom=0.,wave=0.;
  for(int i=0;i<6;i++){
    vec4 w=waves[i];
    if(w.w==0.)break;
    float d=distance(w.xyz,P);
    float lag=abs(w.w)-d/52.;
    float radius=w.w>0.?48.:20.;
    float alpha=smoothstep(-.02,.012,lag)*(1.-smoothstep(radius*.85,radius,d));
    bloom=max(bloom,alpha*(1.-smoothstep(0.,w.w>0.?3.7:1.85,lag)));
    wave=max(wave,alpha*(1.-smoothstep(0.,.078,lag)));
  }
  vec3 haze=vec3(.22,.406,.50);
  vec3 col;
  float opacity=1.;
  float fade=1.-smoothstep(50.,67.,depth);
  if(feature>1.5){
    vec4 leaf=texture2D(flora,st);
    if(leaf.a<.18||depth<.8)discard;
    col=leaf.rgb*(.75+bloom*.57)+vec3(.002,.012,.017);
    col+=vec3(.025,.122,.125)*bloom*st.y;
    col*=.68+.32*smoothstep(0.,.25,st.y);
    opacity=leaf.a*fade*smoothstep(.8,2.8,depth);
    if(opacity<.04)discard;
    fog*=.89;
  }else if(feature>.5){
    // Shadowed, damp banks, with patches of moss on the up-facing faces.
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    float f=texture2D(soil,st).r;
    float l=.42+.8*max(0.,dot(n,vec3(-.54,.67,-.48)));
    col=mix(vec3(.014,.034,.054),vec3(.09,.242,.186),f*f*2.5)*l*(.73+bloom*.87);
    col+=vec3(.035,.086,.132)*max(0.,f-.44);
  }else{
    // Stream under the flight path. Lunar glints are broken up by two
    // independent bands of ripples moving in world space.
    vec2 p=P.xz;
    float d=texture2D(soil,p*vec2(.055,.36)+vec2(0.,time*.067)).r;
    float e=texture2D(soil,p*vec2(.15,.8)-vec2(0.,time*.115)).r;
    float offset=(pos.x+.18*depth)/max(depth,1.);
    float light=exp(-abs(offset+.045*(d-e))*(15.+d*4.));
    float crest=pow(max(0.,e+d-.4),4.);
    col=vec3(.006,.032,.053)+vec3(.045,.145,.19)*crest;
    col+=vec3(.48,.8,.88)*light*(.1+1.8*crest)*smoothstep(2.,16.,depth);
    col+=vec3(.016,.11,.115)*bloom*(.5+crest);
    fog*=.83;
  }
  col+=vec3(.1,.8,.87)*wave;
  col=mix(col,haze,fog);
  if(feature<1.5)opacity=fade;
  gl_FragColor=vec4(col,opacity);
}`;function $u(){let i=[],t=[],e=[],n=[];return{add(r,s,o,a,c,l){return i.push(r,s,-o),t.push(a,c),e.push(l),e.length-1},quad(r,s,o,a){n.push(r,s,o,s,a,o)},finish(){let r=new Be;for(let[s,o,a]of[["position",i,3],["uv",t,2],["kind",e,1]])r.setAttribute(s,new Me(o,a));return r.setIndex(n),r.computeBoundingSphere(),r}}}var To=(i,t,e)=>{let n=Zt(i,t),r=n.rx*(.42+.095*Math.sin(t*.25+e*2.1)+.09*Tc(t*.43,e));return{a:n,width:r,y:n.y-n.ry+.18}};function Yg(i,t){let e=$u();for(let n=0;n<=24;n++){let r=t+n*.5,{a:s,y:o}=To(i,r,1),a=e.add(s.x-12,o,r,0,0,0);e.add(s.x+12,o,r,1,1,0),n&&e.quad(a-2,a-1,a,a+1)}for(let n of[-1,1])for(let r=0;r<=24;r++){let s=t+r*.5,{a:o,width:a,y:c}=To(i,s,n);for(let l=0;l<=20;l++){let f=l/20,u=o.x+n*(a+15*f),d=1.5*Math.sqrt(f)+6.3*f+.82*Tc(u*.7,s*.44)+.35*Tc(u*2,s*2.3),p=l===0?-.55:d,x=e.add(u,c+p,s,u*.2,s*.2,1);r&&l&&e.quad(x-22,x-21,x-1,x)}}return e.finish()}function Zg(i,t){let e=(0,Ac.default)("canopy"+t),n=[];for(let r of[-1,1])for(let s=0;s<35;s++){let o=t+gs*e(),{a,y:c,width:l}=To(i,o,r),f=i.zones.some(_=>o>=_.from-1&&o<=_.to+1),u=s<11,d=u?(s<3&&!f?2:0)+Math.floor(e()*2):4+Math.floor(e()*2),p=u?a.rx+(s<4?e()*2:3+e()*16):l+.3+e()**1.4*(a.rx-l+2.5),x=u?(s<4?10+e()*8:12+e()*17)*(f?.76:1.04):.56+e()*2.55,g=a.x+r*p,m=c+(u?.3:.36+(p-l)*.43),h=x*(d<2?.5:d<4?.75:2)*(.77+e()*.32);n.push({s:o,x:g,y:m,h:x,w:h,id:d,flip:e()>.5})}return n.sort((r,s)=>s.s-r.s)}function Jg(i){let t=$u();for(let{x:e,y:n,s:r,w:s,h:o,id:a,flip:c}of i){let l=a<4?a*512:0,f=a<4?l+512:512,u=a<4?1024:1024+256*(a-3),d=a<4?1024:256,p=(l+2)/2048,x=(f-2)/2048,g=1-(u-2)/1536,m=1-(u-d+2)/1536,h=t.add(e-s/2,n,r,c?x:p,g,2);t.add(e+s/2,n,r,c?p:x,g,2),t.add(e-s/2,n+o,r,c?x:p,m,2),t.add(e+s/2,n+o,r,c?p:x,m,2),t.quad(h,h+1,h+2,h+3)}return t.finish()}var Ao=class{constructor(t,e){if(this.level=e,this.sky=Zu(),this.canvas=document.querySelector("#outside"),this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.plants=["fir","fir","oak","oak","fern","fern"].map((n,r)=>Ku(n,"silva"+r)),this.sectors=new Map,t.r){let n=document.createElement("canvas");n.width=2048,n.height=1536;let r=n.getContext("2d");this.plants.forEach((o,a)=>r.drawImage(o,a<4?a*512:0,a<4?0:1024+(a-4)*256,512,a<4?1024:256)),this.scene=new ci;let s=this.uniforms={flora:{value:new Kr(n)},soil:t.material.uniforms.wall,waves:{value:Array.from({length:6},()=>new ne)},time:{value:0},bat:{value:new B}};this.materials=[!1,!0].map(o=>new De({uniforms:s,vertexShader:qg,fragmentShader:Xg,transparent:!0,depthWrite:!o,side:de}));for(let o of this.materials)o.forceSinglePass=!0}}extend(t){let e=Math.floor((t-6)/gs),n=Math.floor((t+67)/gs);for(let[r,s]of this.sectors)if(!(r>=e&&r<=n)){for(let o of s.meshes)this.scene.remove(o),o.geometry.dispose();this.sectors.delete(r)}for(let r=e;r<=n;r++){if(this.sectors.has(r))continue;let s=Zg(this.level,r*gs),o=[];if(this.scene)for(let[a,c]of[Yg(this.level,r*gs),Jg(s)].entries()){let l=new we(c,this.materials[a]);l.renderOrder=(a?0:-100)-r,this.scene.add(l),o.push(l)}this.sectors.set(r,{p:s,meshes:o})}}draw(t,e,n){let{p:r}=e,s=t.camera;this.extend(r.s);let o=this.ctx,a=t.w/t.h,c=Math.max(1,Math.round(Math.min(t.w*1.25,1500,1600*a)*(t.r?1:Math.max(.72,t.resolution)))),l=Math.max(1,Math.round(c/a));(this.canvas.width!==c||this.canvas.height!==l)&&(this.canvas.width=c,this.canvas.height=l);let f=l*96e-5,u=Math.max(f,c/1790),d=s.matrixWorld.elements,p=d[8]*Math.min(.36*l,.4*c),x=kt(d[9]*.26,-.052,.06)*l,g=c*.5-Math.min(.19*l,.165*c)+p,m=l*(a<.8?.285:.251)+x;o.fillStyle="#0a1a21",o.fillRect(0,0,c,l);let h=g-1130*f,_=m-330*f;if(o.drawImage(this.sky,h,_,2400*f,900*f),u>f&&(h>0&&o.drawImage(this.sky,0,0,8,900,0,_,h+1,900*f),h+2400*f<c&&o.drawImage(this.sky,2392,0,8,900,h+2400*f-1,_,c-h-2400*f+1,900*f)),t.r){let S=this.uniforms;S.time.value=n,S.bat.value.set(r.x,r.y,-r.s),S.waves.value.forEach((v,E)=>{let w=e.waves[E];!e.overload&&w?v.set(w.x,w.y,-w.s,(w.strong?1:-1)*Math.max(1e-4,w.age)):v.set(0,0,0,0)}),t.r.render(this.scene,s)}else o.save(),o.scale(c/t.w,l/t.h),this.software(t,e,n,g*t.w/c),o.restore()}software(t,e,n,r){let{w:s,h:o}=t,{p:a,level:c}=e,l=this.ctx,f=o*.47,u=l.createLinearGradient(0,f,0,o);for(let[v,E]of[[0,"#376b7900"],[.16,"#1c4656"],[.6,"#051a26"],[1,"#020b12"]])u.addColorStop(v,E);l.fillStyle=u,l.fillRect(0,f,s,o-f);let d=v=>{for(let E of e.waves){let w=v+a.s-E.s,A=E.age-w/52;if(!e.overload&&w<(E.strong?48:20)&&A>=0)return kt(1-A/(E.strong?3.7:1.85))}return 0},p=Array.from({length:68},()=>[]);for(let{p:v}of this.sectors.values())for(let E of v){let w=E.s-a.s;w>-4&&w<64&&p[Math.floor(w)+4].push(E)}let x=(v,E,w,A)=>{l.beginPath(),l.moveTo(v.x,v.y),l.lineTo(E.x,E.y),l.lineTo(w.x,w.y),l.lineTo(A.x,A.y),l.closePath(),l.fill()},g=new B,m=(v,E,w)=>{g.set(v,E,-w).applyMatrix4(t.camera.matrixWorldInverse);let A=t.f/Math.max(.15,-g.z);return{x:s*.5+g.x*A,y:o*.5-g.y*A,k:A}},h=(v,E)=>{let{a:w,width:A,y:R}=To(c,v,E);return[m(w.x+E*A,R,v),m(w.x+E*18,R+1.7,v)]},_=h(a.s+64,-1),S=h(a.s+64,1);for(let v=63;v>=-4;v--){let E=a.s+v,w=h(E,-1),A=h(E,1),R=d(v),M=kt((v-7)/58);l.globalAlpha=1-M,l.fillStyle=R>.3?"#102d37":"#091e26",x(_[0],S[0],A[0],w[0]),l.fillStyle=R>.3?"#0b2927":"#06171a",x(_[0],_[1],w[1],w[0]),x(S[0],S[1],A[1],A[0]);for(let y=0;y<11;y++){let T=Math.sin((Math.floor(E)*31+y)*75.9)*.49+.5,P=(E%1+y/11)%1,D=w[0].x+(A[0].x-w[0].x)*T,U=w[0].y+(A[0].y-w[0].y)*T+P*(_[0].y-w[0].y);l.fillStyle=Math.abs(D-r)<s*.095?"#98e6fa":"#59aac6",l.globalAlpha=kt((1-M)*(.06+R*.11+.09*Math.sin(T*73+n*2))),l.fillRect(D,U,Math.min(36,w[0].k*.45),1)}_=w,S=A}for(let v=63;v>=-4;v--){let E=kt((v-7)/58);for(let w of p[v+4]){let A=t.project(w.x,w.y,w.s),R=w.w*A.k;A.k<=0||A.x+R*.5<0||A.x-R*.5>s||A.y<0||A.y-w.h*A.k>o||A.k>t.f*.9||(l.globalAlpha=(1-E*.98)*kt((w.s-a.s+3.6)/1.8),l.drawImage(this.plants[w.id],A.x-R*.5,A.y-w.h*A.k,R,w.h*A.k))}}l.globalAlpha=1}};var{PI:ki,sin:_e,cos:Je}=Math,_s=ki*2,ce=(i,t,e)=>new B(i,t,e),vr=i=>new Wt(i);function Kg(){return new De({side:de,vertexShader:`
      attribute vec3 shade;
      varying vec2 st;
      varying vec3 tone, N, V;
      void main(){
        tone=shade;
        st=uv;
        N=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying vec3 tone, N, V;
      varying vec2 st;
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        if(dot(n,v)<0.)n=-n;
        vec3 c=tone;
        float rough=.45;
        // Readable yellow-edged, dark dorsal saddles and pale belly plates.
        if(st.y>=0.){
          float a=6.283185*st.x;
          float belly=cos(a);
          float ring=st.y*14.+.48*belly+.1*sin(a*4.+st.y*23.);
          float saddle=abs(fract(ring)-.5);
          float aa=min(.1,fwidth(ring)*.45)+.015;
          vec3 jade=vec3(.039,.56,.208);
          c=mix(jade,vec3(.006,.082,.056),smoothstep(.24-aa,.24+aa,saddle));
          c=mix(c,vec3(.80,.71,.088),1.-smoothstep(.016,.042+aa,abs(saddle-.236)));
          c=mix(c,vec3(.89,.72,.308),smoothstep(.77,.85,belly));
          // Overlapping rows of keeled scales. Filter the fine detail at distance.
          vec2 tile=st*vec2(19.,84.);
          float scaleAA=max(fwidth(tile).x,fwidth(tile).y);
          vec2 p=fract(tile+vec2(.5*mod(floor(tile.y),2.),0.))-.5;
          float edge=smoothstep(.33,.54,length(p*vec2(1.,.87)));
          float plate=1.-smoothstep(.4,.5,abs(p.y));
          float sculpt=mix(1.08-.32*edge+.31*p.y,.72+.28*plate,smoothstep(.76,.86,belly));
          c*=mix(sculpt,.94,smoothstep(.22,.85,scaleAA));
          rough=.36+.33*edge;
        }
        // Moonlight from above and a low warm bounce from the reflected call.
        vec3 L=normalize(vec3(-.55,.82,.56));
        float lambert=max(0.,dot(n,L));
        float gloss=pow(max(0.,dot(n,normalize(L+v))),32./rough);
        float rim=pow(1.-max(0.,dot(n,v)),3.);
        vec3 rgb=c*(vec3(.24,.32,.38)+lambert*vec3(.58,.86,1.07));
        rgb+=c*vec3(.44,.24,.18)*max(0.,dot(n,normalize(vec3(.71,-.56,.28))));
        rgb+=vec3(.36,.85,.99)*(gloss*.47+rim*.31*max(.12,n.y+.26));
        if(st.y< -1.5)rgb=c*(1.+lambert*.42)+gloss*.74;
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }
    `})}function xs(i,t){let e=[],n=[],r=[],s=[];function o(f,u,d){let p=e.length/3;for(let x=0;x<=u;x++)for(let g=0;g<=f;g++){let[m,h,_=0,S=-1]=d(g/f,x/u);if(e.push(m.x,m.y,m.z),n.push(h.r,h.g,h.b),r.push(_,S),g&&x){let v=p+x*(f+1)+g;s.push(v-f-2,v-1,v,v-f-2,v,v-f-1)}}}function a(f,u,d,p=0,x=!1,g=14){let m=vr(d);o(g,Math.ceil(g*.65),(h,_)=>{let S=_s*h,v=ki*_,E=ce(Je(S)*_e(v)*u[0],Je(v)*u[1],_e(S)*_e(v)*u[2]);return E.applyAxisAngle(ce(0,1,0),p).add(ce(...f)),[E,m,0,x?-2:-1]})}function c(f,u,d,p=10,x=7){let g=new Wn(f.map(_=>ce(..._))),m=g.computeFrenetFrames(p,!1),h=vr(d);o(x,p,(_,S)=>{let v=Math.round(p*S),E=typeof u=="function"?u(S):u;return[g.getPointAt(S).addScaledVector(m.normals[v],E*Je(_s*_)).addScaledVector(m.binormals[v],E*_e(_s*_)),h]})}function l(){let f=new Be;f.setAttribute("position",new Me(e,3)),f.setAttribute("shade",new Me(n,3)),f.setAttribute("uv",new Me(r,2)),f.setIndex(s),f.computeVertexNormals();let u=new we(f,t);return i.add(u),u}return{grid:o,oval:a,cord:c,finish:l}}function $g(i,t){let e=new be;i.add(e);let n=xs(e,t),r=xs(e,t),s=xs(e,t),o=xs(e,t);n.grid(40,26,(f,u)=>{let d=_s*f,p=ki*u,x=Math.pow(_e(p),.66),g=.602*Je(d)*x*(1-.27*Je(p)),m=.196+.255*x*_e(d)+.044*Je(p),h=.675*Je(p)-.026,_=vr(1414501).lerp(vr(7066945),.35+.29*_e(d)),S=_e(18*g+Math.sin(h*8)*1.6);return _e(d)>.57&&_.multiplyScalar(.77+.21*S+.13*Je(h*33)),_e(d)<-.32&&_.lerp(vr(16767852),.83),[ce(g,m,h),_]}),n.oval([0,.033,.01],[.491,.099,.592],9314615,0,!1,24),n.oval([0,-.105,-.295],[.399,.231,.167],4984870),n.oval([0,.04,.62],[.064,.042,.038],15981428,0,!1,10),s.oval([0,-.023,.944],[.038,.026,.024],15890291,0,!1,9);for(let f of[-1,1]){let u=g=>g.map(([m,h,_])=>[f*m,h,_]),d=[0,.04,.62];n.cord(u([d,[.211,.05,.58],[.365,.06,.42],[.535,.047,.12],[.55,.026,-.25],[.39,.022,-.49]]),g=>.038+.03*_e(g*ki),15981428,19,8),n.cord(u([[.075,.012,.58],[.211,.016,.54],[.393,.002,.314],[.472,-.009,.004],[.335,-.075,-.35]]),.045,14243929,15),n.cord(u([[.281,.176,.551],[.42,.178,.433],[.569,.167,.212],[.614,.122,-.007],[.576,.102,-.35]]),g=>.026+.055*_e(g*ki),207144,14),n.oval([.201*f,.237,.621],[.046,.025,.019],532766,f*.42),n.oval([.29*f,.14,.54],[.036,.033,.021],1120290,f*.5);let p=f*.54,x=[f*.414,.273,.369];n.oval(x,[.164,.162,.139],10277,p,!1,18),n.oval([.435*f,.279,.415],[.124,.129,.116],16759064,p,!0,22),n.oval([.475*f,.277,.491],[.094,.103,.047],16769338,p,!0,18),n.oval([.498*f,.278,.53],[.021,.097,.012],460566,p,!1,12),n.oval([.5*f-.028,.327,.54],[.024,.025,.013],16775639,p,!0,9),n.cord(u([[.243,.241,.532],[.342,.344,.518],[.459,.412,.423],[.574,.443,.262],[.584,.399,.127]]),g=>.019+.044*_e(ki*g),7389767,13),r.cord(u([[.235,0,0],[.255,-.13,.046],[.226,-.279,.026],[.181,-.39,-.062]]),g=>.073*(1-g**1.6)+.002,16775381,12,11);for(let g=0;g<3;g++){let m=.312+g*.043,h=.384-g*.122;n.cord(u([[m,.025,h],[m*.96,-.102,h-.046]]),_=>.03*(1-_),16772529,3,5)}s.cord(u([[0,-.023,.944],[.22,-.027,.853],[.34,-.035,.61],[.405,-.027,.27],[.336,0,-.046]]),g=>.022+.037*_e(g*ki),15890291,14),o.cord(u([[0,0,.85],[.071,.018,1.061],[.144,-.027,1.281]]),g=>.029*(1-g)+.001,16724569,8)}s.oval([0,-.076,.452],[.427,.119,.523],10146122,0,!1,22),s.oval([0,-.009,.456],[.362,.075,.483],11086923,0,!1,19),o.cord([[0,.01,-.085],[0,-.014,.251],[0,.039,.589],[0,0,.85]],f=>.068-.038*f,16721485,13),n.finish();let a=s.finish(),c=o.finish(),l=r.finish();return l.position.set(0,.031,.501),a.position.set(0,-.086,-.343),c.position.set(0,-.137,-.22),(f,u,d,p,x)=>{e.position.set(d,p,x),e.rotation.set(-.055-.189*u,.13*_e(f*2.6)*(1-u),.077*Je(f*2.34)),a.rotation.x=.211+u*.49,l.rotation.x=(1-u)*.92,c.rotation.x=.116+.325*u+.084*Je(f*17),c.scale.z=.906+.21*_e(f*15),c.position.y=-.094-.004*u}}function jg(i,t){let e=xs(i,t),n=92,r=19;e.grid(r,n,(p,x)=>[ce(0,0,0),vr(16777215),p,x]);let s=e.finish().geometry,o=s.attributes.position,a=s.attributes.normal;o.setUsage(Ii),a.setUsage(Ii),s.boundingSphere=new li(ce(0,-1.7,-.25),3.25);let c=new Wn([ce(0,0,-.2),ce(.38,0,-.61),ce(.71,-.52,-.68),ce(.43,-1.21,-.77),ce(-.64,-1.99,-.57),ce(-.9,-2.51,-.18),ce(-.46,-2.902,.265),ce(.37,-2.959,.484),ce(1.22,-3.135,-.07),ce(1.14,-3.19,-.96),ce(.06,-3.16,-1.28),ce(-1.31,-3.2,-.71),ce(-1.36,-3.28,.354),ce(-.388,-3.342,.801),ce(1.164,-3.42,.572),ce(1.532,-3.488,.467),ce(1.248,-3.492,.25)]),l=ce(),f=ce(),u=ce(),d=ce();return(p,x,g,m,h)=>{let _=1-x,S=_e(p*2.35)*.094;c.points[0].set(g,m+.072,h-.247),c.points[1].set(g+.35,m+.011,h-.688),c.points[2].set(.713+S+.15*_,-.54-.916*_,-.64-.62*_),c.points[3].set(.456+S,-1.19-.84*_,-.73-.39*_),c.points[4].set(-.602+.061*_e(p*1.9),-1.96-.465*_,-.648),c.points[5].set(-.902-.181*_,-2.52-.125*_,-.24),l.set(0,-1,0);for(let v=0;v<=n;v++){let E=v/n;c.getPoint(E,u),c.getTangent(E,d),f.crossVectors(l,d).normalize(),l.crossVectors(d,f).normalize();let w=(.267+.051*_e(E*3.7))*(1-Math.pow(E,6.5))+.008;for(let A=0;A<=r;A++){let R=_s*A/r,M=v*(r+1)+A,y=l.x*Je(R)+f.x*_e(R),T=l.y*Je(R)+f.y*_e(R),P=l.z*Je(R)+f.z*_e(R);a.setXYZ(M,y,T,P),o.setXYZ(M,u.x+y*w,u.y+T*w,u.z+P*w)}}a.needsUpdate=o.needsUpdate=!0}}function Ec(){let i=new be,t=Kg(),e=$g(i,t),n=jg(i,t);return i.userData.animate=(r,s=0)=>{let o=Math.min(1,Math.max(0,s)),a=1-o,c=.24*_e(r*2.45)*a,l=(-1.28+.087*Je(r*2.2))*a,f=-.52*a;e(r,o,c,l,f),n(r,o,c,l,f)},i.userData.animate(0,0),i}var Rc=Wi(Bi(),1);var Jn=12,Cc=Math.PI*2,yr=qu((0,Rc.default)("flowstone"));function Mr(i,t){let e=kt((t-i.length+14)/18);for(let n of i.skylights)e=Math.max(e,kt(Math.min(t-n.from+5,n.to-t+5)/7));return e}function ju(i,t,e=!1){let n=t*Jn,r=(0,Rc.default)(i.name+t),s=new Be,o=[],a=[],c=[],l=[],f=[],u=[],d=(_,S,v,E,w,A,R=0)=>{o.push(_,S,v),a.push(E,w),c.push(A),l.push(Mr(i,-v)),f.push(R)},p=(_,S,v,E=!1)=>{for(let w=0;w<v;w++)for(let A=0;A<S;A++){let R=_+w*(S+1)+A,M=R+S+1;E?u.push(R,M,R+1,R+1,M,M+1):u.push(R,R+1,M,R+1,M+1,M)}},x=e?18:36,g=e?44:84;for(let _=0;_<=x;_++){let S=n+Jn*_/x,v=Zt(i,S),E=Mr(i,S);for(let w=0;w<=g;w++){let A=w/g*Cc,R=Math.cos(A),M=Math.sin(A),y=v.x+R*v.rx,T=v.y+M*v.ry,P=yr(y*.25,T*.31,S*.17),D=yr(y*.9,T*.32,S*.85),U=Math.abs(yr(y*.37,T*1.25+S*.04,S*.41)),N=.34+P*.43+D*.26-U*.32+yr(y*1.9,T*1.8,S*2)*.13;y+=R*N,T+=M*N,T+=Math.pow(Math.max(0,M),8)*E*3.5,d(y,T,-S,A*1.14+D*.012,S*.158+U*.018,kt(.72-.47*N+.22*D+.12*M,.21,1.1))}}p(0,g,x);function m(_,S,v,E,w,A,R){let M=c.length,y=R?e?18:38:e?5:8,T=R?e?10:25:4,P=A?1:-1,D=r()*Cc,U=(r()-.5)*.2,N=R?.94:.71+r()*.27;for(let O=0;O<=T;O++){let G=O/T;for(let z=0;z<=y;z++){let J=z/y*Cc,et=J*9+D+G*1.3,ft=.093*Math.cos(J*5+D+G*1.5)+.072*Math.sin(et)+.041*Math.cos(2*et-G*8),yt=R?yr(Math.sin(J)*1.7,Math.cos(J)*1.7,G*9+D)*.155:0,Ht=yr(Math.cos(J)*4+D,Math.sin(J)*3,G*4)*.055,Xt=E*(1-G+.004)*(1+ft+Ht+yt)+(R?.12*Math.sin(Math.PI*G)**.5:0),zt=S+P*(G*w+(1-G)*Math.sin(J*6+D)*E*.065),Z=_+Xt*Math.cos(J)+U*E*G,K=-v+Xt*Math.sin(J);d(Z,zt,K,z/y*Math.max(.31,E*1.08)+.035*Math.sin(G*9+D),G*w*.19+D,N*kt(.63+ft*2.7+G*.26+Ht*2+yt*2,.26,1.29))}}p(M,y,T,A)}for(let _ of i.spires){if(_.s<n||_.s>=n+Jn)continue;let S=_.up?1:-1;m(_.x,_.y-S*.8,_.s,_.r*(1+.8/_.h),_.h+.8,_.up,!0);for(let v=0;v<42;v++){let E=v*2.4,w=.117+r()*.79,A=_.r*w;m(_.x+Math.cos(E)*A,_.y-S*.65,_.s+Math.sin(E)*A,_.r*(.023+r()*.102),_.h*(1-w)*(.91+r()*.28)+.61,_.up,!1)}}for(let _=0;_<(e?6:11);_++){let S=n+Jn*r(),v=Zt(i,S),E=(r()*1.78-.89)*v.rx;if(!(Mr(i,S)>.15))for(let w=0;w<(e?5:9);w++){let A=E+(r()-.5)*1.3,R=v.y+v.ry*Math.sqrt(1-(A/v.rx)**2),M=.055+r()*.29;m(v.x+A,R+.62,S+r()-.5,M,.5+M*2.1+r()*1.72,!1,!1)}}for(let _=0;_<(e?43:97);_++){let S=n+Jn*r(),v=Zt(i,S),E=r()<.43,w=r()>.5?1:-1,A=(E?.55:0)+r()*(E?.38:.93),R=v.x+v.rx*A*w,M=v.y+(E?-1:1)*v.ry*Math.sqrt(1-A*A);if(!E&&A<.6&&Mr(i,S)>.25)continue;let y=.06+Math.pow(r(),2.6)*.65,T=.24+y*(1.6+r()*1.3)+r()*(E?.45:1.15);m(R,M+(E?-.52:.52),S,y,T,E,!1)}let h=c.length;for(let _=0;_<=x;_++){let S=n+Jn*_/x,v=Zt(i,S);for(let E of[1,-1]){let w=v.x+v.rx*E,A=v.y-v.ry+.34;d(w,A,-S,w*.15,S*.15,1,1)}}p(h,1,x,!0);for(let[_,S,v]of[["position",o,3],["uv",a,2],["shade",c,1],["sky",l,1],["pool",f,1]])s.setAttribute(_,new Me(S,v));return s.setIndex(u),s.computeVertexNormals(),s.computeBoundingSphere(),s}var Qg=`
attribute float shade,sky,pool;
varying vec3 P,N;
varying vec2 ST;
varying vec3 info;
void main(){
  P=position; N=normal; ST=uv; info=vec3(shade,sky,pool);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,tx=`
varying vec3 P,N;
varying vec2 ST;
varying vec3 info;
uniform sampler2D wall,bump;
uniform float time,blackout,zone;
uniform vec3 bat,tint;
uniform vec4 calls[6];
uniform vec3 glow;

// Local tangents from the derivatives of the actual displaced surface.
vec3 relief(vec3 n, vec2 st){
  vec3 p1=dFdx(P), p2=dFdy(P);
  vec2 a=dFdx(st),b=dFdy(st);
  vec3 T=cross(p2,n)*a.x+cross(n,p1)*b.x;
  vec3 B=cross(p2,n)*a.y+cross(n,p1)*b.y;
  float f=inversesqrt(max(1e-10,max(dot(T,T),dot(B,B))));
  vec3 h=texture2D(bump,st).xyz*2.-1.;
  return normalize(h.z*n+(h.x*T+h.y*B)*f*1.15);
}

void main(){
  vec3 v=cameraPosition-P;
  float depth=length(v);
  float d=distance(bat,P);
  v=normalize(v);
  // Don't let the bit of a column already passed occlude the player.
  if(P.z>bat.z+.15 && dot(v,normalize(cameraPosition-bat))>.85)discard;
  float incoming=0.,wave=0.,crest=0.;
  vec3 source=bat;
  for(int i=0;i<6;i++){
    vec4 ping=calls[i];
    if(ping.w==0.)break;
    bool strong=ping.w>0.;
    float rad=strong?48.:20.;
    float span=strong?3.7:1.85;
    float dist=length(P-ping.xyz);
    float lag=abs(ping.w)-dist/52.;
    float power=(1.-smoothstep(rad*.82,rad,dist))*smoothstep(-.034,.025,lag);
    float back=power*(1.-smoothstep(span*.19,span,lag));
    if(back>incoming){incoming=back;source=ping.xyz;}
    wave=max(wave,back*(1.-smoothstep(0.,.14,lag)));
    crest=max(crest,back*(1.-smoothstep(0.,.012,abs(lag-.037))));
  }
  float sky=info.y;
  float occlusion=info.x;
  float night=1.-blackout;
  float beacon=1.-smoothstep(0.,6.,distance(P,glow));
  float echo=incoming*night;
  float close=(1.-smoothstep(1.,4.8,d))*.48;
  float lit=max(echo,close);
  vec3 normal=normalize(N);
  vec3 n=relief(normal,ST);
  vec3 dir=normalize(source-P);
  vec3 sun=normalize(vec3(.41,.85,-.48));
  vec3 shaft=normalize(vec3(-.28,.54,-.82));
  float grain=texture2D(wall,ST).r;
  float rock=max(.044,grain*grain*1.74)*occlusion;
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float back=max(0.,dot(n,shaft));
  float reflectance=pow(max(0.,dot(n,normalize(v+shaft))),23.);
  float key=max(0.,dot(n,dir));
  float wet=pow(max(0.,dot(n,normalize(v+dir))),38.);
  float warmth=max(0.,dot(n,sun));
  float flare=pow(max(0.,dot(n,normalize(v+sun))),19.);
  vec3 cold=mix(tint,vec3(.86,.94,.99),grain*.42);
  vec3 light=cold*rock*(.15+key*.93+back*.74);
  light+=vec3(.68,.9,1.)*(reflectance*.71+wet*.29+rim*.2)*occlusion;
  vec3 color=vec3(.002,.004,.009)+light*(lit+night*.024);
  color+=vec3(.13,.77,1.)*night*(wave*(.15+key*.26)+.69*crest);
  color+=vec3(.35,.8,1.)*beacon*rock*.92;
  color+=vec3(1.,.68,.39)*sky*(rock*(.26+1.24*warmth)+.43*flare+.14*rim);
  if(info.z>.5){
    vec2 uv=P.xz*vec2(.12,.46);
    float q=texture2D(wall,uv+vec2(time*.016,time*.04)).r;
    float w=texture2D(bump,uv*.73-vec2(time*.041,.0)).g;
    float f=(.08+pow(max(0.,1.-abs(v.y)),3.));
    float ripples=pow(max(0.,q+w-.42),4.);
    color=vec3(.0,.013,.019)+f*(.16+ripples*2.)*(tint*(lit+.02)+sky*vec3(.8,.55,.36));
    color+=vec3(.08,.51,.76)*wave*night;
  }
  // Warm slits in the roof and airborne sediment scatter light at depth.
  float fissure=smoothstep(5.8,12.,P.y-bat.y)*sky;
  color+=vec3(.96,.77,.56)*fissure;
  vec3 fog=mix(tint,vec3(.98,.62,.34),max(sky*.75,zone));
  float haze=1.-exp(-depth*.032);
  color=mix(color,fog*(.035+echo*.18+sky*.25+zone*.11),haze);
  color+=tint*night*incoming*.02;
  gl_FragColor=vec4(color,1.);
}`;function Qu(i){let t={wall:{value:null},bump:{value:null},time:{value:0},zone:{value:0},blackout:{value:0},tint:{value:new B},bat:{value:new B},glow:{value:new B},calls:{value:Array.from({length:6},()=>new ne(0,0,0,0))}};for(let[e,n]of[["wall",i.rock],["bump",i.normal]]){let r=new Ie(n);r.wrapS=r.wrapT=ai,r.anisotropy=2,n.naturalWidth?r.needsUpdate=!0:n.addEventListener("load",()=>r.needsUpdate=!0),t[e].value=r}return new De({vertexShader:Qg,fragmentShader:tx,uniforms:t})}var Eo=i=>Math.min(1,Math.max(0,i)),zi=i=>{let t=Eo(i);return t*t*(3-2*t)},Co=class{constructor(t,e){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1}),this.images=e,this.data=new Float32Array(0),this.mips=[new Uint8Array(1024*1024).fill(128)],this.resize(t.width||1,t.height||1)}resize(t,e){let n=Math.max(1,t|0),r=Math.max(1,e|0);n===this.w&&r===this.h||(this.canvas.width=this.w=n,this.canvas.height=this.h=r,this.frame=this.ctx.createImageData(n,r),this.pixels=new Uint32Array(this.frame.data.buffer),this.depth=new Float32Array(n*r))}texture(){let{rock:t,normal:e}=this.images;if(this.loaded||!t?.naturalWidth||!e?.naturalWidth||t.complete===!1||e.complete===!1)return;this.loaded=!0;let n=document.createElement("canvas");n.width=n.height=1024;let r=n.getContext("2d",{willReadFrequently:!0}),s=l=>(r.drawImage(l,0,0,1024,1024),r.getImageData(0,0,1024,1024).data),o,a;try{o=s(t),a=s(e)}catch{return}let c=new Uint8ClampedArray(1024*1024);for(let l=0,f=0;l<c.length;l++,f+=4){let u=(a[f+1]-128)*.87-(a[f]-128)*.54;c[l]=114+(o[f]-110)*1.95+u*1.66+Math.max(0,u-21)*.94}this.mips=[c];for(let l=512;l>0;l>>=1){let f=new Uint8ClampedArray(l*l);for(let u=0,d=0;u<l;u++)for(let p=0;p<l;p++){let x=u*4*l+2*p;f[d++]=(c[x]+c[x+1]+c[x+2*l]+c[x+2*l+1])*.25}this.mips.push(f),c=f}}render(t,e,n,r){this.texture(),this.depth.fill(0),this.pixels.fill(4280292620),this.time=r,this.waves=n.waves;let s=t.matrixWorldInverse.elements,o=t.projectionMatrix.elements,a=n.p,c=n.waves,l=Math.max(.025,t.near),f=this.w*.5,u=this.h*.5,d=f*o[0],p=-u*o[5];this.horizon=u-p*s[9]/s[10];let x=this.flash=n.overload>0?0:1;this.red=n.index===2?87:n.index===1?60:56,this.green=n.index===2?74:n.index===1?109:94,this.blue=n.index===2?133:n.index===1?103:119;let g=n.level?.checkpoints?.[n.checkpoint+1],m=-(s[2]*a.x+s[6]*a.y-s[10]*a.s+s[14]);this.batX=f+(s[0]*a.x+s[4]*a.y-s[8]*a.s+s[12])*d/m,this.batY=u+(s[1]*a.x+s[5]*a.y-s[9]*a.s+s[13])*p/m,this.cutDepth=1/Math.max(.01,m-.15),this.cutRadiusSq=.39*d*d;for(let h of e){let _=h.attributes,S=_.position.array,v=_.normal.array,E=_.uv.array,w=_.shade.array,A=_.sky.array,R=_.pool.array,M=_.position.count;this.data.length<(M+4)*11&&(this.data=new Float32Array((M+16)*11));let y=this.data;for(let P=0,D=0,U=0;P<M;P++,D+=3,U+=11){let N=S[D],O=S[D+1],G=S[D+2],z=-(s[2]*N+s[6]*O+s[10]*G+s[14]),J=(s[0]*N+s[4]*O+s[8]*G+s[12])*d,et=(s[1]*N+s[5]*O+s[9]*G+s[13])*p,ft=z<l,yt=ft?1:1/z;y[U]=ft?J:f+J*yt,y[U+1]=ft?et:u+et*yt,y[U+2]=yt,y[U+9]=(J<-f*z?1:0)|(J>f*z?2:0)|(et<-u*z?4:0)|(et>u*z?8:0)|(ft?16:0)|(z>t.far?32:0),y[U+10]=z;let Ht=v[D],Xt=v[D+1],zt=v[D+2],Z=a.x-N,K=a.y-O,dt=-a.s-G,Rt=Math.sqrt(Z*Z+K*K+dt*dt+.001),ut=Eo((Z*Ht+K*Xt+dt*zt)/Rt),Yt=.48*zi((4.8-Rt)/3.8),ve=0,L=100,ie=100;for(let Et=0;Et<c.length;Et++){let te=c[Et],Qt=te.strong?48:20,I=te.x-N,b=te.y-O,H=-te.s-G;if(Math.abs(H)>Qt+4&&te.age*52>Qt+1)continue;let Y=Math.sqrt(I*I+b*b+H*H),j=52*te.age-Y;if(te.age*52<Qt+.45&&(Et===0&&(L=j),Et===1&&(ie=j)),Y>Qt||j<-.3)continue;let X=zi((1-j/(te.strong?192.4:96.2))/.81),bt=zi((Qt-Y)/(Qt*.24));ve=Math.max(ve,X*bt)}let Nt=Eo(.35+.48*Xt+.28*Ht+.38*zt),It=(.21+.54*ut+.44*Nt)*w[P],_t=A[P]*(w[P]*(.2+.95*Eo(Xt*.78+Ht*.38-zt*.41))+1.9*zi((O-a.y-5.8)/6.2)),Gt=0;if(g&&Math.abs(G+g.s)<6){let Et=g.x-N,te=g.y-O,Qt=g.s+G;Gt=w[P]*zi(1-Math.sqrt(Et*Et+te*te+Qt*Qt)/6)}let mt=R[P]>.5;y[U+3]=(mt?N:E[2*P]*1024)*yt,y[U+4]=(mt?G:-E[2*P+1]*1024)*yt,y[U+5]=((Math.max(Yt,ve*x)+.028)*It+.86*Gt)*yt,y[U+6]=_t*yt,y[U+7]=(mt?O:L)*yt,y[U+8]=ie*yt}let T=h.index.array;for(let P=0;P<T.length;P+=3){let D=T[P]*11,U=T[P+1]*11,N=T[P+2]*11;if(y[D+9]&y[U+9]&y[N+9])continue;let O=R[T[P]]>.5;(y[D+9]|y[U+9]|y[N+9])&16?this.clip(D,U,N,M*11,l,O):this.triangle(D,U,N,O)}}this.ctx.putImageData(this.frame,0,0)}poolColor(t,e,n,r,s,o,a){let c=this.time,l=0,f=0;for(let y=0;y<this.waves.length;y++){let T=this.waves[y],P=T.strong?48:20,D=T.x-t,U=T.y-e,N=T.s+n,O=Math.sqrt(D*D+U*U+N*N),G=T.age*52-O;if(G<-.75||O>P)continue;f=Math.max(f,1-Math.abs(G)*3.6);let z=zi((1-G/(T.strong?192.4:96.2))/.81);G>0&&(l=Math.max(l,z*zi((P-O)/(P*.24))))}let p=(this.mips[Math.min(2,this.mips.length-1)][((Math.floor(n*29-c*6)&255)<<8)+(Math.floor(t*10+c*2)&255)]-110)/128,x=Math.sin(n*16+1.65*c+Math.sin(n*4+t*1.82-.88*c)+p*1.6),g=Math.max(0,x-.76)*Math.max(0,p+.22),m=this.horizon*2-a+x*2.2+p*7|0,h=o+p*3|0,_=this.pixels[m*this.w+h]|0,S=1-.75*s,v=(.34+x*.047+p*.163+g*2.6)*S,E=l*v*this.flash,w=v*r;f*=this.flash;let A=2+9*s+36*E+126*w+57*f+(_&255)*.32,R=4+16*s+77*E+74*w+197*f+(_>>8&255)*.35,M=6+24*s+113*E+41*w+228*f+(_>>16&255)*.38;return 4278190080|Math.min(255,M)<<16|Math.min(255,R)<<8|Math.min(255,A)}clip(t,e,n,r,s,o){let a=this.data,c=[],l=t;for(let f of[e,n,t]){if(a[l+10]>=s&&c.push(l),a[l+10]<s!=a[f+10]<s){let u=a[l+10]<s?l:f,d=u===f?l:f,p=(s-a[u+10])/(a[d+10]-a[u+10]);for(let x=0;x<=8;x++){let g=x===0?this.w*.5:x===1?this.h*.5:0;a[r+x]=g+((1-p)*a[u+x]+p*(a[d+x]-g)*a[d+10])/s}a[r+2]=1/s,c.push(r),r+=11}l=f}this.triangle(c[0],c[1],c[2],o),c.length===4&&this.triangle(c[0],c[2],c[3],o)}triangle(t,e,n,r){let s=this.data,o=this.pixels,a=this.depth;if(s[t+1]>s[e+1]){let Gt=e;e=t,t=Gt}if(s[e+1]>s[n+1]){let Gt=n;n=e,e=Gt}if(s[t+1]>s[e+1]){let Gt=e;e=t,t=Gt}let c=s[t],l=s[t+1],f=s[e],u=s[e+1],d=s[n],p=s[n+1],x=Math.max(0,Math.ceil(l-.5)),g=Math.min(this.h,Math.ceil(p-.5));if(x>=g)return;let m=f-c,h=u-l,_=d-c,S=p-l,v=m*S-_*h;if(Math.abs(v)<1e-4)return;let E=h?m/h:0,w=p!==u?(d-f)/(p-u):0,A=_/S,R=S/v,M=-h/v,y=-_/v,T=m/v,P=s[t+2],D=s[t+3],U=s[t+4],N=s[t+5],O=s[t+6],G=s[t+7],z=s[t+8],J=(s[e+2]-P)*R+(s[n+2]-P)*M,et=(s[e+3]-D)*R+(s[n+3]-D)*M,ft=(s[e+4]-U)*R+(s[n+4]-U)*M,yt=(s[e+5]-N)*R+(s[n+5]-N)*M,Ht=(s[e+6]-O)*R+(s[n+6]-O)*M,Xt=(s[e+7]-G)*R+(s[n+7]-G)*M,zt=(s[e+8]-z)*R+(s[n+8]-z)*M,Z=(s[e+2]-P)*y+(s[n+2]-P)*T,K=(s[e+3]-D)*y+(s[n+3]-D)*T,dt=(s[e+4]-U)*y+(s[n+4]-U)*T,Rt=(s[e+5]-N)*y+(s[n+5]-N)*T,ut=(s[e+6]-O)*y+(s[n+6]-O)*T,Yt=(s[e+7]-G)*y+(s[n+7]-G)*T,ve=(s[e+8]-z)*y+(s[n+8]-z)*T,L=Math.max(Math.abs(et-D*J/P),Math.abs(ft-U*J/P),Math.abs(K-D*Z/P),Math.abs(dt-U*Z/P))/P,ie=Math.min(this.mips.length-1,Math.max(0,Math.floor(Math.log2(L)-.35))),Nt=this.mips[ie],It=10-ie,_t=(1<<It)-1;for(let Gt=x;Gt<g;Gt++){let mt=Gt+.5,Et=mt-l,te=c+A*Et,Qt=mt<u?c+E*Et:f+w*(mt-u),I=Math.max(0,Math.ceil(Math.min(te,Qt)-.5)),b=Math.min(this.w,Math.ceil(Math.max(te,Qt)-.5)),H=I+.5-c,Y=P+J*H+Z*Et,j=D+et*H+K*Et,X=U+ft*H+dt*Et,bt=N+yt*H+Rt*Et,at=O+Ht*H+ut*Et,Mt=G+Xt*H+Yt*Et,Tt=z+zt*H+ve*Et,tt=Gt*this.w+I;for(let lt=I;lt<b;lt++,tt++,Y+=J,j+=et,X+=ft,bt+=yt,at+=Ht,Mt+=Xt,Tt+=zt){if(Y<=a[tt]||Y>this.cutDepth&&(lt-this.batX)**2+(Gt-this.batY)**2<this.cutRadiusSq)continue;a[tt]=Y;let At=1/Y,vt=Math.min(1,At*At*31e-5);if(r){o[tt]=this.poolColor(j*At,Mt*At,X*At,at*At,vt,lt,Gt);continue}let ct=Math.min(Math.abs(Mt),Math.abs(Tt))*At,Bt=this.flash*(Math.max(0,1-ct*4.8)+.24*Math.max(0,1-ct)),F=j*At>>ie&_t,nt=X*At>>ie&_t,gt=.13+Nt[(nt<<It)+F]*.0074,Q=bt*At*gt*(1-vt*.86),$=at*At*gt*(1-vt*.76),St=3+9*vt+this.red*Q+158*$+50*Bt,Ot=5+16*vt+this.green*Q+103*$+180*Bt,oe=8+24*vt+this.blue*Q+53*$+219*Bt;o[tt]=4278190080|Math.min(255,oe)<<16|Math.min(255,Ot)<<8|Math.min(255,St)}}}};var nh=Wi(Bi(),1),ex=new B,pi=(0,nh.default)("drift"),th=Array.from({length:420},()=>[pi()*2-1,pi()*2-1,pi(),pi()]),nx=[[.28,.68,.89],[.34,.81,.76],[.55,.48,.97]],eh={bat:[440,250,3.15],hawk:[360,220,1.38],moth:[84,76,3.2]};function Rn(i,t,e,n,r,s){if(n<.5||s<=0)return;i.save(),i.globalCompositeOperation="lighter",i.globalAlpha=kt(s);let o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,r+"dd"),o.addColorStop(.24,r+"65"),o.addColorStop(1,r+"00"),i.fillStyle=o,i.fillRect(t-n,e-n,n*2,n*2),i.restore()}function Ro(i){let t=new Image;return t.src=i,t}function ix(i){let t=new rs(10134220,1.02),e=new is(12312575,3.8);e.position.set(-.6,1,-1);let n=new es(16760715,2.55,7);return i.add(t,e,n),n}function Sr(i,t){if(i.overload)return 0;let e=0;for(let n of i.waves){let r=Math.hypot(t.x-n.x,t.y-n.y,t.s-n.s),s=n.age-r/52;s>=0&&r<=(n.strong?48:20)&&(e=Math.max(e,kt(2-2*s/(n.strong?3.7:1.85))))}return e}var Po=class{constructor(t,e){this.canvas=t,this.ctx=e.getContext("2d"),this.camera=new Pe(63,1,.08,76),this.chunks=new Map,this.resolution=1,this.slowTime=0,this.fastTime=0,this.images={rock:Ro("rock.jpg"),normal:Ro("normal.jpg")},this.dust=[],this.damage=0;let n=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!n){this.cpu=new Co(t,this.images);for(let a in eh)this.images[a]=Ro(a+".webp");return}let r=this.r=new yo({canvas:t,context:n,alpha:!0,antialias:!0});r.autoClear=!1,r.setClearColor(0,0);let s=this.scene=new ci,o=this.critters=new ci;this.key=ix(o),this.material=Qu(this.images),this.bat=zu(),this.hawk=Vu(),this.moths=[Sc(),Sc()],o.add(this.bat,this.hawk,...this.moths)}resize(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio,2,2200/Math.max(t,e)),r=this.ctx;r.canvas.width=Math.round(t*n),r.canvas.height=Math.round(e*n),r.setTransform(n,0,0,n,0,0);let s=t/e;this.camera.aspect=s,this.camera.fov=kt(62+32*(1-s),62,84),this.camera.updateProjectionMatrix(),this.f=e/(2*Math.tan(this.camera.fov*Math.PI/360)),this.fitSurface()}fitSurface(){let{w:t,h:e}=this,n=this.resolution*(this.cpu?Math.min(1.18,870/Math.max(t,e)):Math.min(devicePixelRatio,2,1610/Math.max(t,e)));this.cpu?this.cpu.resize(t*n,e*n):this.r.setSize(Math.round(t*n),Math.round(e*n),!1)}adjust(t){if(this.slowTime=t>1/27?this.slowTime+t:Math.max(0,this.slowTime-2*t),this.fastTime=t<1/52?this.fastTime+t:Math.max(0,this.fastTime-4*t),this.slowTime<1.4&&this.fastTime<7)return;let e=kt(this.resolution+(this.slowTime>=1.4?-.16:.08),.52,1);this.slowTime=this.fastTime=0,!(Math.abs(this.resolution-e)<.01)&&(this.resolution=e,this.fitSurface())}level(t){if(this.l!==t){this.l=t;for(let{mesh:e,geo:n}of this.chunks.values())e&&this.scene.remove(e),n.dispose();this.chunks.clear()}this.damage=0,this.dust=[],t.forest?(this.woods||(this.woods=new Ao(this,t)),this.r&&!this.serpents&&(this.serpents=[Ec(),Ec()],this.critters.add(...this.serpents)),!this.r&&!this.images.snake&&(this.images.snake=Ro("snake.webp"))):this.tiles(0)}tiles(t){let e=Math.floor((t-8)/Jn),n=Math.floor((t+(this.cpu?49:61))/Jn);for(let[r,{mesh:s,geo:o}]of this.chunks)r>=e&&r<=n||(s&&this.scene.remove(s),o.dispose(),this.chunks.delete(r));for(let r=e;r<=n;r++){if(this.chunks.has(r))continue;let s=ju(this.l,r,!!this.cpu),o=this.cpu?null:new we(s,this.material);o&&this.scene.add(o),this.chunks.set(r,{geo:s,mesh:o})}}project(t,e,n){let r=ex.set(t,e,-n).applyMatrix4(this.camera.matrixWorldInverse);if(r.z>-.18)return{x:-400,y:-400,k:0};let s=-this.f/r.z;return{x:this.w*.5+r.x*s,y:this.h*.5-r.y*s,k:s}}flare(t,e){for(let n=0;n<24;n++)this.dust.push({x:t.x,y:t.y,s:t.s,vx:(pi()-.5)*5,vy:(pi()-.5)*4,vs:pi()*6,color:e,life:pi()*.55+.23})}pose(t,e){let n=this.camera,{p:r,level:s}=t,o=Zt(s,r.s),a=Zt(s,r.s-4.8),c=Zt(s,r.s+10),l=4.8,f=e?0:-r.vx*.005+Math.sin(t.time*2)*.004,u=r.x-o.x,d=r.y-o.y,p=a.x+u*.82-r.vx*.071,x=a.y+d*(d<0?.97:.81)+1.06-r.vy*.028;n.position.set(p,x,-r.s+l),n.lookAt(c.x+u*.68,c.y+d*.84-.29-r.vy*.025,-r.s-10),n.rotateZ(f),!e&&this.damage>0&&n.rotateX(Math.sin(t.time*57)*this.damage*.024),n.updateMatrixWorld()}actor(t,e,n,r,s,o,a,c,l=0,f=1){if(this.r){e.visible=!0,e.position.set(n,r,-s),e.rotation.set(l,0,c),e.scale.setScalar(o/(t==="bat"?2:t==="hawk"?4:.58)),e.userData.animate(a,f);return}let u=this.images[t];if(!u.naturalWidth)return;let{x:d,y:p,k:x}=this.project(n,r,s),g=this.ctx,[m,h,_]=eh[t],S=Math.round(a*_*12)%12,v=o*x*1.14;g.save(),g.translate(d,p),g.rotate(-c),g.drawImage(u,S%4*m,Math.floor(S/4)*h,m,h,-v/2,-v*h/m*.5,v,v*h/m),g.restore()}paintTitle(t,e){let n=this.w,r=this.h,s=this.ctx,o=this.camera,a=r*(r<520&&n>r?.45:.493),c=Math.min(.59*n,.46*r,570);o.position.set(0,1.1,4.4),o.lookAt(0,0,0),o.updateMatrixWorld();let l=e?0:t*.39,f=(r*.5-a)*4.5/this.f+Math.sin(l*3)*.053;this.r&&this.key.position.set(1,.55,1.5),Rn(s,n*.5,a,c*.46,"#40cfff",.13),this.actor("bat",this.bat,0,f,0,c*4.51/this.f,l,.045*Math.sin(l*2),0,.62);for(let[u,d,p,x]of th.slice(0,95)){let g=n*(u*.5+.5)+Math.sin(l+x*30)*10,m=r*(d*.34+.63)+Math.sin(l*1.3+p*30)*7,h=.52+p*1.5,_=x<.65?"#ffd697":"#a7edff";s.globalAlpha=.19+.55*Math.abs(Math.sin(x*53+l*1.5)),s.fillStyle=_,s.beginPath(),s.arc(g,m,h*.67,0,Math.PI*2),s.fill(),s.globalAlpha=1,p>.65&&Rn(s,g,m,9,_,.28)}this.r&&this.r.render(this.critters,o)}wildlife(t,e,n){let r=this.ctx,s=t.p,o=0;for(let a of t.level.snakes){let c=a.s-s.s;if(c<-.75||c>48||o===2)continue;let l=Sr(t,a);if(c>Mn&&!l)continue;let f=kt((11-c)/9),u=f*f*(3-2*f),d=this.project(a.x,a.y,a.s);if(!d.k)continue;let p=Zt(t.level,a.s),x=kt((a.y-p.y+p.ry+.17)/3.5,.82,1.32),g=1.25*(1-u)*x;if(this.r){let h=this.serpents[o++];h.visible=!0,h.position.set(a.x,a.y,-a.s),h.scale.y=x,h.userData.animate(n?0:e,u)}else{let h=this.images.snake,_=Math.round(u*11);h.naturalWidth&&r.drawImage(h,_%4*320,Math.floor(_/4)*400,320,400,d.x-2*d.k,d.y-x*d.k,4*d.k,5*x*d.k)}r.save();let m=d.y+d.k*g;if(c<18&&d.k>0){r.save(),r.strokeStyle="#bdf7e6",r.lineWidth=1.1;for(let h=0;h<3;h++){let _=((n?0:e*.7)+h/3)%1;r.globalAlpha=.45*(1-_)*kt((18-c)/6),r.beginPath(),r.ellipse(d.x,d.y+3.29*x*d.k,d.k*(1.1+_*.88),d.k*(.18+_*.19),0,0,Math.PI*2),r.stroke()}r.restore()}if(Rn(r,d.x,m,d.k*1.38+8,l&&c>Mn?"#90ffbb":"#ff8647",.25+.14*u),c>2){let h=Zt(t.level,a.s),_=this.project(a.x-Kn,h.y-h.ry*.24,a.s),S=this.project(a.x+Kn,h.y-h.ry*.24,a.s),v=c<=Mn;r.lineWidth=1.7,r.strokeStyle=v?"#ff9469":"#86e7b3",r.globalAlpha=kt(c/5)*.91,r.setLineDash([5,5]),r.beginPath(),r.moveTo(_.x,_.y+9),r.lineTo(_.x,_.y),r.lineTo(S.x,S.y),r.lineTo(S.x,S.y+9),r.stroke()}r.restore()}}draw(t,e,n,r){let{w:s,h:o,ctx:a,r:c,camera:l}=this;a.clearRect(0,0,s,o);let f=!!e?.level.forest;if(this.woods&&(this.woods.canvas.hidden=!f),this.canvas.style.visibility=e&&!f||c?"visible":"hidden",c){c.clear(),this.bat.visible=this.hawk.visible=!1;for(let T of this.moths)T.visible=!1;if(this.serpents)for(let T of this.serpents)T.visible=!1}if(!e)return this.paintTitle(t,r);this.damage=Math.max(0,this.damage-n*2.7);let{p:u,level:d}=e;this.pose(e,r),f||this.tiles(u.s);let p=d.checkpoints[e.checkpoint+1],x=f?0:Mr(d,u.s),g=kt(e.danger/vi);if(f)this.woods.draw(this,e,r?0:t);else if(c){let T=this.material.uniforms;T.bat.value.set(u.x,u.y,-u.s),T.tint.value.fromArray(nx[e.index]),T.time.value=t,T.blackout.value=e.overload?1:0,T.zone.value=x,p?T.glow.value.set(p.x,p.y,-p.s):T.glow.value.set(0,0,1e3),T.calls.value.forEach((P,D)=>{let U=e.waves[D];U?P.set(U.x,U.y,-U.s,(U.strong?1:-1)*Math.max(U.age,1e-4)):P.set(0,0,0,0)}),c.render(this.scene,l)}else this.cpu.render(l,Array.from(this.chunks.values(),T=>T.geo),e,t);let m=Zt(d,u.s+23),h=this.project(m.x,m.y,u.s+23),_=kt((u.s-d.length+27)/27),S=Sr(e,{...m,s:u.s+21});if(Rn(a,h.x,h.y,o*.39,x>.2?"#ffaa4b":"#46c4ff",.048+S*.12+x*.12),_>0&&Rn(a,h.x,h.y,o*(.14+_*.85),"#fff2ce",_*1.47),x>.01){let T=a.createLinearGradient(0,0,0,o*.79);T.addColorStop(0,"rgba(255,207,127,"+x*.36+")"),T.addColorStop(1,"#ffd08000"),a.save(),a.globalCompositeOperation="lighter",a.fillStyle=T;for(let P=0;P<8;P++){let D=s*.71+o*(P*.036+Math.sin(P*27+t*.95)*.049);a.globalAlpha=.12+Math.sin(P*4)**4*.28,a.beginPath(),a.moveTo(D,0),a.lineTo(D+o*.05,0),a.lineTo(D-o*.36,o*.84),a.lineTo(D-o*.49,o*.84),a.fill()}a.restore()}if(p&&p.s-u.s<29){let T=this.project(p.x,p.y,p.s),P=kt(1-(p.s-u.s)/30);Rn(a,T.x,T.y,T.k*2.3,"#72dfeb",P*.49),a.save(),a.globalAlpha=P,a.translate(T.x,T.y),a.rotate(Math.PI/4),a.strokeStyle="#bbfaff",a.lineWidth=1.3;let D=kt(T.k*.38,4,21);a.strokeRect(-D,-D,D*2,D*2),a.fillStyle="#caffff",a.fillRect(-2,-2,4,4),a.restore()}if(f){if(!e.overload)for(let T of e.waves){let P=T.strong?48:20,D=T.age*52;if(!(D>=P||D<1)){a.save(),a.lineWidth=1.8,a.strokeStyle="#89fbff",a.globalAlpha=.68*kt((P-D)/6),a.beginPath();for(let U=-24;U<=24;U++){let N=U*.049,O=T.x+Math.sin(N)*D,G=T.s+Math.cos(N)*D,z=Zt(e.level,G),J=this.project(O,z.y-z.ry+.3,G);U===-24?a.moveTo(J.x,J.y):a.lineTo(J.x,J.y)}a.stroke(),a.restore()}}this.wildlife(e,t,r)}let v=0,E=this.project(u.x,u.y,u.s);for(let[T,P]of d.moths.entries()){let D=P.s-u.s;if(e.taken.has(T)||D>42||D<-1.1)continue;let U=Sr(e,P);if(D>18&&!U)continue;let N=P.x+Math.sin(t*3.3)*.11,O=P.y+Math.sin(t*4.3)*.12,G=this.project(N,O,P.s);if(Rn(a,G.x,G.y,G.k*1.13+15,"#ff9c18",.43),Rn(a,G.x,G.y,G.k*.27+6,"#ffbc37",.67),this.actor("moth",this.moths?.[v++],N,O,P.s,.65,t,Math.sin(t*6)*.25),D>3.5){a.save(),a.fillStyle="#ffdf9b",a.shadowColor="#090304",a.shadowBlur=4,a.textAlign="center",a.font="600 12px system-ui";let z=G.y-Math.max(18,G.k*.46);Math.abs(G.x-E.x)<E.k*1.1+15&&Math.abs(z-E.y)<E.k*.45+11&&(z=E.y-E.k*.45-11),a.fillText(Math.round(D)+" m",G.x,z),a.restore()}}if(!r)for(let[T,P,D,U]of th){let N=u.s+(.5+(D*34-u.s%34+34)%34),O=Zt(d,N),G=this.project(O.x+T*O.rx*.88,O.y+P*O.ry*.9+Math.sin(t+U*12)*.1,N);if(G.x<0||G.x>s||G.y<0||G.y>o)continue;if(f&&U>.81){let J=.47+.36*Math.sin((r?0:t)*2+D*187);Rn(a,G.x,G.y,kt(G.k*.1,4,14),"#98ffb2",J*.75),a.fillStyle="#fff7af",a.globalAlpha=J}else a.globalAlpha=kt((.06+S*.19+x*.26)*U+.02),a.fillStyle=x>.2?"#ffebbb":"#b6e7ff";let z=kt(.017*G.k*U,1,2.9);a.fillRect(G.x,G.y,z,z)}a.globalAlpha=1;let w=u.x,A=u.y+Math.cos(t*3.6)*.053,R=u.s,M=e.fall?.kind==="caught";if(M){let T=kt((e.fall.t-.2)/1.4);A+=T*T*9,w+=T*2,R+=T*4}let y=kt(s/o,.7,1);if(this.r&&this.key.position.set(w+.88,A+.52,1.12-R),!e.fall||M){let T=this.project(w,A,R);Rn(a,T.x,T.y,T.k*1.1,"#409dda",.145),this.actor("bat",this.bat,w,A,R,1.92*y,t,M?2.5:-u.vx*.075,u.vy*.041,e.braking?.42:.93)}if(f&&(!e.fall||M)){let T=d.zones.find(P=>u.s<=P.to+4&&u.s>=P.from-20);if(T||M){let P=1-g*g*(3-2*g),D=u.s+11,U=Zt(d,D),N=Math.sin(t*1.07),O=w+(U.x+N*3.4-w)*P,G=A+.46+(U.y+3.55+.44*Math.sin(t*2)-A-.46)*P,z=M?3.7:4.1,J=T?Math.min(1,(u.s-T.from+20)/6,(T.to+4-u.s)/4):1;this.actor("hawk",this.hawk,O,G,R+11*P,z*kt(J,.12,1),t,P*.45*Math.cos(t*1.07)+.09*N,.19*Math.sin(g*Math.PI))}}this.r&&(c.clearDepth(),c.render(this.critters,l));for(let T of this.dust){T.life-=n,T.x+=T.vx*n,T.y+=T.vy*n,T.s+=T.vs*n;let P=this.project(T.x,T.y,T.s);P.k&&(a.fillStyle=T.color,a.globalAlpha=kt(T.life*2),a.fillRect(P.x,P.y,2.5,2.5))}if(a.globalAlpha=1,this.dust=this.dust.filter(T=>T.life>0),g||this.damage||e.overload){let T=a.createRadialGradient(s*.5,o*.5,o*.19,s*.5,o*.5,Math.hypot(s,o)*.56);T.addColorStop(0,"#e94d3000"),T.addColorStop(1,"rgba(230,55,21,"+kt(g*.51+this.damage*.55+(e.overload?.27:0))+")"),a.fillStyle=T,a.fillRect(0,0,s,o)}}};function ih(i,t){let e=i.getContext("2d"),n=t.level;i.width=1200,i.height=228,e.scale(1200/n.length,1),e.fillStyle="#041017",e.fillRect(0,0,n.length,228);for(let a of t.memory){let c=Math.min(a.r,(t.time-a.time)*52);e.fillStyle="#144256",e.fillRect(a.s-c,16,c*2,196)}for(let a of n.zones)e.fillStyle="#fb873f47",e.fillRect(a.from,16,a.to-a.from,196);e.scale(n.length/1200,1);let r=a=>1200*a/n.length;for(let a of n.spires){if(!t.memory.some(l=>Math.abs(a.s-l.s)<Math.min(l.r,(t.time-l.time)*52)))continue;e.fillStyle="#04151d";let c=a.up?212:16;e.beginPath(),e.moveTo(r(a.s-a.r),c),e.lineTo(r(a.s),c+(a.up?-1:1)*95*a.h/Zt(n,a.s).ry),e.lineTo(r(a.s+a.r),c),e.fill()}for(let[a,c]of n.moths.entries())c.s>t.p.s+18&&!t.memory.some(l=>Math.abs(c.s-l.s)<Math.min(l.r,(t.time-l.time)*52))||(e.fillStyle=t.taken.has(a)?"#706345":"#ffcf6e",e.beginPath(),e.arc(r(c.s),114-(c.y-Zt(n,c.s).y)*13,10,0,Math.PI*2),e.fill());for(let a of n.snakes)a.s>t.p.s+Mn&&!t.memory.some(c=>Math.abs(a.s-c.s)<Math.min(c.r,(t.time-c.time)*52))||(e.fillStyle="#ff846b",e.beginPath(),e.moveTo(r(a.s)-14,202),e.lineTo(r(a.s)+14,202),e.lineTo(r(a.s),169),e.closePath(),e.fill());for(let a of n.checkpoints)e.save(),e.translate(r(a.s),35),e.rotate(Math.PI*.25),e.fillStyle="#9efbfc",e.fillRect(-10,-10,20,20),e.restore();let s=r(t.p.s),o=114-90*(t.p.y-Zt(n,t.p.s).y)/Zt(n,t.p.s).ry;e.fillStyle="#ffffff7a",e.fillRect(s-1.5,0,3,228),e.beginPath(),e.moveTo(s+22,o),e.lineTo(s-13,o+15),e.lineTo(s-13,o-15),e.closePath(),e.fillStyle="white",e.fill()}function rh(i,t){let{p:e,level:n}=t;i.clearRect(0,0,320,304),i.save(),i.translate(160,125);let r=Zt(n,e.s),s=(e.x-r.x)/r.rx,o=(e.y-r.y)/r.ry,a=n.spires.find(p=>p.s>=e.s-1.7),c=a?.s??e.s,l=t.nextSnake,f=l&&(l.s-e.s<=Mn||Sr(t,l)>.03),u=!1;if(i.beginPath(),i.ellipse(0,0,134,108,0,0,Math.PI*2),i.fillStyle="#031119a6",i.fill(),i.lineWidth=2.6,i.strokeStyle="#bee3eb87",i.stroke(),i.save(),i.clip(),i.fillStyle="#9bcbd53b",i.fillRect(0,-105,1.8,210),i.fillRect(-132,0,264,1.8),n.forest){if(i.fillStyle=t.inRed?"#59f3ff48":"#59f3ff21",i.fillRect(-134,26,268,100),i.fillStyle="#74fff8",i.fillRect(-134,26,268,2),f){let p=Zt(n,l.s),x=(l.x-p.x)/p.rx*134,g=Kn*134/p.rx;i.fillStyle="#ff5e44c7",i.fillRect(x-g,26,2*g,92),i.strokeStyle="#ffac85",i.lineWidth=4,i.strokeRect(x-g,26,2*g,92)}}else if(a&&!t.overload)for(let p of n.spires){if(Math.abs(p.s-c)>3)continue;let x=Zt(n,p.s),g=Sr(t,{s:p.s,x:p.x,y:x.y});if(!g)continue;u=!0;let m=(p.x-x.x)/x.rx*134,h=-(p.y-x.y)/x.ry*108,_=p.r/x.rx*134,S=h+(p.up?-1:1)*p.h/x.ry*108;i.globalAlpha=g,i.beginPath(),i.moveTo(m-_*1.15,h+(p.up?1:-1)*23),i.lineTo(m,S),i.lineTo(m+_*1.15,h+(p.up?1:-1)*23),i.closePath(),i.fillStyle="#80d4eaaa",i.fill(),i.strokeStyle="#b3f2ff",i.lineWidth=3,i.stroke()}i.globalAlpha=1;let d=n.moths.find((p,x)=>!t.taken.has(x)&&p.s>=e.s&&p.s-e.s<19);if(d){let p=Zt(n,d.s);i.beginPath(),i.arc((d.x-p.x)/p.rx*134,(p.y-d.y)/p.ry*108,8,0,Math.PI*2),i.fillStyle="#ffcd62",i.fill()}i.restore(),i.save(),i.translate(s*134,-o*108),i.beginPath(),i.moveTo(-15,9),i.lineTo(0,-11),i.lineTo(15,9),i.lineTo(0,3),i.closePath(),i.fillStyle="#fff",i.lineWidth=4,i.strokeStyle="#03141f",i.stroke(),i.fill(),i.restore(),i.textAlign="center",i.fillStyle="#dceff5",i.font="500 33px system-ui",i.fillText(n.forest?f?"ヘビ "+Math.ceil(l.s-e.s)+" m":t.inRed&&!t.low?"低空へ ↓":t.low?"低空":"上空":u?"岩柱 "+Math.max(0,Math.ceil(c-e.s))+" m":"反響なし",0,161),i.restore()}var rx=[[38,45,53,64],[34,41,53,60],[41,48,57,64],[36,43,52,62],[38,45,53,64],[31,38,53,58],[34,41,57,60],[33,40,55,62]],sx=[[76,0,77,81,0,0],[0,0,77,72,0,0],[69,0,0,72,76,0],[74,0,0,0,0,0],[0,0,69,76,0,77],[74,0,0,0,70,0],[69,0,72,77,0,0],[76,0,0,74,0,0]],Pc=i=>440*2**((i-69)/12),Ic=(i,t,e)=>Math.max(t,Math.min(e,Number(i)||0)),Io=class{constructor(){this.enabled=!0,this.scene="title",this.danger=0,this.step=0,this.last=new Map,this.onVisibility=()=>this.sync()}unlock(){if(this.gesture=!0,!(!this.enabled||this.unavailable||typeof document>"u"||document.hidden)&&!(this.ctx?.state==="running"&&this.clock))try{if(this.ctx?.state==="closed"&&this.dispose(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.setup(),document.addEventListener("visibilitychange",this.onVisibility)}this.sync()}catch{this.unavailable=!0,this.dispose()}}setEnabled(t){this.enabled=!!t,this.enabled&&this.gesture?this.unlock():this.sync()}setScene(t){this.scene!==t&&(this.scene=t,this.danger=0,this.ctx&&(this.next=this.ctx.currentTime+(t==="end"?2.75:.55),this.balance()))}setDanger(t){this.danger=Ic(t,0,1)}setup(){let t=this.ctx,e=this.master=t.createGain();e.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=8,n.ratio.value=5,e.connect(n).connect(t.destination),this.fx=t.createGain(),this.music=t.createGain(),this.music.connect(this.fx),this.fx.connect(e);let r=t.createDelay();r.delayTime.value=.227;let s=t.createBiquadFilter();s.frequency.value=1850;let o=t.createGain();o.gain.value=.26,this.fx.connect(r).connect(s).connect(o),o.connect(e),o.connect(r),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let a=this.noise.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;let c=t.createBufferSource();c.buffer=this.noise,c.loop=!0;let l=this.wind=t.createBiquadFilter();l.type="bandpass",l.frequency.value=320;let f=t.createGain();f.gain.value=.058,c.connect(l).connect(f).connect(this.music),c.start(),this.next=t.currentTime+.1,this.balance()}sync(){let t=this.ctx;if(!t||t.state==="closed")return;clearTimeout(this.sleep),clearInterval(this.clock),this.clock=null;let e=this.enabled&&!document.hidden;if(this.master.gain.setTargetAtTime(e?.8:0,t.currentTime,.012),e)t.state!=="running"&&t.resume()?.catch(()=>{}),this.clock=setInterval(()=>this.tick(),90);else{this.last.clear();let n=()=>{t.suspend()?.then(()=>{t===this.ctx&&this.enabled&&!document.hidden&&t.state==="suspended"&&this.sync()}).catch(()=>{})};document.hidden?n():this.sleep=setTimeout(n,4e3)}}balance(){let t={title:.83,play:.54,pause:0,caught:.08,clear:.24,end:.7};this.music.gain.setTargetAtTime(t[this.scene]??0,this.ctx.currentTime,.13)}tick(){let t=this.ctx;if(t.state!=="running"||this.scene==="pause")return;let e=t.currentTime;if(this.next<e&&(this.next=e+.015),this.next>e+.17)return;let n=this.next;this.next+=.375;let r=this.step++%96,s=Math.floor(r/6)%8,o=r%6,a=rx[s],c=this.scene==="play"?this.danger:0,l=(u,d,p,x,g)=>{this.tone(n,Pc(u),p,d*(1-.75*c),g,"sine",x,null,this.music)};o===0&&(l(a[0],.094,3.6,.44,0),l(a[0]+12,.036,2.7,.32,.15),this.wind.frequency.setTargetAtTime(270+170*Math.random(),n,1.3)),(o===1||o===3||o===5)&&l(a[(o+1)/2],.039,2.4,.14,o===3?-.48:.4);let f=sx[s][o];f&&(r<48||this.scene==="title"||o===0)&&(l(f,.043,1.7,.017,.18),l(f+12.04,.009,.64,.008,-.36)),c>.02&&o%(c>.58?2:3)===0&&(this.tone(n,116,.24,.14*c,0,"triangle",.018,54,this.music),this.tone(n+.158,95,.18,.09*c,0,"sine",.015,49,this.music))}voice(t,e,n,r,s,o,a,c){let l=this.ctx,f=l.createGain();if(f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(s,n+a),f.gain.exponentialRampToValueAtTime(1e-4,n+r),e.connect(f),o&&l.createStereoPanner){let u=l.createStereoPanner();u.pan.value=Ic(o,-1,1),f.connect(u).connect(c)}else f.connect(c);t.start(n),t.stop(n+r+.01)}tone(t,e,n,r,s,o="sine",a=.006,c,l=this.fx){let f=this.ctx.createOscillator();f.type=o,f.frequency.setValueAtTime(e,t),c&&f.frequency.exponentialRampToValueAtTime(c,t+n*.8),this.voice(f,f,t,n,r,s,a,l)}rush(t,e,n,r,s,o,a=.015){let c=this.ctx,l=c.createBufferSource(),f=c.createBiquadFilter();l.buffer=this.noise,f.type="bandpass",f.frequency.setValueAtTime(e,t),f.frequency.exponentialRampToValueAtTime(n,t+r),l.connect(f),this.voice(l,f,t,r,s,o,a,this.fx)}play(t,e=0){if(!this.ctx||this.ctx.state==="closed"||!this.enabled||document.hidden)return;let n=this.ctx.currentTime+.006;if(n-this.last.get(t)<(t==="wall"?.23:.055))return;this.last.set(t,n);let r=Ic(e,-1,1)*.78,s=(o,a,c,l)=>o.forEach((f,u)=>{let d=n+u*a;this.tone(d,Pc(f),c,l,r+(u%2?.12:-.12)),this.tone(d,Pc(f+12.06),c*.43,l*.16,r,"sine",.003)});switch(t){case"select":s([76,81],.046,.19,.082);break;case"start":this.rush(n,380,1400,.75,.21,r,.16),s([50,57,65,76],.091,1.15,.115);break;case"echo":this.rush(n,3200,1200,.065,.19,r,.002),this.tone(n,1700,.098,.147,r,"sine",.004,510),this.tone(n,195,.39,.156,r,"sine",.012,93),this.tone(n+.079,1270,.15,.064,r-.62,"sine",.005,690),this.tone(n+.165,1090,.23,.035,r+.62,"sine",.009,625);break;case"strong":this.rush(n,2640,520,.28,.22,r,.007),this.tone(n,1380,.19,.15,r,"sine",.006,365),this.tone(n,183,.76,.19,r,"sine",.023,73),this.tone(n+.088,1860,.16,.104,r,"sine",.005,734),this.tone(n+.18,880,.42,.094,r-.78,"sine",.012,392),this.tone(n+.33,734,.48,.072,r+.78,"sine",.018,294),this.tone(n+.52,587,.44,.047,r-.24,"sine",.017,220);break;case"overload":this.rush(n,1960,130,1.25,.43,r,.042);for(let o=0;o<3;o++){let a=525-o*104;this.tone(n+o*.098,a,.153,.128,r,"triangle",.009,a*.59)}this.tone(n+.21,218,1.04,.169,r,"triangle",.039,57),this.tone(n+.25,226,1.19,.082,r,"sine",.057,55);break;case"hiss":this.rush(n,4300,6900,.42,.45,r,.08),this.rush(n+.35,5700,2300,.43,.32,r,.046);break;case"snake":this.rush(n,5800,360,.23,.64,r,.005),this.tone(n,183,.25,.27,r,"triangle",.003,51);break;case"wall":this.rush(n,890,150,.26,.56,r),this.tone(n,161,.22,.205,r,"triangle",.004,63);break;case"moth":s([77,81,86],.065,.72,.115);break;case"crystal":s([81,77,74,69],.1,1.56,.12);break;case"warn":for(let o of[n,n+.23])this.tone(o,466,.36,.12,r,"triangle",.016,343),this.tone(o,231,.33,.106,r,"sine",.01,170);break;case"hawk":this.rush(n,310,1700,.83,.62,r||-.58,.18),this.rush(n+.19,1250,210,.77,.53,-r||.58,.08),this.tone(n,655,.18,.05,r,"triangle",.064,1260),this.tone(n+.096,1180,.79,.097,r,"triangle",.055,449);break;case"caught":this.rush(n,840,120,1.44,.62,r,.07),s([74,69,58,50],.145,1.3,.127);break;case"clear":s([62,65,69,76,77,81],.126,1.56,.111);break;case"end":s([50,57,65,69,72,77,76,74,81,86],.208,2.1,.127);break;case"shelter":s([69,65,62],.095,1.1,.088);break}}dispose(){clearTimeout(this.sleep),clearInterval(this.clock),typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibility),this.ctx?.close?.()?.catch(()=>{}),this.ctx=null,this.last.clear()}};var Ct=i=>document.querySelector(i),Ms=i=>[...document.querySelectorAll(i)],ah={BookOpen:ko,Trees:Ko,Headphones:Ho,Volume2:$o,VolumeX:jo,Maximize:Go,Minimize:Wo,Settings:Jo,Pause:qo,X:Qo,Radio:Yo,AudioLines:Oo,Play:Xo,ChevronsDown:zo,Diamond:Vo,TriangleAlert:Cs,RotateCcw:Zo,Home:Es},Lc=i=>{let t=Bo(ah[i]);return t.setAttribute("aria-hidden","true"),t};function oh(){Ms("[data-ico]").forEach(i=>i.replaceWith(Lc(i.dataset.ico)))}var In=Ct("#app"),vn=Ct("#modal"),$e=new Io,mi=new Po(Ct("#cave"),Ct("#actors")),Ss=new Set,rt=null,Ve="title",sh=0,Do=0,Dc=0,Uc="",Lo=0,Fc=!1,Pn=null,wr=null,Tr=null,bs=0,ws=0,Ke=!0,Re={sound:!0,scanner:!0,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches},Nc=Ln.findIndex(i=>i.forest),Ue=Ln.map(()=>null);try{let i=JSON.parse(localStorage.getItem("echoveil-2"));if(i?.options)for(let t of Object.keys(Re))typeof i.options[t]=="boolean"&&(Re[t]=i.options[t]);Array.isArray(i?.best)&&(Ue=Ue.map((t,e)=>{let n=i.best[e];return Number.isFinite(n?.time)&&Number.isInteger(n?.moths)?{time:n.time,moths:kt(n.moths,0,5),stars:Number.isInteger(n.stars)?kt(n.stars,0,3):0}:null}))}catch{}function Bc(){try{localStorage.setItem("echoveil-2",JSON.stringify({options:Re,best:Ue}))}catch{}}function Oc(){$e.setEnabled(Re.sound),Ct("#sound").replaceChildren(Lc(Re.sound?"Volume2":"VolumeX")),Ct("#sound").ariaLabel=Re.sound?"音声を切る":"音声を入れる"}function kc(i){In.classList.toggle("touch",i)}var Er=()=>In.classList.contains("touch");kc(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0);oh();Oc();Ct("#fullscreen").hidden=!document.fullscreenEnabled;Ct("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await In.requestFullscreen()}catch{Ct("#fullscreen").hidden=!0}};document.addEventListener("fullscreenchange",()=>{Ct("#fullscreen").replaceChildren(Lc(document.fullscreenElement?"Minimize":"Maximize")),Ct("#fullscreen").ariaLabel=document.fullscreenElement?"全画面を終了":"全画面表示",Vc()});Ct("#sound").onclick=()=>{Re.sound=!Re.sound,Oc(),Bc(),$e.play("select")};Ct("#settings").onclick=()=>dn("options");Ct("#guide").onclick=()=>dn("guide");Ct("#credit").onclick=()=>dn("credits");Ct("#pause").onclick=()=>dn("pause");Ct("#start").onclick=()=>Ue.some(Boolean)?dn("maps"):Hi(0);Ct("#forest").onclick=()=>Hi(Nc);Ct("#back").onclick=Cr;document.addEventListener("pointerdown",i=>{(i.pointerType==="touch"||i.pointerType==="pen")&&kc(!0),$e.unlock()},{passive:!0});document.addEventListener("click",i=>{i.target.closest("button")&&!i.target.closest("#sound,#start,#pulse")&&$e.play("select")});vn.addEventListener("cancel",i=>{i.preventDefault(),Cr()});vn.addEventListener("click",i=>{if(i.target!==vn)return;let t=vn.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Cr()});var lh=i=>String(i+1).padStart(2,"0");function Cr(){Ve==="clear"||Ve==="end"||(Ve==="pause"?ch():rt?dn("pause"):Ar())}function zc(){vn.open&&vn.close(),document.activeElement?.blur()}function Ar(){zc(),Rr(),rt=null,In.classList.add("home"),In.classList.remove("woods"),Ve="title",$e.setScene("title"),Ct("#play").hidden=!0,Ct("#title").hidden=!1,Ct("#tools").hidden=!1,Ct("#settings").hidden=!1,Ct("#pause").hidden=!0,Ct("#start span").textContent=Ue.some(Boolean)?"エリア選択":"洞窟を飛ぶ",Vc()}function ch(){zc(),Rr(),Ve="play",$e.setScene("play"),Do=performance.now(),Ct("#tools").hidden=!1}function Hi(i){Rr(),zc(),Ve="play",Uc="",Lo=0,Fc=!1,Ke=!0,In.classList.remove("home"),$e.setScene("play"),$e.play("start"),rt=new Is(i,ox),In.classList.toggle("woods",rt.level.forest),rt.memory=[{s:0,r:48,time:0}],Ct("#title").hidden=!0,Ct("#play").hidden=!1,Ct("#tools").hidden=!1,Ct("#pause").hidden=!1,Ct("#settings").hidden=!0,Ct("#stage").innerHTML="<b>AREA "+lh(i)+"</b>"+rt.level.name,Ms(".track i,.track b").forEach(t=>t.remove());for(let t of rt.level.zones){let e=document.createElement("b");e.style.left=100*t.from/rt.level.length+"%",e.style.width=100*(t.to-t.from)/rt.level.length+"%",Ct(".track").append(e)}for(let t of rt.level.checkpoints){let e=document.createElement("i");e.style.left=100*t.s/rt.level.length+"%",Ct(".track").append(e)}mi.level(rt.level),mh(),Do=performance.now()}function ax(){let i=rt.index,t=Ue[i],e=i===Ln.length-1;Ue[i]={stars:Math.max(t?.stars||0,rt.awards.filter(Boolean).length),moths:Math.max(t?.moths||0,rt.taken.size),time:Math.min(t?.time||1/0,rt.time)},Bc(),$e.play(e?"end":"clear"),dn(e?"end":"clear")}function dn(i){Rr(),Ve=i,vn.dataset.panel=i;let t=i==="clear"||i==="end";$e.setScene(t?i:rt?"pause":"title"),Ct("#tools").hidden=!0,Ct("#back").hidden=t;let e=(l,f)=>'<div class="eyebrow">'+l+'</div><h2 id="heading">'+f+"</h2>",n=[],r=(l,f,u="outline",d="")=>'<button data-action="'+(n.push(f)-1)+'" class="'+u+'">'+(d?'<i data-ico="'+d+'"></i>':"")+l+"</button>",s=(l,f,u)=>'<div class="row">'+(ah[l]?'<i data-ico="'+l+'"></i>':'<i class="'+l+'Badge"></i>')+"<div><b>"+f+"</b><small>"+u+"</small></div></div>",o=(l,f)=>'<div class="statrow">'+l+"<b>"+f+"</b></div>",a=(l,f,u)=>'<button class="setting" data-key="'+l+'" aria-pressed="'+Re[l]+'"><span><b>'+f+"</b><small>"+u+"</small></span><span>"+(Re[l]?"ON":"OFF")+"</span></button>",c="";if(i==="pause")c='<div class="survey">'+e("PAUSE","一時停止")+"<small>AREA "+lh(rt.index)+"　"+rt.level.name+"　 /　"+Ir(rt.time)+'</small><canvas id="chart" aria-label="超音波で調べた地図"></canvas><div class="legend"><span>➤ 現在地</span><span>● 蛾</span><span>◆ 復帰点</span>'+(rt.level.forest?'<span>▨ 鷹</span><span class="bite">▲ ヘビ</span>':"")+"</div><small>静かな飛行　累計負荷 "+rt.totalNoise+" / "+rt.quietGoal+"</small></div><div>"+r("飛行を再開",ch,"primary")+r("遊び方",()=>dn("guide"),"outline","BookOpen")+r("設定",()=>dn("options"),"outline","Settings")+r("このエリアをやり直す",()=>Hi(rt.index),"outline","RotateCcw")+r("タイトルに戻る",Ar,"subtle","Home")+"</div>";else if(i==="guide")c=e("HOW TO PLAY","遊び方")+s("bat","自動で前進。障害物をよけて出口へ",Er()?"左スティックで上下左右へ。右の減速を押し続けると速度が半分になります。":"矢印キーか WASD で上下左右へ。Shift を押し続けると速度が半分になります。")+s("Radio","超音波は離した瞬間に1発",(Er()?"右の超音波ボタン":"スペースキー")+"を短く押すと20 m（負荷＋24）、0.55秒以上で48 m（＋60）。断面図の白い印が自分です。")+s("TriangleAlert","負荷100で体力を1つ失う","3秒間、超音波も使えません。0.8秒鳴かずにいると負荷が下がり始めます。")+s("hawk","鷹が来たら低空へ","森の空き地で高く飛ぶと1.2秒で発見。負荷40超なら即追跡。2.4秒以内に青い帯まで降りるか、空き地を抜けましょう。")+s("snake","ヘビは左右にかわす","森の低空では赤い範囲が危険。噛まれると体力−1。20 m手前で音が鳴ります。超音波ならさらに遠くから見つけられます。")+s("moth","金色の蛾で体力＋1、負荷−20","5匹すべてに挑戦するか、安全な道を選ぶかは自由です。")+s("Diamond","水晶を通過して復帰点を更新","岩にぶつかると体力−1。体力が尽きるか鷹に捕まると、蛾を保持して最後の復帰点へ戻ります。")+s("AudioLines","星を3つ集める","蛾の全回収、無傷、静かな飛行で各1つ。静かな飛行には、過負荷や復帰をせず、地図にある累計負荷の目標以内でクリアしましょう。")+r(rt?"戻る":"閉じる",Cr,"primary");else if(i==="options")c=e("SETTINGS","設定")+a("sound","サウンド","音楽と効果音を再生")+a("scanner","断面図","岩柱や低空の目安、ヘビの間合いを表示")+a("motion","演出","光の粒や衝突時の揺れを表示")+r("決定",Cr,"primary");else if(i==="maps")c=e("AREA SELECT","エリア選択")+Ln.map((l,f)=>{let u=l.forest||f===0||Ue[f-1],d=Ue[f]?"★".repeat(Ue[f].stars)+"☆".repeat(3-Ue[f].stars)+"　蛾 "+Ue[f].moths+"/5　最速 "+Ir(Ue[f].time):l.subtitle;return u?r("0"+(f+1)+"　"+l.name,()=>Hi(f),Ue[f]?"outline":"primary")+"<small>"+d+"</small>":'<div class="row"><small>0'+(f+1)+"　前のエリアをクリアすると解放</small></div>"}).join("")+r("タイトルに戻る",Ar,"subtle");else if(i==="credits")c=e("CREDITS","クレジット")+'<p>ECHOVEIL　/　エコーヴェイル<br>生き物、洞窟、月夜の森をコードで造形し、音楽と効果音を Web Audio で合成しています。タイトル背景は OpenAI の画像生成を使用しました。</p><p>岩肌　Rock Face 03（CC0）<br>Dario Barresi · Rico Cilliers / Poly Haven</p><p>Three.js　·　simplex-noise　·　Alea<br>Lucide　·　Cinzel</p><a href="licenses.txt" target="_blank" rel="noopener">素材・OSS ライセンス</a>　<a href="https://github.com/Garashia/echoveil" target="_blank" rel="noopener">GitHub</a>'+r("閉じる",Cr,"primary");else if(t){let l=i==="end",f=Ue.reduce((u,d)=>u+(d?.moths||0),0);c="<div>"+e(l&&Ue.every(Boolean)?"ALL CLEAR":"AREA CLEAR",l&&Ue.every(Boolean)?"夜明けの空へ":rt.level.name+"　踏破")+'<div class="award">'+Array.from({length:5},(u,d)=>'<i class="mothBadge '+(d<rt.taken.size?"gold":"empty")+'"></i>').join("")+'</div><div class="medals">'+rt.awards.map((u,d)=>'<span class="'+(u?"win":"")+'">'+(u?"★":"☆")+" "+["全回収","無傷","静かな飛行"][d]+"</span>").join("")+"</div>"+o("累計負荷",rt.totalNoise+" / "+rt.quietGoal)+o("飛行時間",Ir(rt.time))+o("発射 / 過負荷",rt.pingCount+" 回 / "+rt.overloadCount+" 回")+o("復帰した回数",rt.losses+" 回")+(l?o("全エリアの最高記録",f+" / "+Ln.length*5):"")+(l&&f===Ln.length*5?"<small>すべての蛾を見つけました！</small>":"")+'</div><div class="resultActions">'+(l?r("エリア選択",()=>{rt=null,Ar(),dn("maps")},"primary"):r(rt.index+1===Nc?"月影の森へ":"次のエリアへ",()=>Hi(rt.index+1),"primary"))+r("もう一度飛ぶ",()=>Hi(rt.index),"outline","RotateCcw")+r("タイトルに戻る",Ar,"subtle")+"</div>"}Ct("#story").innerHTML=c,i==="pause"&&ih(Ct("#chart"),rt),oh(),Ms("[data-action]").forEach(l=>l.onclick=n[+l.dataset.action]),Ms("[data-key]").forEach(l=>l.onclick=()=>{let f=l.dataset.key;Re[f]=!Re[f],l.setAttribute("aria-pressed",String(Re[f])),l.lastElementChild.textContent=Re[f]?"ON":"OFF",Oc(),Bc()}),vn.open||vn.showModal(),Er()||Ct("#story button")?.focus({preventScroll:!0}),vn.scrollTop=0}function br(i,t=1.8,e=!1){Uc=i,Fc=e,Lo=rt.time+t}function ox(i,t,e){if(i!=="startEcho"){if(i==="clear"){ax();return}if((i==="echo"||i==="respawn")&&(rt.memory.push({s:t.s,time:rt.time,r:e||i==="respawn"?48:20}),rt.memory.length>300&&(rt.memory=Array.from(new Map(rt.memory.map(n=>[Math.round(n.s)+":"+n.r,n])).values()))),$e.play(i==="echo"&&e?"strong":i,i==="hiss"||i==="snake"?kt((t.x-Zt(rt.level,t.s).x-rt.p.x+Zt(rt.level,rt.p.s).x)/6,-1,1):0),i==="snake"&&(mi.damage=1,br("ヘビに噛まれた　体力 −1",1.6,!0)),(i==="overload"||i==="wall")&&(mi.damage=1,br(i==="overload"?"過負荷　体力 −1":rt.level.forest?"岸に衝突　体力 −1":"岩に衝突　体力 −1",1.4,!0)),(i==="caught"||i==="crash")&&(Rr(),br(i==="caught"?"鷹に連れ去られた…":"翼が力尽きた…",2.1,!0)),i==="respawn"&&br(rt.checkpoint<0?"もう一度、闇の中へ":"復帰点から再開"),i==="moth"||i==="crystal"){let n=i==="moth";br(n?"金色の蛾　体力回復・負荷軽減":"復帰点を更新",1.6),Re.motion&&mi.flare(t,n?"#ffdb83":"#7ceaff")}i==="shelter"&&br("鷹を振り切った",1.1)}}var Uo=Ct("#stick"),gi=Ct("#pulse"),ys=Ct("#brake"),fh=()=>Pn===null?0:kt((performance.now()-Pn.time)/550);function Rr(){Ss.clear(),bs=ws=0,wr=Tr=Pn=null,Ct("#stick i").style.transform="",ys.classList.remove("on"),gi.classList.remove("on")}function uh(i){Ve!=="play"||Pn||rt.fall||rt.overload||(Ke=!1,Pn={id:i,time:performance.now()},gi.classList.add("on"))}function hh(i,t=!1){if(Pn?.id!==i)return;let e=fh()>=1;Pn=null,gi.classList.remove("on"),!t&&Ve==="play"&&rt.echo(e)}function dh(i){if(wr!==i.pointerId)return;let t=Uo.getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.hypot(e,n),s=t.width*.33,o=kt((r/s-.08)/.92)/Math.max(1,r);bs=e*o,ws=-n*o,Ct("#stick i").style.transform="translate("+bs*s+"px,"+-ws*s+"px)"}Uo.onpointermove=dh;for(let i of[Uo,gi,ys])i.oncontextmenu=t=>t.preventDefault(),i.onpointerdown=t=>{Ve!=="play"||t.button!==0||rt.fall||(t.preventDefault(),$e.unlock(),i.setPointerCapture(t.pointerId),i===gi&&uh(t.pointerId),i===Uo&&wr===null&&(Ke=!1,wr=t.pointerId,dh(t)),i===ys&&Tr===null&&(Ke=!1,Tr=t.pointerId,ys.classList.add("on")))},i.onlostpointercapture=i.onpointercancel=i.onpointerup=t=>{t.pointerId===wr&&(wr=null,bs=ws=0,Ct("#stick i").style.transform=""),t.pointerId===Tr&&(Tr=null,ys.classList.remove("on")),hh(t.pointerId,t.type!=="pointerup")};var lx=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];window.addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)&&(i.repeat||$e.unlock(),!vn.open)){if(Ve==="title"&&i.code==="Enter"&&!i.target.closest("button")){i.preventDefault(),i.repeat||Ct("#start").click();return}if(Ve==="play"){if(i.code==="Escape"||i.code==="KeyP"){i.preventDefault(),i.repeat||dn("pause");return}if(i.code==="Space"||lx.includes(i.code)){if(i.preventDefault(),i.repeat||rt.fall)return;navigator.maxTouchPoints||kc(!1),i.code==="Space"?uh("key"):(Ke=!1,Ss.add(i.code))}}}});window.addEventListener("keyup",i=>{Ss.delete(i.code),i.code==="Space"&&hh("key")});function ph(){Rr(),Ve==="play"&&dn("pause")}window.addEventListener("blur",ph);document.addEventListener("visibilitychange",()=>{document.hidden&&ph()});function Vc(){rt||(mi.resolution=1),mi.resize(In.clientWidth,In.clientHeight),Dc=-1e3}window.addEventListener("resize",Vc);var cx=Ct("#scanner").getContext("2d"),Vi=(i,t)=>{let e=Ct(i);e.textContent!==String(t)&&(e.textContent=t)};function fx(i){let{level:t,p:e,inRed:n,low:r,danger:s,nextSnake:o}=rt,a=t.zones.find(_=>_.from>e.s&&_.from-e.s<26),c=o?o.s-e.s:1/0,l=c<=Mn,f=l?o.x-Zt(t,o.s).x:0,u=l&&Math.abs(e.x-Zt(t,e.s).x-f)<Kn+.1,d=f>1?"右":f<-1?"左":"中央",p="ヘビ "+Math.ceil(c)+" m　"+d+"の低空",x=f>1?"← 左へ":f<-1?"右へ →":"左右へ",g="",m="",h="";s?(g="鷹が急降下　↓ 低空へ",m="捕獲まで "+(vi-s).toFixed(1)+" 秒"+(l?"　ヘビは"+d:""),h="danger"):n&&!r?(g="鷹の視界　↓ 低空へ",m="発見まで "+rt.detection.toFixed(1)+" 秒"+(l?"　ヘビは"+d:"　負荷40超で即発見")):l?(g=p,m=u?n?"低空のまま "+x:"上昇 または "+x:n?"低空のまま通過":"赤い範囲を避けよう",h=r&&u?"danger":"snake"):Ke?(g="空には鷹、足元にはヘビ",m="鷹には急降下　·　ヘビには左右移動"):n?(g="低空飛行　鷹の死角",m="超音波でヘビを探そう",h="safe"):a&&(g="鷹の縄張りまで "+Math.ceil(a.from-e.s)+" m",m="青い帯まで降りよう"),i.hidden=!g,i.className=h,Vi("#zone div",g),Vi("#zone span",m)}function mh(){let{noise:i,danger:t,inRed:e,hidden:n,level:r,p:s,fall:o}=rt,a=fh(),c=a>=1?60:24,l=i+c,f=l>=100,u=Ct("#meter"),d=Ct("#gauge");Vi("time",Ir(rt.time)),Vi("#count b",rt.taken.size),Ms("#hearts i").forEach((m,h)=>m.classList.toggle("off",h>=rt.hearts)),Ct(".track span").style.width=100*s.s/r.length+"%",Ct(".track em").style.left=100*s.s/r.length+"%",Vi("#meter header span",Math.ceil(i)),Ct("#gauge i").style.width=i+"%",Ct("#gauge b").style.left=i+"%",Ct("#gauge b").style.width=Math.min(c,100-i)+"%",d.classList.toggle("alert",f||e&&!n&&l>40),u.classList.toggle("over",!!rt.overload),u.classList.toggle("warn",!!t||i>75);let p=rt.overload?"発射不能　"+rt.overload.toFixed(1)+" 秒":rt.cooldown?"反響を受信中":f?"次の発射で過負荷　−1 ♥":a>=1?"強音　48 m　＋60":Pn?"短音　20 m　＋24":"短押し ＋24　長押し ＋60";Vi("#meter footer",p),gi.style.setProperty("--arc",a*360+"deg"),gi.classList.toggle("charged",a>=1),gi.classList.toggle("locked",!!rt.overload),Ct("#scanner").hidden=!Re.scanner,Re.scanner&&rh(cx,rt);let x=Ct("#zone");x.hidden=!r.forest||!!o,x.hidden||fx(x);let g=Ke?Er()?"左スティックで飛行開始":"方向キーで飛行開始　·　スペースで超音波":rt.time<Lo?Uc:"";!r.forest&&!Ke&&!g&&rt.time>2.35&&rt.time<5&&!rt.pingCount&&(g=Er()?"超音波を押して離す":"スペースを押して離す"),!r.forest&&!Ke&&!g&&!rt.fall&&rt.time>5&&rt.time<8&&!rt.pingCount&&(g="長押しで48 m　負荷100で体力 −1"),Ke&&r.forest&&(g=Er()?"左スティックで飛行開始":"方向キーで飛行開始"),In.classList.toggle("ready",Ke),Pn&&!t&&(g=f?"離すと過負荷！　回復を待とう":a>=1?"強音　48 m　離して発射":"短音　20 m　長押しで強音"),Ct("#tip").classList.toggle("warning",Pn?f:Fc&&!Ke&&rt.time<Lo),Vi("#tip",g),$e.setDanger(t/vi)}var vs=(i,t)=>+(Ss.has(i)||Ss.has(t));function gh(i){if(requestAnimationFrame(gh),document.hidden)return;let t=kt((i-Do)*.001,0,.1);Do=i,!(Ve!=="play"&&i-Dc<(rt?1e3:32))&&(Dc=i,Ve==="play"&&(Ke||mi.adjust(t),rt.braking=Tr!==null||!!vs("ShiftLeft","ShiftRight"),Ke?(rt.waves[0].age=Math.min(.92,rt.waves[0].age+t),rt.memory[0].time=-rt.waves[0].age):rt.step(t,bs+vs("ArrowRight","KeyD")-vs("ArrowLeft","KeyA"),ws+vs("ArrowUp","KeyW")-vs("ArrowDown","KeyS"),rt.braking),mh()),(!rt||Ve==="play")&&(sh+=t),mi.draw(sh,rt,t,!Re.motion))}Ar();new URLSearchParams(location.search).get("stage")==="forest"&&Hi(Nc);Ct("#loading").hidden=!0;requestAnimationFrame(gh);})();
