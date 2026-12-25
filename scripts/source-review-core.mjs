export const ALLOWED_HOSTS=new Set(['www.irs.gov','home.treasury.gov','www.whitehouse.gov','trumpaccounts.gov','ir.spacex.com']);
export const DEFAULT_SOURCES=[
 {name:'IRS news releases',url:'https://www.irs.gov/newsroom/news-releases-for-current-month',feed:true},
 {name:'Treasury releases',url:'https://home.treasury.gov/news/press-releases',feed:true},
 {name:'White House releases',url:'https://www.whitehouse.gov/releases/',feed:true},
 {name:'Trump Accounts news',url:'https://trumpaccounts.gov/',feed:true},
 {name:'SpaceX investor updates',url:'https://ir.spacex.com/updates/default.aspx',feed:true,requiresDiscoverableLinks:true},
 {name:'White House October funding breakdown',url:'https://www.whitehouse.gov/releases/2026/10/a-financial-stake-in-the-future-for-nearly-70-million-american-children-trump-accounts-made-it-possible/'},
 {name:'White House December 1 report',url:'https://www.whitehouse.gov/releases/2026/12/trump-accounts-top-9-billion-as-millions-of-american-children-gain-a-financial-head-start/'},
 {name:'Program family milestone',url:'https://trumpaccounts.gov/news/friends-and-family-contributions-cross-one-billion/'},
 {name:'Slootman announcement',url:'https://trumpaccounts.gov/news/trump-accounts-announces-slootman-family-donation-to-montana-children/'},
 {name:'SpaceX stock commitment',url:'https://ir.spacex.com/updates/releases-details/2026/SpaceX-to-Invest-in-the-Next-Generation-of-Americans-2026-r_LYQ5cH94/default.aspx'},
];
export function allowedURL(value){try{const url=new URL(value);if(url.protocol!=='https:'||!ALLOWED_HOSTS.has(url.hostname)||url.username||url.password||url.port)return null;url.hash='';return url.href;}catch{return null;}}
export function textOf(html){return html.replace(/<(script|style|nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<\/(p|li|h[1-6]|tr|div|time)>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/&#8217;|&rsquo;/g,"'").replace(/[\t\r ]+/g,' ');}
export function validDate(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;}
export function publicationDate(html){
 const time=html.match(/<time[^>]*datetime=["'](\d{4}-\d{2}-\d{2})/i);if(time)return time[1];
 const date=textOf(html).match(/(?:\bIR-\d{4}-\d+,\s*|(?:^|\n)\s*)(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s*(\d{1,2}),\s*(20\d{2})(?=\s*(?:\n|—|$))/i);
 if(date){const month=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(date[1].slice(0,3).toLowerCase())+1;return `${date[3]}-${String(month).padStart(2,'0')}-${date[2].padStart(2,'0')}`;}
 const meta=html.match(/(?:property|name)=["'](?:article:published_time|date|dcterms\.date|datePublished)["'][^>]*content=["'](\d{4}-\d{2}-\d{2})/i)||html.match(/"(?:datePublished|datePosted)"\s*:\s*"(\d{4}-\d{2}-\d{2})/i);
 return meta?.[1]||null;
}
const qualifier=value=>/nearly|almost/i.test(value||'')?'nearly':/more than|over|past|surpassed|exceeded|crossed/i.test(value||'')?'over':'rounded';
const q='((?:more than|over|nearly|almost|approximately|about)\\s+)?';
export function extractClaims(html,url,label,date){
 const claims=[];
 const documentText=textOf(html),accountContext=/Trump Accounts/i.test(documentText);
 for(const paragraph of documentText.split('\n').filter(value=>value.length>30)){
  if(!/Trump Accounts?|seed contributions|philanthropic gifts|contributions from family/i.test(paragraph)&&!(accountContext&&/total\s+assets\s+deposited|friends and family members have contributed|companies.*have committed to contributing|accounts\s+(?:now\s+have|have\s+been\s+created\s+for\s+eligible\s+American\s+children)/i.test(paragraph)))continue;
  function take(id,expression,unit){const match=paragraph.match(expression);if(!match)return;const value=Number(match[2].replace(/,/g,''))*({million:1e6,billion:1e9,trillion:1e12}[match[3]?.toLowerCase()]||1);if(value>0&&Number.isFinite(value))claims.push({id,value,unit,qualifier:qualifier(match[1]),asOf:date,source:url,sourceLabel:label,excerpt:paragraph.trim().slice(0,650)});}
  take('deposits',new RegExp(q+'\\$([\\d,.]+)\\s+(million|billion|trillion)\\s+(?:has|have)\\s+been\\s+deposited\\s+(?:into|in)\\s+Trump Accounts','i'),'USD');
  // The program's cumulative total can include stock. Counts of recipients
  // of a particular gift and short-term claiming activity are separate.
  take('deposits',new RegExp(q+'\\$([\\d,.]+)\\s+(million|billion|trillion)\\s+(?:has|have)\\s+been\\s+contributed\\s+to\\s+Trump Accounts\\s+to\\s+date\\b','i'),'USD');
  take('deposits',new RegExp('accounts now have '+q+'\\$([\\d,.]+)\\s+(million|billion)\\s+in contributions\\b','i'),'USD');
  take('deposits',new RegExp('accounts\\s+currently\\s+have\\s+contributions\\s+totaling\\s+'+q+'\\$([\\d,.]+)\\s+(million|billion|trillion)','i'),'USD');
  if(!/\b(?:will|would|expected to|intends? to|plans? to)\b/i.test(paragraph)){
   take('deposits',new RegExp('total\\s+assets\\s+deposited\\s+in\\s+Trump Accounts\\s+(?:to|of|are)\\s+'+q+'\\$([\\d,.]+)\\s+(million|billion|trillion)','i'),'USD');
   take('deposits',/total\s+assets\s+deposited\s+have\s+(?:soared\s+)?(past\s+)\$([\d,.]+)\s+(million|billion|trillion)/i,'USD');
   take('family',new RegExp('friends\\s+and\\s+family\\s+members\\s+have\\s+contributed\\s+'+q+'\\$([\\d,.]+)\\s+(million|billion)','i'),'USD');
   const family=paragraph.match(/contributions\s+from\s+(?:friends\s+and\s+family(?:\s+members)?|family\s+and\s+friends)[^.]*?\b(?:have\s+|has\s+)?(?:surpassed|exceeded|crossed)\s+\$([\d,.]+)\s+(million|billion)/i);
   if(family)claims.push({id:'family',value:Number(family[1].replace(/,/g,''))*(family[2].toLowerCase()==='billion'?1e9:1e6),unit:'USD',qualifier:'over',asOf:date,source:url,sourceLabel:label,excerpt:paragraph.trim().slice(0,650)});
  }
  if(/deposited/i.test(paragraph)){
   take('federal',new RegExp(q+'\\$([\\d,.]+)\\s+(million|billion)\\s+in\\s+(?:\\$1,?000\\s+)?(?:federal\\s+)?seed contributions','i'),'USD');
   take('family',new RegExp(q+'\\$([\\d,.]+)\\s+(million|billion)\\s+in\\s+(?:direct\\s+)?contributions from family and friends','i'),'USD');
   take('philanthropy',new RegExp(q+'\\$([\\d,.]+)\\s+(million|billion)\\s+in\\s+philanthropic (?:gifts|contributions)','i'),'USD');
  }
  take('accounts',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+Trump Accounts\\s+(?:have(?:\\s+now)?\\s+been\\s+(?:created|opened)|are(?:\\s+now)?\\s+open\\b)','i'),'accounts');
  take('accounts',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+children (?:already )?have a Trump Account\\b','i'),'accounts');
  take('accounts',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+accounts have been created for eligible American children\\b','i'),'accounts');
  take('claimed',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+accounts have been claimed for American children across the country\\b','i'),'accounts');
  take('funded',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+accounts (?:already have funds waiting|now have (?:more than |over |nearly |about )?\\$[\\d,.]+ (?:million|billion) in contributions)\\b','i'),'accounts');
  take('accounts',new RegExp('There\\s+are\\s+'+q+'([\\d,.]+)\\s+(million|billion)\\s+total\\s+Trump Accounts','i'),'accounts');
  take('funded',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+(?:accounts\\s+currently\\s+have\\s+contributions|have\\s+already\\s+received\\s+funds)','i'),'accounts');
  take('funded',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+Trump Accounts\\s+(?:already\\s+)?hold\\b','i'),'accounts');
  take('automatic',new RegExp(q+'([\\d,.]+)\\s+(million|billion)\\s+(?:(?:through|via)\\s+automatic enrollment|(?:accounts\\s+)?(?:created|opened)\\s+automatically)','i'),'accounts');
  take('companies',new RegExp(q+'([\\d,]+)\\s+()companies\\s+have\\s+(?:already\\s+)?committed\\s+to\\s+Trump Account contributions','i'),'companies');
  if(accountContext)take('companies',new RegExp(q+'([\\d,]+)\\s+()companies[^.]{0,1600}?have committed to contributing to (?:their )?employees[’\']?\\s+accounts','i'),'companies');
 }
 return claims;
}
export function discoverLinks(html,baseURL){
 const base=new URL(baseURL),links=new Set();
 const program=base.hostname==='trumpaccounts.gov';
 const irs=base.hostname==='www.irs.gov'&&base.pathname==='/newsroom/news-releases-for-current-month';
 // TrumpAccounts.gov serves unquoted hrefs on its news index.
 for(const anchor of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)){
  const link=anchor[1].match(/\shref\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'<>]+))/i);
  if(!link)continue;
  const href=(link[1]||link[2]||link[3]).replace(/&amp;/g,'&');
  const headline=textOf(anchor[2]),recentIRS=irs&&/\brel=["'][^"']*\bbookmark\b/i.test(anchor[1]);
  if(!program&&!recentIRS&&!/Trump Accounts/i.test(headline))continue;
  let value;try{value=allowedURL(new URL(href,base).href);}catch{continue;}
  if(!value||/\.pdf(?:\?|$)/i.test(value))continue;
  const url=new URL(value);
  if(program&&!(url.hostname==='trumpaccounts.gov'&&/^\/news\/[^/]+\/?$/.test(url.pathname)))continue;
  if(recentIRS&&!(url.hostname==='www.irs.gov'&&url.pathname.startsWith('/newsroom/')))continue;
  links.add(value);
 }
 return [...links].slice(0,12);
}
export function reportTitle(html,fallback){
 const meta=html.match(/(?:property|name)=["'](?:og:title|twitter:title)["'][^>]*content=["']([^"']+)/i);
 if(meta)return textOf(meta[1]).trim().slice(0,180);
 const headings=[...html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)].map(match=>textOf(match[1]).trim()).filter(value=>value&&!/^(information menu|investor updates|sign up|skip|search|view all)/i.test(value));
 return (headings[0]||fallback).slice(0,180);
}
const same=(a,b)=>['id','value','unit','qualifier','asOf','source'].every(key=>a[key]===b[key]);
export function sourceFailureDetailEs(detail){
 const reason=typeof detail==='string'?detail:'';
 const http=reason.match(/\bHTTP\s+([1-5]\d{2})\b/i);
 let explanation='La consulta no pudo completarse.';
 if(http)explanation=`La fuente respondió con el código HTTP ${http[1]}.`;
 else if(/timeout|timed out|aborted|time limit/i.test(reason))explanation='La fuente no respondió dentro del tiempo permitido.';
 else if(/fetch failed|network|ECONN|ENOTFOUND|connection/i.test(reason))explanation='No fue posible establecer la conexión con la fuente.';
 else if(/redirect|approved.*host|outside.*host/i.test(reason))explanation='La redirección o el dominio no coincide con las fuentes oficiales permitidas.';
 else if(/size limit|exceeds.*size/i.test(reason))explanation='La página supera el tamaño permitido para la revisión.';
 else if(/blocked|incomplete|access denied/i.test(reason))explanation='La fuente bloqueó el acceso o devolvió una respuesta incompleta.';
 return 'No se pudo consultar la fuente. Se conservan las cifras aprobadas. '+explanation;
}
export function buildReview({snapshot,ledger,results,checkedAt,knownReviewDate}){
 const day=checkedAt.slice(0,10),checks=[],evidence=[],announcements=[];
 const known=new Set(snapshot.metrics.map(metric=>metric.source));
 for(const record of ledger?.records||[])for(const source of record.sources||[])known.add(source.url);
 const since=knownReviewDate||snapshot.checkedAt?.slice(0,10)||'0000-00-00';
 for(const result of results){
  if(result.error){checks.push({name:result.name,url:result.url,status:'fetch-failed',publishedDate:null,detail:result.error,verifiedMetricIds:[]});continue;}
  if(result.feed){const incomplete=result.requiresDiscoverableLinks&&!result.discovered;checks.push({name:result.name,url:result.url,status:incomplete?'ambiguous':'page-reachable',publishedDate:null,detail:incomplete?'This index is reachable but exposes no readable report links. Its dynamic news feed needs manual review.':`Source index reached; ${result.discovered||0} candidate reports found. Reachability does not verify a claim.`,verifiedMetricIds:[]});continue;}
  const publishedDate=publicationDate(result.html);
  if(!validDate(publishedDate)||publishedDate>day){checks.push({name:result.name,url:result.url,status:'ambiguous',publishedDate:publishedDate||null,detail:'Publication date missing, invalid or in the future. Approved figures are retained.',verifiedMetricIds:[]});continue;}
  const claims=extractClaims(result.html,result.url,result.name,publishedDate).filter(claim=>snapshot.metrics.some(metric=>metric.id===claim.id&&metric.unit===claim.unit));
  const unique=new Map();let ambiguous=false;
  for(const claim of claims){const prior=unique.get(claim.id);if(prior&&!same(prior,claim))ambiguous=true;else unique.set(claim.id,claim);}
  const title=reportTitle(result.html,result.name);
  const isNew=!known.has(result.url)&&publishedDate>=since&&/Trump Accounts?/i.test(textOf(result.html));
  if(isNew)announcements.push({id:result.url,url:result.url,publishedDate,title,kind:/shares|stock/i.test(textOf(result.html))?'stock':/donation|contributions|gift/i.test(title)?'cash':/regulation|rules|guidance/i.test(title)?'policy':'unclassified',status:'review-needed',note:'New report discovered. No donation amount, stock valuation or payment completion is inferred.'});
  const verifiedMetricIds=ambiguous?[]:[...unique.values()].filter(claim=>snapshot.metrics.some(metric=>same(claim,metric))).map(claim=>claim.id);
  if(!ambiguous)evidence.push(...unique.values());
  checks.push({name:result.name,url:result.url,status:ambiguous?'ambiguous':isNew?'new-report-found':verifiedMetricIds.length?'claim-verified':'page-reachable',publishedDate,detail:ambiguous?'Conflicting statements for the same metric require human review.':verifiedMetricIds.length?`${verifiedMetricIds.length} approved claims match this dated source.`:claims.length?'Dated candidate figures found; proposed changes require review.':'Page reached without a supported national figure. Donation commitments are not converted into deposits.',verifiedMetricIds});
 }
 const grouped=new Map();
 for(const claim of evidence){const key=claim.id+'|'+claim.asOf;grouped.set(key,[...(grouped.get(key)||[]),claim]);}
 const conflictingKeys=new Set();
 for(const [key,claims] of grouped){
  if(new Set(claims.map(claim=>[claim.value,claim.unit,claim.qualifier].join('|'))).size<2)continue;
  // A dated lower bound and a rounded figure can coexist. Once superseded,
  // their different qualifiers must not invalidate other current metrics.
  if(snapshot.metrics.some(metric=>metric.id===claims[0].id&&metric.asOf>claims[0].asOf)&&
     claims.every(claim=>claim.value===claims[0].value&&claim.unit===claims[0].unit))continue;
  // Repeating publishers can round differently. If the approved exact source
  // still confirms its own claim, retain it. New conflicting claims have no
  // such approved tie-breaker and must be reviewed rather than last-one-wins.
  const hasApproved=claims.some(claim=>snapshot.metrics.some(metric=>same(claim,metric)));
  if(hasApproved)continue;
  conflictingKeys.add(key);
  for(const check of checks.filter(check=>claims.some(claim=>claim.source===check.url))){check.status='ambiguous';check.verifiedMetricIds=[];check.detail='Different publishers report conflicting figures or qualifiers for the same metric and date. No replacement is proposed until they are reconciled.';}
 }
 const proposed=new Map();
 for(const claim of evidence){
  if(conflictingKeys.has(claim.id+'|'+claim.asOf))continue;
  const prior=snapshot.metrics.find(metric=>metric.id===claim.id);
  if(!prior||claim.asOf<prior.asOf||same(claim,prior))continue;
  // Two publishers can round the same dated count differently. This is not
  // evidence that the approved publisher corrected its original statement.
  if(claim.asOf===prior.asOf&&claim.source!==prior.source)continue;
  // A different publisher repeating the same dated claim is not a data update.
  if(claim.asOf===prior.asOf&&claim.value===prior.value&&claim.qualifier===prior.qualifier)continue;
  const existing=proposed.get(claim.id);if(existing&&existing.next.asOf>claim.asOf)continue;
  const {excerpt,...candidate}=claim;
  proposed.set(claim.id,{id:claim.id+'|'+claim.asOf,metricId:claim.id,prior,next:{...prior,...candidate},evidence:{url:claim.source,publishedDate:claim.asOf,excerpt},requiresReview:true,flags:[...(claim.asOf===prior.asOf?['same-date-correction']:[]),...(claim.value<prior.value?['lower-reported-value']:[])]});
 }
 const proposals=[...proposed.values()];
 const verifiedIds=new Set(checks.filter(check=>check.status!=='ambiguous').flatMap(check=>check.verifiedMetricIds));
 const unverifiedMetricIds=snapshot.metrics.filter(metric=>!verifiedIds.has(metric.id)).map(metric=>metric.id);
 const summary={pagesReached:checks.filter(check=>check.status!=='fetch-failed').length,claimsVerified:verifiedIds.size,claimsExpected:snapshot.metrics.length,unverifiedClaims:unverifiedMetricIds.length,newReports:announcements.length,fetchFailures:checks.filter(check=>check.status==='fetch-failed').length,ambiguousReports:checks.filter(check=>check.status==='ambiguous').length,proposedChanges:proposals.length};
 for(const check of checks){
  check.detailEs=check.status==='fetch-failed'?sourceFailureDetailEs(check.detail):check.status==='ambiguous'?'La fecha o las afirmaciones de la fuente requieren revisión. Se conservan las cifras aprobadas.':check.status==='new-report-found'?'Se encontró un informe nuevo. Revisa la fecha, las unidades y el estado del pago antes de publicar cambios.':check.status==='claim-verified'?`${check.verifiedMetricIds.length} afirmaciones aprobadas coinciden con esta fuente y su fecha.`:'La página está disponible. Su disponibilidad no confirma por sí sola una cifra nacional.';
 }
 for(const announcement of announcements)announcement.noteEs='Informe nuevo pendiente de revisión. No se infieren montos de donaciones, valoraciones de acciones ni pagos completados.';
 return {version:1,checkedAt,status:summary.fetchFailures||summary.ambiguousReports||unverifiedMetricIds.length?'attention':proposals.length||announcements.length?'review-needed':'verified',mode:'review-required',summary,unverifiedMetricIds,checks,proposals,announcements};
}
