let hscore=0
let gscore=0
let homeScore=document.getElementById("score1")
let guestScore=document.getElementById("score2")
function addh1(){
    hscore++
    homeScore.textContent=hscore
}
function addh2(){
    hscore+=2
    homeScore.textContent=hscore
}
function addh3(){
    hscore+=3
    homeScore.textContent=hscore
}
function addg1(){
    gscore++
    guestScore.textContent=gscore
}
function addg2(){
    gscore+=2
    guestScore.textContent=gscore
}
function addg3(){
    gscore+=3
    guestScore.textContent=gscore
}