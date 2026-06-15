for(let i=0;i<50;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*8)+"s";

document.body.appendChild(heart);

}

function moveButton(){

let btn = document.getElementById("noBtn");

btn.style.position = "absolute";

btn.style.left = Math.random()*80 + "vw";

btn.style.top = Math.random()*80 + "vh";

}