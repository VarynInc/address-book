import test from 'node:test';
import assert from 'node:assert/strict';
import { formatLocalDateTime, markContactsExported, markContactsUpdated } from './book-metadata.js';

test('contact updates and exports preserve the other book timestamps', () => {
  const head = { dateLastUpdated: 100, dateLastExport: 200, title: 'Address book' };
  assert.deepEqual(markContactsUpdated(head, 300), {
    dateLastUpdated: 300,
    dateLastExport: 200,
    title: 'Address book',
  });
  assert.deepEqual(markContactsExported(head, 400), {
    dateLastUpdated: 100,
    dateLastExport: 400,
    title: 'Address book',
  });
});

test('book timestamps are formatted in the local date and time format', () => {
  const timestamp = new Date(2026, 10, 22, 11, 21).getTime();
  const expected = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    .format(new Date(timestamp));
  assert.equal(formatLocalDateTime(timestamp), expected);
  assert.equal(formatLocalDateTime(null), 'Never');
  assert.equal(formatLocalDateTime('not a date'), 'Never');
});
