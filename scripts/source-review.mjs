import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {ALLOWED_HOSTS,DEFAULT_SOURCES,allowedURL,discoverLinks,buildReview,textOf,publicationDate} from './source-review-core.mjs';
const args=process.argv.slice(2),option=name=>{const index=args.indexOf(name);return index>=0?args[index+1]:undefined;};
const site=path.resolve(option('--site-dir')||'.');
const read=async(file,fallback)=>{try{return JSON.parse(await fs.readFile(file,'utf8'));}catch(error){if(error.code==='ENOENT'&&fallback!==undefined)return fallback;throw error;}};
const snapshot=await read(path.join(site,'monitor-snapshot.json'));
if(!Array.isArray(snapshot.metrics)||!snapshot.metrics.length)throw Error('The approved public snapshot is missing metrics.');
const ledger=await read(path.join(site,'funding-ledger.json'),null);
const history=await read(path.join(site,'check-history.json'),{entries:[],omitted:0});
if(!Array.isArray(history.entries)||history.entries.some(entry=>!entry||typeof entry.id!=='string'||typeof entry.checkedAt!=='string'||!Array.isArray(entry.metrics)))throw Error('The approved check history is invalid; no proposed update was prepared.');
const previous=await read(path.join(site,'source-review.json'),null);
const checkedAt=new Date().toISOString();
async function download(value){
 let url=allowedURL(value);if(!url)throw Error('Source is outside the approved HTTPS host list.');
 for(let redirects=0;redirects<4;redirects++){
  const response=await fetch(url,{headers:{'User-Agent':'CWE-Official-Source-Review/1.0',Accept:'text/html'},redirect:'manual',signal:AbortSignal.timeout(18000)});
  if([301,302,303,307,308].includes(response.status)){url=allowedURL(new URL(response.headers.get('location')||'',url).href);if(!url)throw Error('Source redirected outside approved hosts.');continue;}
  if(!response.ok)throw Error('Source returned HTTP '+response.status);
  const html=await response.text();if(html.length>6000000)throw Error('Source page exceeds the review size limit.');
  if(html.length<200||/just a moment|verify you are human|access denied/i.test(html.slice(0,2200)))throw Error('Source access was blocked or incomplete.');
  return html;
 }
 throw Error('Too many source redirects.');
}
const sources=new Map(DEFAULT_SOURCES.map(source=>[source.url,source]));
for(const metric of snapshot.metrics)if(allowedURL(metric.source))sources.set(metric.source,{name:metric.sourceLabel||'Approved claim source',url:metric.source});
const results=[];
async function check(source){
 for(let attempt=0;attempt<3;attempt++){
  try{return {...source,html:await download(source.url)};}
  catch(error){
   const message=error instanceof Error?error.message:'Source fetch failed';
   // Retry transient connection failures. Respect access denials and content validation.
   if(attempt===2||!(message==='fetch failed'||error?.name==='TimeoutError'||/^Source returned HTTP 50[0234]$/.test(message)))return {...source,error:message};
   await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
  }
 }
}
for(const source of [...sources.values()].filter(source=>source.feed)){
 const result=await check(source);if(result.html){const links=discoverLinks(result.html,source.url);result.discovered=links.length;for(const url of links)if(!sources.has(url))sources.set(url,{name:new URL(url).hostname==='trumpaccounts.gov'?'Trump Accounts':source.name,url});}results.push(result);
}
const reports=[...sources.values()].filter(source=>!source.feed).slice(0,36);
for(let index=0;index<reports.length;index+=4)results.push(...await Promise.all(reports.slice(index,index+4).map(check)));
if(option('--evidence-dir')){
 const directory=path.resolve(option('--evidence-dir'));await fs.mkdir(directory,{recursive:true});
 for(const result of results.filter(result=>result.html)){
  const name=createHash('sha256').update(result.url).digest('hex').slice(0,20)+'.json';
  await fs.writeFile(path.join(directory,name),JSON.stringify({url:result.url,checkedAt,publishedDate:publicationDate(result.html),text:textOf(result.html)},null,2)+'\n');
 }
}
const report=buildReview({snapshot,ledger,results,checkedAt});
report.allowedHosts=[...ALLOWED_HOSTS];
report.reviewId=createHash('sha256').update(JSON.stringify({proposals:report.proposals,announcements:report.announcements.map(({url,publishedDate})=>({url,publishedDate}))})).digest('hex').slice(0,20);
report.instructions='Changes are proposals. Review publication dates, qualifiers, source excerpts and donor payment status before merging. No live approved figure is rewritten by a check.';
const write=async(file,data)=>{await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,JSON.stringify(data,null,2)+'\n');};
await write(path.join(site,'source-review.json'),report);
if(option('--report-copy'))await write(path.resolve(option('--report-copy')),report);
const reviewDirectory=path.join(site,'.source-review');
await fs.mkdir(reviewDirectory,{recursive:true});
await write(path.join(reviewDirectory,'proposed-changes.json'),report);
if(args.includes('--prepare-pr')&&report.proposals.length){
 const next=structuredClone(snapshot);
 for(const proposal of report.proposals){const index=next.metrics.findIndex(metric=>metric.id===proposal.metricId);next.metrics[index]=proposal.next;}
 // This file is only produced in a review branch. A human must merge its PR.
 next.checkedAt=checkedAt;next.changes=report.proposals.length;
 next.checks=report.checks.map(check=>({name:check.name,url:check.url,status:check.status==='fetch-failed'||check.status==='ambiguous'?'error':'ok',outcome:check.status==='claim-verified'?'verified':check.status==='new-report-found'?'discovered':'unverified',detail:check.detail,metrics:check.verifiedMetricIds}));
 const verified=new Set([...report.checks.flatMap(check=>check.verifiedMetricIds),...report.proposals.map(proposal=>proposal.metricId)]);
 next.verification={expectedMetricIds:next.metrics.map(metric=>metric.id),verifiedMetricIds:next.metrics.filter(metric=>verified.has(metric.id)).map(metric=>metric.id),stateVerified:false};
 next.status='partial'; // The historical state table is deliberately not re-verified by this parser.
 await write(path.join(site,'monitor-snapshot.json'),next);
 const historyEntry={
  id:'source-review-'+report.reviewId,
  checkedAt:next.checkedAt,
  status:next.status,
  sourceOk:next.checks.filter(check=>check.status==='ok').length,
  sourceTotal:next.checks.length,
  changesReported:next.changes,
  metrics:structuredClone(next.metrics),
  reportChanges:report.proposals.map(proposal=>({
   id:proposal.metricId,label:proposal.prior.label,before:proposal.prior,after:proposal.next,
   valueChanged:proposal.prior.value!==proposal.next.value,
   dateChanged:proposal.prior.asOf!==proposal.next.asOf,
   qualifierChanged:proposal.prior.qualifier!==proposal.next.qualifier,
   sourceChanged:proposal.prior.source!==proposal.next.source,
  })),
  hasPrevious:Boolean(snapshot.checkedAt&&snapshot.metrics.length),
 };
 // Keep the same check timestamp/evidence as the proposed snapshot. This is
 // written only alongside a proposed data update, never by evidence-only or
 // no-change runs. Repeated preparation of the same evidence cannot duplicate
 // an entry, and the published UI's existing thirty-entry window is preserved.
 const proposedHistory={...history,entries:[historyEntry,...history.entries.filter(entry=>entry.id!==historyEntry.id)].slice(0,30)};
 await write(path.join(site,'check-history.json'),proposedHistory);
 const family=report.proposals.find(proposal=>proposal.metricId==='family');
 if(ledger&&family&&family.next.unit==='USD'&&family.next.asOf>=ledger.familyMilestone.asOf){
  const proposedLedger=structuredClone(ledger);
  proposedLedger.familyMilestone={value:family.next.value,qualifier:family.next.qualifier,asOf:family.next.asOf,source:family.next.source};
  // This reviewedOn value belongs to the proposed review branch only. It is
  // published only when a maintainer reviews and merges the accompanying PR.
  proposedLedger.reviewedOn=checkedAt.slice(0,10);
  await write(path.join(site,'funding-ledger.json'),proposedLedger);
 }
}
const heading=`## Official-source review\n\nReview ID: \`${report.reviewId}\`\n\nChecked: ${checkedAt}\n\nStatus: **${report.status}**\n\n${report.summary.pagesReached} pages reached; ${report.summary.claimsVerified} approved claims verified; ${report.summary.proposedChanges} proposed changes; ${report.summary.newReports} new reports; ${report.summary.fetchFailures} fetch failures.\n\n`;
const changes=report.proposals.map(change=>`- **${change.prior.label}**: ${change.prior.qualifier} ${change.prior.value} (${change.prior.asOf}) → ${change.next.qualifier} ${change.next.value} (${change.next.asOf}). [Source](${change.evidence.url})${change.flags.length?' — '+change.flags.join(', '):''}`).join('\n');
const announcements=report.announcements.map(item=>`- ${item.publishedDate}: [${item.title}](${item.url}) — ${item.kind}; review payment status and units manually.`).join('\n');
await fs.writeFile(path.join(reviewDirectory,'review.md'),heading+(changes||'No supported metric changes proposed.')+'\n\n### New reports requiring review\n\n'+(announcements||'None found.')+'\n\nDo not add stock commitments to cash received. Do not mix differently dated funding categories. Failed or ambiguous sources retain their approved figures.\n');
console.log(JSON.stringify({site,status:report.status,reviewId:report.reviewId,checkedAt,summary:report.summary,proposedFile:path.join(reviewDirectory,'proposed-changes.json')},null,2));
