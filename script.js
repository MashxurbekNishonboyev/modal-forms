const modal=document.querySelectorAll(".first-modal");
const hidden=document.querySelector(".main");
const newcloseroman=document.querySelector(".new-run")
const newopenroman=document.querySelectorAll(".first-modal")
for (let i of newopenroman){
    i.addEventListener("click",function(){
        hidden.classList.remove("hidden")
    })
}
newcloseroman.addEventListener("click",function() {
    hidden.classList.appendChild("hidden")
})