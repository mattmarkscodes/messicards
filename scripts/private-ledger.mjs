import {randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const privateDir=resolve(root,'.private');
const ledgerFile=resolve(privateDir,'owner-records.json');
const encryptedFile=resolve(root,'data/owner-ledger.enc.json');
const envFile=resolve(root,'.env.local');
const mode=process.argv[2];
const env=existsSync(envFile)?readFileSync(envFile,'utf8'):'';
const keyValue=process.env.OWNER_LEDGER_KEY||env.match(/^OWNER_LEDGER_KEY=["']?([a-f0-9]{64})["']?\s*$/im)?.[1];
function key(){if(!keyValue||!/^[a-f0-9]{64}$/i.test(keyValue))throw new Error('Set OWNER_LEDGER_KEY or run npm run ledger:init.');return Buffer.from(keyValue,'hex');}
function validate(ledger){
  if(ledger.currency!=='USD'||!ledger.records||typeof ledger.records!=='object'||Array.isArray(ledger.records))throw new Error('Expected {currency:"USD",records:{...}}.');
  for(const [id,record] of Object.entries(ledger.records)){
    if(!id||!record||typeof record!=='object'||Array.isArray(record))throw new Error('Every record must have a card id and an object.');
    for(const field of ['cost','value'])if(record[field]!==undefined&&(typeof record[field]!=='number'||!Number.isFinite(record[field])||record[field]<0))throw new Error(`Invalid ${field} on ${id}.`);
    if(record.upgrade?.budget!==undefined&&(typeof record.upgrade.budget!=='number'||!Number.isFinite(record.upgrade.budget)||record.upgrade.budget<0))throw new Error(`Invalid upgrade budget on ${id}.`);
  }
}
try{
  if(mode==='init'){
    mkdirSync(privateDir,{recursive:true,mode:0o700});
    if(!existsSync(ledgerFile))writeFileSync(ledgerFile,JSON.stringify({currency:'USD',records:{}},null,2)+'\n',{mode:0o600});
    if(!keyValue){
      if(/^OWNER_LEDGER_KEY=/m.test(env))throw new Error('An existing OWNER_LEDGER_KEY is invalid. Correct it without replacing a key used for existing encrypted records.');
      writeFileSync(envFile,env+(env&&!env.endsWith('\n')?'\n':'')+'OWNER_LEDGER_KEY='+randomBytes(32).toString('hex')+'\n',{mode:0o600});
    }
    console.log('Private working ledger and local encryption key are ready. No secrets printed.');
  }else if(mode==='encrypt'){
    const ledger=JSON.parse(readFileSync(ledgerFile,'utf8'));validate(ledger);
    const iv=randomBytes(12);const cipher=createCipheriv('aes-256-gcm',key(),iv);
    const ciphertext=Buffer.concat([cipher.update(JSON.stringify(ledger),'utf8'),cipher.final()]);
    writeFileSync(encryptedFile,JSON.stringify({version:1,iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),ciphertext:ciphertext.toString('base64')},null,2)+'\n');
    console.log('Encrypted ledger updated. Commit only the encrypted file, never the key or working ledger.');
  }else if(mode==='decrypt'){
    if(existsSync(ledgerFile)&&process.argv[3]!=='--replace')throw new Error('Working ledger exists. Pass --replace only to intentionally replace it.');
    const envelope=JSON.parse(readFileSync(encryptedFile,'utf8'));if(!envelope||envelope.version!==1)throw new Error('No encrypted ledger exists yet.');
    const decipher=createDecipheriv('aes-256-gcm',key(),Buffer.from(envelope.iv,'base64'));decipher.setAuthTag(Buffer.from(envelope.tag,'base64'));
    const plain=Buffer.concat([decipher.update(Buffer.from(envelope.ciphertext,'base64')),decipher.final()]);const ledger=JSON.parse(plain.toString('utf8'));validate(ledger);
    mkdirSync(privateDir,{recursive:true,mode:0o700});writeFileSync(ledgerFile,JSON.stringify(ledger,null,2)+'\n',{mode:0o600});console.log('Private working ledger restored.');
  }else throw new Error('Usage: node scripts/private-ledger.mjs init|encrypt|decrypt [--replace]');
}catch(error){console.error(error.message);process.exitCode=1;}
