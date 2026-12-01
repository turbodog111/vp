const test = require('node:test');
const assert = require('node:assert/strict');
const {draw} = require('../prism-stage.js');

// Record the actual drawing commands, failing if a full-surface or blur API is introduced.
function frame({w=1024, h=512, time=12, bars=new Float32Array(100), pulse=0, chorus=0, reduced=false}={}) {
  const paths=[];
  const ctx={save(){}, restore(){}, beginPath(){paths.push([]);}};
  for (const op of ['moveTo','lineTo','bezierCurveTo','closePath','stroke','fill']) {
    ctx[op]=(...args)=>{
      assert.ok(args.every(Number.isFinite));
      const paint=op==='fill' ? [ctx.fillStyle,ctx.globalAlpha] : op==='stroke' ? [ctx.strokeStyle,ctx.globalAlpha,ctx.lineWidth] : [];
      paths.at(-1).push([op,...args,...paint]);
    };
  }
  draw(ctx,w,h,{time,bars,pulse,chorus,reduced});
  return paths;
}
const filled=paths=>paths.filter(p=>p.at(-1)[0]==='fill');
test('the fallback paints three separate open-width ribbons within a fixed budget at every size',()=>{
  for (const [w,h] of [[2,2],[320,544],[987,485],[3840,2160]]) {
    const paths=frame({w,h}),faces=filled(paths);
    assert.equal(faces.length,3);
    assert.equal(new Set(faces.map(p=>p.at(-1)[1])).size,3);
    assert.ok(paths.length<=9);
    assert.ok(paths.flat().filter(cmd=>cmd[0]==='bezierCurveTo').length<=72);
    for(const face of faces){
      assert.ok(face[0][1]<0);assert.ok(face.some(command=>command[0]==='lineTo' && command[1]>w));
    }
  }
});
test('each spectral band moves its own ribbon, and both a beat and song time change the picture',()=>{
  const base=frame();
  for(const [ribbon,bin] of [[0,8],[1,37],[2,77]]){
    const bars=new Float32Array(100);bars[bin]=.65;
    const result=filled(frame({bars}));
    for(let j=0;j<3;j++){
      if(j===ribbon)assert.notDeepEqual(result[j],filled(base)[j]);
      else assert.deepEqual(result[j],filled(base)[j]);
    }
  }
  assert.notDeepEqual(base,frame({time:14}));
  assert.notDeepEqual(base,frame({pulse:1}));
  assert.notDeepEqual(base,frame({chorus:.9}));
  assert.deepEqual(base,frame({time:12}));
});
test('reduced motion renders one reproducible still, without travelling highlights',()=>{
  const base=frame({reduced:true});
  assert.equal(base.length,6);
  assert.deepEqual(base,frame({time:203.58,chorus:1,pulse:.9,bars:new Float32Array(128).fill(1),reduced:true}));
});
