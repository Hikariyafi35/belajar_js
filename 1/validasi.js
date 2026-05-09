function cekInput(n)
{
    if(typeof n !== Number)
    {
        throw "Error harus angka"
    }
    else if(n%2== 0)
    {
        return 'Genap'
    }
    return 'Ganjil'
}
console.log(cekInput(10)); // Genap

try
{
    console.log(cekInput("abc")); // Error
}catch(err)
    {
        console.error("Kesalahan Validasi: " + err);
    }