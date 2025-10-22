import {countryList} from "./countries.js";

let selects=document.querySelectorAll("select");
let selectFrom=document.querySelector("#from");
let selectTo=document.querySelector("#to");


for(let select of selects){
    
    
    
    for(let currency in countryList){
      let option=document.createElement("option");
      
      option.innerText=currency;
      option.value=currency;
      select.add(option);
      if(currency==="USD"){
        selectFrom.value=currency;
      }
      if(currency==="INR"){
        selectTo.value=currency;
      }
    }
    
}




selectFrom.addEventListener("change",()=>{
    let selectedValue1=selectFrom.value;
    console.log(selectedValue1);
    let country1=countryList[selectedValue1];
    let img1=document.querySelector("#img1");
    let newsrc1=`https://flagsapi.com/${country1}/flat/64.png`;
    img1.src=newsrc1;
    
    getExchange();
    

})

selectTo.addEventListener("change",()=>{
    let selectedValue2=selectTo.value;
    console.log(selectedValue2);
    let country2=countryList[selectedValue2];
    let img2=document.querySelector("#img2");
    let newsrc2=`https://flagsapi.com/${country2}/flat/64.png`;
    img2.src=newsrc2;
    getExchange();
})
let button=document.querySelector("button");
let write=document.querySelector("#write");
let input=document.querySelector("input");
async function getExchange(){
    let first=selectFrom.value.toLowerCase();
    let second=selectTo.value.toLowerCase();
    
    const URL=`https://latest.currency-api.pages.dev/v1/currencies/${first}.json`;
    let response=await fetch(URL);
    
    let output=await response.json();    
    
    
    if(input.value===""||input.value<0){
      
      input.value=1;
      
    }
    let inputValue=input.value;
    let exchangeRate=inputValue*output[first][second];
    console.log(exchangeRate);
    
    write.innerText=`${inputValue}${selectFrom.value}=${exchangeRate}${selectTo.value}`;

    
}


button.addEventListener("click",(e)=>{
 e.preventDefault();
 getExchange();

 
})
getExchange();










