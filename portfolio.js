document.querySelectorAll('[data-carousel]').forEach(region=>{
 const track=region.querySelector('.carousel'),slides=[...track.querySelectorAll('figure')],prev=region.querySelector('[data-previous]'),next=region.querySelector('[data-next]'),status=region.querySelector('[data-position]');
 let current=0;
 function update(){current=slides.reduce((best,slide,i)=>Math.abs(slide.offsetLeft-track.offsetLeft-track.scrollLeft)<Math.abs(slides[best].offsetLeft-track.offsetLeft-track.scrollLeft)?i:best,0);prev.disabled=current===0;next.disabled=current===slides.length-1;status.textContent=`Slide ${current+1} of ${slides.length}`;}
 function move(direction){const target=slides[Math.max(0,Math.min(slides.length-1,current+direction))];track.scrollTo({left:target.offsetLeft-track.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
});
