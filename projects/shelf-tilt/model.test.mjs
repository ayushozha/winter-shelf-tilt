import test from "node:test"
import assert from "node:assert/strict"
import {pack} from './model.mjs'
test('finds the exact packing where largest-first would leave a third shelf',()=>{
 const p=pack('6 5 3 2 2 2',10)
 assert.equal(p.shelves.length,2)
 assert.equal(p.spare,0)
 assert.equal(p.shelves.flatMap(s=>s.items).length,6)
})
test('validation and unavoidable space',()=>{
 assert.equal(pack('6,6,6',10).spare,12)
 for(const x of ['', '12', '-1','1.1','abc','3 '.repeat(17)])assert.throws(()=>pack(x,10))
})
