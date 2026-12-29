// Tags every entry of public/legacy/site/INDEX.json after a look at each file on the
// contact sheets (LB-2c, 2026-12-07). Line format: file prefix | kind | year | flags | note | credit
// flags: M = looks machine-made (our read; the site does not say how it was made),
//        V = still from a video. Kinds: photo, poster, theme art, logo, map, ornament,
//        info card, text-as-image, video frame, other.
// Usage: node scripts/legacy-tag.mjs && node scripts/legacy-sheets.mjs
import fs from 'node:fs';
const T = `
0009f82a|text-as-image|2024||Theme Camp Info banner, Sparkle Galactica style|
0061b326|map|||Site map with camp list, psychedelic border, small copy|
01f881fb|other|||TicketSpice logo (ticket vendor)|TicketSpice
03d95270|photo||V|Faceted red heart sculpture at dusk|
045f75c8|logo|||Flame wordmark, white|
0473c996|other||M|Merch mock-up: model in a Love Burn shirt. Not an event photo|
04b670e8|map|||Google map of Virginia Key|Google Maps
06f873c3|logo|||Flame wordmark, white|
076fd522|info card|||Thanks to the shuttle volunteers, photo collage|
09557f5f|logo|||Plain text wordmark, black|
0b2c2cb5|logo|2027||2027 mark: open heart, top hat, bow tie|
0b5d5bf1|theme art|2026|M|Island of Broken Toys banner|
0ccd137e|text-as-image||M|Theme Camps banner with two illustrated figures|
0d00b8c3|video frame|||Burner Art Insider video cover|
0d5a31a9|photo|||Octopus art car in red LED|Art by Chris Gibbs. Photo by Beth Salaman (caption in image)
0e30d53a|logo|2024||Heart mark as a ringed planet, Sparkle Galactica|
0ef7b8f8|other|||Visa card icon|
11957f2a|photo|||Aerial panorama of the event site on the bay|
127c83c9|video frame|2025|M|Realms of the Underworld after movie cover|
13a5deb2|photo|||Bay water and a channel marker|
14d9ba5e|info card|2027||Bring a Performance card|
16ae8d0e|video frame|||Prosperity video cover, person in a top hat|
16c4d58d|map|||Google map of Virginia Key|Google Maps
19dc5aea|info card|2027||Create a Theme Camp card|
1ada1370|theme art|2026|M|Island of Broken Toys logo with Love Burn 2026 script|
1c49db3a|video frame|||Dancer under a light dome|
1c7faec9|ornament|2024||Sparkle Galactica space station illustration|
1c82d989|video frame|||Lit art car at night|
1de79c15|text-as-image|2027||SHOWTIME! banner: You are not the audience|
1e392b15|photo|||Aerial panorama, small copy|
1e4716fb|theme art|2025|M|Realms of the Underworld gate with fire|
1fab3e2c|photo|2024||2024 interactive arts collage, 20 thumbnails|
209b05ce|info card|||Shuttle volunteers collage, small copy|
20e4afd0|theme art|2026|M|Island of Broken Toys tall poster|
22842bc5|photo|||Excavator in string lights, Heavy Equipment Request Form lettering baked in|
2288b964|video frame|||Participant in pink light strands|
248bea34|photo|||Bay water and a channel marker|
260e3baa|theme art|2025|M|2025 Love Burn stamp poster with flames and palms|
27f2d92a|ornament|2026||2026 numerals, gold|
2902255f|theme art|2026|M|Island of Broken Toys logo on black|
2ac536f5|photo|||Poof the Magic Dragon art car breathing fire|Art by Dirk Buchheit. Photo by Klark Cent (caption in image)
2b4bb0d0|logo|2027||2027 mark: profile in top hat, white ground|
2b7da0f4|ornament|2026||2026 numerals, purple|
2e171e07|logo|2026||Heart with marionette dancer, white line|
2eb53017|text-as-image|2024||Submit Your Art Proposal banner|
2f075e4b|other|||American Express card icon|
2f249f5f|other||M|Merch mock-up: model in a Love Burn shirt. Not an event photo|
2f742d1e|logo|2027||2027 mark: heart, top hat, mustache|
302e1898|info card|||List of every theme, 2014 to 2027|
3266959b|logo|2026||Love Burn script wordmark|
3267a07b|logo|2026|M|Ornate Love Burn wordmark with heart|
32f3593e|photo|||Two people looking out over the bay|
330e2c98|logo|2025|M|Ornate double heart in red and gold|
333b44fe|video frame|||Participants walking past camps in daylight|
339c4551|photo|||Night panorama of lit art on the shore|
3418e148|logo|||Flame wordmark, black|
34461a23|logo|||Heart mark, white, with trademark sign|
34738603|photo|||Aerial panorama of the event site|
362662f6|poster|2027||SHOWTIME! Ticket sales open soon, crowd photo inside|
362f84a7|logo|||Flame wordmark stacked, white|
3793874c|logo|2027|M|SHOWTIME! DMV badge with marquee bulbs|
382afbd9|photo|||Two people looking out over the bay, small copy|
396b89d7|ornament|||Jeweled border strip, teal and orange|
3973ec3f|video frame|||Smiling participant with headphones|
3a1b704e|ornament|||Flame from the wordmark in five colors|
3abb20c7|logo|2027||2027 mark: profile in top hat|
3bb6a30b|logo|||Flame wordmark stacked, red to yellow|
3c37828c|text-as-image|2027||Calling artists, performers and live acts banner|
3cfcf2f9|theme art|2026|M|Island of Broken Toys logo on blue|
3e784e4d|poster|2027||SHOWTIME! poster, crowd around a burning heart|
3f9552d4|ornament|2024||Sparkle Galactica yellow spaceship|
43fb72d8|poster|2027||Calling Artists poster with deadlines|Small credit line bottom right, reads as Peter Hudson 2023 art
44b7e355|ornament||M|Mirrored kaleidoscope pattern with hearts|
46058d21|theme art|2026|M|Love Burn Island of Broken Toys logo|
4607faba|theme art|2026|M|Love Burn Island of Broken Toys logo|
47524338|theme art|||Round psychedelic mandala with Love Burn lettering|
4877ff50|ornament|2024||Sheet of Sparkle Galactica spaceships|
49fe92c8|theme art|2026|M|Love Burn Island of Broken Toys logo, pink and gold|
4aff8550|photo|||Two people looking out over the bay, small copy|
5023878b|info card|2027||Volunteer card|
5084966a|logo|2026|M|Love Burn in toy blocks|
50de26dc|theme art|2024||Sparkle Galactica title, February 15-18, 2024|
511c92ee|logo|||Heart mark, teal to blue|
51fc79c1|theme art|2026|M|Island of Broken Toys tall poster, toy shelf|
54a20ef0|text-as-image|2025|M|Volunteer 2025 Love Burn banner|
56be31a4|theme art|2023||Carnavale: Masquerade of Fools banner|
571bd514|theme art||M|Illustrated ringmaster in purple and gold|
5767f4a2|logo|||Plain text wordmark, orange|
59fa4086|theme art|2024||Sparkle Galactica title, white|
5ab309e2|theme art|2026|M|Love Burn and Island of Broken Toys banners, stacked|
5c02da75|theme art|2024||Sparkle Galactica stage illustration|
5cafd226|theme art|2026|M|Love Burn Island of Broken Toys logo, transparent|
5d1ad98d|logo|2026||Love Burn wordmark, pink to gold|
5db1739f|text-as-image||M|Tickets banner|
5e2c46c7|photo|||Steampunkin MV art car card|Artist Stacey McGuyver, @thesteampunkin (caption in image)
5f0dd00e|ornament|2024||Sparkle Galactica space station, small|
600c19ab|photo|||Performer with arms raised, gold frame|Image: Shakti (caption in image)
60ee227d|info card|||Volunteer teams, mission and Artistic Impact numbers|
62d2a4af|theme art|2026|M|Island of Broken Toys logo with script|
645b0e00|poster|2027||SHOWTIME! Lock in your ticket, three photos inside|
65bf3614|theme art|2023||Carnavale: Masquerade of Fools title with masks, February 16-19, 2023|
679ef97a|theme art|2026||Island of Broken Toys poster with marionette in a heart|
67e7847b|theme art|2026|M|Island of Broken Toys logo on blue|
67f01546|theme art|2024||Sparkle Galactica starfield with space stations|
683700ef|logo|||Flame wordmark, red to yellow|
686d2cf0|theme art|2026||Marionette dancer in a ribbon heart|
6ace829e|text-as-image||M|Got a Question? banner, teal arch|
6af8ebd0|logo|2026||Love Burn wordmark, pink to gold|
6d3eace9|logo|2026|M|Ornate Love Burn wordmark on purple|
6d8f9060|video frame|||Goon Squad eye art, video cover|
6dc43507|theme art|2025|M|Realms of the Underworld banner, February 13-16, 2025|
6e53b75a|video frame|||Volunteers loading a golf cart|
7029f8ca|map|||Zone map with numbered zones|
705ae473|theme art|2026|M|Island of Broken Toys with palms|
71ca573f|text-as-image||M|Art banner with two illustrated figures|
7305f835|map|2026||2026 site map with camp key|Love Burn Placement team
74d2da27|text-as-image|2027||Got a Question? banner, red curtain|
753d1ed8|photo|||Volunteer card: production team at night|
758cb404|poster|2027||SHOWTIME! Art. Wonder. Beach Magic. with three photos|
766753fb|logo|||Flame wordmark, black|
766d1bfe|photo|||See the Interactive Art Awarded, four art photos|
76fb8756|theme art|2026|M|Island of Broken Toys scene, Love Burn 2026|
7702b697|ornament|2024||Sparkle Galactica ray gun|
785932c8|text-as-image|2024||Join us in creating Sparkle Galactica banner|
789070d8|video frame|2023||Love Burn After Movie 2023 cover|
7a62871c|other|||YouTube play icon|YouTube
7a8ac9fc|photo|2020||Sparky the Unicorn light sculpture, The Love Burn 2020 (caption in image)|
7b3b2a17|logo||M|The Love Burn .com badge|
7d01bb72|text-as-image|2024|M|Outer Intergalactic Federation News banner|
7d9c207d|photo|||RV being pumped out by a tank truck|
7dc34702|logo|2027||Love Burn 2027 lockup with profile mark|
7ef09a02|photo|||Bay water and a channel marker, small copy|
7f1fd008|ornament|||Jeweled border strip, blue and gold|
803ff6ab|info card|||How to sign up to volunteer, three steps|
8059d835|logo|2027||Love Burn 2027 lockup with mustache mark (their header)|
80adb670|video frame|2024|M|Sparkle Galactica video character|
8390cf0b|logo|||Plain text wordmark stacked, orange|
8418af64|ornament|2024||Starfield strip|
86435c09|map|||Google map of Virginia Key|Google Maps
86b78efe|photo|||Two people looking out over the bay, small copy|
8723e71d|photo|||Costumed participant in gold, neon camp behind|
87797164|info card|||Shuttle volunteers collage|
8a0d81e5|theme art|2023||Carnavale: Masquerade of Fools banner|
8d94c038|map|||Google map of Virginia Key|Google Maps
8e57a21a|logo|||Plain text wordmark stacked, orange|
8fba2deb|logo|2026||Chrome wordmark with marionette heart|
9181843f|map|2026||2026 site map, camp list side|Love Burn Placement team
9205bd4e|logo|||Plain text wordmark, white|
934335fd|theme art|2026|M|Island of Broken Toys in gold|
93973f69|theme art|2026|M|Island of Broken Toys in gold|
93fda01f|theme art|2023||Carnavale: Masquerade of Fools banner|
9418696e|info card|||Shuttle volunteers collage, small copy|
94691d3b|photo||V|Metal sphere sculpture on the beach at dusk|
95d82220|poster|2027||SHOWTIME! Early bird tickets, lit dome photo inside|
96b6cf4a|logo|2025|M|Flaming Love Burn wordmark with heart|
96db25b8|poster|2027||SHOWTIME! Tickets on sale now hero slide|
972da08b|photo|||XUZA art car|XUZA, Mike Ceragioli, @xuzaartcar (caption in image)
98709359|video frame|2024|M|Sparkle Galactica after movie cover|
9bcc0757|info card|||Volunteer teams, mission and Artistic Impact numbers|
9d5a73ba|map|2026||Context map: gates, parking, RV camping|
9dcf2fa1|theme art|2025|M|Realms of the Underworld ticket banner|
9f1e8b3f|info card|||Older volunteer teams and impact card|
a5271795|theme art|2026|M|Love Burn Island of Broken Toys logo|
a646880b|photo|||Fire performer under purple and orange light|
a7e6c404|theme art|2024||Love Burn presents Sparkle Galactica, stage and title|
a87a619e|other|||MasterCard icon|
a96a45fd|theme art||M|Rainbow portal over water|
a9ad32a3|photo|||Rack of teal share bikes|
ab8fbb2a|logo||M|Ornate Love Burn wordmark, green and purple|
abc77496|theme art|||Psychedelic pattern, Love Burn Miami FL|
abf90cda|info card|2027||First Love Burn? Here's what to expect|
ac03cc2b|video frame|||Group of friends in daylight|
ad082d16|logo|2027||Love Burn 2027 lockup with bow tie mark|
ae00b3cb|logo|||Flame wordmark stacked, black|
aefd6393|theme art|2025|M|Mirrored Love Burn title over a torch-lit path|
b0ac44bf|other||V|Clock face, video still|
b18bc783|theme art|2026||Marionette dancer in a red ribbon heart|
b2d2b5d4|photo|||Volunteer card: LNT crew on a golf cart|
b39da7ac|video frame|||Participant in pink light strands|
b3f9ed41|text-as-image|2027||SHOWTIME! Theme Camps banner|
b565adb2|theme art|2026|M|Island of Broken Toys banner, February 5-8, 2026, Virginia Key|
b690dfb8|logo|||Flame wordmark, red to yellow|
b764414e|theme art|2026|M|Island of Broken Toys banner with dates|
b840c527|theme art|2026|M|Love Burn Island of Broken Toys logo on black|
bace9eaa|logo|2026||Heart with jack-in-the-box, black line|
bdc693b2|photo|||Fireworks over the water, silhouettes in hats|
be37457e|logo|||Flame wordmark, purple|
be4b8c43|info card|2025|M|Mission statement card, video still|
c0d21b4a|photo|||Two people looking out over the bay|
c139e5f4|photo|||Fire spinner, long exposure light trails|
c1a57765|ornament|||Heart mark tiled as a pattern|
c1d97d6a|theme art|2024||Sparkle Galactica title|
c3a386a2|photo|||Lit camp tent on the sand at night|
c799247d|theme art|2026|M|Cartoon toy factory on the beach|
c7e77f2f|info card|2027||Bring Art card|
c985439f|photo|||Bay water and a channel marker|
ca9a5db2|video frame|||Crowd dancing|
cbc819be|logo|2026||Love Burn wordmark, gold to purple|
cc862bfc|text-as-image|||DGS ticket instructions. Says Official Burning Man Regional: out of date, do not reuse|
cd85af8d|text-as-image|||Volunteers Are Sexy! banner|
ceaab3bc|other|||Line drawing of a teacup|
d13bf66f|map|2025||2025 Realms of the Underworld site map|
d157bce4|photo|||Aerial panorama, small copy|
d1a475b8|photo||V|Telehandler and domes on the sand in daylight|
d2c80295|video frame|2024|M|Urgent Decree from Outer Intergalactic Federation|
d3760de6|theme art|||Psychedelic jester poster|
d40e8858|text-as-image||M|Noise Ordinance banner|
d5b3c8bf|photo|||Blue dragon art car with fire performer and crowd|
d675fd94|photo|||Scrubby Bubbles art car|Art by Eddy Bullock. Photo by Chris Pelletier (caption in image)
d7595833|photo|||Geodesic shade dome, DJ, line of flame effects|
d794b373|logo|||Plain text wordmark, black|
d85dcf2b|info card|2023||2023 check-in hours calendar|
d9eb559e|logo|2026||Heart with jack-in-the-box, color|
da4ba5e6|video frame|||Crowd at a night stage|
db3a1bef|video frame|||Dancer in teal light|
db62ce53|text-as-image||M|Map banner with two illustrated figures|
dd1a3522|map|||Site map with context map inset, underworld border|
dd2e00df|info card|||Shuttle volunteers collage|
dd615538|logo|||Plain text wordmark stacked, white|
e0811e2c|theme art|2026|M|Toy robot holding a map on the island|
e0b73706|theme art|2024||Sparkle Galactica space station on blue|
e1c59fa2|logo|||Heart mark, orange, with trademark sign|
e26c2987|theme art|2026|M|Love Burn Island of Broken Toys logo on black|
e4f46baf|text-as-image|2027||SHOWTIME! Art banner|
e7264661|theme art|2026|M|Namas-Toy patchwork bunny|
e84d7958|photo|||Costumed participants, So what is the mission of The Love Burn? lettering baked in|
eab1f6d6|photo|||Aerial panorama, small copy|
eab23410|logo|||Flame wordmark, white|
eaf9e627|logo|2026||Heart with marionette dancer, chrome|
ec1cb862|theme art|2026|M|Namas-Toy bunny and bear|
ec8491e8|theme art|2026|M|Island of Broken Toys title art|
ed2a4500|ornament|||Hairline rule|
ed4e1251|logo|||Flame wordmark stacked, pink to teal|
ede9dd70|logo|||Flame wordmark, black|
efde13ec|video frame|2024|M|Sparkle Galactica video character|
f3c41329|theme art|2026|M|Love Burn Island of Broken Toys logo, transparent|
f4462924|photo|||Jellyfish light sculpture at night|
f454b6e0|photo|||Volunteer card: heavy equipment crew on a telehandler|
f598b577|theme art|2026|M|Love Burn Island of Broken Toys logo on blue|
f5aa6c9c|theme art|||Psychedelic poster, Love Burn Miami FL|
f8434f28|map|||Aerial zoning screenshot|
f8ded91f|theme art|2024||Sparkle Galactica stage illustration|
f94093a7|theme art|2026|M|Island of Broken Toys banner|
f9b011e1|info card|2027||Get Updates card|
fa280217|theme art|2026|M|Island of Broken Toys logo, teal and gold|
fa9b6c5a|logo|2026|M|Ornate Love Burn wordmark with heart|
fc6f1f3e|photo|||Two people looking out over the bay|
fd01cf9d|photo|||Photographer standing in the bay|
fdbc64dd|photo||V|Drone view of camps, buses and a painted banner|
`.trim().split('\n').map(l => l.split('|'));
const P = 'public/legacy/site/INDEX.json'; const index = JSON.parse(fs.readFileSync(P, 'utf8'));
const used = new Set(); const miss = [];
for (const e of index) {
  const t = T.find(r => e.file.startsWith(r[0]));
  if (!t) { miss.push(e.file); e.kind ??= 'other'; continue; }
  used.add(t[0]); const [, kind, year, flags, note, credit] = t;
  e.kind = kind; if (year) e.year = Number(year); else delete e.year;
  e.machineMade = flags.includes('M'); e.videoStill = flags.includes('V') || kind === 'video frame';
  e.what = note; e.credit = credit || 'No credit shown';
}
fs.writeFileSync(P, JSON.stringify(index, null, 1));
const count = {}; index.forEach(e => count[e.kind] = (count[e.kind] || 0) + 1);
console.log(count, 'machine-made flags', index.filter(e => e.machineMade).length);
if (miss.length) console.log('UNTAGGED', miss.join(' '));
const stray = T.filter(r => !used.has(r[0])).map(r => r[0]); if (stray.length) console.log('tags with no file', stray.join(' '));
