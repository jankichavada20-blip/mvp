function toggleMenu(){
 let m=document.getElementById("sideMenu");
 m.style.left = m.style.left==="0px" ? "-260px" : "0px";
}

document.querySelectorAll(".approve").forEach(btn=>{
 btn.onclick=()=>alert("Approved Successfully");
});

document.querySelectorAll(".reject").forEach(btn=>{
 btn.onclick=()=>alert("Rejected");
});