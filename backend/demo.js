import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import bcrypt from 'bcryptjs';

export function demoDatabase() {
  const db = new DatabaseSync(process.env.DEMO_DB || 'demo.sqlite');
  const schema = readFileSync(new URL('../database/schema.sql',import.meta.url),'utf8');
  db.exec(schema.slice(schema.indexOf('CREATE TABLE'))
    .replaceAll('INT AUTO_INCREMENT PRIMARY KEY','INTEGER PRIMARY KEY')
    .replace(/ENUM\([^)]+\)/g,'TEXT')
    .replaceAll('INSERT IGNORE','INSERT OR IGNORE')
    .replaceAll('DEFAULT CURRENT_TIMESTAMP',"DEFAULT (datetime('now','localtime'))"));
  const password = bcrypt.hashSync(process.env.HOSTED_DEMO ? process.env.DEMO_PASSWORD : 'Demo123!',10);
  for(const role of ['manager','coordinator','technician']){
    db.prepare('INSERT OR IGNORE INTO users(name,email,password_hash,role) VALUES(?,?,?,?)')
      .run(role==='technician'?'Arjun Shah':role,role+'@demo.local',password,role);
  }
  function execute(sql,args=[]){
    const query=sql.replace(' FOR UPDATE','')
      .replace('DATE_ADD(NOW(),INTERVAL ? HOUR)',"datetime('now','localtime','+' || ? || ' hours')")
      .replace(/DATE_ADD\(NOW\(\),INTERVAL (\d+) HOUR\)/g,"datetime('now','localtime','+$1 hours')")
      .replaceAll('NOW()', "datetime('now','localtime')")
      .replace('CURDATE()', "date('now','localtime')")
      .replace('WHERE complaint_id=? ORDER BY id DESC LIMIT 1','WHERE id=(SELECT max(id) FROM visits WHERE complaint_id=?)');
    const stmt=db.prepare(query);
    if(query.startsWith('SELECT'))return [stmt.all(...args)];
    return [{insertId:stmt.run(...args).lastInsertRowid}];
  }
  let queue=Promise.resolve();
  return {execute,query:execute,async getConnection(){
    const previous=queue;
    let release;
    queue=new Promise(resolve=>{ release=resolve });
    await previous;
    return {execute,beginTransaction:()=>db.exec('BEGIN IMMEDIATE'),commit:()=>db.exec('COMMIT'),rollback:()=>db.exec('ROLLBACK'),release};
  }};
}
