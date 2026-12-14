// Ned's Car · bounded results store. The Worker is the only writer.
function prepare() {
  const db = PropertiesService.getScriptProperties();
  if (!db.getProperty('MATCH_KEY')) db.setProperty('MATCH_KEY', Utilities.getUuid() + Utilities.getUuid());
}
function doPost(e) {
  const reply = x => ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
  const denied = () => reply({ok:false});
  try {
    if (!e.postData || e.postData.contents.length > 4096) return denied();
    const x = JSON.parse(e.postData.contents), db = PropertiesService.getScriptProperties();
    if (!x.auth || x.auth !== db.getProperty('MATCH_KEY') || !/^[a-f0-9]{64}$/.test(x.id)) return denied();
    const key = 'race.' + x.id, now = Date.now(), cutoff = now - 30*86400000;
    if (x.action === 'read') {
      const race = JSON.parse(db.getProperty(key) || 'null');
      return race && race.at > cutoff ? reply({ok:true,race}) : denied();
    }
    if (x.action !== 'save' || typeof x.night !== 'boolean' || ![0,1,2].includes(x.level) || !Array.isArray(x.rows) || x.rows.length < 2 || x.rows.length > 4) return denied();
    const rows = x.rows.map(r => {
      if (!/^[A-Z0-9]{1,3}$/.test(r.name) || !Array.isArray(r.laps) || r.laps.length > 3 || !r.laps.every(t => Number.isInteger(t) && t > 0 && t <= 600000)) throw Error('Bad result');
      return {name:r.name,laps:r.laps};
    });
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(3000)) return denied();
    try {
      const all = db.getProperties();
      const keys = Object.keys(all).filter(k => k.indexOf('race.') === 0).map(k => [k,JSON.parse(all[k]).at]).sort((a,b) => b[1]-a[1]);
      keys.forEach(([k,at],i) => { if (at <= cutoff || i >= 249) db.deleteProperty(k); });
      db.setProperty(key,JSON.stringify({at:now,night:x.night,level:x.level,rows}));
      return reply({ok:true});
    } finally { lock.releaseLock(); }
  } catch (err) { return denied(); }
}
