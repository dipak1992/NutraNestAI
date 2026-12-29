// Run with node scripts/check-marketing.cjs. No outbound network requests.
const assert = module.require('node:assert/strict')
const fs = module.require('node:fs')
const ts = module.require('typescript')
const react = module.require('react')
const render = module.require('react-dom/server').renderToStaticMarkup
function load(path, mocks={}) {
  const exports = {}
  const source = ts.transpileModule(fs.readFileSync(path,'utf8'),{
    fileName:path,compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}
  }).outputText
  new Function('require','exports',source)(key=>mocks[key]??module.require(key),exports)
  return exports
}
async function run(){
  const {marketingDestination:to} = load('lib/site-routes.ts')
  for(const path of ['/login','/signup','/start/save','/dashboard','/plan','/planner','/tonight/recipe','/onboarding','/pantry'])assert.equal(to(path),'/#iphone')
  for(const path of ['/pricing','/checkout','/upgrade'])assert.equal(to(path),'/#plans')
  for(const path of ['/','/blog','/dinner-ideas/eggs-and-spinach','/api/stripe/webhook','/auth/callback','/reset-password','/invite/abc','/share/meal/test','/admin','/iphone','/privacy','/meal-plan-for-family-of-4'])assert.equal(to(path),null)
  for(const path of ['stripe/checkout','paywall/start-trial'])assert.equal(load('app/api/'+path+'/route.ts').POST().status,410)
  const apple='https://apps.apple.com/us/app/mealease/id6849592940'
  for(const [status,url] of [
    ['',apple],
    ['testing',apple],
    ['live','https://apps.apple.com/us/app/example/id123456'],
    ['live','https://apps.apple.com.example.com/us/app/mealease/id6849592940'],
    ['live',apple+'1'],
  ]){
    Object.assign(process.env,{NEXT_PUBLIC_APP_RELEASE_STATUS:status,NEXT_PUBLIC_IOS_APP_STORE_URL:url})
    const links=load('app/ios-link.ts')
    assert.equal(links.download,undefined)
    assert.equal(links.storeLink('qr'),undefined)
  }
  process.env.NEXT_PUBLIC_APP_RELEASE_STATUS='live'
  for(const [url,verified,trial] of [['',true,true],['https://apps.apple.com.example.com/app/id12',true,true],[apple,false,false],[apple,true,false],[apple,true,true]]){
    Object.assign(process.env,{NEXT_PUBLIC_IOS_APP_STORE_URL:url,NEXT_PUBLIC_APPLE_PROVIDER_TOKEN:'123',NEXT_PUBLIC_US_PRICES_VERIFIED:String(verified),NEXT_PUBLIC_TRIAL_VERIFIED:String(trial)})
    const links=load('app/ios-link.ts')
    const {Plans}=load('app/Plans.tsx',{'./ios-link':links})
    const html=render(react.createElement(Plans))
    assert.equal(html.includes('$49.99'),url===apple&&verified)
    assert.equal(html.includes('7 days'),url===apple&&verified&&trial)
    assert.equal(html.includes('ct=mealease_web_plans'),url===apple)
    assert.equal(!!links.storeLink('qr'),url===apple)
    if(url===apple)for(const source of ['blog','qr','footer','guide','hero','faq','plans']){
      const target=new URL(links.storeLink(source))
      assert.equal(target.searchParams.get('pt'),'123')
      assert.equal(target.searchParams.get('ct'),'mealease_web_'+source)
    }
  }
  let consent='no'
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{}})
  global.localStorage={getItem:()=>consent}
  const {allowed}=load('app/measure.ts')
  assert(!allowed())
  consent='yes';assert(allowed())
  navigator.doNotTrack='1';assert(!allowed())
  navigator.doNotTrack='0';navigator.globalPrivacyControl=true;assert(!allowed())
  const events=[],listeners={}
  global.document={querySelector:()=>null,addEventListener:(key,fn)=>listeners[key]=fn,removeEventListener:key=>delete listeners[key]}
  global.Element=class {closest(){return this}}
  global.HTMLAnchorElement=class extends Element {origin='https://apps.apple.com'}
  global.HTMLVideoElement=class extends Element {}
  let cleanup
  load('app/MarketingEvents.tsx',{'react':{useEffect:f=>{cleanup=f()}},'next/navigation':{usePathname:()=>'/blog/test'},'./measure':{measure:name=>events.push(name)}}).MarketingEvents()
  listeners.click({target:new HTMLAnchorElement()})
  listeners.play({target:new HTMLVideoElement(),type:'play'})
  listeners.ended({target:new HTMLVideoElement(),type:'ended'})
  assert.deepEqual(events,['web_page_view','web_app_store_click','web_video_play','web_video_complete'])
  cleanup()
  assert.equal(Object.keys(listeners).length,0)
  console.log('Marketing route, purchase, plan, campaign, consent and event checks passed')
}
run().catch(e=>{console.error(e);process.exitCode=1})
