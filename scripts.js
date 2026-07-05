const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector("#currency-select");
const currencyReplacement = document.querySelector("#currency-select-replacement")

    
function convertValue() {
   
    const inputCurrency = document.querySelector("#input-Currency").value;
    const currencyValueToConvert = document.querySelector("#Currency-Value-To-Convert")//VALOR REAL
    const currencyValueConverted = document.querySelector("#currency-Value")//outra moeda
    


    const dolarToday = 5.17;
    const euroToday = 5.91;
    const realToday = 0.19;
    const libraToday = 6.90;
    const biticoin = 62.64100;
    
    

    if(currencySelect.value === "dolar") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputCurrency / dolarToday);
    }

    if(currencySelect.value === "euro") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR"
    }).format(inputCurrency / euroToday);
    }

    if(currencySelect.value === "libra"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP"
    }).format(inputCurrency / libraToday);
    }

    if(currencySelect.value === "bitcoin"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BTC"
    }).format(inputCurrency / biticoin)
    }
    
    if(currencyReplacement.value == "Real")
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrency)

    if(currencyReplacement.value == "Dolar")
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputCurrency )
     




}    

    
        

function changeCurrency(){
    const currencyName = document.getElementById("currency-Name")
    const currencyImg = document.getElementById("currency-img")

    if(currencySelect.value === "dolar"){
        currencyName.innerHTML = "Dólar americano"
        currencyImg.src = "./assets/estados-unidos%20%281%29%201.png"
    }


    if(currencySelect.value === "euro"){
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/dolar.png"
    }

    if(currencySelect.value === "libra"){
        currencyName.innerHTML = "Libra"
        currencyImg.src = "./assets/libra.png"
    }

    if(currencySelect.value === "bitcoin"){
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"
    }

}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValue)

