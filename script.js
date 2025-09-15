
const click_button = document.getElementById("click_btn");
click_button.addEventListener("click", function(){

const random_number = Math.floor(Math.random() * 10 + 1)

const tuli = document.getElementById("tuli");
const ony = document.getElementById("ony");


if(random_number % 2 === 0){
  
tuli.innerText =  random_number;
ony.innerText = ' ';
 click_button.innerText = "Ony's Turn"

}
else{
   ony.innerText= random_number;
   tuli.innerText =  ' ';
   click_button.innerText = "tuli's Turn"
}
})
