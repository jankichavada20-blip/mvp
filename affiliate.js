let user = {
  name: "Janki",
  referralId: "MVP12345",
  referrals: [
    {name:"Rahul", email:"rahul@gmail.com", earning:500},
    {name:"Amit", email:"amit@gmail.com", earning:700},
    {name:"Neha", email:"neha@gmail.com", earning:300}
  ]
};

document.getElementById("refId").innerText = user.referralId;

let list = document.getElementById("refList");
let total = 0;

user.referrals.forEach((r,i)=>{
  total += r.earning;
  list.innerHTML += `
    <tr>
      <td>${i+1}</td>
      <td>${r.name}</td>
      <td>${r.email}</td>
      <td>₹${r.earning}</td>
    </tr>`;
});

document.getElementById("today").innerText = "₹200";
document.getElementById("weekly").innerText = "₹600";
document.getElementById("monthly").innerText = "₹" + total;
document.getElementById("alltime").innerText = "₹" + total;