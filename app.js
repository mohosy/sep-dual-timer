const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<button id="start">Start</button><button id="stop">Stop</button><button id="reset">Reset</button>';
let a=0,b=0,id=null;
function paint(){out.textContent=`Build Timer: ${a}s\nBreak Timer: ${b}s`;}
ui.onclick=e=>{if(e.target.id==='start'&&!id){id=setInterval(()=>{a++;if(a%5===0)b++;paint();},1000);}if(e.target.id==='stop'){clearInterval(id);id=null;}if(e.target.id==='reset'){clearInterval(id);id=null;a=0;b=0;paint();}};paint();
