let curs = document.querySelector('#cursor');
let blr = document.querySelector('#cursor-blur');

let mouseX = 0, mouseY = 0;   // mouse ka actual position
let cursX = 0, cursY = 0;     // cursor ka smooth position
let blrX = 0, blrY = 0;       // blur ka smooth position

document.addEventListener('mousemove', function(e){
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate(){
    // cursor smooth follow karega
    cursX += (mouseX - cursX) * 0.2;
    cursY += (mouseY - cursY) * 0.2;
    curs.style.left = cursX + 'px';
    curs.style.top = cursY + 'px';


    // blur thoda dheere follow kare (slow lag + delay effect)
    blrX += ((mouseX - 150) - blrX) * 0.03;  // speed aur kam
    blrY += ((mouseY - 150) - blrY) * 0.03;
    blr.style.left = blrX + 'px';
    blr.style.top = blrY + 'px';

    requestAnimationFrame(animate);
}

animate();


// - GSAP : -


gsap.to('#nav',{
    backgroundColor:"#000",
    height:"120px",
    duration:0.5,
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }
})  

gsap.to("#main",{
    backgroundColor: "#000",
    scrollTrigger:{
    trigger:"#main",
    scroller:"body",
    markers:true,
    start:"top -25%",
    end:'top -70%',
    scrub:2
    }
    })




let menu = document.querySelector('#page-3')
let imenu = document.querySelector('#img-mn')

let arr = [{
    imagee: "images/menue-1.avif"
},
{
    imagee: "images/menue-2.avif"
},
{
    imagee: "images/menue-3.avif"
}

]

let count = 0
let get = null
menu.addEventListener('mouseenter',function(){
     get = setInterval(function(){
        
            if(count == 0){
                imenu.src = arr[count].imagee
                count = 1
            }
            else if(count == 1){
                imenu.src = arr[count].imagee
                count = 2
            }else if(count == 2){
                imenu.src = arr[count].imagee
                count = 0
            }
        
        
    }, 2000);
})

menu.addEventListener('mouseleave',function(){
    clearInterval(get)
})








