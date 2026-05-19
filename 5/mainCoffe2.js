import { makeCoffe,sendCoffe } from "./coffe2.js";
const order = 'kopi americano' ;
console.log(`saya memesan ${order}`);

makeCoffe(order)
    .then((value) => { 
        return sendCoffe(value)
    },
    (error) => {
        console.error(error.message);
        throw error;
    },
)
.then(
    (value) => {
        console.log(`pramusaji memberikan pesanan ${value}`);
        console.log(`saya mendapatkan ${value} dan menghabiskannya`);
    },
    (error) => {
        console.error(error.message);
        throw error;
    },
);
