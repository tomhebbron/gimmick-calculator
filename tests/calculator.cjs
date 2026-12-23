const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const html = fs.readFileSync(__dirname + '/../public/index.html', 'utf8')
const elements = {}
const document = {
  getElementById(id) {
    return elements[id] ??= {style: {}, value: id === 'delay' ? '45' : ''}
  },
  querySelector: s => s === 'nav' ? {append(){}} : null,
  createElement: () => ({}),
  addEventListener(type, fn) { this[type] = fn }
}
let now = new Date(2026,11,20,14,13,20).getTime()
class Clock extends Date { static now() {return now} }
const context = vm.createContext({document, navigator:{}, window:{}, Date:Clock, setInterval(){}, setTimeout(){}})
const run = code => vm.runInContext(code, context)
run(html.split('<script>')[1].split('</script>')[0])
function enter(keys) { for (const key of keys) run('press('+JSON.stringify(key)+')') }
function tap(key) {
  const button = {textContent:key,classList:{add(){}}}
  document.pointerdown({preventDefault(){},target:{closest:s=>key==='display'?s==='section':s==='button'?button:null}})
}
enter('46×73×82×31=')
assert.equal(run('a'),8536036)
document.getElementById('fixed').value='20121415'
run('arm()')
for (const key of '234512349') tap(key)
assert.equal(run('n'),'11585379')
tap('=')
assert.equal(run('a'),20121415)
document.getElementById('fixed').value=''
run('reset()')
enter('5+2=')
run('arm()')
assert.equal(run('when')-now,100000)
tap('3')
tap('display')
tap('=')
assert.equal(run('a'),20121415)
now+=100000
run('cue()')
assert.equal(elements.clock.className,'ready')
now+=60000
run('cue()')
assert.equal(elements.clock.className,'warn')
now=new Date(2026,11,31,23,59,10).getTime()
run('reset()')
enter('669600')
run('arm()')
assert.equal(run('target'),1010000)
assert.equal(run('force'),'340400')
console.log('Passed fixed total, live time, display recovery, clock colours and year rollover')
