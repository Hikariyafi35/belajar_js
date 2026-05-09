function cekTipeAngka(n){
    if(n<0){
        return 'Negatif';
    }else if(n === 0){
        return 'Nol';
    }
        return 'Positif';
    
}
console.log(cekTipeAngka(0)); // Negatif
console.log(cekTipeAngka(-5));  // Nol
console.log(cekTipeAngka(1000));  // Positif