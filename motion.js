const $=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function plan(i){
 many('.plans button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 many('#price .three b').forEach((b,j)=>b.textContent='$'+([2300,3500,5250][i]*[.4,.3,.3][j]).toLocaleString('en-US'))
 saving.textContent=i===2?'Save $550 compared with commissioning the stores separately.':'Payment schedule for '+['Sidbre','Christianemyrel'][i]+'.'
}
plan(2)
const story=$('.read'),bar=$('#top'),hero=$('#sid'),second=$('#beauty')
story.innerHTML=story.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ')
function scrollFrame(){
 const y=scrollY,h=innerHeight,r=story.getBoundingClientRect(),s=second.getBoundingClientRect()
 bar.style.setProperty('--offset',Math.max(0,32-y)+'px')
 bar.classList.toggle('light',y>hero.offsetHeight-88)
 bar.classList.toggle('hide',s.top<65&&s.bottom>0)
 if(!motion)return
 hero.style.setProperty('--zoom',1+Math.min(.09,y/h*.09))
 if(r.top<h&&r.bottom>0)many('.read span').forEach((w,i,a)=>w.style.opacity=Math.max(.16,Math.min(1,((.93-r.top/h)*2.1-i/a.length)*9)))
}
addEventListener('scroll',scrollFrame,{passive:true});addEventListener('resize',scrollFrame);scrollFrame()
if(motion){
let ob=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:v})=>{
 if(!v)return
 ob.unobserve(t)
 const card=t.matches('.step,.glass'),pink=t.matches('.pink b,.photo'),rot=getComputedStyle(t).transform
 t.animate([{opacity:.05,transform:'translate('+ (card?(t.matches(':nth-child(even)')?'-48px':'48px'):'0')+',38px) '+(pink?'rotate(-9deg) scale(.88)':''),filter:'blur(14px)'},{opacity:1,transform:rot,filter:'blur(0px)'}],{duration:pink?760:1000,delay:pink?Array.from(t.parentNode.children).indexOf(t)*95:0,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
}),{threshold:.08})
many('.glass,.step,.three article,.pink b,.photo,.products article,.needs button,.mosaic>*,.faq details,.story img').forEach(t=>ob.observe(t))
many('h2').forEach(t=>{t.innerHTML=t.innerHTML.split(/(<br>| )/).map(w=>w===' '||w==='<br>'?w:'<span style="display:inline-block">'+w+'</span>').join('');let watch=new IntersectionObserver(([e])=>{if(e.isIntersecting){watch.disconnect();t.querySelectorAll('span').forEach((v,i)=>v.animate([{filter:'blur(16px)',opacity:0,transform:'translateY(22px)'},{filter:'blur(0px)',opacity:1,transform:'none'}],{duration:820,delay:90*i,easing:'ease-out',fill:'backwards'}))}});watch.observe(t)})
}
function menuOpen(){
 openBox('RTEM Design')
 for(const [id,name] of Object.entries({builder:'Shade designer',beauty:'Christianemyrel',scope:'Project scope',agreement:'Contract',price:'Pricing',contact:'Contact'}))line(name,'↗',()=>{drawer.close();location.hash=id})
}
