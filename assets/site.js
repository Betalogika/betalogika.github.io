// Label AI. Nilainya dipasang di kartu project lewat data-ai="none", "assisted", atau "made".
// Teks yang sama ada di disclaimer/index.html.
const AI_LABELS = {
  none: { icon: '🧠', en: 'No AI', id: 'Tanpa AI',
    about: { en: 'Done entirely by hand.', id: 'Dikerjakan sepenuhnya secara manual.' } },
  assisted: { icon: '🤝', en: 'AI-assisted', id: 'Dibantu AI',
    about: { en: 'AI helped with part of the process. I worked on and checked the concept and the final result myself.', id: 'AI membantu sebagian proses. Konsep dan hasil akhir saya kerjakan dan periksa sendiri.' } },
  made: { icon: '🤖', en: 'Made with AI', id: 'Dibuat dengan AI',
    about: { en: 'Most of the result was made by AI, based on my ideas and direction.', id: 'Sebagian besar hasil dibuat AI berdasarkan ide dan arahan saya.' } },
};
{
  const both = t => `<span lang="en">${t.en}</span><span lang="id">${t.id}</span>`;
  // Nama label selalu terlihat, penjelasannya terbuka saat diketuk
  document.querySelectorAll('[data-ai]').forEach(card => {
    const k = card.dataset.ai, l = AI_LABELS[k];
    if (!l) return console.error('Label AI tidak dikenal:', k);
    card.querySelector('h2,h3').insertAdjacentHTML('afterend',
      `<details class="ai"><summary><span class="tag ${k}"><span aria-hidden="true">${l.icon}</span> ${both(l)}</span></summary><p>${both(l.about)}</p></details>`);
  });

  // Atribut dengan versi Indonesia: data-id-alt, data-id-aria-label. Judul tab: data-id di <title>.
  const root = document.documentElement, title = document.querySelector('title'), titleEn = title.textContent;
  const attrs = ['alt', 'aria-label'].flatMap(a =>
    [...document.querySelectorAll(`[data-id-${a}]`)].map(el => [el, a, el.getAttribute(a), el.getAttribute('data-id-' + a)]));
  const setLang = l => {
    root.lang = l;
    title.textContent = l === 'id' && title.dataset.id || titleEn;
    attrs.forEach(([el, a, en, id]) => el.setAttribute(a, l === 'id' ? id : en));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    setLang(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang) } catch {}
    // ?lang= di alamat ikut berubah supaya muat ulang tidak mengembalikan bahasa lama
    const u = new URL(location);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u) }
  }));
  setLang(root.lang === 'id' ? 'id' : 'en');
}
