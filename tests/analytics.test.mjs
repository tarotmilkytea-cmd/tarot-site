import test from 'node:test';
import assert from 'node:assert/strict';
import { startSectionTracking } from '../src/analytics.js';

test('section engagement requires ten visible focused seconds and cleans up', () => {
  const original = { window: global.window, document: global.document, performance: global.performance };
  let callback, now = 0, focused = true, cleared = false;
  const listeners = new Map();
  global.performance = { now: () => now };
  global.window = {
    innerHeight: 800, dataLayer: [],
    setInterval(fn) { callback = fn; return 1; },
    clearInterval() { cleared = true; },
    addEventListener(name, fn) { listeners.set(name, fn); },
    removeEventListener(name) { listeners.delete(name); },
  };
  global.document = {
    visibilityState: 'visible', hasFocus: () => focused,
    querySelectorAll: () => [{ dataset: { analyticsSection: 'readings' }, getBoundingClientRect: () => ({top: 0, bottom: 900}) }],
    addEventListener(name, fn) { listeners.set(name, fn); },
    removeEventListener(name) { listeners.delete(name); },
  };
  const step = (count) => { for (let i = 0; i < count; i++) { now += 1000; callback(); } };
  try {
    const stop = startSectionTracking();
    step(5);
    focused = false; step(60);
    focused = true; step(6);
    assert.equal(window.dataLayer.filter(e => e[1] === 'section_engaged').length, 0);
    step(1);
    assert.equal(window.dataLayer.filter(e => e[1] === 'section_engaged').length, 1);
    step(30);
    assert.equal(window.dataLayer.filter(e => e[1] === 'section_view').length, 1);
    assert.equal(window.dataLayer.filter(e => e[1] === 'section_engaged').length, 1);
    stop(); assert.ok(cleared); assert.equal(listeners.size, 0);
  } finally {
    for (const [name, value] of Object.entries(original)) {
      if (value === undefined) delete global[name]; else global[name] = value;
    }
  }
});
