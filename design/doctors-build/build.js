const { readFile, saveFile, ls } = ctx;
const LOC = { "Manhattan, NY": ["21 West End Avenue", "manhattan", "(212) 315-8233", "Manhattan.dc.html"], "Upper West Side, NY": ["21 West End Avenue", "manhattan", "(212) 315-8233", "Manhattan.dc.html"], "Williamsburg, NY": ["510 Driggs Avenue", "williamsburg", "(551)-355-1200", "Williamsburg.dc.html"], "Brighton Beach, NY": ["70 West Brighton Avenue", "brighton", "(347)-333-7008", "Brighton Beach.dc.html"], "Clifton, NJ": ["855 Valley Road", "clifton", "(201) 296-3330", "Clifton.dc.html"], "Edgewater, NJ": ["34 The Promenade", "edgewater", "(551) 355-1200", "Edgewater.dc.html"], "Moonachie, NJ": ["250 Moonachie Road", "moonachie", "(201) 596-6262", "Moonachie.dc.html"], "Paramus, NJ": ["142 Route 17 North", "paramus", "(551) 355-1220", "Paramus.dc.html"], "Hoboken, NJ": ["1450 Garden St", "hoboken", "(551) 212-4150", "Hoboken.dc.html"] };
return async function build(keys) {
  const tpl = await readFile('Dr Zeyad Baker.dc.html');
  const D = JSON.parse(await readFile('doctors-build/data.json'));
  const uni = await ls('photos/unified');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const first = s => { s = String(s); const re = /[.!?](?=\s+[A-Z“"]|$)/g; let m; while ((m = re.exec(s))) { const pre = s.slice(Math.max(0, m.index - 4), m.index + 1); if (/(\bDr|\bSt|\bMr|\bMrs|\bMs|M\.D|\bvs)\.$/.test(pre)) continue; return s.slice(0, m.index + 1); } return s; };
  const out = [];
  for (const k of keys) {
    const p = D[k]; let h = tpl; const miss = [];
    const R = (a, b, all) => { if (!h.includes(a)) { miss.push(a.slice(0, 40)); return; } h = all ? h.split(a).join(b) : h.replace(a, b); };
    const T = (a, b) => R('>' + a + '<', '>' + esc(b) + '<');
    const TP = (pre, b) => { const i = h.indexOf('>' + pre); if (i < 0) { miss.push(pre.slice(0, 30)); return; } const e = h.indexOf('<', i + 1); h = h.slice(0, i + 1) + esc(b) + h.slice(e); };
    const AT = (anchor, a, b) => { const s = h.indexOf(anchor); const i = h.indexOf('>' + a + '<', s); if (s < 0 || i < 0) { miss.push('@' + a); return; } h = h.slice(0, i + 1) + esc(b) + h.slice(i + 1 + a.length); };
    const EMH = (re, a, b) => { const m = h.match(re); if (!m) { miss.push(String(re).slice(0, 30)); return; } h = h.replace(m[0], m[0].replace(/^[\s\S]*?(<em[^>]*>)[\s\S]*?(<\/em>)$/, esc(a) + ' $1' + esc(b) + '$2')); };
    const locs = p.locs.slice(0, 3), L0 = LOC[locs[0]] || LOC["Edgewater, NJ"];
    const pron = p.he ? 'him' : 'her';
    T('Manhattan · Edgewater · Paramus', locs.join(' · '));
    T('Founder &amp; CEO · Pediatrics', p.cat);
    R('Dr. Zeyad<br><em style="font-style:italic; font-weight:400; color:#C4A68C;">Baker.</em>', esc(p.first) + '<br><em style="font-style:italic; font-weight:400; color:#C4A68C;">' + esc(p.last) + '</em>');
    TP('A pediatrician from a family of physicians', first(p.bio));
    R('>Book with Dr. Baker<span>', '>Make a Reservation<span>');
    R('tel:+12123158233', 'tel:+1' + L0[2].replace(/\D/g, ''), true); R('(212) 315-8233', L0[2], true);

    if (p.v3 && !p.v3.keep) {
      const v = p.v3, Pr = p.he ? 'His' : 'Her';
      [['15+', 'years as a board-certified pediatrician'], ['7×', 'named NJ Top Doctor'], ['1,000+', 'doctors led at Optum Tri-State'], ['Youngest', 'physician ever on the NJ Medical Board']].forEach(([a, c], i) => { T(a, v.stats[i][0]); T(c, v.stats[i][1]); });
      T('His story', Pr + ' story');
      { const i = h.indexOf('>He trained at'), e = h.indexOf('</p>', i); if (i < 0) miss.push('v3 story'); else { let seg = h.slice(i, e); const s = v.story;
        seg = seg.replace('>He trained at <', '>' + esc(s[0]) + ' <').replace('>Rutgers<', '>' + esc(s[1]) + '<').replace(',</span> taught at <', ',</span> ' + esc(s[2]) + ' <').replace('>Columbia<', '>' + esc(s[3]) + '<').replace(',</span> led <', ',</span> ' + esc(s[4]) + ' <').replace('>1,000+ doctors<', '>' + esc(s[5]) + '<').replace(',</span> then built <', ',</span> ' + esc(s[6]) + ' <').replace('>Baker Health.<', '>' + esc(s[7]) + '<');
        h = h.slice(0, i) + seg + h.slice(e); } }
      const pd = v.pod || ['Accolades', 'On the', 'record.', first(p.accolades), 'Baker Health', locs.join(' · '), p.cat, 'Make a Reservation', 'Contact Us.dc.html'];
      T('On the podcast', pd[0]);
      EMH(/In his own\s*<em[^>]*>words\.<\/em>/, pd[1], pd[2]);
      TP('With host Steve Dallison', pd[3]);
      T('iHeart Podcasts', pd[4]); T('CEOs You Should Know', pd[5]); T('Zeyad Baker, CEO and Founder of Baker Health', pd[6]);
      R('>Listen to the episode<', '>' + esc(pd[7]) + '<');
      R('href="https://www.iheart.com/podcast/1248-ceos-you-should-know-new-30812907/episode/zeyad-baker-ceo-and-founder-of-269706407/"', 'href="' + pd[8] + '"');
      EMH(/His\s*<em[^>]*>path\.<\/em>/, Pr, 'path.\u0004');
      const old = [['Residency', 'Rutgers, Pediatrics', 'Two-time Golden Apple Award winner.'], ['2007', 'Humanism in Medicine', 'National honor for compassionate care.'], ['2010', 'NJ Medical Board', 'Youngest physician ever appointed.'], ['Faculty', 'Columbia and Rutgers', 'Assistant Professor of Pediatrics.'], ['CEO', 'Optum Tri-State', 'Over 1,000 doctors in three states.'], ['Today', 'Baker Health', 'Founder and CEO.']];
      old.forEach(([a, c, d], i) => { AT('id="path"', a, '\u0005' + i + 'a'); AT('id="path"', c, '\u0005' + i + 'b'); AT('id="path"', d, '\u0005' + i + 'c'); });
      v.path.forEach((x, i) => { ['a', 'b', 'c'].forEach((k, j) => { h = h.split('>\u0005' + i + k + '<').join('>' + esc(x[j]) + '<'); }); });
    }
    if (!p.v3) {
    [['15+', 'years as a board-certified pediatrician'], ['7×', 'named NJ Top Doctor'], ['1,000+', 'doctors led at Optum Tri-State'], ['Youngest', 'physician ever on the NJ Medical Board']].forEach(([v, l], i) => { T(v, '\u0003' + i); T(l, ''); });
    T('His story', 'Philosophy');
    { const i = h.indexOf('>He trained at'); const tg = (h.slice(h.lastIndexOf('<', i), i).match(/^<(\w+)/) || [, 'h2'])[1]; const e = h.indexOf('</' + tg + '>', i); if (i < 0) miss.push('story'); else h = h.slice(0, i + 1) + esc(first(p.philosophy)) + h.slice(e); }
    }
    ['Education', 'Leadership', 'Experience', 'Recognition'].forEach((t, i) => T(t, p.cards[i][0]));
    TP('Georgetown University, then Ross', p.cards[0][1]); TP('Appointed by the governor', p.cards[1][1]); TP('Over 15 years as a board-certified', p.cards[2][1]); TP('Named NJ Top Doctor seven', p.cards[3][1]);
    if (!p.v3) {
    T('On the podcast', 'Accolades');
    EMH(/In his own\s*<em[^>]*>words\.<\/em>/, p.first, p.last);
    TP('With host Steve Dallison', p.accolades);
    T('iHeart Podcasts', 'Philosophy'); T('CEOs You Should Know', p.name);
    T('Zeyad Baker, CEO and Founder of Baker Health', p.philosophy.slice(first(p.philosophy).length).trim() || p.philosophy);
    R('>Listen to the episode<', '>Make a Reservation<');
    R('href="https://www.iheart.com/podcast/1248-ceos-you-should-know-new-30812907/episode/zeyad-baker-ceo-and-founder-of-269706407/"', 'href="Contact Us.dc.html"');
    EMH(/His\s*<em[^>]*>path\.<\/em>/, 'About', p.name);
    T('Residency to today', locs.join(' · '));
    const tl = [[p.cards[0][0], p.cards[0][1]], [p.cards[1][0], p.cards[1][1]], [p.cards[2][0], p.cards[2][1]], [p.cards[3][0], p.cards[3][1]], ['Accolades', p.accolades], ['Philosophy', p.philosophy]];
    const old = [['Residency', 'Rutgers, Pediatrics', 'Two-time Golden Apple Award winner.'], ['2007', 'Humanism in Medicine', 'National honor for compassionate care.'], ['2010', 'NJ Medical Board', 'Youngest physician ever appointed.'], ['Faculty', 'Columbia and Rutgers', 'Assistant Professor of Pediatrics.'], ['CEO', 'Optum Tri-State', 'Over 1,000 doctors in three states.'], ['Today', 'Baker Health', 'Founder and CEO.']];
    old.forEach(([a, b, c], i) => { AT('id="path"', a, String(i + 1).padStart(2, '0')); AT('id="path"', b, tl[i][0]); AT('id="path"', c, first(tl[i][1])); });
    }
    T('His philosophy', 'Philosophy');
    { const i = h.indexOf('“If you do what you love'); const e = h.indexOf('have to work.”', i); if (i < 0 || e < 0) miss.push('quote'); else h = h.slice(0, i) + '“' + esc(first(p.philosophy)) + '”' + h.slice(e + 'have to work.”'.length); }
    EMH(/See him\s*<em[^>]*>in person\.<\/em>/, locs[0], locs.slice(1).join(' · ') || p.cat);
    T('Three offices · plus virtual', 'Make a Reservation');
    const rowsOld = [['Manhattan, NY', 'Upper West Side', 'manhattan-1'], ['Edgewater, NJ', '1100 River Road', 'edgewater-1'], ['Paramus, NJ', '142 Route 17 North', 'paramus-1']];
    const ph = '\u0002';
    rowsOld.map((r, i) => [r, i]).reverse().forEach(([[n, s, img], i]) => { const L = locs[i]; const os = h.indexOf('id="offices"'); const oe = h.indexOf('</section>', os); const a0 = h.indexOf('<a ', os); const ni = h.indexOf('>' + n + '<', a0); if (os < 0 || a0 < 0 || ni < 0 || ni > oe) { miss.push('row ' + n); return; }
      const as = h.lastIndexOf('<a ', ni), ae = h.indexOf('</a>', ni) + 4; if (as < a0) { miss.push('rowbounds ' + n); return; }
      if (!L) { h = h.slice(0, as) + h.slice(ae); return; }
      const info = LOC[L] || ['', '', '', 'Contact Us.dc.html'];
      let seg = h.slice(as, ae).replace('>' + n + '<', '>' + ph + esc(L) + '<').replace('>' + s + '<', '>' + ph + esc(info[0]) + '<').replace(/href="[^"]*"/, 'href="' + info[3] + '"');
      const im = info[1] + '-1.png'; if (uni.includes(im)) seg = seg.split('photos/unified/' + img + '.png').join('photos/unified/' + im);
      h = h.slice(0, as) + seg + h.slice(ae); });
    h = h.split(ph).join('');
    T('Message him in the Baker Health App', 'Message ' + pron + ' in the Baker Health App');
    EMH(/What families\s*<em[^>]*>say\.<\/em>/, 'Real Stories from', 'Our Members');
    TP('As a first-time mom, being able to text', p.reviews[0][0]); T('Jacqueline B.', p.reviews[0][1]);
    TP('“He doesn’t push treatments', '“' + p.reviews[1][0] + '”'); T('Alex O.', p.reviews[1][1]);
    TP('“A response within minutes', '“' + p.reviews[2][0] + '”'); T('Lisa Z.', p.reviews[2][1]);
    EMH(/Off the\s*<em[^>]*>clock\.<\/em>/, '', 'Interests');
    T('When he isn’t at Baker Health', p.name);
    const parts = p.interests.split(/,\s+(?:or\s+|and\s+)?/).filter(Boolean);
    const want = [parts[0] || '', parts[1] || '', parts[2] || '', parts.slice(3).join(', ')];
    [['3', 'dogs'], ['2', 'kids'], ['1', 'very patient wife'], ['Weekly', 'basketball with the team']].forEach(([v, l], i) => { AT('Off the', v, ''); AT('Off the', l, want[i]); });
    { const s = h.indexOf('>Book with<'); if (s > -1) { h = h.slice(0, s) + '>Make a<' + h.slice(s + 11); const j = h.indexOf('>Dr. Baker.<', s); if (j > -1) h = h.slice(0, j) + '>Reservation<' + h.slice(j + 12); else miss.push('close name'); } else { const m = h.match(/Book with\s*<em[^>]*>Dr\. Baker\.<\/em>/); if (m) h = h.replace(m[0], m[0].replace('Book with', 'Make a').replace('Dr. Baker.', 'Reservation')); else miss.push('closing'); } }
    TP('Accepting new Members, starting with', p.accepting);
    const ds = h.indexOf('const data = ['), de = h.indexOf('];', ds) + 2;
    h = h.slice(0, ds) + 'const data = ' + JSON.stringify(p.faqs.slice(0, 8)) + ';' + h.slice(de);
    h = h.replace(/<title>[^<]*<\/title>/, '<title>Baker Health | ' + esc(p.name) + '</title>');
    h = h.replace('current="Dr Zeyad Baker.dc.html"', 'current="' + p.name + ' v2.dc.html"');
    h = h.split('Dr. Zeyad Baker').join(esc(p.name));
    const left = [...new Set((h.split('class Component')[0].match(/Zeyad|Rutgers|Columbia|Optum|Georgetown|podcast|Dr\. Baker/g) || []))];
    p.cards.forEach((c, i) => { h = h.split('>\u0003' + i + '<').join('>' + esc(c[0]) + '<'); });
    const sc = (h.match(/<section/g) || []).length; if (sc !== 10) miss.push('SECTIONS ' + sc);
    h = h.split('\u0004').join('');
    await saveFile(p.name + ' v2.dc.html', h);
    out.push(p.name + (miss.length ? ' MISSING: ' + miss.join(' | ') : ' ok') + (left.length ? ' LEFT: ' + left.join(',') : ''));
  }
  return out;
};
