function prounounce(sebutan)
{
    return function(NamaDepan)
    {
        return `${sebutan} ${NamaDepan}.`;
    }

}
const LakiLaki = prounounce('Tuan');
const Perempuan = prounounce('Nona');

console.log(LakiLaki('Udin'));

