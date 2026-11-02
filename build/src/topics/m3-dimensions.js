window.TOPIC={
id:"m3-dimensions", module:"m3", file:"m3-dimensions.html", session:"S24",
title:"Dimensions",
centre:["Ad","dimensions"],
lede:"The sizes and limits every Facebook and Instagram ad must meet: aspect ratios by placement, pixel sizes, safe zones, text lengths, file types and video lengths, and a simple audit to check each creative before it goes into a campaign.",
coursePlan:"S24 · lab. The current specification sheet applied: aspect ratios, safe zones, text limits, file sizes. Before class: bring all creatives from Module 2. Activity: SM-A5 completed, with a spec-compliance audit that checks every asset against the current published ad specifications.",
tierText:["Neither syllabus book covers ad dimensions, so Meta's own spec pages are the primary reading here, with Zahay's advertising formats section as the closest book pages.","Other chapters and books: Kotler & Keller on how people read an ad (picture, headline, copy) and what makes a page attractive and easy to use.","Related current sources: Meta on how ad quality is judged, Instagram's 2025 grid change and the Ad Library for real examples."],
tierIntro:["Meta's Ads Guide and help pages, read on 2 November 2026. Specs change every few months, so this page dates every figure.","Classic design advice that explains why the specs exist.","Context for the specs. Links checked on 2 November 2026."],
routeTitle:"Six stops, from the shape to the audit",
routeIntro:"Shape first, then pixels, then the safe zone, then words, then the file. The last stop turns the five into a checklist for SM-A5; the loop sends failed assets back to the start.",
flowLabel:"Audit order",
loopLabel:"A failed check sends the asset back",
skimTitle:"What to read on each spec page",
skimIntro:"Meta's eight Ads Guide pages and three help pages, broken into the parts that matter for the audit. Read them in Ads Manager's own order: shape, pixels, safe zone, text, file.",
skimNote:"<b>These are web pages, not book pages.</b> The numbers are as Meta showed them on 2 November 2026; Meta also shows slightly different text limits for different placements and objectives. Zahay pp. 110–115 are section-level only.",
skimEmpty:{},
plan:[
 {tier:1,when:"Sitting 1 · about {min:meta} min · Tier 1",text:"Meta's spec pages in the skim guide, in order. Keep the aspect-ratio help page open beside you: it is the master list."},
 {tier:1,when:"Sitting 2 · about {min:zah} min · Tier 1",text:"Zahay Ch 6, social media advertising formats <span class=\"ref\">pp. 110–115</span>, for the formats behind the sizes."},
 {tier:2,when:"Sitting 3 · about 20 min · Tier 2",text:"Kotler &amp; Keller <span class=\"ref\">p. 508</span> (picture, headline, copy) and <span class=\"ref\">p. 542</span> (the 7Cs; clean, readable, good use of colour)."},
 {tier:3,when:"Sitting 4 · about 20 min · Tier 3",text:"Meta on ad quality (too much text in the image), then pick three real ads in the Ad Library and check them against the specs."}],
stops:[
 {id:1,name:"Aspect ratios by placement",short:["Aspect","ratios"],
  plain:"Each placement shows ads in a shape. Four shapes cover almost everything: 1:1 square, 4:5 portrait, 9:16 full-screen and 1.91:1 landscape.",
  learn:[["Facebook Feed: 4:5 recommended for images and videos.","Meta Help, checked Nov 2026"],["Instagram Feed: 4:5 recommended for images, 9:16 for videos.","Meta Help, checked Nov 2026"],["Stories, Reels and WhatsApp Status: 9:16 recommended.","Meta Help, checked Nov 2026"],["Facebook Marketplace: 1:1. Facebook right column: 1.91:1.","Meta Help, checked Nov 2026"],["On computers, Facebook Feed shows video at 1:1, so a 4:5 video may get black bars.","Meta Help, checked Nov 2026"]],
  ask:"Which aspect ratio would you design for if one image must run in Facebook Feed, Instagram Feed and Instagram Stories? What would you lose?",
  map:{t1:["Meta: ratios by placement","Zahay pp. 110–115"],t2:["Kotler p. 542"],t3:["Instagram grid, 2025"]}},
 {id:2,name:"Pixels and minimum sizes",short:["Pixels","& sizes"],
  plain:"Bigger is safer. Meta recommends 1440 pixels wide for feed and full-screen ads and sets lower minimums below which ads look blurred.",
  learn:[["Recommended: Facebook and Instagram Feed images 1440 × 1800 (4:5); Stories and Reels 1440 × 2560 (9:16).","Meta Ads Guide, checked Nov 2026"],["Carousel cards: at least 1080 × 1080 (1:1).","Meta Ads Guide, checked Nov 2026"],["Minimums: Facebook Feed 1080 × 1080 for 1:1 and 1440 × 1800 for 4:5; Marketplace and right column 1200 × 1200.","Meta Help, checked Nov 2026"],["Meta: use “the highest-resolution images available”; these are minimums only.","Meta Help, checked Nov 2026"],["Aspect-ratio tolerance: 3% on Facebook Feed, 1% on Instagram.","Meta Ads Guide, checked Nov 2026"]],
  ask:"A team's Instagram story asset is 720 × 1280. Does it meet Meta's recommendation? What should they do?",
  map:{t1:["Meta: minimum pixels","Meta: image specs"],t2:["Kotler p. 508"],t3:["Ad Library check"]}},
 {id:3,name:"Safe zones",short:["Safe","zones"],
  plain:"In full-screen placements the app covers the edges with the profile name, buttons and captions. Keep text and logos inside the safe zone.",
  learn:[["For 9:16 ads, keep about 14% at the top, 35% at the bottom and 6% at each side free of text, logos and key elements.","Meta Ads Guide, checked Nov 2026"],["For Instagram Feed ads in 1:1 or 4:5, keep the bottom and side edges clear.","Meta Help, checked Nov 2026"],["Reels ads with disclaimers: leave the bottom 40% clear.","Meta Help, checked Nov 2026"],["On screens taller than 9:16, Meta may zoom the creative (cropping outside the safe zone) or add black bars.","Meta Help, checked Nov 2026"],["Ads Manager can show the safe zone as a yellow overlay.","Meta Help, checked Nov 2026"]],
  ask:"On a 1440 × 2560 Reels ad, how many pixels at the top and bottom should stay free of text? Show the working.",
  map:{t1:["Meta: text overlays and safe zones"],t2:["Kotler p. 508"],t3:["Meta: ad quality"]}},
 {id:4,name:"Text limits",short:["Text","limits"],
  plain:"Ads have a few text fields, each with a recommended length. Longer text gets cut off, and too much text on the image itself can lower ad quality.",
  learn:[["Facebook Feed image: primary text 50–150 characters; headline 27.","Meta Ads Guide, checked Nov 2026"],["Instagram Feed: primary text 125; headline 40; up to 30 hashtags.","Meta Ads Guide, checked Nov 2026"],["Instagram Reels: primary text 44. Carousel: primary text 80, headline 20, description 18.","Meta Ads Guide, checked Nov 2026"],["Text overlays: a clean font, large and in a contrasting colour; one message; don't hide the picture.","Meta Help, checked Nov 2026"],["Meta's ad quality score counts “too much text in the ad's image” as a low-quality sign.","Meta, Jun 2020"]],
  ask:"Rewrite this headline to fit Facebook's 27 characters: “Get 20% off all handmade cotton kurtas this Diwali season”.",
  map:{t1:["Meta: image specs","Meta: carousel specs"],t2:["Kotler p. 508"],t3:["Meta: ad quality"]}},
 {id:5,name:"Files, length and sound",short:["Files &","length"],
  plain:"Images are JPG or PNG up to 30 MB. Videos are MP4 or MOV up to 4 GB, with limits on length that depend on the placement.",
  learn:[["Images: JPG or PNG, up to 30 MB.","Meta Ads Guide, checked Nov 2026"],["Facebook Feed video: MP4, MOV or GIF; 1 second to 241 minutes; up to 4 GB; H.264 with AAC audio at 128 kbps or more.","Meta Ads Guide, checked Nov 2026"],["Instagram Reels ads: MP4 or MOV; 0 seconds to 15 minutes; sound “strongly recommended”; captions recommended.","Meta Ads Guide, checked Nov 2026"],["Reels ads should not use licensed music, face or camera effects, GIFs or product tags.","Meta Ads Guide, checked Nov 2026"],["Instagram Stories image ads show for 5–16 seconds.","Meta Ads Guide, checked Nov 2026"]],
  ask:"A team wants to reuse a trending film song in its Reels ad. What does Meta's spec say, and what should they use instead?",
  map:{t1:["Meta: video specs","Meta: Reels specs"],t2:["Kotler p. 507"],t3:["Ad Library check"]}},
 {id:6,name:"The spec audit",short:["Spec","audit"],
  plain:"Before an asset goes into a campaign, check it in order: shape, pixels, safe zone, text, file. Fix every fail, and note the date of the spec you checked against.",
  learn:[["Picture, headline and copy matter in that order: the picture must draw attention, the headline must lead to the copy.","Kotler p. 508"],["A good page is clean and not crammed, with readable type and good use of colour.","Kotler p. 542"],["Meta's spec pages list design and text recommendations separately from technical requirements, the limits a file must meet.","Meta Ads Guide, checked Nov 2026"],["Zahay: social media advertising formats.","Zahay pp. 110–115"]],
  ask:"Describe a step-by-step spec audit for one creative that will run in Facebook Feed and Instagram Reels.",
  map:{t1:["Zahay pp. 110–115","All spec pages"],t2:["Kotler pp. 508, 542"],t3:["Ad Library check"]},
  elsewhere:"S11 and S12 (Module 2) cover creating and optimising the content itself."}
],
links:[
 {a:1,b:2,text:"The ratio fixes the shape; the pixels fix the sharpness (Meta Ads Guide)."},
 {a:2,b:3,text:"The safe zone is measured in pixels of the full-size canvas: 14% of 2,560 is about 358."},
 {a:3,b:4,text:"Text overlays must sit inside the safe zone (Meta Help)."},
 {a:4,b:5,text:"Captions on video are text too, and need the same care."},
 {a:6,b:1,loop:true,text:"An asset that fails the audit goes back to the first check."}
],
books:{
 META:{label:"Meta Ads Guide and Meta Business Help Centre: ad specifications",sub:"facebook.com/business · read on 2 November 2026",short:"Meta spec pages",skim:"meta"},
 ZAH:{label:"Zahay, Roberts, Parker, Barker & Barker, Social Media Marketing: A Strategic Approach, 3rd ed.",sub:"Cengage, 2023 · sections from your contents scan",short:"Zahay et al.",skim:"zah"},
 KOT:{label:"Kotler & Keller, Marketing Management, 14th ed.",sub:"Pearson, 2012 · your PDF in BGS › Resources",short:"Kotler & Keller"}
},
readings:[
 {id:"t1-meta-img",tier:1,book:"META",where:"Ads Guide · Image",title:"Image ad specs: Facebook Feed, Instagram Feed, Instagram Stories, Instagram Reels",pages:"spec pages 1–4",why:"Ratios, resolution, text lengths and file limits for image ads.",st:[1,2,4,5]},
 {id:"t1-meta-vid",tier:1,book:"META",where:"Ads Guide · Video",title:"Video ad specs: Facebook Feed, Instagram Reels",pages:"spec pages 5–6",why:"Length, file size, codecs, sound and the Reels exclusions.",st:[1,3,5]},
 {id:"t1-meta-multi",tier:1,book:"META",where:"Ads Guide · Carousel and Collection",title:"Carousel and collection ad specs on Facebook Feed",pages:"spec pages 7–8",why:"Card counts, card sizes and the Instant Experience requirement.",st:[2,4]},
 {id:"t1-meta-help",tier:1,book:"META",where:"Business Help Centre",title:"Aspect ratios supported by placements · Recommended minimum image pixel requirements · About text overlays and the Safe Zone",pages:"spec pages 9–11",why:"The master lists. Start here for the audit.",st:[1,2,3]},
 {id:"t1-zah-fmt",tier:1,book:"ZAH",where:"Ch 6",title:"Social Media Advertising Formats",pages:"pp. 110–115",why:"The closest syllabus pages; no specs. Section-level only.",st:[1,6]},
 {id:"t2-kot-print",tier:2,book:"KOT",where:"Ch 18",title:"Creative execution: television and print ads; picture, headline and copy matter in that order",pages:"pp. 507–508",why:"Why the image does most of the work in a feed.",st:[4,5,6]},
 {id:"t2-kot-7c",tier:2,book:"KOT",where:"Ch 19",title:"Fig. 19.2, the 7Cs of an effective web site · ease of use · physical attractiveness",pages:"p. 542",why:"Clean pages, readable type, good use of colour: the same rules apply to an ad.",st:[1,6]},
 {id:"t3-quality",tier:3,group:"Why the specs matter",title:"Good Questions, Real Answers: How Does Facebook Use Machine Learning to Deliver Ads?",src:"Meta for Business",date:"11 Jun 2020",url:"https://www.facebook.com/business/news/good-questions-real-answers-how-does-facebook-use-machine-learning-to-deliver-ads",why:"Ad quality, part of the auction, counts too much text in the image as a low-quality sign.",st:[3,4]},
 {id:"t3-grid",tier:3,group:"Why the specs matter",title:"Instagram head announces big changes: 3-minute Reels and new look for profile grid",src:"Business Today",date:"21 Jan 2025",url:"https://www.businesstoday.in/technology/news/story/instagram-head-announces-big-changes-3-minute-reels-and-new-look-for-profile-grid-461527-2025-01-21",why:"Organic posts now preview as taller rectangles on the profile grid, so square designs get cropped there.",st:[1]},
 {id:"t3-adlib",tier:3,group:"Why the specs matter",title:"Meta Ad Library",src:"Meta",date:"live tool",url:"https://www.facebook.com/ads/library/",why:"Find real ads from Indian brands and check their shapes and text against the specs.",st:[2,5,6]}
],
skim:[
 {key:"meta",tab:"Meta spec pages · 11 pages",label:"Meta Ads Guide and Business Help Centre · ad specifications",note:"Web pages, read on 2 November 2026. Each page lists design and text recommendations separately from technical requirements, the limits a file must meet.",
 pages:[
  {p:"1",pl:"Page 1",h:"Image · Facebook Feed",s:[1,2,4,5],b:[
   {a:"read",f:1,w:"Design recommendations.",t:"JPG or PNG; 4:5; 1440 × 1800.",s:[1,2,5]},
   {a:"read",f:1,w:"Text recommendations.",t:"Primary text 50–150 characters; headline 27.",s:[4]},
   {a:"read",w:"Technical requirements.",t:"Up to 30 MB; minimum width 600 px; minimum height 750 px at 4:5; 3% tolerance.",s:[2,5]},
   {a:"skip",w:"Panoramas and 360 photos.",t:"Rarely used."}]},
  {p:"2",pl:"Page 2",h:"Image · Instagram Feed",s:[1,2,4],b:[
   {a:"read",f:1,w:"Design and text recommendations.",t:"4:5; 1440 × 1800. Primary text 125; headline 40; up to 30 hashtags.",s:[1,4]},
   {a:"read",w:"Technical requirements.",t:"Up to 30 MB; minimum width 500 px; ratios from 4:5 to 1.91:1; 1% tolerance.",s:[2]}]},
  {p:"3",pl:"Page 3",h:"Image · Instagram Stories",s:[1,3,4,5],b:[
   {a:"read",f:1,w:"Design recommendations and the safe zone.",t:"9:16; 1440 × 2560. Keep about 14% top, 35% bottom and 6% each side free of text and logos.",s:[1,3]},
   {a:"read",w:"Timing and text.",t:"Image ads show 5–16 seconds or until people swipe. Primary text 125.",s:[4,5]}]},
  {p:"4",pl:"Page 4",h:"Image · Instagram Reels",s:[1,3,4],b:[
   {a:"read",f:1,w:"Design recommendations and the safe zone.",t:"9:16; 1440 × 2560; the same 14/35/6 safe zone.",s:[1,3]},
   {a:"read",w:"Text and requirements.",t:"Primary text 44. Up to 30 MB; minimum width 500 px; 1% tolerance.",s:[4]}]},
  {p:"5",pl:"Page 5",h:"Video · Facebook Feed",s:[1,5],b:[
   {a:"read",f:1,w:"Design recommendations.",t:"MP4, MOV or GIF; 4:5; 1440 × 1800; H.264, fixed frame rate, stereo AAC at 128 kbps or more. Captions and sound recommended.",s:[1,5]},
   {a:"read",f:1,w:"Technical requirements.",t:"1 second to 241 minutes; up to 4 GB; minimum 120 × 120 px.",s:[5]},
   {a:"read",w:"The note on awareness.",t:"With the awareness objective, the headline and button don't show on mobile Facebook Feed.",s:[5]}]},
  {p:"6",pl:"Page 6",h:"Video · Instagram Reels",s:[1,3,5],b:[
   {a:"read",f:1,w:"Design recommendations and the safe zone.",t:"MP4 or MOV; 9:16; 1440 × 2560; keep at least 14% top, 35% bottom and 6% each side clear.",s:[1,3]},
   {a:"read",f:1,w:"What Reels ads should not contain.",t:"Reels published before 15 October 2021, licensed music, face or camera effects, GIFs, product tags.",s:[5]},
   {a:"read",w:"Technical requirements.",t:"0 seconds to 15 minutes; up to 4 GB; minimum width 250 px (under 30 s) or 500 px (30 s and longer). Primary text 44.",s:[5]}]},
  {p:"7",pl:"Page 7",h:"Carousel · Facebook Feed",s:[2,4,5],b:[
   {a:"read",f:1,w:"Design and text recommendations.",t:"1:1; at least 1080 × 1080. Primary text 80; headline 20; description 18; a landing page URL is required.",s:[2,4]},
   {a:"read",w:"Technical requirements.",t:"2 to 10 cards; images up to 30 MB, videos up to 4 GB; video 1 second to 240 minutes; 3% tolerance.",s:[5]}]},
  {p:"8",pl:"Page 8",h:"Collection · Facebook Feed",s:[2,4],b:[
   {a:"read",w:"What a collection is.",t:"A cover image or video plus three product images, opening an Instant Experience."},
   {a:"read",f:1,w:"Design, text and requirements.",t:"Cover 1.91:1 to 1:1, at least 1080 × 1080. Primary text 125; headline 40. Instant Experience required.",s:[2,4]}]},
  {p:"9",pl:"Page 9",h:"Help · Aspect ratios supported by placements",s:[1],b:[
   {a:"read",f:1,w:"The feed table.",t:"Facebook Feed 4:5; Instagram Feed 4:5 images, 9:16 videos; Marketplace 1:1; right column 1.91:1; Threads feed accepts all six ratios."},
   {a:"read",f:1,w:"The Stories, status and reels table.",t:"9:16 recommended for Instagram and Facebook Stories and Reels, Messenger Stories and WhatsApp Status."},
   {a:"skim",w:"In-stream reels, search results, Audience Network.",t:"Instagram search: 4:5 images, 9:16 videos."},
   {a:"read",w:"The note on desktop Feed.",t:"Facebook Feed on computers shows video at 1:1, so a 4:5 video may show black bars."}]},
  {p:"10",pl:"Page 10",h:"Help · Recommended minimum image pixels",s:[2],b:[
   {a:"read",f:1,w:"The table.",t:"Facebook Feed 1080 × 1080 (1:1) or 1440 × 1800 (4:5); right column and Marketplace 1200 × 1200; Stories and Reels 1080 × 1080; Messenger inbox 1200 × 1200; WhatsApp Status 500 × 320."},
   {a:"read",w:"The first line.",t:"Use the highest-resolution images available; these are minimums only."}]},
  {p:"11",pl:"Page 11",h:"Help · Text overlays and the Safe Zone",s:[3,4],b:[
   {a:"read",f:1,w:"Text overlay best practices.",t:"A modern, clean font, large, in a contrasting colour; don't block the visuals; one message; stay in the safe zone.",s:[4]},
   {a:"read",f:1,w:"Understand safe zones.",t:"9:16 ads: keep top, bottom and side edges clear. Instagram Feed in 1:1 or 4:5: keep bottom and sides clear. A yellow overlay in Ads Manager shows the zone.",s:[3]},
   {a:"read",w:"Before you publish.",t:"Taller screens may zoom (cropping) or add black bars. Reels ads with disclaimers: keep the bottom 40% clear.",s:[3]},
   {a:"skim",w:"The label note.",t:"Meta now labels ads “Ad” instead of “Sponsored”.",s:[]}]}
 ]},
 {key:"zah",tab:"Zahay et al. · Ch 6 section",label:"Zahay et al., Social Media Marketing: A Strategic Approach, 3rd ed.",note:"Start pages from your contents scan. The text has not been checked; it is not expected to give current specs.",
 pages:[
  {p:"110-115",pl:"pp. 110–115",h:"Ch 6 · Social Media Advertising Formats",s:[1,6],b:[{a:"skim",m:8,w:"Whole section.",t:"Section-level only. Read for the formats; take every number from Meta's pages instead."}]}
 ]}
],
extras:[
 {id:"specsheet",nav:"Spec sheet",eyebrow:"For the class activity (SM-A5)",title:"One-page spec sheet, checked 2 November 2026",intro:"Recommended settings from Meta's Ads Guide and help pages. Print it for the audit, and write the date on every copy: Meta changes these.",
 html:'<div class="tablewrap"><table><thead><tr><th>Placement</th><th>Ratio</th><th>Recommended size</th><th>Safe zone</th><th>Text</th><th>File and length</th></tr></thead><tbody>'+
 '<tr><td>Facebook Feed image</td><td>4:5</td><td>1440 × 1800</td><td>—</td><td>Primary 50–150; headline 27</td><td>JPG/PNG, 30 MB</td></tr>'+
 '<tr><td>Facebook Feed video</td><td>4:5</td><td>1440 × 1800</td><td>—</td><td>Primary 50–150; headline 27</td><td>MP4/MOV/GIF, 4 GB, 1 s–241 min</td></tr>'+
 '<tr><td>Instagram Feed image</td><td>4:5</td><td>1440 × 1800</td><td>Bottom and sides clear</td><td>Primary 125; headline 40</td><td>JPG/PNG, 30 MB</td></tr>'+
 '<tr><td>Instagram Stories image</td><td>9:16</td><td>1440 × 2560</td><td>14% top, 35% bottom, 6% sides</td><td>Primary 125</td><td>JPG/PNG, 30 MB; shows 5–16 s</td></tr>'+
 '<tr><td>Instagram Reels video</td><td>9:16</td><td>1440 × 2560</td><td>14% top, 35% bottom, 6% sides (40% bottom with disclaimers)</td><td>Primary 44</td><td>MP4/MOV, 4 GB, up to 15 min; no licensed music</td></tr>'+
 '<tr><td>Carousel (Facebook Feed)</td><td>1:1</td><td>At least 1080 × 1080</td><td>—</td><td>Primary 80; headline 20; description 18</td><td>2–10 cards</td></tr>'+
 '<tr><td>Facebook Marketplace</td><td>1:1</td><td>At least 1200 × 1200</td><td>—</td><td>—</td><td>—</td></tr>'+
 '</tbody></table></div><p class="muted" style="margin-top:10px">Text lengths are Meta\'s recommendations; longer text may be cut off. File size, minimum width, ratio tolerance and video length are listed as technical requirements.</p>'},
 {id:"pixels",nav:"Safe-zone maths",eyebrow:"Board summary",title:"Turning the safe zone into pixels",intro:"Meta gives the safe zone in percentages (Ads Guide, checked 2 November 2026). On a 1440 × 2560 canvas the arithmetic is below; a quick check for students designing in Canva.",
 html:'<div class="tablewrap"><table><thead><tr><th>Edge</th><th>Meta\'s guide</th><th>Working on 1440 × 2560</th><th>Keep clear</th></tr></thead><tbody>'+
 '<tr><td>Top</td><td>14%</td><td>0.14 × 2560 = 358.4</td><td>About the top 360 px</td></tr>'+
 '<tr><td>Bottom</td><td>35%</td><td>0.35 × 2560 = 896</td><td>The bottom 896 px</td></tr>'+
 '<tr><td>Bottom, Reels with disclaimers</td><td>40%</td><td>0.40 × 2560 = 1024</td><td>The bottom 1,024 px</td></tr>'+
 '<tr><td>Each side</td><td>6%</td><td>0.06 × 1440 = 86.4</td><td>About 86 px each side</td></tr>'+
 '<tr><td>What is left</td><td>—</td><td>Height 2560 − 358.4 − 896 = 1305.6; width 1440 − 2 × 86.4 = 1267.2</td><td>A box about 1267 × 1305 for text and logos</td></tr>'+
 '</tbody></table></div><p class="muted" style="margin-top:10px">Check: 358.4 + 896 + 1305.6 = 2560 and 86.4 + 1267.2 + 86.4 = 1440. Round the clear zones up and the text box down.</p>'}
],
notes:[
 "<b>Not in the books.</b> Neither Tuten &amp; Solomon nor Zahay gives ad dimensions; the course plan points to the platform's own pages, and so does this guide. Every figure here was read from Meta's pages on 2 November 2026.",
 "<b>Recommendations vs requirements.</b> Meta's pages separate design and text <i>recommendations</i> from <i>technical requirements</i>. Grade SM-A5 failures on requirements more strictly than on recommendations.",
 "<b>Two numbers that look odd.</b> Meta lists Facebook Feed video as 1 second to 241 minutes, and carousel video as 1 second to 240 minutes. Both are as shown on the pages; don't “correct” them for students.",
 "<b>Kotler &amp; Keller</b> pages were checked in the PDF in BGS › Resources (PDF page = book page + 23). Zahay pp. 110–115 are start pages from your contents scan."
],
footer:"Module 3 · S24. Specs read 2 November 2026. Meta updates these often; check the Ads Guide before every audit."
};
