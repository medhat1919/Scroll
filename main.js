let stars=document.getElementById("stars");
let moon=document.getElementById("moon");
let mountains3=document.getElementById("mountains3");
let mountains4=document.getElementById("mountains4");
let river=document.getElementById("river5");
let boat=document.getElementById("boat6");
let mountain7=document.getElementById("mountains7");
let nouville=document.querySelector(".h");



window.onscroll=function(){
let value=scrollY
stars.style.left=value+"px";
moon.style.top=value*3+"px";
mountains3.style.top=value *1.5+"px";
mountains4.style.top=value+"px";
river.style.top=value+"px";
boat.style.left=value *1.5+"px";

nouville.style.fontSize=value+"px";
if(scrollY >= 67){
    ;
    nouville.style.fontSize="67"+"px"; nouville.style.position="fixed"} 

    if(scrollY >= 450){
        nouville.style.display="none";
    }else{
        nouville.style.display="block";
    }

if  (scrollY >= 136){
    document.querySelector(".main").style.background="linear-gradient(#376281,#10001f)";}
else{
    document.querySelector(".main").style.background="linear-gradient(#200016,#10001f)";}
}
