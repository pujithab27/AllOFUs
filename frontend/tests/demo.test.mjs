import test from "node:test";
import assert from "node:assert/strict";
import {summary} from "../demo/model.js";

test("the demo only counts an item after receipt",()=>{
  assert.deepEqual(summary(0,5),{open:12,reserved:0,received:0});
  assert.deepEqual(summary(1,5),{open:7,reserved:5,received:0});
  assert.deepEqual(summary(2,5),{open:7,reserved:5,received:0});
  assert.deepEqual(summary(3,5),{open:7,reserved:0,received:5});
});
test("the demo rejects invalid quantities and steps",()=>{
  for(const n of [0,-1,1.5,13,NaN]) assert.throws(()=>summary(0,n),RangeError);
  assert.throws(()=>summary(4,1),RangeError);
});
