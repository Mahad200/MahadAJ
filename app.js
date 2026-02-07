document.addEventListener("DOMContentLoaded", () => {

const app = document.getElementById("app");

 //GLOBAL STYLE/
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background =
  "linear-gradient(135deg,#667eea,#764ba2)";
document.body.style.paddingBottom = "60px";

// HEADER/
const header = document.createElement("header");
header.style.background = "#2c3e50";
header.style.color = "white";
header.style.padding = "15px";
header.style.textAlign = "center";
header.style.position = "relative";

//TITLE/
const title = document.createElement("h2");
title.textContent = "💰 Personal Budget";
title.style.margin = "0 0 10px 0";

// NAV/
const nav = document.createElement("nav");
nav.style.display = "flex";
nav.style.justifyContent = "center";
nav.style.gap = "15px";

// BURGER /
const burger = document.createElement("div");
burger.textContent = "☰";
burger.style.fontSize = "24px";
burger.style.cursor = "pointer";
burger.style.position = "absolute";
burger.style.left = "15px";
burger.style.top = "18px";

 //MENU BUTTONS/
const sections = {};
const buttons = {};

["home","services","about","contact"].forEach(name => {

  const btn = document.createElement("button");

  btn.textContent =
    name === "contact" ? "Contact Us" :
    name.charAt(0).toUpperCase()+name.slice(1);

  btn.style.background = "transparent";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.padding = "6px 12px";
  btn.style.borderRadius = "5px";

  btn.onclick = () => {
    showSection(name);
    setActive(btn);

    if(window.innerWidth < 700)
      nav.style.display = "none";
  };

  buttons[name] = btn;
  nav.appendChild(btn);
});

function setActive(active){
  Object.values(buttons)
    .forEach(b=>b.style.background="transparent");
  active.style.background="#1abc9c";
}

burger.onclick = () => {
  nav.style.display =
    nav.style.display === "flex" ? "none" : "flex";
};

header.append(title,burger,nav);

// MAIN CARD/
const main = document.createElement("main");
main.style.maxWidth = "420px";
main.style.margin = "20px auto";
main.style.background = "white";
main.style.padding = "15px";
main.style.borderRadius = "10px";
main.style.boxShadow = "0 8px 18px rgba(0,0,0,0.2)";

 //FOOTER/
const footer = document.createElement("footer");
footer.textContent = "Just Family";
footer.style.background = "#000";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "8px";
footer.style.position = "fixed";
footer.style.bottom = "0";
footer.style.width = "100%";

// DATA/
let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

 //HOME SECTION/
function createHome(){

  const div=document.createElement("div");

  const input=(p,t="text")=>{
    const i=document.createElement("input");
    i.placeholder=p;
    i.type=t;
    i.style.width="100%";
    i.style.padding="7px";
    i.style.margin="6px 0";
    return i;
  };

  const budgetInput=input("Budget limit","number");
  const descInput=input("Expense name");
  const amountInput=input("Amount","number");

  const msg=document.createElement("p");
  msg.style.color="red";

  const addBtn=document.createElement("button");
  addBtn.textContent="Add Expense";
  addBtn.style.width = "100%";
  addBtn.style.padding = "7px";
  addBtn.style.background="#27ae60";
  addBtn.style.color="white";
  addBtn.style.border="none";

  const list=document.createElement("ul");
  const totalBox=document.createElement("h4");
  const canvas=document.createElement("canvas");

  addBtn.onclick=()=>{

    const limit=Number(budgetInput.value);
    const desc=descInput.value.trim();
    const amount=Number(amountInput.value);

    if(!desc||amount<=0) return;

    if(limit && amount>limit){
      msg.textContent="Waan ka xumahay, xadiga lacagta waad dhaaftay ❌";
      return;
    }

    msg.textContent="";

    expenses.push({desc,amount});
    localStorage.setItem("expenses",JSON.stringify(expenses));
    descInput.value="";
    amountInput.value="";
    render();
  };

  function render(){

    list.innerHTML="";
    let total=0;

    expenses.forEach((e,i)=>{
      total+=e.amount;

      const li=document.createElement("li");
      li.textContent=`${e.desc} - $${e.amount}`;

      const del=document.createElement("button");
      del.textContent=" ❌";

      del.onclick=()=>{
        expenses.splice(i,1);
        localStorage.setItem("expenses",JSON.stringify(expenses));
        render();
      };

      li.appendChild(del);
      list.appendChild(li);
    });

    totalBox.textContent="Total: $"+total;

    if(chart) chart.destroy();

    chart=new Chart(canvas,{
      type:"pie",
      data:{
        labels:expenses.map(e=>e.desc),
        datasets:[{data:expenses.map(e=>e.amount)}]
      }
    });
  }

  div.append(budgetInput,descInput,amountInput,msg,addBtn,totalBox,list,canvas);

  render();
  return div;
}

// SERVICES/
sections.services=document.createElement("div");
sections.services.innerHTML=`
<h3>Services</h3>
<p>Expense Tracking</p>
<p>Budget Alerts</p>
<p>Charts & Reports</p>
`;

// ABOUT/
sections.about=document.createElement("div");
sections.about.innerHTML=`
<h3>About</h3>
<p><b>Name:</b> Mahad Ali Jodah</p>
<p><b>University name:</b> Just</p>
<p><b>Email:</b> mahadda68@gmail.com</p>
<p><b>Phone:</b> 0619617605</p>
`;

 //CONTACT US/
function createContact(){

  const div=document.createElement("div");

  const title=document.createElement("h3");
  title.textContent="Contact Us";

  const email=document.createElement("input");
  email.placeholder="Your email";
  email.style.width="100%";
  email.style.margin="6px 0";

  const message=document.createElement("textarea");
  message.placeholder="Write message...";
  message.style.width="100%";
  message.style.margin="6px 0";

  const btn=document.createElement("button");
  btn.textContent="Send";
  btn.style.width="100%";

  const result=document.createElement("p");
  const host=document.createElement("small");

  btn.onclick=()=>{

    const val=email.value.trim();

    const gmailRegex =
      /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if(!gmailRegex.test(val)){
      result.textContent="Email saxan geli ❌";
      result.style.color="red";
      host.textContent="";
      return;
    }

    const h=val.split("@")[1];
    host.textContent="Host: "+h;

    result.textContent="You're welcome ✅";
    result.style.color="green";

    setTimeout(()=>{
      showSection("home");
      setActive(buttons.home);
    },1000);
  };

  div.append(title,email,message,btn,result,host);

  return div;
}

// INIT/
sections.home=createHome();
sections.contact=createContact();

function showSection(name){
  main.innerHTML="";
  main.appendChild(sections[name]);
}

showSection("home");
setActive(buttons.home);

// RESPONSIVE/
function responsive(){
  if(window.innerWidth<700){
    nav.style.display="none";
    nav.style.flexDirection="column";
  }else{
    nav.style.display="flex";
    nav.style.flexDirection="row";
  }
}
window.onresize=responsive;
responsive();

app.append(header,main,footer);

});