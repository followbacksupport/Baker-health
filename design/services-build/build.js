// usage: new Function('ctx', src)({readFile, saveFile, ls}) -> async (names) => report[]
const { readFile, saveFile, ls } = ctx;
return async function build(names) {
  const tplSrc = await readFile('Primary Care Service.dc.html');
  const data = JSON.parse(await readFile('services-build/data.json'));
  const files = await ls();
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const jsq = s => JSON.stringify(s);
  const EM = '<em style="font-style:italic; font-weight:400; color:#906F54;">';
  const out = [];
  for (const name of names) {
    const p = data.pages[name];
    let h = tplSrc; const miss = [];
    const R = (a, b, all) => { if (!h.includes(a)) { miss.push(a.slice(0, 40)); return; } h = all ? h.split(a).join(b) : h.replace(a, b); };
    const T = (a, b) => R('>' + a + '<', '>' + esc(b) + '<');
    R('>Medical · Adults &amp; kids<', '>Baker Health Services<');
    R('Primary care, ' + EM + 'personalized.</em></h1>', esc(p.h1[0]) + ' ' + EM + esc(p.h1[1]) + '</em></h1>');
    T('At Baker Health we combine the best of traditional, functional and holistic medicine to optimize your health. Every Member receives a personalized plan, with the focus always on you.', p.intro);
    T('24/7 doctor chat', '24/7 Doctor Chat'); T('Message a real doctor any time, day or night, in the Baker Health App.', data.T.chat);
    T('Same day reservations', 'Same Day Reservations'); T('Book in person or virtually for today, 365 days a year.', data.T.same);
    T('No wait time', 'No Wait Time'); T('Your reservation time is your appointment time.', data.T.wait);
    T('Award winning doctors', 'Award Winning Doctors'); T("Readers' Choice for Best Primary Care in Bergen County, 2024.", data.T.award);
    R('Inside a ' + EM + 'visit.</em>', esc(p.visitHead[0]) + ' ' + EM + esc(p.visitHead[1]) + '</em>');
    [['Annual physicals', 'An hour that is actually yours.'], ['Real conversations', 'The same doctor who knows your history.'], ['Same day care', 'Seen today, 365 days a year.'], ['Calm by design', 'No waiting room. No clipboard.']].forEach(([t, d], i) => { T(t, p.visit[i][0]); T(d, p.visit[i][1]); });
    R('What primary care ' + EM + 'covers.</em>', esc(p.coversHead[0]) + ' ' + EM + esc(p.coversHead[1]) + '</em>');
    R('12 services · all included<', esc(p.coversTag || 'Primary Services') + '<');
    ["General health assessments", "Personalized nutrition plans", "Holistic approaches", "Chronic disease management", "Women's health services", "Men's health services", "Diagnostic services", "Acute illness treatment", "Mental health services", "Coordination of care", "Pediatric care", "Geriatric care"].forEach((t, i) => T(t, p.covers[i]));
    if (p.docsHead) R('Your primary care ' + EM + 'doctors.</em>', esc(p.docsHead[0]) + ' ' + EM + esc(p.docsHead[1]) + '</em>');
    if (p.docs) {
      const first = h.indexOf('<a href="Dr. Iyad Baker.dc.html"');
      const lastS = h.indexOf('<a href="Dr. Tayyab Malik.dc.html"');
      const lastE = h.indexOf('</a>', lastS) + 4;
      const block = h.slice(first, lastE);
      const cards = block.match(/<a href="[^"]+"[\s\S]*?<\/a>/g);
      const proto = cards[1];
      const mk = n => { const f = n.replace(/^Dr\. /, 'Dr ') + '.dc.html'; const g = n + '.dc.html'; const href = files.includes(g) ? g : files.includes(f) ? f : 'Contact Us.dc.html'; return proto.replace(/href="[^"]+"/, `href="${href}"`).replace('>Dr. Ahmed Zohdy<', '>' + esc(n) + '<'); };
      let nb = block; cards.forEach((c, i) => { nb = nb.replace(c, i < p.docs.length ? '\u0000' + i + '\u0000' : ''); });
      p.docs.forEach((n, i) => { nb = nb.replace('\u0000' + i + '\u0000', mk(n)); });
      h = h.slice(0, first) + nb + h.slice(lastE);
      R('17 doctors · all board certified<', esc(p.docsTag || (p.docs.length + ' doctors')) + '<');
      R('"Show all 17 doctors"', `"Show all ${p.docs.length}"`);
      const li = h.indexOf('{{ docsLabel }}');
      const bs = h.lastIndexOf('<button', li), be = h.indexOf('</button>', li) + 9;
      if (p.docs.length <= 6) h = h.slice(0, bs) + h.slice(be);
      else h = h.slice(0, bs) + h.slice(bs, be).replace('style="', 'style="white-space:nowrap; ') + h.slice(be);
      if (p.docs.length < 3) R('docCols: this.state.mobile ?', 'docCols: true ? "minmax(0, 1fr)" : this.state.mobile ?');
    }
    if (p.extra) p.extra.forEach(([a, c]) => T(a, c));
    R('Healthcare, the way it <em style="font-style:italic; font-weight:400;">should be.</em>', 'Excellence Made <em style="font-style:italic; font-weight:400;">Personal</em>');
    const fq = p.faqs.map(f => typeof f === 'string' ? data.F[f] : f);
    const ds = h.indexOf('const data = ['), de = h.indexOf('];', ds) + 2;
    h = h.slice(0, ds) + 'const data = [\n' + fq.map(f => '      [' + jsq(f[0]) + ', ' + jsq(f[1]) + ']').join(',\n') + '\n    ];' + h.slice(de);
    await saveFile(name + '.dc.html', h);
    out.push(name + (miss.length ? ' MISSING: ' + miss.join(' | ') : ' ok'));
  }
  return out;
};
