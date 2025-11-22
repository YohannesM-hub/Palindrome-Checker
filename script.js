const checkBtnElement=document.getElementById("check-btn");
const inputElement=document.getElementById("text-input");
const resultElement=document.getElementById("result");


function checkIsPalindrome(str){
  const clean=str.toLowerCase().replace(/[^a-z0-9]/g,'');
  return clean === clean.split('').reverse().join('');
}

checkBtnElement.addEventListener('click',()=>{
    const userInput=inputElement.value.trim();

  if(userInput===''){
    alert("Please input a value");
    }else if(checkIsPalindrome(userInput)){
    resultElement.innerHTML=`${userInput} is a palindrome`
    }else{
     resultElement.innerHTML = `${userInput} is not a palindrome`;
    }
})

inputElement.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      checkBtnElement.click(); 
    }
  });