(function(){
  var W=2576,H=1438,stage=document.getElementById('stage');
  /* translate in unscaled px: keep stage centred */
  function place(){
    var s=Math.min(innerWidth/W,innerHeight/H);
    stage.style.transform='translate('+(-W*s/2)+'px,'+(-H*s/2)+'px) scale('+s+')';
  }
  addEventListener('resize',place);place();

  function fit(){
    document.querySelectorAll('[data-fit]').forEach(function(el){
      var target=+el.dataset.fit, ls=+el.dataset.ls||0, probe=100;
      el.style.fontSize=probe+'px';el.style.letterSpacing=ls+'em';
      var inner=el.querySelector('.inner')||el;
      var range=document.createRange();range.selectNodeContents(inner);
      var sc=Math.min(innerWidth/W,innerHeight/H);
      var w=range.getBoundingClientRect().width/sc - ls*probe;
      var fs=probe*target/w;
      el.style.fontSize=fs+'px';
      var h=+el.dataset.h||Math.ceil(fs*1.6);
      el.style.height=h+'px';
      el.style.top=(+el.dataset.cy-h/2)+'px';
      if(el.dataset.cx){el.style.left=(+el.dataset.cx-target/2)+'px';}
      else if(el.dataset.left){el.style.left=el.dataset.left+'px';}
      el.style.display='flex';el.style.alignItems='center';
    });
  }

  /* split title into letters */
  var title=document.getElementById('title'),txt=title.textContent;title.textContent='';
  txt.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.textContent=c===' '?'\u00a0':c;title.appendChild(s);});
  var chars=title.querySelectorAll('.ch');

  function q(n){return stage.querySelectorAll('[data-a="'+n+'"]');}
  function build(){
    var tl=gsap.timeline({defaults:{ease:'power2.out'}});
    gsap.set(stage.querySelectorAll('[data-a]'),{opacity:0});
    gsap.set(chars,{yPercent:115});
    gsap.set(q('rule-l'),{scaleX:0});gsap.set(q('rule-r'),{scaleX:0});
    gsap.set(q('vline'),{scaleY:0,opacity:1});gsap.set(q('ul'),{scaleX:0,opacity:1});
    gsap.set(q('logo'),{y:14});gsap.set(q('nav'),{y:10});gsap.set(q('role'),{y:18});
    gsap.set(q('slogan'),{y:14});gsap.set(q('badge'),{y:46});gsap.set(q('btn'),{y:16});gsap.set(q('wa'),{scale:.6,transformOrigin:'50% 50%'});
    gsap.fromTo('#plate',{scale:1.012,transformOrigin:'70% 45%'},{scale:1,duration:4.5,ease:'power1.out'});
    tl.to(q('logo'),{opacity:1,y:0,duration:.7},.15)
      .to(q('vline'),{scaleY:1,duration:.5},.45)
      .to(q('nav'),{opacity:1,y:0,duration:.5,stagger:.1},.55)
      .to(q('ul'),{scaleX:1,duration:.4},.95)
      .to(q('rule-l'),{opacity:1,scaleX:1,duration:.6},.9).to(q('rule-r'),{opacity:1,scaleX:1,duration:.6},.9)
      .to(q('eyebrow'),{opacity:1,duration:.6},1.0)
      .to(chars,{yPercent:0,duration:.75,stagger:.04,ease:'power3.out'},1.15)
      .to(q('role'),{opacity:1,y:0,duration:.6},1.9)
      .to(q('slogan'),{opacity:1,y:0,duration:.55,stagger:.12},2.15)
      .to(q('badge'),{opacity:1,y:0,duration:.5,stagger:.1},2.5)
      .to(q('btn'),{opacity:1,y:0,duration:.6},3.4)
      .to(q('wa'),{opacity:1,scale:1,duration:.5,ease:'back.out(1.8)'},3.6);
    return tl;
  }

  function start(){
    fit();
    if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches){
      document.documentElement.classList.remove('js');return;
    }
    var tl=build();
    addEventListener('keydown',function(e){if(e.key==='r'||e.key==='R'){tl.kill();tl=build();}});
  }
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
  addEventListener('resize',fit);
})();
