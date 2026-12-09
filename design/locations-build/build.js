const { readFile, saveFile, ls } = ctx;
return async function build(names) {
  const tpl = await readFile('Location page final design.dc.html');
  const D = JSON.parse(await readFile('locations-build/data.json'));
  const files = await ls(); const uni = await ls('photos/unified');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const EM = '<em style="font-style:italic; font-weight:400; color:#906F54;">';
  const out = [];
  for (const name of names) {
    const p = D.loc[name]; let h = tpl; const miss = [];
    const R = (a, b, all) => { if (!h.includes(a)) { miss.push(a.slice(0, 50)); return; } h = all ? h.split(a).join(b) : h.replace(a, b); };
    const T = (a, b, all) => R('>' + a + '<', '>' + esc(b) + '<', all);
    R('Upper West ' + EM + 'Side.</em></h1>', esc(p.h1[0]) + ' ' + EM + esc(p.h1[1]) + '</em></h1>');
    T('Primary and pediatric care for New York families, at 21 West End Avenue.', p.intro);
    T('Baker Health Manhattan', p.title);
    R('<span>Mon–Fri · 8AM–8PM</span><span>Sat · 8AM–2PM</span><span>Sun · 8AM–12PM</span>', p.hours.map(x => '<span>' + esc(x.join(' ')) + '</span>').join(''));
    const fmt = n => (n > 12 ? n - 12 : n) + (n >= 12 ? 'PM' : 'AM');
    R('const close = [20, 20, 20, 20, 20, 14, 12], cl = ["8PM", "8PM", "8PM", "8PM", "8PM", "2PM", "12PM"];', 'const close = ' + JSON.stringify(p.close) + ', cl = ' + JSON.stringify(p.close.map(fmt)) + ';');
    R('21 West End Avenue<br><span style="color:#ACABAB;">New York, NY 10023</span>', esc(p.addr[0]) + '<br><span style="color:#ACABAB;">' + esc(p.addr[1]) + '</span>');
    R('https://maps.google.com/?q=21+West+End+Avenue+New+York+NY+10023', p.maps, true);
    R('>Directions<svg', '>Get Directions<svg', true);
    R('tel:+12123158233', 'tel:+1' + p.phone.replace(/\D/g, ''), true);
    R('(212) 315-8233', p.phone, true);
    R('Everything, ' + EM + 'under one roof.</em>', 'Comprehensive On-Site ' + EM + 'Services</em>');
    R('>Primary care</button>', '>Primary Services</button>'); R('>Pediatric care</button>', '>Pediatric Services</button>');
    // services arrays
    const swapArr = (key, rows) => {
      const s = h.indexOf('const ' + key + ' = ['), e = h.indexOf('\n    ];', s);
      const old = [...h.slice(s, e).matchAll(/\["([^"]*)", "([^"]*)", "([^"]*)"\]/g)].map(m => [m[1], m[3]]);
      const norm = t => t.toLowerCase().replace(/[’']/g, '').replace(/&|and/g, '').replace(/[^a-z]/g, '');
      const rowsOut = rows.slice(0, 12).map((r, i) => { const hit = old.find(o => norm(o[0]) === norm(r[0])) || old.find(o => norm(r[0]).includes(norm(o[0]).slice(0, 8))); return '      ' + JSON.stringify([r[0], r[1], (hit || old[i])[1]]); });
      h = h.slice(0, s) + 'const ' + key + ' = [\n' + rowsOut.join(',\n') + h.slice(e);
    };
    swapArr('primary', p.primary); swapArr('pediatric', p.peds.map(t => [t, '']));
    // extras
    R('More than a ' + EM + "doctor's visit.</em>", 'Baker Health ' + EM + 'Services</em>');
    T('Also at 21 West End', 'Excellence Made Personal');
    [['Yoga', 'Yoga', 'Free yoga classes for Members, in the studio and in the app.'], ['Vitamin infusions', 'Vitamin Infusion', 'IV infusions and vitamin shots in a private room, discounted for Members.'], ['Therapy', 'Therapy', 'Weekly sessions for emotional and mental wellbeing. Some are covered by insurance.'], ['Weight loss', 'Weight Loss', 'The Baker Health weight loss program, led by your own doctor.'], ['Nutrition', 'Nutrition', 'Nutritional counseling for adults and children, built into your plan.'], ['On-site lab', 'Mental Health', 'Blood work drawn here during your visit, with results in the app.']].forEach(([a, b, d]) => { T(a, b); T(d, ''); });
    // neighbourhood band
    T('Serving all of Manhattan', 'Serving All Major Neighborhoods');
    R('Close to home, ' + EM + 'wherever that is.</em>', 'Where Innovation Meets ' + EM + 'Compassion in Care</em>');
    T('West End Avenue at 61st Street, two blocks from the 1 train at 59th and the A, B, C and D at Columbus Circle. Your membership works at all eight offices.', p.where);
    const hd = p.hoods; T('Subway', hd[0]); T('1 · A · B · C · D', hd[1]); T('Parking', hd[2]); T('Garage on West 61st', hd[3]); T('Other offices', hd[4]); T('All eight, with addresses', hd[5]);
    T('Open in Google Maps', 'Get Directions');
    // doctors
    R('Your doctors ' + EM + 'on West End.</em>', esc(p.docHead[0]) + ' ' + EM + esc(p.docHead[1]) + '</em>');
    R('display:block;"></span>Adult care<', 'display:block;"></span>Adult Care<'); R('display:block;"></span>Pediatric care<', 'display:block;"></span>Pediatric Care<');
    const tDocs = [['Dr. Auda Auda', 'Personalized care across mental and physical health, joining holistic practice with the latest longevity research.'], ['Dr. Ashraf Mahmood', 'A lifelong New Yorker whose passion for fitness and nutrition shapes a holistic approach.'], ['Dr. Navneet Bracamonte', 'Board certified in family medicine, with a preventive, whole person approach built over years.'], ['Dr. Zeyad Baker', 'Co-founder of Baker Health, uniting technology, Eastern medicine and holistic philosophy.'], ['Dr. Alina Leshchiner', 'Board certified pediatrician with expertise in newborn care and adolescent medicine.'], ['Dr. Rebecca Kow', 'Integrative and preventive pediatrics, partnering with families for lifelong wellness.']];
    const nd = [...p.adults.slice(0, 3), ...p.kids.slice(0, 3)];
    const ph = '\u0001';
    tDocs.forEach(([n, d], i) => { const hrefOld = (h.match(new RegExp('<a href="([^"]*)"(?=[^>]*>(?:(?!</a>)[\\s\\S])*?>' + n.replace(/\./g, '\\.') + '<)')) || [])[1]; const x = nd[i]; if (!x) { const ai = h.indexOf('>' + n + '<'); const as = h.lastIndexOf('<a href=', ai), ae = h.indexOf('</a>', ai) + 4; if (ai > -1) h = h.slice(0, as) + h.slice(ae); return; } const f1 = x[0] + '.dc.html', f2 = x[0].replace(/^Dr\. /, 'Dr ') + '.dc.html'; const href = files.includes(f1) ? f1 : files.includes(f2) ? f2 : 'Contact Us.dc.html'; if (hrefOld) R('<a href="' + hrefOld + '"', '<a href="' + ph + i + ph + '"'); T(n, ph + 'N' + i); T(d, ph + 'D' + i); h = h.split(ph + i + ph).join(href).split('>' + ph + 'N' + i + '<').join('>' + esc(x[0]) + '<').split('>' + ph + 'D' + i + '<').join('>' + esc(x[1]) + '<'); });
    // reviews + faq + closing
    T('Real stories from the UWS', p.revEyebrow || 'Real Stories from Our Members');
    if (p.revEyebrow) R(' · Verified Google review', '');
    const rs = h.indexOf('const REVS = ['), re = h.indexOf('];', rs) + 2;
    h = h.slice(0, rs) + 'const REVS = ' + JSON.stringify(p.reviews) + ';' + h.slice(re);
    const fq = p.faqs.map(f => typeof f === 'string' ? D.F[f] : f);
    const ds = h.indexOf('const data = ['), de = h.indexOf('];', ds) + 2;
    h = h.slice(0, ds) + 'const data = ' + JSON.stringify(fq) + ';' + h.slice(de);
    R('See you on <em style="white-space:nowrap; font-style:italic; font-weight:400; color:#C4A68C;">West&nbsp;End.</em>', 'Excellence Made <em style="white-space:nowrap; font-style:italic; font-weight:400; color:#C4A68C;">Personal</em>');
    T('Same day reservations, no wait, 365 days a year. Start with a free one month trial.', 'Your health is our top priority every day of the week.');
    T('Make a reservation', 'Make a Reservation', true);
    // photos
    const slug = p.slug;
    ['1', '2'].forEach(n => { if (p.photos && p.photos[n]) { h = h.split('photos/unified/manhattan-' + n + '.png').join('photos/unified/' + p.photos[n] + '.png'); return; } if (uni.includes(slug + '-' + n + '.png')) h = h.split('photos/unified/manhattan-' + n + '.png').join('photos/unified/' + slug + '-' + n + '.png'); else if (slug !== 'manhattan') miss.push('photo ' + slug + '-' + n); });
    h = h.replace(/<title>[^<]*<\/title>/, '<title>' + esc(p.title) + '</title>').replace(/(<meta name="description" content=")[^"]*"/, (_, a) => a + esc(p.intro).replace(/"/g, '&quot;') + '"');
    await saveFile(name + '.dc.html', h);
    const left = [...new Set((h.split('class Component')[0].match(/West End|UWS|61st|Columbus|Upper West/g) || []))];
    out.push(name + (miss.length ? ' MISSING: ' + miss.join(' | ') : ' ok') + (left.length ? ' LEFT: ' + left.join(',') : ''));
  }
  return out;
};
