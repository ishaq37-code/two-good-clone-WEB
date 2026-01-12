
const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

function vediocon(){
    const vedioCon= document.querySelector('.vedio-container')
const playBtn= document.querySelector('.play');
 
vedioCon.addEventListener('mouseenter',function(){
  gsap.to(playBtn,{
    scale:1,
    opacity:1
  })
});
vedioCon.addEventListener('mouseleave',function(){
  gsap.to(playBtn,{
    scale:0,
    opacity:0
  })
});
vedioCon.addEventListener('mousemove',function(dets){
  gsap.to(playBtn,{
    top:dets.y-70,
    left:dets.x-80

  })
})
  
}
vediocon()


function loadingAni(){
    gsap.from(".page1 h1",{
   y:100,
   opacity:0,
   delay:0.5,
   duration:0.9,
   stagger:0.3})

     gsap.from(".page1 .vedio-container",{
   scale:0.9,
   opacity:0,
   delay:1.3,
   duration:0.3,
   })
}
loadingAni()