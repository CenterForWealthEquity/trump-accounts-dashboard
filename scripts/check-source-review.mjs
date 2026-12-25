import assert from 'node:assert/strict';
import {allowedURL,publicationDate,extractClaims,discoverLinks,buildReview,sourceFailureDetailEs} from './source-review-core.mjs';
const url='https://trumpaccounts.gov/news/friends-and-family-contributions-cross-one-billion/';
const article='<h1>Friends and Family Contributions Cross the $1 Billion Mark</h1><div>November 24, 2026</div><p>Washington, D.C. — Trump Accounts today announced that contributions from friends and family members to individual accounts have surpassed $1 billion.</p><p>Commitments from friends and families, philanthropists, and the $1,000 seed donation from the U.S. Department of the Treasury bring total assets deposited in Trump Accounts to over $9 billion.</p>';
const old={checkedAt:'2026-11-16T06:19:18.216Z',metrics:[{id:'deposits',label:'Total contributions received',value:9e9,unit:'USD',qualifier:'nearly',asOf:'2026-10-29',source:'https://www.irs.gov/newsroom/old-report',sourceLabel:'IRS'},{id:'family',label:'Family and friends',value:6e8,unit:'USD',qualifier:'over',asOf:'2026-10-07',source:'https://www.whitehouse.gov/old-report',sourceLabel:'White House'}]};
const now='2026-12-01T12:00:00.000Z';
assert.equal(publicationDate(article),'2026-11-24');
assert.equal(publicationDate('<p>IR-2026-129, Oct.29, 2026</p>'),'2026-10-29');
assert.equal(allowedURL('https://evil.example/news'),null);
assert.equal(allowedURL('http://trumpaccounts.gov/news'),null);
assert.equal(allowedURL('https://token@trumpaccounts.gov/news'),null);
assert.equal(allowedURL('https://trumpaccounts.gov:123/news'),null);
assert.deepEqual(discoverLinks('<a href="/news/friends-and-family-contributions-cross-one-billion/">Friends and family milestone</a><a href="https://evil.example/">Trump Accounts</a>','https://trumpaccounts.gov/'),[url]);
assert.deepEqual(discoverLinks('<a href="https://www.irs.gov/newsroom/example" rel="bookmark">IRS annual performance</a>','https://www.irs.gov/newsroom/news-releases-for-current-month'),['https://www.irs.gov/newsroom/example']);
const parsed=extractClaims(article,url,'Trump Accounts','2026-11-24');
assert.deepEqual(parsed.map(({id,value,qualifier})=>({id,value,qualifier})),[{id:'family',value:1e9,qualifier:'over'},{id:'deposits',value:9e9,qualifier:'over'}]);
const review=buildReview({snapshot:old,ledger:null,checkedAt:now,results:[{url,name:'Trump Accounts',html:article}]});
assert.equal(review.proposals.length,2);assert.equal(review.status,'attention');assert.equal(review.summary.newReports,1);
assert.equal(review.proposals.find(item=>item.metricId==='deposits').next.qualifier,'over');
assert.equal(old.metrics[0].qualifier,'nearly','Review generation does not mutate approved metrics');
assert.equal(old.metrics[1].value,6e8);
assert.ok(review.checks.every(check=>check.detailEs));assert.ok(review.announcements.every(item=>item.noteEs));
const approved=structuredClone(old);approved.metrics=review.proposals.map(item=>item.next);
const verified=buildReview({snapshot:approved,checkedAt:now,results:[{url,name:'Trump Accounts',html:article}]});
assert.equal(verified.proposals.length,0);assert.equal(verified.summary.claimsVerified,2);
const older='<time datetime="2026-10-07">October 7, 2026</time><p>Trump Accounts: more than $4.5 billion has been deposited into Trump Accounts.</p>';
assert.equal(buildReview({snapshot:approved,checkedAt:now,results:[{url:'https://www.whitehouse.gov/older',name:'Older source',html:older}]}).proposals.length,0,'An older report must not regress the national total');
for(const html of [article.replace('2026</div>','2027</div>'),article.replace('November 24, 2026','February 30, 2026')]){
 const report=buildReview({snapshot:old,checkedAt:now,results:[{url,name:'Bad date',html}]});assert.equal(report.proposals.length,0);assert.equal(report.status,'attention');
}
const failure=buildReview({snapshot:approved,checkedAt:now,results:[{url,name:'Unavailable',error:'HTTP 503'}]});assert.equal(failure.status,'attention');assert.equal(failure.summary.claimsVerified,0);assert.equal(failure.proposals.length,0);
assert.match(failure.checks[0].detailEs,/código HTTP 503/);
for(const reason of ['Source returned HTTP 403','fetch failed','Network unavailable','Source access was blocked or incomplete.','Source page exceeds the review size limit.','Too many source redirects.','Unexpected transport failure']){
 const detail=sourceFailureDetailEs(reason);assert.match(detail,/Se conservan las cifras aprobadas/);assert.doesNotMatch(detail,/Source returned|fetch failed|Network unavailable|Unexpected transport failure|Too many|size limit|blocked or incomplete/);
}
const conflict=article+'<p>Trump Accounts have total assets deposited in Trump Accounts to over $10 billion.</p>';
const ambiguous=buildReview({snapshot:old,checkedAt:now,results:[{url,name:'Conflicting page',html:conflict}]});assert.equal(ambiguous.proposals.length,0);assert.equal(ambiguous.summary.ambiguousReports,1);
const stock='<h1>SpaceX to Invest in the Next Generation of Americans</h1><div>November 25, 2026</div><p>SpaceX announced a commitment to contribute one newly issued share to every active Trump Account. Elon Musk will personally match the number of shares. The gifts are subject to approval.</p>';
const stockReview=buildReview({snapshot:old,checkedAt:now,results:[{url:'https://ir.spacex.com/updates/stock',name:'SpaceX',html:stock}]});assert.equal(stockReview.proposals.length,0);assert.equal(stockReview.announcements[0].kind,'stock');
assert.equal(extractClaims(article.replace('bring total assets','will bring total assets'),url,'Trump Accounts','2026-11-24').some(claim=>claim.id==='deposits'),false,'Future commitments are not reported deposits');
const dynamic=buildReview({snapshot:old,checkedAt:now,results:[{url:'https://ir.spacex.com/updates/default.aspx',name:'SpaceX',feed:true,requiresDiscoverableLinks:true,discovered:0,html:'<p>Dynamic updates</p>'}]});assert.equal(dynamic.status,'attention');
const emptyCoverage=buildReview({snapshot:old,checkedAt:now,results:[{url,name:'Reachable page',html:'<time datetime="2026-11-24">November 24, 2026</time><p>Trump Accounts guidance with no national figures.</p>'}]});assert.equal(emptyCoverage.status,'attention');assert.equal(emptyCoverage.summary.claimsVerified,0);assert.equal(emptyCoverage.summary.unverifiedClaims,2);
const approvedConflict=buildReview({snapshot:approved,checkedAt:now,results:[{url,name:'Conflicting page',html:conflict}]});assert.equal(approvedConflict.summary.claimsVerified,0,'A matching old sentence inside a conflicting page does not verify the claim');
const crossConflict=buildReview({snapshot:old,checkedAt:now,results:[{url,name:'A',html:article},{url:'https://home.treasury.gov/news/newer',name:'B',html:article.replace('over $9 billion','over $10 billion')}]});assert.equal(crossConflict.proposals.some(proposal=>proposal.metricId==='deposits'),false);assert.ok(crossConflict.summary.ambiguousReports>0);
const december='<h1>Trump Accounts Top $9 Billion</h1><time datetime="2026-12-01">December 1, 2026</time><p>Since launch, total assets deposited have soared past $9 billion.</p><p>Nearly 70 million Trump Accounts have been created, including more than 60 million through automatic enrollment.</p><p>Parents have claimed nearly 1 million accounts in just the past five days.</p><p>More than 27 million Trump Accounts already hold more than $9 billion in assets.</p><p>More than 3 million friends and family members have contributed more than $1 billion.</p><p>More than 100 companies — including Delta Air Lines and others — have committed to contributing to their employees’ accounts.</p>';
const decemberClaims=extractClaims(december,'https://www.whitehouse.gov/releases/2026/12/report/','White House','2026-12-01');
const claimsURL='https://trumpaccounts.gov/news/10-million-trump-accounts-claimed/';
const newsIndex='<a href=/news/10-million-trump-accounts-claimed/ class="story">Claiming milestone</a><a data-href=/news/invalid/>Other</a><a href=https://example.org/news/untrusted/>Other</a>';
assert.deepEqual(discoverLinks(newsIndex,'https://trumpaccounts.gov/'),[claimsURL]);
const dec14='<h1>Trump Accounts receive shares</h1><p>More than 28 million accounts now have over $10 billion in contributions</p><p>70 million accounts have been created for eligible American children.</p>';
const dec21='<time datetime="2026-12-21">December 21, 2026</time><p>Two shares went to more than 9 million claimed Trump Accounts.</p><p>More than $13 billion has been deposited into Trump Accounts.</p><p>More than 70 million children already have a Trump Account in their name, and over 30 million accounts already have funds waiting.</p>';
const dec22='<div>December 22, 2026</div><p>Trump Accounts announced that more than 10 million accounts have been claimed for American children across the country.</p><p>More than 70 million children have a Trump Account, and over $13 billion has been contributed to Trump Accounts to date.</p><p>One million accounts were claimed in one day.</p>';
const lateClaims=(html,date)=>extractClaims(html,claimsURL,'Trump Accounts',date).map(({id,value,qualifier})=>[id,value,qualifier]).sort();
assert.deepEqual(lateClaims(dec14,'2026-12-14'),[['accounts',70e6,'rounded'],['deposits',10e9,'over'],['funded',28e6,'over']]);
assert.deepEqual(lateClaims(dec21,'2026-12-21'),[['accounts',70e6,'over'],['deposits',13e9,'over'],['funded',30e6,'over']]);
assert.deepEqual(lateClaims(dec22,'2026-12-22'),[['accounts',70e6,'over'],['claimed',10e6,'over'],['deposits',13e9,'over']]);
assert.deepEqual(lateClaims('<p>Trump Accounts will receive $13 billion. Two shares went to more than 9 million claimed Trump Accounts. Over 1 million accounts have been claimed in one day.</p>','2026-12-22'),[]);
const whURL='https://www.whitehouse.gov/releases/2026/12/dec21/';
const refreshed={metrics:[...extractClaims(dec22,claimsURL,'Trump Accounts','2026-12-22'),...extractClaims(dec21,whURL,'White House','2026-12-21').filter(metric=>metric.id==='funded')]};
const superseded=buildReview({snapshot:refreshed,checkedAt:'2026-12-25T12:00:00Z',results:[
 {url:claimsURL,name:'Trump Accounts',html:dec22},
 {url:whURL,name:'White House',html:dec21},
 {url:'https://trumpaccounts.gov/news/dec21/',name:'Trump Accounts',html:dec21.replace('More than $13','$13')},
]});
assert.equal(superseded.summary.ambiguousReports,0,'Differently rounded older deposits must not invalidate an independent funded-account count');
assert.equal(superseded.summary.claimsVerified,4);
assert.equal(superseded.summary.proposedChanges,0);
assert.deepEqual(decemberClaims.map(({id,value,qualifier})=>({id,value,qualifier})),[{id:'deposits',value:9e9,qualifier:'over'},{id:'accounts',value:7e7,qualifier:'nearly'},{id:'automatic',value:6e7,qualifier:'over'},{id:'funded',value:27e6,qualifier:'over'},{id:'family',value:1e9,qualifier:'over'},{id:'companies',value:100,qualifier:'over'}]);
console.log('Passed source review: official discovery, dated qualifier changes, no older-report regression, review-only mutation, exact claim coverage, bilingual check notes, failure/ambiguous/future dates, dynamic feed limitations and stock commitments excluded from deposits.');
