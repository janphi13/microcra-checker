// MicroCRA EU CRA scope-checker core logic (shared by the CLI). MIT licence.
var CLASS1_ROUTE="Self-assessment (module A) only if you fully apply harmonised standards, common specifications or an EU cybersecurity certification scheme (at least 'substantial'); otherwise third-party assessment: EU-type examination (module B + C) or full quality assurance (module H) (Art. 32(2)).";
function evaluate(a){
  var r={inScope:"unknown",verdict:"",category:null,tags:[],points:[],route:"",missing:[]};
  var order=["market","commercial","type","connection","backend","oss","sector","critical","class2","class1","onmarket","size"];
  order.forEach(function(k){ if(!a[k]) r.missing.push(k); });
  if(a.sector && a.sector!=="none"){ r.inScope="no"; r.verdict="Likely OUT of CRA scope (sector exclusion)";
    var m={medical:"Art. 2(2)(a)/(b): medical devices and IVDs (Regulations (EU) 2017/745 and 2017/746)",vehicle:"Art. 2(2)(c): vehicles under Regulation (EU) 2019/2144",aviation:"Art. 2(3): products certified under Regulation (EU) 2018/1139",marine:"Art. 2(4): marine equipment under Directive 2014/90/EU",defence:"Art. 2(7): national security, defence or classified-information products"};
    r.points.push("Excluded by "+m[a.sector]+". Check that your sector rules really cover the product; components sold separately may still be in scope."); r.tags.push("Sector exclusion"); return r; }
  if(a.market==="no"){ r.inScope="no"; r.verdict="Likely OUT of scope (not made available on the EU market)"; r.points.push("The CRA applies to products made available on the EU market (Art. 2(1)). If you ever sell to EU users, re-run this check."); return r; }
  if(a.commercial==="no" || a.oss==="ossfree"){ r.inScope="no"; r.verdict="Likely OUT of scope (no commercial activity)";
    r.points.push("Products that are not supplied in the course of a commercial activity, including free and open-source software that is not monetised by its manufacturer, are not 'made available on the market' (Recitals 15–18).");
    r.points.push("Watch out: paid support above cost, a paid tier, ads, or requiring personal data for other purposes can make it commercial."); r.tags.push("Non-commercial"); return r; }
  if(a.type==="website"){ r.inScope="no"; r.verdict="Likely OUT of scope (website only)"; r.points.push("Websites that do not support the functionality of a product with digital elements are not covered (Recital 12)."); return r; }
  if(a.type==="saas" && a.backend!=="yes"){ r.inScope="no"; r.verdict="Likely OUT of CRA scope (pure SaaS) — check NIS2";
    r.points.push("Cloud services such as SaaS are covered by the NIS2 Directive (EU) 2022/2555, not by the CRA, unless they are the remote data processing solution of a product (Recital 12, Art. 3(2)).");
    r.points.push("If you also ship a mobile or desktop app, agent, plugin or device that needs this backend, re-run the check for that product."); r.tags.push("NIS2 instead"); return r; }
  if(a.connection==="no"){ r.inScope="no"; r.verdict="Likely OUT of scope (no data connection)"; r.points.push("The CRA covers products whose intended or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network (Art. 2(1)). Almost all apps and connected devices meet this test."); return r; }
  r.inScope = (a.market==="unsure") ? "likely" : "yes";
  r.verdict = (r.inScope==="yes") ? "IN SCOPE of the EU Cyber Resilience Act" : "LIKELY IN SCOPE (confirm whether you supply EU users)";
  if(a.critical==="yes"){ r.category="Critical (Annex IV)"; r.route="Third-party assessment. Until delegated acts require a European cybersecurity certificate (assurance level at least 'substantial'), the Class II procedures apply: module B + C or module H (Art. 8(1), Art. 32(3)-(4))."; }
  else if(a.class2==="yes"){ r.category="Important — Class II (Annex III)"; r.route="Third-party assessment: EU-type examination (module B + C), full quality assurance (module H), or an EU cybersecurity certification scheme at least 'substantial' (Art. 32(3))."; }
  else if(a.class1==="yes"){ r.category="Important — Class I (Annex III)"; r.route=CLASS1_ROUTE; }
  else { r.category="Default (not listed in Annex III or IV)"; r.route="Self-assessment by internal control (module A, Annex VIII) is allowed (Art. 32(1)(a))."; }
  r.tags.push(r.category);
  if(a.backend==="yes" || a.type==="saas"){ r.points.push("Your backend/cloud that the product needs is a remote data processing solution and is in scope together with the product (Art. 3(1)–(2))."); r.tags.push("Backend in scope"); }
  if(a.oss==="ossmonetised"){ r.points.push("Monetised open source counts as commercial activity (Recital 15)."); }
  r.points.push("NOW (since 11 Sep 2026): report actively exploited vulnerabilities and severe incidents via the ENISA Single Reporting Platform — 24h early warning, 72h notification, 14-day (vulnerability) / 1-month (incident) final report (Art. 14, Art. 71(2)). Inform impacted users (Art. 14(8)).");
  if(a.onmarket==="yes"){ r.points.push("Already on the market: Article 14 reporting applies to your existing products too (Art. 69(3)). The other requirements apply to products placed on the market before 11 Dec 2027 only if they are substantially modified after that date (Art. 69(2))."); r.tags.push("Reporting applies now"); }
  else { r.points.push("Launching later: if you place it on the market from 11 Dec 2027, it must meet all Annex I requirements, carry CE marking and have technical documentation and an EU declaration of conformity."); }
  r.points.push("BY 11 DEC 2027: Annex I Part I (security properties) and Part II (vulnerability handling: SBOM covering at least top-level dependencies, coordinated vulnerability disclosure policy, contact address, free security updates) + technical documentation (Annex VII) + EU declaration of conformity (Annex V) + support period of at least 5 years (Art. 13).");
  if(a.size==="micro"){ r.points.push("Micro/small enterprise: you may use the Commission's simplified technical documentation format (Art. 33(5)), and you are not fined for missing the 24-hour early-warning deadline (Art. 64(10)(a)) — the obligation itself still applies."); r.tags.push("Micro/small relief"); }
  return r;
}
var LABELS={market:"EU market",commercial:"Commercial activity",type:"Product type",connection:"Data connection",backend:"Own backend needed",oss:"Open source",sector:"Other EU regime",critical:"Annex IV critical",class2:"Annex III Class II",class1:"Annex III Class I",onmarket:"Already on market",size:"Company size"};
function resultCategory(a,r){
  if(r.inScope==="no"){
    if(a.sector && a.sector!=="none") return "out_sector_exclusion";
    if(a.market==="no") return "out_not_eu_market";
    if(a.commercial==="no" || a.oss==="ossfree") return "out_non_commercial";
    if(a.type==="website") return "out_website_only";
    if(a.type==="saas" && a.backend!=="yes") return "out_pure_saas";
    return "out_no_connection";
  }
  var c=r.category||"";
  var k=c.indexOf("Critical")===0?"critical":c.indexOf("Important — Class II")===0?"class_ii":c.indexOf("Important — Class I")===0?"class_i":"default";
  return (r.inScope==="likely"?"likely_in_scope_":"in_scope_")+k;
}

if (typeof module !== "undefined") { module.exports = { evaluate: evaluate, resultCategory: resultCategory }; }
