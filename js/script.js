// CURSOR GLOW
const glow=document.querySelector(".cursor-glow");
document.addEventListener("mousemove",e=>{
  glow.style.left=e.clientX+"px";
  glow.style.top=e.clientY+"px";
});

// FILTER
const buttons=document.querySelectorAll(".filter-buttons button");
const items=document.querySelectorAll(".item");

buttons.forEach(btn=>{
  btn.onclick=()=>{
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");

    let filter=btn.dataset.filter;

    items.forEach(item=>{
      if(filter==="all"||item.classList.contains(filter))
        item.style.display="flex";
      else
        item.style.display="none";
    });
  }
});

// TYPING HERO TEXT
const text="Welcome to Royal Spice";
let i=0;
function type(){
 if(i<text.length){
  document.getElementById("typing").innerHTML+=text[i];
  i++;
  setTimeout(type,60);
 }
}
type();

// THEME TOGGLE
const toggleBtn = document.getElementById("themeToggle");

// load saved theme
if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark-theme");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if(document.body.classList.contains("dark-theme")){
    localStorage.setItem("theme","dark");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme","light");
    toggleBtn.textContent = "🌙";
  }
});



