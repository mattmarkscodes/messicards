import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {createCipheriv} from 'node:crypto';
import ts from 'typescript';
const require=createRequire(import.meta.url);
const root=path.resolve(import.meta.dirname,'..');

// Execute the real TypeScript modules with isolated environment, cookies, and
// provider responses. No real account, credential, or network request is used.
const fixtureKey=Buffer.alloc(32,7);
const fixtureCipher=createCipheriv('aes-256-gcm',fixtureKey,Buffer.alloc(12,3));
const fixtureCiphertext=Buffer.concat([fixtureCipher.update(JSON.stringify({currency:'USD',records:{'1_04megacracks_71bis':{value:123.45}}})),fixtureCipher.final()]);
const fixtureEnvelope={version:1,iv:Buffer.alloc(12,3).toString('base64'),tag:fixtureCipher.getAuthTag().toString('base64'),ciphertext:fixtureCiphertext.toString('base64')};
function loader({env={},envelope=fixtureEnvelope,fetchImpl=async()=>{throw new Error('Unexpected network request');},cookies={}}={}){
  const cache=new Map();
  function load(file){
    if(file==='server-only')return {};
    if(file==='next/headers')return {cookies:async()=>({get:name=>cookies[name]?{value:cookies[name]}:undefined})};
    if(file==='next/server')return require('next/server');
    if(!file.startsWith('.')&&!file.startsWith('@/')&&!path.isAbsolute(file))return require(file);
    const absolute=file.startsWith('@/')?path.join(root,file.slice(2)):path.isAbsolute(file)?file:path.resolve(root,file);
    const resolved=[absolute,absolute+'.ts',absolute+'.json',path.join(absolute,'index.ts')].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());
    if(!resolved)throw new Error('Cannot load '+file);
    if(cache.has(resolved))return cache.get(resolved).exports;
    const loadedModule={exports:{}};cache.set(resolved,loadedModule);
    if(resolved.endsWith('.json')){loadedModule.exports=resolved.endsWith('owner-ledger.enc.json')?envelope:JSON.parse(fs.readFileSync(resolved,'utf8'));return loadedModule.exports;}
    const code=ts.transpileModule(fs.readFileSync(resolved,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
    vm.runInNewContext(code,{module:loadedModule,exports:loadedModule.exports,require:name=>load(name.startsWith('.')?path.resolve(path.dirname(resolved),name):name),process:{env:{OWNER_LEDGER_KEY:fixtureKey.toString('hex'),...env}},fetch:fetchImpl,URL,URLSearchParams,Request,Response,AbortSignal,Buffer,console},{filename:resolved});
    return loadedModule.exports;
  }
  return load;
}
const owner={id:'owner-id',email:'collector@example.test',confirmed_at:'2026-01-01'};
const context=action=>({params:Promise.resolve({action})});
const request=(action,body={},origin='https://messicards.com')=>new Request(`https://messicards.com/api/owner/${action}`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)});

test('public projection excludes financial and private fields from every card',()=>{
  const load=loader();
  const cards=load('@/lib/collection').getCollection();
  const {collection}=load('@/data/collection');
  assert.deepEqual(new Set(cards.map(card=>card.id)),new Set(collection.map(card=>card.id)));
  assert.equal(cards.length,collection.length);
  assert.equal(new Set(cards.map(card=>card.id)).size,cards.length);
  assert.equal(new Set(cards.map(card=>card.slug)).size,cards.length);
  const banned=['value','cost','purchaseDate','source','upgrade','notes','budget'];
  for(const card of cards){for(const key of banned)assert.equal(Object.hasOwn(card,key),false,`${card.id} exposes ${key}`);assert.equal(typeof card.valueOrder,'number');}
  assert.equal(cards.filter(c=>c.grail).length,2);
  assert.equal(cards.find(c=>c.id==='5_2021obsidianauto').grail,undefined);
  assert.equal(cards.filter(c=>c.checklistGroup==='commemorative').length,2);
});
test('unconfigured owner endpoint returns no private records',async()=>{
  const routes=loader()('@/app/api/owner/[action]/route');
  const response=await routes.GET(new Request('https://messicards.com/api/owner/session'),context('session'));
  assert.deepEqual(await response.json(),{authenticated:false,configured:false});
  assert.match(response.headers.get('cache-control'),/no-store/);
});
test('absent or forged session cannot retrieve private records',async()=>{
  for(const token of [undefined,'forged.jwt.payload']){
    const routes=loader({env:{OWNER_EMAIL:owner.email},cookies:token?{mc_owner_access:token}:{},fetchImpl:async()=>new Response('{}',{status:401})})('@/app/api/owner/[action]/route');
    const response=await routes.GET(new Request('https://messicards.com/api/owner/session'),context('session'));
    assert.equal(response.status,401);assert.equal(Object.hasOwn(await response.json(),'records'),false);
  }
});
test('a valid non-owner account is denied',async()=>{
  const {verifyOwnerToken}=loader({env:{OWNER_EMAIL:owner.email},fetchImpl:async()=>Response.json({...owner,email:'someone@example.test'})})('@/lib/owner-auth');
  await assert.rejects(verifyOwnerToken('provider-token'),error=>error.status===403);
});
test('an unconfirmed owner account is denied',async()=>{
  const {verifyOwnerToken}=loader({env:{OWNER_EMAIL:owner.email},fetchImpl:async()=>Response.json({...owner,confirmed_at:undefined})})('@/lib/owner-auth');
  await assert.rejects(verifyOwnerToken('provider-token'),error=>error.status===403);
});
test('verified owner receives records with private no-store headers',async()=>{
  const routes=loader({env:{OWNER_EMAIL:owner.email},cookies:{mc_owner_access:'valid-provider-token'},fetchImpl:async(url,init)=>{assert.equal(url,'https://www.messicards.com/.netlify/identity/user');assert.equal(init.headers.Authorization,'Bearer valid-provider-token');assert.equal(init.cache,'no-store');return Response.json(owner);}})('@/app/api/owner/[action]/route');
  const response=await routes.GET(new Request('https://messicards.com/api/owner/session'),context('session'));const data=await response.json();
  assert.equal(response.status,200);assert.equal(data.authenticated,true);assert.equal(data.records['1_04megacracks_71bis'].value,123.45);
  for(const header of ['cache-control','cdn-cache-control','netlify-cdn-cache-control'])assert.match(response.headers.get(header),/no-store/);
});
test('cross-origin and missing-origin mutations are blocked before provider access',async()=>{
  const routes=loader({env:{OWNER_EMAIL:owner.email}})('@/app/api/owner/[action]/route');
  for(const origin of ['https://other.example','null','']){const response=await routes.POST(request('login',{email:owner.email,password:'dummy'},origin),context('login'));assert.equal(response.status,403);}
});
test('login uses secure HTTP-only cookies and never returns tokens to JavaScript',async()=>{
  const tokens={access_token:'verified-access',refresh_token:'private-refresh',expires_in:3600};
  const routes=loader({env:{OWNER_EMAIL:owner.email,NODE_ENV:'production'},fetchImpl:async (url,init)=>{
    if(url.endsWith('/token')){
      assert.equal(init.headers['Content-Type'],'application/x-www-form-urlencoded');
      const form=new URLSearchParams(init.body);
      assert.equal(form.get('grant_type'),'password');
      assert.equal(form.get('username'),owner.email);
      assert.equal(form.get('password'),'test+p&ss= word✓');
      return Response.json(tokens);
    }
    return Response.json(owner);
  }})('@/app/api/owner/[action]/route');
  const response=await routes.POST(request('login',{email:owner.email,password:'test+p&ss= word✓'}),context('login'));
  assert.equal(response.status,200);assert.deepEqual(await response.json(),{authenticated:true});
  const cookie=response.headers.get('set-cookie');assert.match(cookie,/HttpOnly/i);assert.match(cookie,/Secure/i);assert.match(cookie,/SameSite=strict/i);assert.match(cookie,/Path=\/api\/owner/);
});
test('logout expires both session cookies',async()=>{
  const routes=loader()('@/app/api/owner/[action]/route');const response=await routes.POST(request('logout'),context('logout'));
  assert.equal(response.status,200);assert.match(response.headers.get('set-cookie'),/Max-Age=0/);assert.match(response.headers.get('set-cookie'),/mc_owner_access/);assert.match(response.headers.get('set-cookie'),/mc_owner_refresh/);
});
test('missing key and tampered encrypted records fail closed for authenticated owner',async()=>{
  for(const options of [{env:{OWNER_EMAIL:owner.email,OWNER_LEDGER_KEY:undefined}},{env:{OWNER_EMAIL:owner.email},envelope:{...fixtureEnvelope,tag:Buffer.alloc(16).toString('base64')}}]){
    const routes=loader({...options,cookies:{mc_owner_access:'valid-provider-token'},fetchImpl:async()=>Response.json(owner)})('@/app/api/owner/[action]/route');
    const response=await routes.GET(new Request('https://messicards.com/api/owner/session'),context('session'));
    assert.equal(response.status,503);assert.equal(Object.hasOwn(await response.json(),'records'),false);
  }
});
test('owner token refresh rechecks the account before issuing cookies',async()=>{
  const routes=loader({env:{OWNER_EMAIL:owner.email},cookies:{mc_owner_refresh:'old-refresh'},fetchImpl:async url=>url.endsWith('/token')?Response.json({access_token:'new-token',refresh_token:'new-refresh'}):Response.json({...owner,email:'other@example.test'})})('@/app/api/owner/[action]/route');
  const response=await routes.POST(request('refresh'),context('refresh'));
  assert.equal(response.status,403);assert.match(response.headers.get('set-cookie'),/Max-Age=0/);
});
test('refresh uses the Identity form protocol and preserves special characters',async()=>{
  const refresh='old+refresh&=token';
  const routes=loader({env:{OWNER_EMAIL:owner.email},cookies:{mc_owner_refresh:refresh},fetchImpl:async(url,init)=>{
    if(url.endsWith('/token')){
      assert.equal(init.headers['Content-Type'],'application/x-www-form-urlencoded');
      const form=new URLSearchParams(init.body);
      assert.equal(form.get('grant_type'),'refresh_token');
      assert.equal(form.get('refresh_token'),refresh);
      return Response.json({access_token:'new-access',refresh_token:'new-refresh'});
    }
    return Response.json(owner);
  }})('@/app/api/owner/[action]/route');
  const response=await routes.POST(request('refresh'),context('refresh'));
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{authenticated:true});
});
test('Identity redirects fail explicitly without forwarding bearer credentials',async()=>{
  let calls=0;
  const {verifyOwnerToken}=loader({env:{OWNER_EMAIL:owner.email,NETLIFY_IDENTITY_URL:'https://messicards.com/.netlify/identity'},fetchImpl:async(url,init)=>{
    calls++;
    assert.equal(init.redirect,'manual');
    assert.equal(init.headers.Authorization,'Bearer fixture-access');
    return new Response(null,{status:301,headers:{Location:'https://www.messicards.com/.netlify/identity/user'}});
  }})('@/lib/owner-auth');
  await assert.rejects(verifyOwnerToken('fixture-access'),error=>error.status===503&&/Identity URL redirects/.test(error.message));
  assert.equal(calls,1);
});
test('invitation and recovery verification establish a server-verified owner session',async()=>{
  for(const type of ['signup','recovery']){
    const routes=loader({env:{OWNER_EMAIL:owner.email},fetchImpl:async(url,init)=>{
      if(url.endsWith('/verify')){
        assert.equal(init.headers['Content-Type'],'application/json');
        assert.deepEqual(JSON.parse(init.body),{type,token:'fixture-email-token',password:'fixture-password-123'});
        return Response.json({access_token:'verified-access',refresh_token:'private-refresh'});
      }
      assert.ok(url.endsWith('/user'));
      assert.equal(init.headers.Authorization,'Bearer verified-access');
      return Response.json(owner);
    }})('@/app/api/owner/[action]/route');
    const response=await routes.POST(request('verify',{type,token:'fixture-email-token',password:'fixture-password-123'}),context('verify'));
    assert.equal(response.status,200);
    assert.deepEqual(await response.json(),{authenticated:true});
    assert.match(response.headers.get('set-cookie'),/HttpOnly/);
  }
});
test('expired email links produce a password-setup error without exposing provider data',async()=>{
  const routes=loader({env:{OWNER_EMAIL:owner.email},fetchImpl:async()=>Response.json({msg:'Expired fixture-email-token'},{status:422})})('@/app/api/owner/[action]/route');
  const response=await routes.POST(request('verify',{type:'recovery',token:'fixture-email-token',password:'fixture-password-123'}),context('verify'));
  const body=await response.json();
  assert.equal(response.status,400);
  assert.match(body.error,/fresh invitation or recovery email/);
  assert.doesNotMatch(JSON.stringify(body),/fixture-email-token|fixture-password/);
  assert.equal(response.headers.get('set-cookie'),null);
});
