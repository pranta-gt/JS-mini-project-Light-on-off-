let lightOn = document.querySelector('.btn-on');
let lightOff = document.querySelector('.btn-off');
let light = document.querySelector('.light');

function onLight (){
    light.src = "./assets/IMG/pic_bulbon.png"
}

function offLight (){
    light.src = "./assets/IMG/pic_bulboff.png"
}
lightOn.addEventListener("click", onLight)
lightOff.addEventListener("click", offLight )
