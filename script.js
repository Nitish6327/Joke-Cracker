const setup=document.getElementById("setup");
const punchline=document.getElementById("punchline");
const nextBtn=document.getElementById("nextbtn");
function getJoke(){
    nextBtn.disabled=true;
    nextBtn.textContent="Loading just wait..🫦";

fetch("https://official-joke-api.appspot.com/random_joke")
  .then((response)=>{
    return response.json();

  })
  .then((data)=>{
    setup.textContent=data.setup;
    punchline.textContent=data.punchline;
    nextBtn.disabled=false;
    nextBtn.textContent="Next Joke";

  })
  .catch((error)=>{
    setup.textContent="Wrong";
    punchline.textContent="";
    console.error(error);
    nextBtn.disabled=false;
    nextBtn.textContent="try-again";



  });
}
nextBtn.addEventListener("click" ,getJoke);


  


