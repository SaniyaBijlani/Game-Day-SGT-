let first = document.getElementById('firstCountry');
let second = document.getElementById('secondCountry');
let convertBtn = document.getElementById('convertBtn');
let input = document.getElementById('input');
let div = document.getElementById('div');

selection();
convertBtn.addEventListener('click',()=>
{
    let value1 = first.value;
    let value2 = second.value;
    fetch('https://v6.exchangerate-api.com/v6/YOUR_API_KEY/pair/'+value1 +'/'+value2)
    .then((response)=>response.json())
    .then((value)=>{
        convert(value);
    })
})

function convert(value)
{
    let ans=value.conversion_rate*input.value;
    div.innerHTML = ans;
}

async function selection()
{
    let promise = await fetch("https://v6.exchangerate-api.com/v6/YOUR_API_KEY/latest/USD");
    let response = await promise.json();
    console.log(response);
    let option = document.createElement('option');
    option = response.conversion_rates;
    let out = `<option value=" ">Choose a Country</option>`
    for(let country in option){
        out += `<option value="${country}">${country}</option>`;
     }
    first.innerHTML = out;
    second.innerHTML = out;
}

