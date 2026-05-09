const name  = ['abdul','udin','salam'];

const nameWithUnderscore = [];

for( let i = 0; i < name.length ; i++)
{
    nameWithUnderscore.push(`${name[i]}_`);
}
console.log(nameWithUnderscore);