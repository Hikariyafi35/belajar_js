export function makeKebab(name, callback)
{
    const waktuTunggu = 3000;
    let isSucces = false;

    const inSecond = Math.ceil(waktuTunggu/1000);
    console.log(`pesanan akan siap dalam ${inSecond} detik`);
    
    setTimeout(() => {
        const number = Math.random();
        if(number>0.3)
        {
            isSucces = true
        }
        if(!isSucces)
        {
            callback(new Error('gagal membuat kebab!'),null);
            return;
        }
        console.log('berhasil membuat kebab');
        callback(null,name);
    },waktuTunggu);
};

export function sendKebab(name,callback)
{
    const waktuTunggu = 2000;
    let isSucces = false;
    console.log(`kebab sedang diantarkan`);

    setTimeout(() => {
        const number = Math.random();
        if(number>0.3)
        {
            isSucces = true;
        }
        if(!isSucces)
        {
            callback(new Error('gagal mengantar kebab',null));
            return;
        }
        console.log("berhasil mengantar kebab");
        callback(null,name);
    },waktuTunggu);
    
}