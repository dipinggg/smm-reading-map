window.TOPIC={
id:"m3-targeting", module:"m3", file:"m3-targeting.html", session:"S23",
title:"Targeting",
centre:["Targeting","on Meta"],
lede:"How to decide who sees a Facebook or Instagram ad: segment before you target, use location, age and interests, reach your own customers with custom audiences and exclusions, find new ones with lookalikes, understand Advantage+ audience, and know the limits set by teen safety, special ad categories and privacy law.",
coursePlan:"S23 · lab. Audience definition, exclusions, lookalikes, and the shrinking-signal reality after platform privacy changes. Before class: Meta help pages on audiences. Activity: targeting defence, where each team defends its audience against one rival team arguing it is too broad and another arguing it is too narrow.",
tierText:["Syllabus books: Tuten & Solomon Ch 3 on segmentation and social media segments (pp. 72–83) and Ch 2 on profiling the target audience (p. 44); Zahay Ch 3, Identifying Target Audiences, by section.","Other chapters and books: Kotler & Keller on the bases for segmenting consumer markets and on choosing target segments.","Meta's audience pages (custom, lookalike, Advantage+ audience, teens, special ad categories), Apple's 2021 tracking rule and India's DPDP Rules, checked November 2026."],
tierIntro:["The syllabus books. Tuten &amp; Solomon give the segmentation bases and the social media segments; Zahay's Ch 3 covers targeting on social platforms.","Classic segmentation theory: what makes a segment worth targeting.","How targeting works in Ads Manager today, and the rules that limit it. Links checked on 2 November 2026."],
routeTitle:"Six stops, from a segment to the limits",
routeIntro:"From the book's segmentation bases to Meta's audience tools, ending with the rules. The loop: the limits send you back to better segmentation.",
flowLabel:"Teaching order",
loopLabel:"Limits push you back to better segments",
skimTitle:"What to read, skim and skip for this topic",
skimIntro:"Tuten &amp; Solomon pp. 44 and 72–83, broken into paragraphs, figures and tables. Zahay's Ch 3 is listed by section.",
skimNote:"<b>Zahay chapter 3 is section-level only</b> (start pages from your contents scan). Neither book describes Meta's audience tools; they are Tier 3.",
plan:[
 {tier:1,when:"Sitting 1 · about {min:tut} min · Tier 1",text:"Tuten &amp; Solomon Ch 3 <span class=\"ref\">pp. 72–83</span> with the skim guide, then Ch 2 <span class=\"ref\">p. 44</span>."},
 {tier:1,when:"Sitting 2 · about {min:zah} min · Tier 1",text:"Zahay Ch 3 <span class=\"ref\">pp. 44–59</span>: the targeting process, targeting ads and posts on social platforms, and best practices."},
 {tier:2,when:"Sitting 3 · about 40 min · Tier 2",text:"Kotler &amp; Keller <span class=\"ref\">p. 214</span> (bases for segmenting), then <span class=\"ref\">pp. 231–232</span> (market targeting and the five criteria)."},
 {tier:3,when:"Sitting 4 · about 40 min · Tier 3",text:"Meta's pages on custom audiences, lookalikes, Advantage+ audience and advertising to teens. Open an ad set in draft and look at the Audience section."}],
stops:[
 {id:1,name:"Segment before you target",short:["Segment","first"],
  plain:"Divide people into groups with shared needs, pick the groups worth serving, then describe them in a way Ads Manager understands.",
  learn:[["Market segmentation divides a market into distinct groups with common needs and characteristics.","Tuten p. 73"],["Not all social media users are the same; there are segments within social consumers.","Tuten p. 72"],["A useful segment is measurable, substantial, accessible, differentiable and actionable.","Kotler pp. 231–232"],["Profile the audience beyond demographics: how they take part, which channels, which devices.","Tuten p. 44"],["Zahay: the importance of targeting, and the targeting process in SMM.","Zahay pp. 44–55"]],
  ask:"What makes a market segment worth targeting? Apply the five criteria to college students in Bengaluru for a food-delivery app.",
  map:{t1:["Tuten p. 73","Zahay pp. 45–55"],t2:["Kotler pp. 231–232"],t3:["Meta: ad set audience"]}},
 {id:2,name:"Location, age and interests",short:["Core","targeting"],
  plain:"The basic settings: where people are, how old they are, and what they show interest in. Each matches a segmentation base from the book.",
  learn:[["Geographic segmentation: by region, country or city; GPS makes local targeting possible.","Tuten p. 73"],["Demographic segmentation: age, gender, income, education, life cycle (the Huggies example).","Tuten pp. 73–74"],["Psychographic and benefit segmentation: personality, lifestyle, benefits sought.","Tuten pp. 74–75"],["Behavioural targeting serves ads based on online behaviour, using cookies and ad networks.","Tuten pp. 76–77"],["At the ad set level you choose the audience: demographics, interests, behaviours, custom audiences.","Meta Help, checked Nov 2026"]],
  ask:"Match Tuten & Solomon's segmentation bases to Meta's targeting options, with an example for each.",
  map:{t1:["Tuten pp. 73–77"],t2:["Kotler p. 214"],t3:["Meta: detailed targeting"]}},
 {id:3,name:"Custom audiences and exclusions",short:["Custom &","exclusions"],
  plain:"A custom audience is people who already know you: site visitors, customers, people who watched or engaged. You can also exclude them, so you don't pay to reach people you already have.",
  learn:[["Types: website (via the Meta pixel), app activity, catalogue, customer list, offline activity.","Meta Help, checked Nov 2026"],["Engagement types: video, lead form, Instant Experience, shopping, Instagram account, events, Facebook Page, Marketplace listings.","Meta Help, checked Nov 2026"],["Up to 500 custom audiences per ad account; an exclusion-only customer list is also possible.","Meta Help, checked Nov 2026"],["In Advantage+ audience, custom audience exclusions are always controls, never suggestions.","Meta Help, checked Nov 2026"],["Heavy users matter: the 80/20 rule.","Tuten p. 76"]],
  ask:"Why would a brand exclude its existing customers from an ad set? Give an example where it would include them instead.",
  map:{t1:["Tuten p. 76"],t2:["Kotler p. 214"],t3:["Custom audiences"]}},
 {id:4,name:"Lookalike audiences",short:["Look-","alikes"],
  plain:"A lookalike audience finds new people who resemble a source audience, such as your best customers. The source quality matters more than its size.",
  learn:[["Meta uses demographics, interests and behaviours of the source audience to find similar new people.","Meta Help, checked Nov 2026"],["A smaller percentage matches the source more closely; a larger one is broader.","Meta Help, checked Nov 2026"],["The source needs at least 100 people; Meta suggests 1,000 to 5,000. People in the source are excluded.","Meta Help, checked Nov 2026"],["A source of your best customers may work better than all customers.","Meta Help, checked Nov 2026"],["Advantage+ lookalike may reach beyond the chosen percentage if results look better.","Meta Help, checked Nov 2026"]],
  ask:"Explain how a lookalike audience is built. Why might a 1% lookalike of top buyers beat a 10% lookalike of all buyers?",
  map:{t1:["Zahay pp. 56–58"],t2:["Kotler p. 231"],t3:["Lookalike audiences"]}},
 {id:5,name:"Advantage+ audience",short:["Suggestions","& controls"],
  plain:"Meta now prefers to find the audience itself. Most of your settings become suggestions; only a few stay as hard limits.",
  learn:[["Advantage+ audience uses Meta's AI to find the audience, from signals such as past conversions, pixel data and ad interactions.","Meta Help, checked Nov 2026"],["Most settings are suggestions; controls limit ads by location, minimum age, custom audience exclusions and language.","Meta Help, checked Nov 2026"],["Choosing “Further limit the reach of your ads” returns to manual settings.","Meta Help, checked Nov 2026"],["Meta claims lower cost per result (7.2% to 14.8% by objective) but does not recommend it for retargeting.","Meta Help, checked Nov 2026"],["Since iOS 14.5 (26 April 2021), iPhone apps must ask permission before tracking people across other apps.","MacRumors, Apr 2021"]],
  ask:"What is the difference between a suggestion and a control in Advantage+ audience? Why has Meta moved this way?",
  map:{t1:["Zahay p. 59","Tuten p. 77"],t2:["Kotler p. 214"],t3:["Advantage+ audience","Apple ATT, 2021"]}},
 {id:6,name:"Limits: teens, sensitive ads, privacy",short:["Limits &","privacy"],
  plain:"Some targeting is not allowed. Ads to teens, ads for housing, jobs, finance or politics, and India's new data law all narrow what you can do.",
  learn:[["To teens, Meta does not allow gender, interests, small-area locations, custom audiences or lookalikes. The minimum age is 13.","Meta Help, checked Nov 2026"],["Special ad categories: housing, employment, financial products and services, and social issues, elections or politics.","Meta for Developers, May 2026"],["Housing, employment and finance ads have restricted targeting; political and social-issue ads need authorisation.","Meta for Developers, May 2026"],["India's DPDP framework bars tracking, behavioural monitoring and targeted ads aimed at children; most duties apply from 14 May 2027.","AMS Shardul, Nov 2025"],["Behavioural targeting raised privacy concerns early; the industry chose self-regulation.","Tuten p. 77"]],
  ask:"Which targeting options are unavailable when advertising to teens on Meta, and why? How does India's DPDP framework add to this?",
  map:{t1:["Tuten p. 77"],t2:["Kotler p. 232"],t3:["Teens rules","Special categories"]},
  elsewhere:"Module 5 (S32–S40) covers privacy law, including the DPDP Act, in depth."}
],
links:[
 {a:1,b:2,text:"Each segmentation base becomes a targeting setting (Tuten pp. 73–77)."},
 {a:2,b:3,text:"Behavioural targeting grew into custom audiences built on your own data."},
 {a:3,b:4,text:"A custom audience is the source for a lookalike (Meta Help)."},
 {a:4,b:5,text:"Advantage+ treats lookalikes and interests as suggestions (Meta Help)."},
 {a:6,b:1,loop:true,text:"When targeting is limited, a sharper segment and better creative do more of the work."}
],
books:{
 TUT1:{label:"Tuten & Solomon, Social Media Marketing, 1st ed.",sub:"Pearson, 2014 · your PDF in SMM › Books",short:"Tuten & Solomon",skim:"tut"},
 ZAH:{label:"Zahay, Roberts, Parker, Barker & Barker, Social Media Marketing: A Strategic Approach, 3rd ed.",sub:"Cengage, 2023 · sections from your contents scan",short:"Zahay et al.",skim:"zah"},
 KOT:{label:"Kotler & Keller, Marketing Management, 14th ed.",sub:"Pearson, 2012 · your PDF in BGS › Resources",short:"Kotler & Keller"}
},
readings:[
 {id:"t1-tut-seg",tier:1,book:"TUT1",where:"Ch 3",title:"Market Segmentation: Slicing the Social Media Pie · geographic, demographic, psychographic, benefit and behavioural segmentation",pages:"pp. 72–77",why:"The bases every targeting setting comes from.",st:[1,2,3,6]},
 {id:"t1-tut-ssg",tier:1,book:"TUT1",where:"Ch 3",title:"Social Media Segments · Social Technographics (Fig. 3) · Pew Internet Technology Types (Table 3) · Anderson Analytics (Fig. 4) · Microblog User Types",pages:"pp. 77–83",why:"Segments by how people use social media.",st:[1]},
 {id:"t1-tut-prof",tier:1,book:"TUT1",where:"Ch 2",title:"Profile the Target Audience of Social Consumers",pages:"p. 44",why:"Go beyond demographics: participation, channels, devices.",st:[1]},
 {id:"t1-zah-imp",tier:1,book:"ZAH",where:"Ch 3",title:"The Importance of Targeting in SMM",pages:"p. 44",why:"Section-level only.",st:[1]},
 {id:"t1-zah-proc",tier:1,book:"ZAH",where:"Ch 3",title:"The Targeting Process in SMM",pages:"pp. 45–55",why:"The course's read-first for this topic. Section-level only.",st:[1,2]},
 {id:"t1-zah-ads",tier:1,book:"ZAH",where:"Ch 3",title:"Targeting Ads and Posts on Social Platforms",pages:"pp. 56–58",why:"Section-level only.",st:[2,3,4]},
 {id:"t1-zah-bp",tier:1,book:"ZAH",where:"Ch 3",title:"Best Practices for Targeting Branded Posts",pages:"p. 59",why:"Section-level only.",st:[5]},
 {id:"t2-kot-bases",tier:2,book:"KOT",where:"Ch 8",title:"Bases for Segmenting Consumer Markets: descriptive (geographic, demographic, psychographic) and behavioural; Table 8.1",pages:"p. 214",why:"Kotler &amp; Keller's two broad groups of variables.",st:[2]},
 {id:"t2-kot-target",tier:2,book:"KOT",where:"Ch 8",title:"Market Targeting · Effective Segmentation Criteria · Porter's five forces for segment attractiveness",pages:"pp. 231–232",why:"Measurable, substantial, accessible, differentiable, actionable.",st:[1,6]},
 {id:"t3-ca",tier:3,group:"Meta's audience tools",title:"About custom audiences",src:"Meta Business Help Centre",date:"checked 2 Nov 2026",url:"https://www.facebook.com/business/help/744354708981227",why:"Every type of custom audience, the 500-per-account limit, and exclusion-only audiences.",st:[3]},
 {id:"t3-lal",tier:3,group:"Meta's audience tools",title:"About lookalike audiences · Create a lookalike audience",src:"Meta Business Help Centre",date:"checked 2 Nov 2026",url:"https://www.facebook.com/business/help/164749007013531",why:"How lookalikes are built; source size (at least 100, ideally 1,000–5,000); the percentage slider.",st:[4]},
 {id:"t3-advaud",tier:3,group:"Meta's audience tools",title:"About Advantage+ audience",src:"Meta Business Help Centre",date:"checked 2 Nov 2026",url:"https://www.facebook.com/business/help/273363992030035",why:"How Meta's AI finds the audience, Meta's own cost claims, and when not to use it.",st:[5]},
 {id:"t3-settings",tier:3,group:"Meta's audience tools",title:"Choose audience settings in Advantage+ campaigns",src:"Meta Business Help Centre",date:"checked 2 Nov 2026",url:"https://www.facebook.com/business/help/25941857932125812",why:"Controls (location, minimum age, custom audience exclusions, languages) versus suggestions (custom audiences, age, gender, detailed targeting).",st:[3,5]},
 {id:"t3-teens",tier:3,group:"Limits and privacy",title:"About advertising to teens",src:"Meta Business Help Centre",date:"checked 2 Nov 2026",url:"https://www.facebook.com/business/help/229435355723442",why:"The options removed for audiences under 18, worldwide and in the EU.",st:[6]},
 {id:"t3-sac",tier:3,group:"Limits and privacy",title:"Special Ad Categories",src:"Meta for Developers",date:"updated 21 May 2026",url:"https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category",why:"Housing, employment, financial products and services, and issues, elections and politics; restricted targeting and authorisation.",st:[6]},
 {id:"t3-att",tier:3,group:"Limits and privacy",title:"Apps must adhere to App Tracking Transparency rules starting April 26",src:"MacRumors",date:"20 Apr 2021",url:"https://macrumors.com/2021/04/20/app-tracking-transparency-april-26-enforcement",why:"The start of the “shrinking signal”: iPhone users could refuse cross-app tracking.",st:[5]},
 {id:"t3-dpdp",tier:3,group:"Limits and privacy",title:"Enforcement of the DPDP Act and notification of the DPDP Rules",src:"AMS Shardul",date:"Nov 2025",url:"https://www.amsshardul.com/insight/enforcement-of-the-dpdp-act-and-notification-of-the-dpdp-rules/",why:"Notified 14 November 2025; phased dates; verifiable parental consent and the bar on targeted ads at children from 14 May 2027.",st:[6]}
],
skim:[
 {key:"tut",tab:"Tuten & Solomon · pp. 44, 72–83",label:"Tuten & Solomon, Social Media Marketing, 1st ed. · Ch 2 p. 44 and Ch 3 segmentation and social media segments",note:"Printed page numbers. In your PDF, add 5 (book p. 72 = PDF p. 77).",
 pages:[
  {p:"44",h:"Ch 2 · Profile the target audience",s:[1],b:[
   {a:"skip",w:"Objective-and-task budgeting and Table 2.",t:"On the S21 page."},
   {a:"read",f:1,w:"“Profile the Target Audience of Social Consumers”: paras 1–3.",t:"Go beyond demographics: how much people take part, which channels and communities, how they behave there, which devices. Plot a typical day online."}]},
  {p:"72",h:"Ch 3 · Market segmentation begins",s:[1],b:[
   {a:"skip",w:"Validation impulse and the contact-comfort box.",t:"Motives for using social media; not targeting."},
   {a:"read",f:1,w:"“Market Segmentation: Slicing the Social Media Pie”: first paragraph.",t:"Social media works only if it reaches the right people; there are segments within social consumers."}]},
  {p:"73",h:"Ch 3 · Geographic and demographic segmentation",s:[1,2],b:[
   {a:"read",f:1,w:"Para 1: the definition of market segmentation.",t:"Dividing a market into distinct groups with common needs and characteristics.",s:[1]},
   {a:"read",f:1,w:"“Geographic Segmentation”.",t:"By region, country, market size, density or climate. GPS and check-ins let local businesses target people nearby.",s:[2]},
   {a:"read",w:"“Demographic Segmentation”: the definition.",t:"Age, gender, income, ethnic background, education, family life cycle, occupation.",s:[2]}]},
  {p:"74",h:"Ch 3 · Demographic (Huggies) · psychographic",s:[2],b:[
   {a:"skim",w:"The Huggies MomInspired example.",t:"Using demographic knowledge to understand needs, not just facts."},
   {a:"read",f:1,w:"“Psychographic Segmentation”.",t:"Personality, motives, lifestyles, attitudes and opinions; the richest picture of a segment (BMW's segments)."},
   {a:"skim",w:"Greeting cards and Hallmark's Alternative Seekers.",t:"Ends on p. 75."}]},
  {p:"75",h:"Ch 3 · Benefit segmentation",s:[2],b:[
   {a:"read",f:1,w:"“Benefit Segmentation”.",t:"Groups people by the benefits they seek; with brands on social media, a relationship (lovemarks) or help managing life (brand butlers)."},
   {a:"skip",w:"Box: Edward Norton and Crowdrise.",t:"A fundraising story; not targeting."}]},
  {p:"76",h:"Ch 3 · Deals · behavioural segmentation",s:[2,3],b:[
   {a:"skim",w:"Para 2: saving money; JetBlue's targeted $10 fares; Subway's promotion that scaled too fast.",t:"JetBlue targeted fans and people with vacation-related status messages.",s:[2]},
   {a:"read",f:1,w:"“Behavioral Segmentation”: paras 1–2.",t:"Groups by how people act towards a brand. The 80/20 rule: 20% of customers buy 80% of the product; heavy users also talk about it most.",s:[3]},
   {a:"read",f:1,w:"Para 3: behavioural targeting.",t:"Delivering display ads based on online behaviour, using software, analytics, cookies and IP addresses.",s:[2]}]},
  {p:"77",h:"Ch 3 · Ad networks · privacy · social media segments",s:[1,6],b:[
   {a:"read",f:1,w:"Paras 1–3: ad networks, cookies and privacy.",t:"Ad networks track searches and visits with cookies. Privacy concerns led to self-regulation and the IAB's seven principles; marketers fear raising “privacy salience”.",s:[6]},
   {a:"read",w:"“Social Media Segments”.",t:"Who takes part, in which communities, and why. Gartner: half of social media campaigns fail, often because the strategy doesn't match the audience.",s:[1]}]},
  {p:"78",h:"Ch 3 · Social technographics",s:[1],b:[
   {a:"read",f:1,w:"“Social Technographics”: creators, conversationalists, critics, collectors.",t:"Forrester's ladder by level of involvement: creators 24%, conversationalists 33%, critics 37%, collectors 20% (Forrester's US figures of the time)."}]},
  {p:"79",h:"Ch 3 · Joiners · Fig. 3",s:[1],b:[
   {a:"read",w:"Joiners.",t:"59%: people who keep a profile on social networks and visit regularly."},
   {a:"glance",f:1,w:"Fig. 3, Social Technographic Ladder.",t:"Creators to inactives, with the activities that define each rung."}]},
  {p:"80",h:"Ch 3 · Spectators, inactives · matching tactics",s:[1],b:[
   {a:"read",w:"Spectators and inactives.",t:"Spectators (about 70%) mainly read and watch; inactives (about 17%) are online but not social."},
   {a:"read",f:1,w:"Paras on matching tactics to types.",t:"Don't ask spectators to upload videos. Unilever's creators-only contest left out about 76% of its audience; Crash the Super Bowl offered a role for each type."},
   {a:"skim",w:"“Pew Internet Technology Types”: intro.",t:"Runs to p. 81."}]},
  {p:"81",h:"Ch 3 · Table 3, Pew technology types",s:[1],b:[
   {a:"glance",w:"Table 3.",t:"Ten US types, five motivated by mobility and five stationary.",o:"A 2009 US typology; skim for the idea only."},
   {a:"read",w:"Para under the table.",t:"Target those with positive views of mobility; they use social media most."}]},
  {p:"82",h:"Ch 3 · Anderson Analytics · microblog user types",s:[1],b:[
   {a:"skim",w:"“Anderson Analytics: Users and Nonusers” and Fig. 4.",t:"Segments by benefits and barriers; the concerned worry about privacy and cyberbullying."},
   {a:"skim",w:"“Microblog User Types”.",t:"Hillstrom: the Pareto principle in tweeting."}]},
  {p:"83",h:"Ch 3 · Microblog types · summary",s:[1],b:[
   {a:"skim",w:"Para 1: four user types.",t:"25% of users made over 80% of posts; elite, difference makers, knowledge seekers, attention seekers."},
   {a:"read",w:"Chapter summary: the segmentation answer.",t:"Traditional bases still apply on social media; geographic targeting suits local businesses."}]}
 ]},
 {key:"zah",tab:"Zahay et al. · Ch 3 sections",label:"Zahay et al., Social Media Marketing: A Strategic Approach, 3rd ed. · Ch 3 Identifying Target Audiences",note:"Start pages from your contents scan. The text of this chapter has not been checked.",
 pages:[
  {p:"44",pl:"p. 44",h:"Ch 3 · The Importance of Targeting in SMM",s:[1],b:[{a:"read",m:2,w:"Whole section.",t:"Section-level only."}]},
  {p:"45-55",pl:"pp. 45–55",h:"Ch 3 · The Targeting Process in SMM",s:[1,2],b:[{a:"read",f:1,m:20,w:"Whole section.",t:"Section-level only. The course's read-first."}]},
  {p:"56-58",pl:"pp. 56–58",h:"Ch 3 · Targeting Ads and Posts on Social Platforms",s:[2,3,4],b:[{a:"read",f:1,m:6,w:"Whole section.",t:"Section-level only. Compare with Meta's current options."}]},
  {p:"59",pl:"p. 59",h:"Ch 3 · Best Practices for Targeting Branded Posts",s:[5],b:[{a:"read",m:2,w:"Whole section.",t:"Section-level only."}]}
 ]}
],
extras:[
 {id:"defence",nav:"Targeting defence",eyebrow:"For the class activity",title:"Too broad, too narrow, or about right?",intro:"Questions for the rival teams in the targeting defence. Each is tied to a source so the debate stays on evidence.",
 html:'<div class="tablewrap"><table><thead><tr><th>If the rival says…</th><th>Ask the defending team</th><th>Source to check</th></tr></thead><tbody>'+
 '<tr><td>“Too broad”</td><td>Is the segment differentiable? Would these people respond differently from everyone else?</td><td>Kotler &amp; Keller pp. 231–232</td></tr>'+
 '<tr><td>“Too broad”</td><td>Who did you exclude, and why? Existing customers? Recent buyers?</td><td>Meta: custom audiences; exclusions are always controls</td></tr>'+
 '<tr><td>“Too narrow”</td><td>Is it substantial: big enough to be worth an ad set?</td><td>Kotler &amp; Keller p. 231</td></tr>'+
 '<tr><td>“Too narrow”</td><td>Are you stacking interests that Advantage+ would treat as suggestions anyway?</td><td>Meta: Advantage+ audience settings</td></tr>'+
 '<tr><td>“Wrong people”</td><td>Does the audience match how they use social media (creators, joiners, spectators)?</td><td>Tuten &amp; Solomon p. 80</td></tr>'+
 '<tr><td>“Not allowed”</td><td>Could the audience include under-18s, or is this a special ad category?</td><td>Meta: teens; Special Ad Categories</td></tr>'+
 '</tbody></table></div>'},
 {id:"map",nav:"Book to Ads Manager",eyebrow:"Board summary",title:"From the book's segmentation bases to Meta's settings",intro:"Tuten &amp; Solomon pp. 73–77 on the left; Meta's help pages (checked 2 November 2026) on the right.",
 html:'<div class="tablewrap"><table><thead><tr><th>Book base</th><th>Book example</th><th>Meta setting</th><th>A limit to know</th></tr></thead><tbody>'+
 '<tr><td>Geographic</td><td>Foursquare check-ins for local shops</td><td>Location (country, region, city, smaller areas)</td><td>No areas smaller than cities for teens</td></tr>'+
 '<tr><td>Demographic</td><td>Huggies and young mothers</td><td>Age, gender, demographic detailed targeting</td><td>Often a suggestion, not a control, in Advantage+</td></tr>'+
 '<tr><td>Psychographic / benefit</td><td>BMW\'s lifestyle segments</td><td>Interests (detailed targeting)</td><td>Advantage+ may go beyond them</td></tr>'+
 '<tr><td>Behavioural</td><td>The 80/20 rule; behavioural targeting</td><td>Behaviours; custom audiences; lookalikes</td><td>Restricted for housing, jobs and finance ads</td></tr>'+
 '</tbody></table></div>'}
],
notes:[
 "<b>Checked against your copies.</b> Every Tuten &amp; Solomon page in this guide was read from the PDF in SMM › Books (PDF page = book page + 5). Kotler &amp; Keller pages were checked in the PDF (PDF page = book page + 23). Zahay entries are start pages from your contents scan.",
 "<b>Old percentages.</b> The technographics shares (creators 24%, joiners 59% and so on) and the Pew types are US figures from about 2009–2011. Teach the ladder, not the numbers.",
 "<b>Meta's own claims.</b> The 7.2%–14.8% lower cost per result for Advantage+ audience is Meta's figure, not an independent test. Say so in class.",
 "<b>One honest gap.</b> Neither syllabus book describes custom audiences, lookalikes or Advantage+. Those come from Meta's help pages, read on 2 November 2026."
],
footer:"Module 3 · S23. Page numbers checked November 2026. Meta's audience settings change often; check before class."
};
