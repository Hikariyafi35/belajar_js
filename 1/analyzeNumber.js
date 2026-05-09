function analyzeNumber(n)
{
    if(typeof n !== 'number')
    {
        throw "input harus angka"
    }
    else if(n < 0)
    {
        return 'Negatif'
    }
    else if(n === 0)
    {
        return 'Nol'
    }
    let isPrima = true;
    for(let i = 2; i< n; i++)
    {
        if(n % i == 0)
        {
            isPrima = false;
            break;
        }
    }
    if(isPrima && n>1)
    {
        return 'Prima'
    }
    else if(n%2 == 0)
    {
        return 'Genap'
    }
    return 'Ganjil'

}
console.log(analyzeNumber(15)); // Ganjil
console.log(analyzeNumber(12)); // Genap
console.log(analyzeNumber(17)); // Prima
console.log(analyzeNumber(0));  // Nol
console.log(analyzeNumber(-5)); // Negatif