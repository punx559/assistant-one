// Haunted old TV for the "Coming soon" screens. Slow fades only, no strobing.
(function(){
  var tvs=[].slice.call(document.querySelectorAll('.tv')),still=matchMedia('(prefers-reduced-motion: reduce)');
  if(!tvs.length)return;
  var W=130,H=156,n=document.createElement('canvas'),x=n.getContext('2d'),im;n.width=W;n.height=H;im=x.createImageData(W,H);
  var S=tvs.map(function(e,i){var c=e.querySelector('canvas');c.width=W;c.height=H;return{e:e,c:c.getContext('2d'),g:e.querySelector('.ghost'),t:e.querySelector('b'),o:i*2.7,on:true}});
  function ease(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
  function up(p,a,b,c,d){return ease((p-a)/(b-a))*(1-ease((p-c)/(d-c)))}
  function snow(){for(var i=0,d=im.data;i<d.length;i+=4){var v=Math.random();v=v*v*235;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}x.putImageData(im,0,0)}
  function draw(t){
    snow();
    S.forEach(function(s){
      if(!s.on)return;
      var p=((t+s.o)%11)/11;                       // one haunting is 11 seconds
      var ghost=up(p,.04,.30,.46,.66), word=up(p,.40,.58,.84,.97);
      var hiss=.13+.20*(up(p,.0,.05,.08,.2)+up(p,.60,.68,.72,.84)), breathe=.92+.08*Math.sin(t*1.7+s.o);
      var tear=(Math.sin(t*.9+s.o*3)>.93)?Math.sin(t*23)*5:0;
      s.g.style.opacity=(ghost*.95*breathe).toFixed(3);
      s.g.style.transform='scale('+(1.02+.10*ghost).toFixed(3)+') translateX('+tear.toFixed(1)+'px)';
      s.t.style.opacity=(word*breathe).toFixed(3);
      s.t.style.letterSpacing=(-.01+.06*word).toFixed(3)+'em';
      s.t.style.filter='blur('+((1-word)*7).toFixed(1)+'px)';
      s.t.style.transform='translate(-50%,-50%) translateX('+(tear*.7).toFixed(1)+'px)';
      var c=s.c;c.clearRect(0,0,W,H);c.globalAlpha=hiss;c.drawImage(n,0,0);
      c.globalAlpha=1;var y=((t*.085+s.o*.3)%1.4-.2)*H,g=c.createLinearGradient(0,y-24,0,y+24);  // slow rolling bar
      g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,y-24,W,48);
    });
  }
  window.tvDraw=draw;
  if(still.matches){document.documentElement.classList.add('tv-still');return}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(l){l.forEach(function(v){S.forEach(function(s){if(s.e===v.target)s.on=v.isIntersecting})})},{rootMargin:'80px'});S.forEach(function(s){io.observe(s.e)})}
  document.documentElement.classList.add('tv-on');
  var last=0;(function loop(m){if(m-last>62&&!document.hidden&&!window.tvHold){last=m;draw(m/1000)}requestAnimationFrame(loop)})(0);
})();
