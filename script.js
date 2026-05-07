

let btn = document.querySelector('.btn')
btn.addEventListener('.click', function(){
alert('ура')
})
let burger=document.querySelector('.burger');
burger.addEventListener('.click', run);
let ul=document.querySelector('.menu');

function run(){
    burger.classList.toggle('active')
}

