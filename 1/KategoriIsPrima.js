function cekPrima(n)
{ 
    if(n>=0)
    {
    let isPrima = true;
    if(n<=1) return false
    
        for(let i = 2;i <n;i++)
        {
            if(n % i ===0)
            {
                isPrima = false;
                return 'bukan prima';
                break;
            }
        }
    
    return 'prima';
    }
}
console.log(cekPrima(7)); // true
console.log(cekPrima(8)); // false
console.log(cekPrima(3)); // true
console.log(cekPrima(4)); // false\
