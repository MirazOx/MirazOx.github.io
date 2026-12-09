// Tutor updates contain earned IDs only; they never replace a full tracker backup.
function mergeTutorProgress(current, update, disciplines) {
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!object(update) || update.format !== 'polymath-tutor-update' || update.version !== 1 ||
      Object.keys(update).some(k => !['format', 'version', 'topics', 'tests', 'mastery'].includes(k)) ||
      !Array.isArray(update.topics) || !Array.isArray(update.tests) || !object(update.mastery)) {
    throw new Error('Invalid tutor update format');
  }
  const topicIds = new Set(disciplines.flatMap(d => d.x.map((_, i) => `${d.id}:${i}`)));
  const testIds = new Set(disciplines.flatMap(d => d.q.map((_, i) => `${d.id}:${i}`)));
  const disciplineIds = new Set(disciplines.map(d => d.id));
  const validIds = (ids, allowed) => ids.length <= allowed.size && ids.every(id => typeof id === 'string' && allowed.has(id));
  if (!validIds(update.topics, topicIds) || !validIds(update.tests, testIds) ||
      Object.entries(update.mastery).some(([id, level]) => !disciplineIds.has(id) || !Number.isInteger(level) || level < 0 || level > 5)) {
    throw new Error('Unknown topic, self-test or mastery level');
  }
  return {
    ...current,
    topics: { ...current.topics, ...Object.fromEntries(update.topics.map(id => [id, true])) },
    tests: { ...current.tests, ...Object.fromEntries(update.tests.map(id => [id, true])) },
    mastery: { ...current.mastery, ...update.mastery }
  };
}
