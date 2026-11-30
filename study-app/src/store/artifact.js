// Progress store for the claude.ai artifact build: one shared document, progress/main.
let ref = null;

async function getRef() {
  if (ref) return ref;
  const C = window.claude;
  if (!C || typeof C.use !== 'function') throw new Error('No artifact runtime');
  const db = await C.use('db');
  if (!db) throw new Error('No artifact database');
  ref = db.doc('progress/main');
  return ref;
}

export default {
  savedText: 'Saved',
  subscribe(onData, onFail) {
    getRef().then(r => {
      r.onSnapshot(snap => {
        if (snap.metadata.hasPendingWrites) return;
        onData(snap.exists ? snap.data() : null, !snap.metadata.fromCache);
      }, onFail);
    }, onFail);
  },
  async save(obj) {
    await (await getRef()).set(obj);
  },
};
