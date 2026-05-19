import { sum } from './index.js';
import { describe, test, expect } from 'bun:test';
console.log(sum(1,2));

describe('sum function',()=> {
    test('add should return 3 when adding 1 and 2', ()=>{
        expect(sum(1,2)).toBe(3);
    })
})