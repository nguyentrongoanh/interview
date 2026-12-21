'use strict';
const glyphs={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 roadmap:'M4 17a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM20 1a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM7 20h9a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h9',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4M17 3v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 terminal:'M4 6l6 6-6 6M12 18h8',
 book:'M12 6C9 4 6 4 2 4v15c4-1 7 0 10 1 3-1 6-2 10-1V4c-4 0-7 0-10 2Zm0 0v14',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5L22 2M16 8V4l4-3v3h3l-3 4Z',
 folder:'M3 5h7l2 3h9v11H3zM3 10h18',
 chart:'M4 20V12M10 20V5m6 15V9m5 11V3',
 badge:'M9 5H5v16h14V5h-4M9 3h6v4H9ZM8 14l3 3 5-6',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 save:'M5 3h12l4 4v13H3V3Zm2 0v6h9V3M7 20v-7h10v7',
 data:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0Zm0 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',close:'M6 6l12 12M18 6 6 18',
 clock:'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18Zm0 4v5l3 2',
 play:'M6 4v16l13-8z',check:'m4 12 5 5L20 6',menu:'M3 6h18M3 12h18M3 18h18',
 spark:'M10 3c0 7 2 9 8 9-6 0-8 2-8 9 0-7-2-9-8-9 6 0 8-2 8-9ZM19 2v5m-2.5-2.5h5',
 flag:'M5 22V4c6-4 9 4 15 0v10c-6 4-9-4-15 0',
 window:'M3 4h18v16H3ZM3 9h18M7 6.5h.1m3 0h.1',
 nodes:'M12 3a3 3 0 1 0 .01 0M5 16a3 3 0 1 0 .01 0M19 16a3 3 0 1 0 .01 0M12 9v3m-7 4v-4h14v4',
 bug:'M7 7h10v8a5 5 0 0 1-10 0zM9 7V5a3 3 0 1 1 6 0v2M3 12h4m10 0h4M3 6l4 3m10 0 4-3M3 19l4-3m10 0 4 3m-9-9v10',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 1 0 14 0M12 17v4m-4 0h8',
 chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 sliders:'M4 6h9m5 0h2M4 18h3m5 0h8M4 12h2m5 0h9M13 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM6 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM7 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Z',
 light:'M9 21h6M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
 repeat:'M4 4v6h6M4 10a8 8 0 1 1 1 7', 
 cross:'M5 12h14M12 5v14', copy:'M9 9h12v12H9ZM5 15H3V3h12v2'
};
function icon(k,s=20){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" stroke="currentColor" fill="'+(k==='play'?'currentColor':'none')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(glyphs[k]||glyphs.code)+'"/></svg>'}
function silicon(){
 let tile=(x,y,o)=>'<g transform="matrix(.94 .46 -.94 .46 '+x+' '+y+')">'+o+'</g>';
 let str=(d,c,w=1,a=1)=>'<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'"/>';
 const box=(n,r,c,line='none',w=1)=>'<rect x="-'+n+'" y="-'+n+'" width="'+(n*2)+'" height="'+(n*2)+'" rx="'+r+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+w+'"/>';
 let repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const sides=f=>repeat(4,j=>'<g transform="rotate('+90*j+')">'+f(j)+'</g>');
 let grid=repeat(49,i=>str('M-510 '+(i*20-480)+'h1020M'+(i*20-480)+' -510v1020','#58904a',.8,.22));
 let traces=sides(j=>repeat(22,i=>{
 let a=i*8-84,r=116+(i*41+j*53)%98,b=20+((i*17+j*13)%5)*11,t=i%2?1:-1;
 let c=(i+j*2)%5===0?'#c4ff61':i%3?'#78bc43':'#96dc58';
 return str('M'+a+' -90V-'+r+'l'+t*b+' -'+b+'v-160',c,i%4===0?1.6:.85,i%5===0?.9:.5)+'<circle cx="'+a+'" cy="-'+r+'" r="'+(i%4===0?2.3:1.5)+'" fill="'+c+'"/>';
 }));
 let pins=sides(()=>repeat(30,i=>'<rect x="'+(i*5.9-87)+'" y="-114" width="3.2" height="20" rx="1" fill="#a3bbaa" stroke="#3b5141" stroke-width=".7"/>'));
 let detail=sides(()=>repeat(14,i=>'<rect x="'+(i*12-83)+'" y="-92" width="8" height="5" rx=".4" fill="'+(i%3?'#768d78':'#abdd80')+'" stroke="#c9e3bb" stroke-width=".45"/>'));
 let cells=repeat(16,i=>'<g transform="translate('+((i%4)*25-37.5)+' '+(Math.floor(i/4)*25-37.5)+')">'+box(11.5,1,i%3?'#395b28':'#496f32','#dfff9b',.9)+repeat(7,k=>str('M-9 '+(k*3-9)+'h18',(k+i)%5?'#a2df47':'#e7ffb7',1.8,.86))+str('M0 -10v20','#466d2a',2)+'</g>');
 let layers=(n,y,h,c,l)=>tile(327,y+h,box(n,7,'#0c150f',l,1.2))+repeat(h-1,i=>tile(327,y+h-1-i,box(n,7,i==h-3?l:'#182019')))+tile(327,y,box(n,7,c,l,1.6));
 return `<svg class="chipart" viewBox="0 0 585 300" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><defs>
 <linearGradient id="sil" x2=".9" y2="1"><stop stop-color="#516552"/><stop offset=".4" stop-color="#253326"/><stop offset="1" stop-color="#141f1a"/></linearGradient>
 <radialGradient id="shine"><stop stop-color="#b3ff4a" stop-opacity=".32"/><stop offset="1" stop-color="#87ce40" stop-opacity="0"/></radialGradient>
 <linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".35" stop-color="white"/></linearGradient><mask id="edge"><rect width="585" height="300" fill="url(#fade)"/></mask></defs>
 <g mask="url(#edge)"><ellipse cx="330" cy="160" rx="255" ry="175" fill="url(#shine)"/>${tile(327,170,grid+traces+box(122,10,'none','#a2ea5b',1.3)+pins)}
 ${layers(106,151,18,'url(#sil)','#719561')}${tile(327,150,box(102,5,'none','#869e77')+detail+box(82,3,'#152017','#a6d68c'))}
 ${layers(78,125,14,'url(#sil)','#a6f357')}${tile(327,124,box(72,5,'none','#aace98')+box(66,4,'#0e180e','#617e4b')+sides(()=>repeat(22,i=>str('M'+(i*6-63)+' -78v10','#89a87b',1.9))))}
 ${layers(60,102,13,'#54702a','#d1ff75')}${tile(327,101,box(56,4,'#253921','#dcff9d',2)+cells)}
 <ellipse cx="327" cy="102" rx="140" ry="72" fill="url(#shine)"/>
 </g></svg>`
}
