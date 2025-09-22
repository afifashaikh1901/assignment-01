  let darkmode=localStorage.getItem("dark");//reads the value saved in localstorage
  console.log(darkmode);
  const body = document.querySelector("body");
  const tooltip = document.querySelector(".tooltip-text");
  const text=document.querySelector("h2");


const enableDarkmode=() =>{
    body.classList.add("dark");
  localStorage.setItem('dark','active');//saves active in local storage
  tooltip.innerHTML = "Switch to light mode";
  text.innerHTML="dark mode when in dark mode";

}

const disableDarkmode=()=>{
     body.classList.remove("dark");
  localStorage.setItem('dark',null);
  tooltip.innerHTML = "Switch to dark mode";
  text.innerHTML="light mode when in light mode";

}

document.querySelector(".btn").addEventListener("click", ()=>{
   darkmode = localStorage.getItem("dark");//check what value is saved put it in darkmode varaible
    console.log(darkmode);
  if(darkmode!=="active") //check if dark is active not active enabledarkmode
{
  enableDarkmode();
}
  
  else{
    disableDarkmode();
  }
});

