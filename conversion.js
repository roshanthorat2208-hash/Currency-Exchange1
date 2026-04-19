let getMoney = ()=>
{
    try
    {
        let textbox = document.getElementById("usdAmount");
        let s1 = textbox.value ;
        if(s1 === "")
        {
            throw new Error("Empty input")
            
        }
        let n1 = Number(s1);
        if(Number.isNaN(n1))
        {
            throw new Error("Invalid Input")
        }
        if(n1<=0)
        {
            throw new Error("invalid Input")
        }
       fetchRate(n1);
    }
    catch(err)
    {
        alert(err)
        return;
    }
}
let fetchRate = (n1) =>
{
    fetch("https://api.exchangerate-api.com/v4/latest/USD") 
    .then((response)=>{return response.json() })
    .then((data)=>showAmount(data,n1))
    .catch((err)=>console.log(err));

}
let showAmount = (data,n1)=>
{
      let amount = data.rates.INR * n1;
      amount = amount.toFixed(2);
      let amountbox = document.getElementById("result");
      amountbox.innerText = "Amount is Rs "+amount;
}