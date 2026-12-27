const input = document.querySelector("#email");
const heroBtn = document.querySelector(".hero-btn");
const successBtn = document.querySelector(".success-btn");
const hero = document.querySelector(".hero");
const successContainer = document.querySelector(".success-container");
const errorMessage = document.querySelector(".error-message");

heroBtn.addEventListener("click", function(e){
    e.preventDefault();
    input.classList.remove("error");
    input.classList.remove("message");
    errorMessage.classList.remove("invisible");
    const inputValue = input.value;
    if(inputValue.trim() === "" || input.value.includes("#") || !input.value.includes("@") || !input.value.includes(".") || input.value.startsWith("@") || input.value.endsWith("@")){
        input.classList.add("error");
        input.classList.add("message");
    } else {
        hero.classList.add("invisible");
        successContainer.classList.remove("invisible");
        errorMessage.classList.add("invisible");
        input.value = "";
    }
});

successBtn.addEventListener("click", function(){
    successContainer.classList.add("invisible");
    hero.classList.remove("invisible");
});