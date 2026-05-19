import { error, log } from "node:console";
import { resolve } from "node:dns";

export function makeCoffe(name){
    return new Promise ((resolve,reject) => 
    {
        const estimationTime = 2000;
        let isSucces = false;

        const inSecond = Math.ceil(estimationTime/1000);
        console.log(`mohon menunggu pramusaji sedang menyiapkan kopi dalam ${inSecond} detik `);
        
        setTimeout(() => {
            const number = Math.random();
            if(number > 0.3){
                isSucces = true
            }
            if(!isSucces){
                reject(new error('maaf kopi gagal dibuatkan'))
                return;
            }
            console.log(`apramusaji selesai membuat kopi`);
            resolve(name);
        }, estimationTime);
    });
}

export function sendCoffe(name){
    return new Promise((resolve,reject) =>
    {
        const estimationTime = 3000;
        let isSucces = false;
        const inSecond = Math.ceil(estimationTime/1000);
        console.log('Pramusaji sedang mengantarkan kopi pesanan');

        setTimeout(() => {
            const number = Math.random();
            if(number > 0.3 )
            {
                isSucces = true;
            }
            if(!isSucces)
            {
                reject(new error(`kopi gagal diantar`));
                return;
            }
            console.log(`pramusaji sudah sampai di meja`);
            resolve(name);
            
        }, estimationTime);
    })
}