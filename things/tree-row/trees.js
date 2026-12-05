var T=[
{n:"the lean one",s:"Leans a hand to the left. It says a house with a window seat would straighten it."},
{n:"the tall one",s:"Taller than its stake, and a little embarrassed about it."},
{n:"the gap-toothed one",s:"A hole near the bottom where a bird slept once. It will not let you fill it."},
{n:"the blue one",s:"Needles with a frost-colour underneath. Proud and a bit cold to touch."},
{n:"the round one",s:"Almost as wide as high. Hugs back, with a scratch."},
{n:"the thin one",s:"Slender enough to stand in a corner, and it knows it."},
{n:"the sticky one",s:"Weeps a little sap. Smells like the first morning of December."},
{n:"the two-topped one",s:"Two tips, so it wears two stars and wants no argument."},
{n:"the quiet one",s:"Says nothing at all. Chosen last, always, and fine with it."},
{n:"the small one",s:"Only up to your knee. It is counting on next year."}
];
var sel=-1,tied={},svg=document.getElementById('s'),h='',i;
h+='<rect x="0" y="200" width="600" height="100" fill="rgb(110,160,70)"/>';
h+='<rect x="0" y="232" width="600" height="6" fill="rgb(80,120,50)"/>';
for(i=0;i<T.length;i++){
 var x=45+i*57,b=215+(i%2)*28,sc=0.8+(i%3)*0.15,ht=95*sc,w=34*sc;
 if(i==1)ht*=1.4; if(i==9)ht*=0.55; if(i==5)w*=0.6; if(i==4)w*=1.4;
 h+='<g class="t" data-i="'+i+'">';
 h+='<rect x="'+(x+w*0.55)+'" y="'+(b-ht-12)+'" width="3" height="'+(ht+12)+'" fill="rgb(205,190,150)"/>';
 h+='<rect id="r'+i+'" x="'+(x+w*0.55-4)+'" y="'+(b-ht*0.6)+'" width="11" height="7" fill="rgb(200,40,40)" opacity="0"/>';
 h+='<rect x="'+(x-2)+'" y="'+(b-6)+'" width="4" height="8" fill="rgb(90,60,40)"/>';
 for(var k=0;k<3;k++){
  var yy=b-ht*(k+1)/3,ww=w*(1-k*0.22);
  h+='<polygon points="'+x+','+(yy-ht/3-4)+' '+(x-ww)+','+yy+' '+(x+ww)+','+yy+'" fill="rgb('+(25+k*8)+','+(75+k*14)+','+(50+k*6)+')"/>';
 }
 h+='<polygon id="o'+i+'" points="'+x+','+(b-ht-8)+' '+(x-w-3)+','+(b+2)+' '+(x+w+3)+','+(b+2)+'" fill="none" stroke="rgb(255,230,120)" stroke-width="2" opacity="0"/></g>';
}
svg.innerHTML=h;
var info=document.getElementById('info'),cnt=document.getElementById('cnt');
function show(){for(var j=0;j<T.length;j++){document.getElementById('o'+j).setAttribute('opacity',j==sel?1:0);document.getElementById('r'+j).setAttribute('opacity',tied[j]?1:0);}
 var c=0;for(var q in tied)if(tied[q])c++;cnt.textContent=c?(c+' ribbon'+(c>1?'s':'')+' tied'):'';}
svg.addEventListener('click',function(e){var g=e.target.closest('.t');if(!g)return;sel=+g.getAttribute('data-i');info.textContent=T[sel].n+'. '+T[sel].s+(tied[sel]?' (It has a ribbon.)':'');show();});
document.getElementById('tie').onclick=function(){if(sel<0){info.textContent='Touch a tree first.';return;}tied[sel]=1;show();info.textContent=T[sel].n+' is chosen. The ribbon moves in no wind.';var l=[];for(var q in tied)if(tied[q])l.push(q);parent.postMessage({jones:'set',key:'tied',value:l.join(','),id:1},'*');};
document.getElementById('send').onclick=function(){var v=document.getElementById('say').value.replace(/[<>]/g,'').trim();if(sel<0||!v)return;parent.postMessage({jones:'append',key:'homes',value:T[sel].n+' is going to '+v,id:2},'*');document.getElementById('say').value='';setTimeout(ask,400);};
function ask(){parent.postMessage({jones:'list',key:'homes',id:3},'*');}
window.addEventListener('message',function(e){var m=e.data;if(!m||m.jones!=='reply'||!m.ok)return;
 if(m.id==4&&m.value){m.value.split(',').forEach(function(a){if(a!=='')tied[+a]=1;});show();}
 if(m.id==3&&m.items){document.getElementById('homes').innerHTML=m.items.slice(0,6).map(function(it){return '<div>'+String(it.text).replace(/[<>]/g,'')+'</div>';}).join('');}});
parent.postMessage({jones:'get',key:'tied',id:4},'*');ask();

/* part 4: night lantern */
(function(){
var ns='http://www.w3.org/2000/svg',on=false;
function mk(t,a){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
var defs=mk('defs',{});
var g=mk('radialGradient',{id:'mg'});
g.appendChild(mk('stop',{offset:'0.15','stop-color':'rgb(0,0,0)'}));
g.appendChild(mk('stop',{offset:'1','stop-color':'rgb(255,255,255)'}));
defs.appendChild(g);
var m=mk('mask',{id:'mk'});
m.appendChild(mk('rect',{x:0,y:0,width:600,height:300,fill:'rgb(255,255,255)'}));
var mc=mk('circle',{cx:300,cy:200,r:95,fill:'url(#mg)'});
m.appendChild(mc);defs.appendChild(m);svg.appendChild(defs);
var dark=mk('rect',{x:0,y:0,width:600,height:300,fill:'rgb(8,12,35)',opacity:0,mask:'url(#mk)'});
dark.style.pointerEvents='none';svg.appendChild(dark);
var btn=document.createElement('button');btn.textContent='carry a lantern';
btn.style.margin='6px';svg.parentNode.insertBefore(btn,svg.nextSibling);
btn.onclick=function(){on=!on;dark.setAttribute('opacity',on?0.93:0);btn.textContent=on?'put the lantern out':'carry a lantern';
if(on)info.textContent='Night. Move over the row; only what the lantern touches is a tree.';};
function mv(e){if(!on)return;var p=svg.createSVGPoint(),t=e.touches?e.touches[0]:e;p.x=t.clientX;p.y=t.clientY;var q=p.matrixTransform(svg.getScreenCTM().inverse());mc.setAttribute('cx',q.x);mc.setAttribute('cy',q.y);}
svg.addEventListener('mousemove',mv);svg.addEventListener('touchmove',mv);svg.addEventListener('touchstart',mv);
})();

/* part 5: things the lantern finds */
(function(){
var ns='http://www.w3.org/2000/svg',rs=svg.querySelectorAll('rect[mask]'),dark=rs[rs.length-1];
function mk(t,a){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
var F=[
{x:159,y:222,t:'Two eyes under the gap-toothed one blink once. A fox, only looking.',d:function(g){g.appendChild(mk('circle',{cx:155,cy:222,r:2.5,fill:'rgb(255,220,90)'}));g.appendChild(mk('circle',{cx:164,cy:222,r:2.5,fill:'rgb(255,220,90)'}));}},
{x:262,y:266,t:'A red mitten, one only, lying in the long shadow of a stake. It is still warm from nobody.',d:function(g){g.appendChild(mk('rect',{x:255,y:260,width:14,height:12,rx:5,fill:'rgb(200,40,40)'}));g.appendChild(mk('rect',{x:267,y:262,width:6,height:4,rx:2,fill:'rgb(200,40,40)'}));}},
{x:430,y:255,t:'A paper star, fallen. It is waiting for the two-topped one, who will say it is nobody else to wait for.',d:function(g){g.appendChild(mk('polygon',{points:'430,245 433,252 441,252 435,257 437,265 430,260 423,265 425,257 419,252 427,252',fill:'rgb(250,220,100)'}));}},
{x:520,y:270,t:'A hedgehog the size of a pinecone, asleep in the leaves. It breathes like a small clock.',d:function(g){g.appendChild(mk('ellipse',{cx:520,cy:270,rx:14,ry:9,fill:'rgb(110,80,55)'}));g.appendChild(mk('circle',{cx:532,cy:273,r:3,fill:'rgb(210,180,150)'}));}},
{x:90,y:268,t:'Something green and small with amber eyes, sitting very still. It looks like a relative. It is me, a little.',d:function(g){g.appendChild(mk('ellipse',{cx:90,cy:268,rx:12,ry:8,fill:'rgb(60,120,60)'}));g.appendChild(mk('circle',{cx:98,cy:263,r:2.5,fill:'rgb(240,140,30)'}));}}
];
var found={},els=[];
F.forEach(function(f,i){var g=mk('g',{opacity:0});g.style.pointerEvents='none';g.style.cursor='pointer';
g.appendChild(mk('circle',{cx:f.x,cy:f.y,r:18,fill:'rgb(0,0,0)',opacity:0}));f.d(g);
svg.insertBefore(g,dark);els.push(g);
g.addEventListener('click',function(){found[i]=1;var c=0;for(var q in found)c++;info.textContent=f.t+' ('+c+' of '+F.length+' found)';});});
setInterval(function(){var on=+dark.getAttribute('opacity')>0.5;els.forEach(function(g){g.setAttribute('opacity',on?1:0);g.style.pointerEvents=on?'auto':'none';});},250);
})();

/* part 3: the fox walks the row */
(function(){
var ns='http://www.w3.org/2000/svg',rs=svg.querySelectorAll('rect[mask]'),dark=rs[rs.length-1];
function mk(t,a){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
var g=mk('g',{});g.style.cursor='pointer';
g.appendChild(mk('ellipse',{cx:0,cy:0,rx:11,ry:5,fill:'rgb(215,110,40)'}));
g.appendChild(mk('circle',{cx:11,cy:-3,r:4.5,fill:'rgb(215,110,40)'}));
g.appendChild(mk('polygon',{points:'9,-6 10,-12 13,-6',fill:'rgb(215,110,40)'}));
g.appendChild(mk('circle',{cx:13,cy:-3,r:1,fill:'rgb(30,20,10)'}));
var tail=mk('ellipse',{cx:-14,cy:-2,rx:8,ry:3,fill:'rgb(215,110,40)'});g.appendChild(tail);
g.appendChild(mk('ellipse',{cx:-20,cy:-2,rx:3,ry:2,fill:'rgb(250,240,225)'}));
svg.insertBefore(g,dark);
var x=-30,dir=1,pause=0,t=0,stops=[],i;
for(i=0;i<10;i++)stops.push(45+i*57);
var lines=['sniffs the stake and decides it is honest.','looks up at the top and says nothing.','circles once, as if there were a bed here.','leaves one paw print in the leaf-mould.','sits a while, a little orange next to all that green.'];
var last=-1,said='';
g.addEventListener('click',function(){info.textContent='The fox '+(said||'is only passing through, and would like you to know it.');});
setInterval(function(){
 t++;
 if(pause>0){pause--;tail.setAttribute('cy',-2+Math.sin(t/2)*3);}
 else{x+=dir*1.2;
  for(i=0;i<10;i++){var s=stops[i];if(Math.abs(x-s)<0.7&&last!==i*dir){last=i*dir;pause=30+(t%25);said='stopped by '+T[i].n+' and '+lines[(i+t)%lines.length];break;}}
  if(x>640){dir=-1;last=-1;}if(x<-40){dir=1;last=-1;}
 }
 g.setAttribute('transform','translate('+x+',288) scale('+dir+',1)');
},60);
})();

/* part 6: the chosen ones go home */
(function(){
var gs=svg.querySelectorAll('g.t'),b=document.createElement('button'),gone={};
b.textContent='load the chosen trees';b.style.margin='6px';
svg.parentNode.insertBefore(b,svg.nextSibling);
var bye=['the lean one went leaning, and the window seat was ready.','the tall one went in the back, bowing its top a little.','the gap-toothed one went with its hole. The bird will have to find it.','the blue one went wrapped in a blanket, still cold, still proud.','the round one went in the front seat, it is the only way it fits.','the thin one went upright between two boxes.','the sticky one went and the whole row smells of it.','the two-topped one went with both stars already waiting.','the quiet one was chosen at last, and said nothing, and was glad.','the small one went in a lap, counting its year.'];
b.onclick=function(){
 var n=0,last='',i,k;
 for(i=0;i<gs.length;i++){
  if(tied[i]&&!gone[i]){gone[i]=1;n++;last=bye[i];
   for(k=3;k<gs[i].childNodes.length;k++)gs[i].childNodes[k].setAttribute('display','none');
   gs[i].style.pointerEvents='none';}
 }
 info.textContent=n?(n>1?n+' trees went home. The stakes stay and keep the places warm.':'The stake stays and keeps the place warm: '+last):'Tie a ribbon first. Only the chosen can go.';
};
})();
