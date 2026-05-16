import { makeKebab,sendKebab } from "./kebab.js";
const order = 'kebab jumbo';
console.log(`saya pesan ${order}`);

makeKebab(order,(makeKebabError, makeKebabData) => {
    // Di sini, makeKebabData SEKARANG berisi "kebab jumbo"
    // karena tadi makeKebab mengirim callback(null, name)
    if(makeKebabError){
        console.log(makeKebabError);
        return;
    }
sendKebab(makeKebabData,(sendKebabError, sendKebabData) => {
    if(sendKebabError){
        console.log(sendKebabError);
        return;
    }
    console.log(`pelayan memeberikan sepiring ${sendKebabData}`);
    console.log(`saya mendapatkan ${sendKebabData} dan menghabiskannya`);
    
    
    })
});