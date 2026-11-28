import test from 'node:test';
import assert from 'node:assert/strict';
import { soundEngine } from './sound';

test('workshop ambient sound state starts/stops cleanly and respects mute toggle', () => {
  soundEngine.setEnabled(true);
  soundEngine.stopWorkshopAmbient();
  assert.equal(soundEngine.isWorkshopAmbientDesired(), false);
  assert.equal(soundEngine.isWorkshopAmbientActive(), false);

  soundEngine.startWorkshopAmbient();
  assert.equal(soundEngine.isWorkshopAmbientDesired(), true);

  // Muting preserves desired state for re-enable while stopping active nodes
  soundEngine.setEnabled(false);
  assert.equal(soundEngine.isEnabled(), false);
  assert.equal(soundEngine.isWorkshopAmbientActive(), false);

  soundEngine.stopWorkshopAmbient();
  assert.equal(soundEngine.isWorkshopAmbientDesired(), false);
  soundEngine.setEnabled(true);
});
