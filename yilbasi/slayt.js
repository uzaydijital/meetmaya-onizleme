/* MEET MAYA - ÜRÜN SLAYTLARI (18 ve 19. alanlar)
   Ürün adı, fiyat, link değişince burayı güncelleyin. "eski" indirimsiz fiyattır, indirim yoksa satırdan silin. İndirim yüzdesi ikisinden kendisi hesaplanır.
   Fiyat ve stoklar 24 Aralık 2026'da meetmayanatural.com'dan alındı. */
const RESIM = 'https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/';
const SLAYT = {
  cift: [
    {"ad": "Sakura Çiçeği 7 Katlı Yorgan", "url": "/sakura-cicegi-7-katli-muslin-yorgan-kiremit", "fiyat": 2999, "eski": 3999, "img": "5fc587cb-fcaa-4732-8e4e-9b6051ba6aa3/{s}/dsf3614-copy.webp"},
    {"ad": "Gül Bahçesi 7 Katlı Yorgan", "url": "/gul-bahcesi-7-katli-muslin-yorgan", "fiyat": 2999, "eski": 3999, "img": "543484f1-2d37-4fb9-bf53-e12ea341600c/{s}/gulbahcesi1.webp"},
    {"ad": "Gelincik 7 Katlı Yorgan, Kırmızı", "url": "/gelincik-desen-7-katli-muslin-yorgan-kirmizi", "fiyat": 2799, "eski": 3999, "img": "dc039a50-7c32-4957-ae4a-b698d3566588/image_{s}.webp"},
    {"ad": "Leopar 7 Katlı Yorgan", "url": "/leopar-desenli-7-katli-muslin-yorgan--yatak-ortusu", "fiyat": 2999, "eski": 3999, "img": "e6bf7dac-ba5a-4986-b267-45894299a5fc/image_{s}.webp"},
    {"ad": "Kalpli 7 Katlı Yorgan", "url": "/muslin--kalpli-7-katli-yorgan", "fiyat": 2699, "eski": 3999, "img": "39bf2cc8-2c9d-4cf5-bfef-3c9879b8513a/{s}/dsf3775-copy.webp"},
    {"ad": "Baklava 7 Katlı Yorgan, Natural", "url": "/baklava-desen-7-katli-muslin-yorgan-natural", "fiyat": 2999, "img": "6fa3ac28-61b8-43aa-af60-517c2f94763f/{s}/bej-bkl6.webp"},
    {"ad": "Bloom Manolya 7 Katlı Yorgan, Sarı", "url": "/bloom-collection-manolya-desen-7-katli-muslin-yorgan-sari", "fiyat": 2999, "eski": 4499, "img": "76b3a46f-a39f-42aa-99cc-ef6b37aae7a3/{s}/manolyas.webp"},
    {"ad": "Baklava 7 Katlı Yorgan, Mürdüm", "url": "/baklava-desen-7-katli-muslin-yorgan-murdum", "fiyat": 2999, "img": "367d3905-9937-435e-b4d0-7f57bf2bee97/{s}/murdum-baklava.webp"},
    {"ad": "Bloom Nar 7 Katlı Yorgan", "url": "/bloom-collection-nar-desen-7-katli-muslin-yorgan", "fiyat": 2499, "eski": 4499, "img": "b3d93aff-c99d-4fff-9e38-ed85b127ef52/{s}/nar.webp"},
    {"ad": "Soft Rose 7 Katlı Yorgan, Mürdüm", "url": "/maya-soft-rose-7-katli-yorgan-murdum-battal", "fiyat": 2999, "eski": 3999, "img": "54475754-dc42-491e-a8a7-d9ef87fdb33c/{s}/mor-yeni.webp"},
    {"ad": "Bloom Fas 7 Katlı Yorgan", "url": "/bloom-collection-fas-desen-7-katli-muslin-yorgan", "fiyat": 2999, "eski": 4499, "img": "cb8f66b9-f5ec-47a9-b62d-48de6715168e/{s}/fas5.webp"},
    {"ad": "Soft Rose Yastıklı Yorgan Takımı, Natural", "url": "/maya-soft-rose-battal-yastikli-yorgan-takimi-natural", "fiyat": 3999, "eski": 4999, "img": "1a466edd-f720-4c89-8bad-9df373472534/{s}/rose-natural.webp"}
  ],
  tek: [
    {"ad": "Gül Bahçesi Tek Kişilik Yorgan", "url": "/gul-bahcesi-7-katli-tek-kisilik-yorgan", "fiyat": 2999, "img": "d23f64cc-9bcf-4954-a93f-5fe3e3d4549a/{s}/gelpembe.webp"},
    {"ad": "Sakura Tek Kişilik Örtü, Pembe", "url": "/sakura-desen-7-katli-tek-kisilik-pembe-yatak-ortusu", "fiyat": 2399, "eski": 2999, "img": "3c679bd2-1d25-4f08-a228-410859463ffa/{s}/sakura-pembe.webp"},
    {"ad": "Leopar Tek Kişilik Yorgan", "url": "/muslin-leopar-desenli-7-katli-tek-kisilik-yorgan", "fiyat": 2399, "eski": 2999, "img": "f138bc98-d3b3-4505-9ab8-d4200c2a0dca/{s}/dsf0820-copy.webp"},
    {"ad": "Gelincik Tek Kişilik Yorgan, Kiremit", "url": "/gelincik-desen-7-katli-tek-kisilik-muslin-yorgan-kiremit", "fiyat": 2399, "eski": 2999, "img": "bd4cbe77-172d-49e8-b5e0-4c83cea9d559/{s}/dsf8763-copy.webp"},
    {"ad": "Baklava Tek Kişilik Yorgan, Mürdüm", "url": "/baklava-desen-7-katli-tek-kisilik-muslin-yorgan-murdum", "fiyat": 2499, "img": "b3cca11b-eb91-47e0-bace-125257adc556/{s}/murdum-bkl.webp"},
    {"ad": "Kalpli Tek Kişilik Yorgan, Mor", "url": "/muslin-kalpli-7-katli-tek-kisilik-yorgan-mor", "fiyat": 2399, "eski": 2999, "img": "665c240f-a3d3-457c-a95e-ca1c19860de7/{s}/dsf3788-copy.webp"},
    {"ad": "Bloom Zebra Tek Kişilik Yorgan", "url": "/bloom-zebra-desen-7-katli-tek-kisilik-muslin-yorgan", "fiyat": 2399, "eski": 2999, "img": "1867c550-6806-4f5b-b021-ec80810f4cda/{s}/1.webp"},
    {"ad": "Soft Rose Tek Kişilik Yorgan, Natural", "url": "/maya-soft-rose-7-katli-tek-kisilik-muslin-yorgan-natural", "fiyat": 2399, "eski": 2999, "img": "51206cf4-00e0-4cc1-8a26-512020f9a804/{s}/natural1.webp"},
    {"ad": "Baklava Tek Kişilik Yorgan, İndigo", "url": "/baklava-desen-7-katli-tek-kisilik-muslin-yorgan-indigo", "fiyat": 2499, "img": "78e22a1a-76f1-49a4-8438-4e1d552f0ebb/{s}/indigobkl2.webp"},
    {"ad": "Sakura Tek Kişilik Örtü, Kiremit", "url": "/sakura-desen-7-katli-tek-kisilik-kiremit-yatak-ortusu", "fiyat": 2399, "eski": 2999, "img": "f70e4abd-57d5-4be4-b442-eb9694d537dd/{s}/teksakura.webp"},
    {"ad": "Baklava Tek Kişilik Yorgan, Haki", "url": "/baklava-desen-7-katli-tek-kisilik-muslin-yorgan-haki", "fiyat": 2499, "img": "a8fcad50-067e-413f-ac13-b2594bebdf8e/{s}/haki-bkl2.webp"},
    {"ad": "Gelincik Tek Kişilik Yorgan, Mor", "url": "/gelincik-desen-7-katli-tek-kisilik-muslin-yorgan-mor", "fiyat": 2399, "eski": 2999, "img": "0e84e80d-3267-4bcd-a7a2-d3d6a6a404be/{s}/1786641483283.webp"}
  ],
  bebekYorgani: [
    {"ad": "Kuzu Desenli Bebek Yorganı", "url": "/kuzu-desenli-7-katli-bebek-yorgani", "fiyat": 1199, "eski": 1500, "img": "64187ceb-f189-4918-8775-0eaf81d78e19/{s}/aa8857c5-bd3a-4c45-b267-35843e6c49b4.webp"},
    {"ad": "Deve Kuşu Desenli Bebek Yorganı", "url": "/deve-kusu-desenli-dolgulu-muslin-bebek-yorgani", "fiyat": 1199, "eski": 1500, "img": "fe48fb35-9fbb-43ab-80a6-6c8f8e5e4f2b/{s}/1780636187481.webp"},
    {"ad": "Flamingo Desenli Bebek Yorganı", "url": "/flamingo-desenli-dolgulu-muslin-bebek-yorgani", "fiyat": 1199, "eski": 1500, "img": "2fd5cfa6-9706-4bd3-bb2c-879f500adb1a/{s}/1780635665413.webp"},
    {"ad": "Dolgulu Bebek Battaniyesi, Bej", "url": "/muslin-bebek-battaniye-5-katli-dolgulu?renk=bej", "fiyat": 699, "img": "f3b2867a-b163-41cb-a780-9b39c559c8f3/image_{s}.webp"},
    {"ad": "Dolgulu Bebek Battaniyesi, Gri", "url": "/muslin-bebek-battaniye-5-katli-dolgulu?renk=gri", "fiyat": 699, "img": "d8220ca3-e3b4-47af-8897-74f2afcb0d20/image_{s}.webp"},
    {"ad": "Dolgulu Bebek Battaniyesi, Somon", "url": "/muslin-bebek-battaniye-5-katli-dolgulu?renk=somon", "fiyat": 699, "img": "e8efc3bc-258d-4a93-a52f-86bc397aef67/image_{s}.webp"}
  ],
  bebekOrtusu: [
    {"ad": "4 Katlı Bebek Örtüsü, Haki", "url": "/4-katli-muslin-bebek-ortusu?renk=haki", "fiyat": 299, "eski": 450, "img": "1ed78a24-e7ce-4bcf-adaf-cc5af0faaa25/image_{s}.webp"},
    {"ad": "4 Katlı Bebek Örtüsü, Kiremit", "url": "/4-katli-muslin-bebek-ortusu?renk=kiremit", "fiyat": 299, "eski": 450, "img": "17c56029-f8e2-447e-8545-7b7813be3ba9/image_{s}.webp"}
  ]
};
const slaytKarti = u => `<li><a class="kart" href="${SITE + u.url}" target="_top"><span class="foto"><img src="${RESIM + u.img.replace('{s}', 720)}" alt="">${u.eski ? `<em class="indirim">%${Math.floor((1 - u.fiyat / u.eski) * 100)} indirim</em>` : ''}</span><span class="yazi"><b>${u.ad}</b><span class="fiyat">${u.eski ? `<s><span class="gizli">Eski fiyat </span>${tl(u.eski)}</s> ` : ''}${tl(u.fiyat)}</span><span class="incele">İncele</span></span></a></li>`;
/* kategoriler: [{ ad, liste }] */
function slaytKur(kategoriler) {
  $('#sekme').innerHTML = kategoriler.map((k, i) => `<button type="button" class="hap" data-v="${i}">${k.ad}</button>`).join('');
  const sec = i => {
    const k = kategoriler[i], L = SLAYT[k.liste];
    isaretle('#sekme', i);
    $('#serit').className = 'serit' + (L.length < 4 ? ' az' : '');
    $('#serit').innerHTML = L.map(slaytKarti).join('');
    $('#serit').scrollLeft = 0;
    oklar();
  };
  secince('#sekme', sec); okKur(); sec(0);
}
