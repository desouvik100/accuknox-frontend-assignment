import test from 'node:test';
import assert from 'node:assert/strict';
import { addWidgetTo, toggleWidgetIn, freshCategories, findWidgets } from '../src/store/dashboardStore.js';

test('adds a custom widget to the selected category only', () => {
  const original = freshCategories();
  const result = addWidgetTo(original, 'cwpp', '  My widget  ', '  Sample text  ', 'custom-1');
  assert.equal(result[0], original[0]);
  assert.equal(result[1].widgets.length, original[1].widgets.length + 1);
  assert.deepEqual(result[1].widgets.at(-1), { id:'custom-1', name:'My widget', text:'Sample text', type:'text', enabled:true });
  assert.equal(original[1].widgets.some(w => w.id === 'custom-1'), false);
});
test('invalid input does not change the store', () => {
  const original = freshCategories();
  assert.equal(addWidgetTo(original, 'cspm', ' ', 'text', 'x'), original);
  assert.equal(addWidgetTo(original, 'cspm', 'name', ' ', 'x'), original);
});
test('remove and restore are immutable and category specific', () => {
  const original = freshCategories();
  const hidden = toggleWidgetIn(original, 'cspm', 'accounts', false);
  assert.equal(original[0].widgets[0].enabled, true);
  assert.equal(hidden[0].widgets[0].enabled, false);
  assert.equal(hidden[1], original[1]);
  const restored = toggleWidgetIn(hidden, 'cspm', 'accounts', true);
  assert.equal(restored[0].widgets[0].enabled, true);
});
test('searches names, text and all categories, including hidden widgets', () => {
  const original = freshCategories();
  assert.equal(findWidgets(original, '  CLOUD ACCOUNTS  ')[0].id, 'accounts');
  assert.equal(findWidgets(original, 'compliance')[0].enabled, false);
  assert.equal(findWidgets(original, 'workload alerts')[0].categoryId, 'cwpp');
  assert.equal(findWidgets(original, 'missing keyword').length, 0);
});
