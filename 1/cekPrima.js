function cekPrima(n)
{
    let isPrima = true;
    if(n<=1) return false
    
        for(let i = 2;i <n;i++)
        {
            if(n % i ===0)
            {
                isPrima = false;
                break;
            }
        }
    
    return isPrima;
}
console.log(cekPrima(7)); // true
console.log(cekPrima(8)); // false