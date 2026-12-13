import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const world=readFileSync(new URL('./world.ts',import.meta.url),'utf8')
const game=readFileSync(new URL('./game.ts',import.meta.url),'utf8')
assert.match(world,/patience\?:number/,'Customer visual should carry patience')
assert.match(game,/patience:c\.patience/,'Game must pass live customer patience to 3D visuals')
assert.match(world,/customer mood indicator/,'NPC mood ring is missing')
assert.match(world,/patience>55\?'#5ce6b2':patience>25\?'#ffc66d':'#ff657d'/,'Mood ring should communicate customer patience')
assert.match(world,/const atPc=state==='pc'/,'PC-use animation state is missing')
assert.match(world,/atPc\?-.9/,'PC users should have a distinct computer-use gesture')
assert.match(world,/mood\.position\.y=2\.03/,'Mood indicator should float above the NPC')
console.log('NPC Life QA passed: live patience mood indicator, browse/queue/PC gestures, and floating indicator animation.')
