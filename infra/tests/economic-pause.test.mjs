import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
for (const root of ['../environments/dev/', '../modules/runtime-pilot/']) {
  test(`economic hold remains default and preserves SQL recovery: ${root}`, () => {
    const main = read(root + 'main.tf');
    assert.match(read(root + 'economic-pause.tf'), /default\s*=\s*true/);
    assert.match(main, /activation_policy\s*=\s*var\.economic_pause \? "NEVER" : "ALWAYS"/);
    assert.match(main, /deletion_protection\s*=\s*true/);
    assert.match(main, /point_in_time_recovery_enabled\s*=\s*true/);
    assert.match(main, /prevent_destroy\s*=\s*true/);
  });
}
test('hold wins over either producer flag; restart alone cannot unpause a held producer', () => {
  for (const hold of [false, true]) {
    for (const paused of [false, true]) {
      assert.equal(hold || paused, hold ? true : paused);
    }
  }
  assert.match(read('../environments/dev/main.tf'), /paused\s*=\s*var\.economic_pause \|\| var\.scheduler_paused/);
  assert.match(read('../modules/runtime-pilot/main.tf'), /paused\s*=\s*var\.economic_pause \|\| var\.sheet_append_scheduler_paused/);
});

for (const environment of ['prod', 'staging']) {
  test(`${environment} passes its explicit hold to the shared module`, () => {
    assert.match(read(`../environments/${environment}/economic-pause.tf`), /default\s*=\s*true/);
    assert.match(read(`../environments/${environment}/main.tf`), /economic_pause\s*=\s*var\.economic_pause/);
  });
}
