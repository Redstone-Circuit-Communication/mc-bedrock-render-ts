import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { loadMcStructure, parseMcStructure } from '../src/renderer/structure.js';

const bytes = new Uint8Array(readFileSync(new URL('../../mc-structure/tests/fixtures/bedrock_1_26_60.mcstructure', import.meta.url)));

test('parses the compressed structure payload saved by Bedrock 1.26.60', async () => {
  const parsed = parseMcStructure(bytes);
  assert.deepEqual(parsed.size, [6, 5, 3]);
  assert.deepEqual(parsed.origin, [-38, 70, -147]);
  assert.equal(parsed.formatVersion, 2);
  assert.equal(parsed.palette.length, 27);
  assert.equal(parsed.layers[0]?.length, 90);
  assert.equal(parsed.blockEntities.size, 15);
  assert.equal(parsed.blockAt(0, 0, 0)?.name, 'minecraft:quartz_block');

  const loaded = await loadMcStructure(bytes);
  assert.deepEqual(loaded.size, parsed.size);
  assert.equal(loaded.palette.length, parsed.palette.length);
  assert.equal(loaded.blockEntities.size, parsed.blockEntities.size);
});
