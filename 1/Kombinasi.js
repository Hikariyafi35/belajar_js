function kategoriAngka(n)
{
    if(n<0)
    {
        return 'negatif'
    }else if(n%2 == 0)
    {
        return 'Genap'
    }
    return 'ganjil'
}
console.log(kategoriAngka(6)); // Negatif
console.log(kategoriAngka(13));  // Genap
console.log(kategoriAngka(-7));  // Ganjil