// Progress store for the Power Apps code app: one mbs_studyprogress row per user,
// keyed by the user's Entra object ID in mbs_name, with the whole state as JSON in mbs_data.
import { getContext } from '@microsoft/power-apps/app';
import { Mbs_studyprogressesService as Svc } from '../generated/services/Mbs_studyprogressesService';

let rowId = null;
let userKey = null;

function check(result, what) {
  if (!result || result.success === false || result.error) {
    const msg = result && result.error ? (result.error.message || JSON.stringify(result.error)) : 'no result';
    const err = new Error(`${what} failed: ${msg}`);
    err.code = 'dataverse';
    throw err;
  }
  return result.data;
}

async function key() {
  if (userKey) return userKey;
  const ctx = await getContext();
  userKey = (ctx && ctx.user && (ctx.user.objectId || ctx.user.userPrincipalName)) || 'me';
  return userKey;
}

async function load() {
  const k = (await key()).replace(/'/g, "''");
  const rows = check(await Svc.getAll({
    select: ['mbs_studyprogressid', 'mbs_name', 'mbs_data'],
    filter: `mbs_name eq '${k}'`,
    orderBy: ['modifiedon desc'],
    top: 1,
  }), 'Loading progress');
  const row = rows && rows[0];
  if (!row) return null;
  rowId = row.mbs_studyprogressid;
  try { return row.mbs_data ? JSON.parse(row.mbs_data) : null; } catch { return null; }
}

export default {
  savedText: 'Saved to Dataverse',
  subscribe(onData, onFail) {
    load().then(d => onData(d, true), onFail);
    // Pick up changes made on another device when you come back to the app.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') load().then(d => { if (d) onData(d, true); }, () => {});
    });
  },
  async save(obj) {
    const mbs_data = JSON.stringify(obj);
    if (rowId) {
      check(await Svc.update(rowId, { mbs_data }), 'Saving progress');
    } else {
      const created = check(await Svc.create({ mbs_name: await key(), mbs_data }), 'Creating progress row');
      rowId = created && created.mbs_studyprogressid;
    }
  },
};
