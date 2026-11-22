export function markContactsUpdated(head, timestamp = Date.now()) {
  return { ...(head || {}), dateLastUpdated: timestamp };
}

export function markContactsExported(head, timestamp = Date.now()) {
  return { ...(head || {}), dateLastExport: timestamp };
}

export function formatLocalDateTime(timestamp) {
  if (timestamp === null || timestamp === undefined || timestamp === '') return 'Never';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return 'Never';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}
