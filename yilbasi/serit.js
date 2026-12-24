/* Yatay kayan şeridin ok butonları */
const oklar = () => { const s = $('#serit'), son = s.scrollWidth - s.clientWidth; $('#oklar').hidden = son < 8; $('#geri').disabled = s.scrollLeft < 8; $('#ileri').disabled = s.scrollLeft > son - 8; };
function okKur() {
  const git = y => { const s = $('#serit'); s.scrollBy({ left: y * s.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  $('#geri').innerHTML = ikon('sol', 22); $('#ileri').innerHTML = ikon('sag', 22);
  $('#geri').onclick = () => git(-1); $('#ileri').onclick = () => git(1);
  $('#serit').addEventListener('scroll', oklar, { passive: true }); new ResizeObserver(oklar).observe($('#serit'));
}
