/* MEET MAYA - ORTAK DOSYA
   Fiyat, ürün adı veya link değişince YALNIZCA burayı güncelleyin; ilk 15 alan buradan okur (ürün slaytları slayt.js dosyasından).
   Fiyatlar 24 Aralık 2026'da meetmayanatural.com ürün sayfalarından alındı. */
const SITE = 'https://meetmayanatural.com';
const WHATSAPP = '905079297231';
const URUN = {
  gul7: {"ad": "Gül Bahçesi 7 Katlı Yorgan", "url": "/gul-bahcesi-7-katli-muslin-yorgan", "fiyat": 2999, "yorum": 52, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/543484f1-2d37-4fb9-bf53-e12ea341600c/{s}/gulbahcesi1.webp"},
  gul4: {"ad": "Gül Bahçesi 4 Katlı Örtü", "url": "/gul-bahcesi-4-katli-muslin-yatak-ortusu-pike", "fiyat": 2799, "yorum": 9, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/178e60ff-f3f3-4532-ab6a-674c5a4b6158/image_{s}.webp"},
  leopar4: {"ad": "Leopar 4 Katlı Örtü", "url": "/leopar-desenli-4-katli-muslin-yatak-ortusu", "fiyat": 2799, "yorum": 6, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/9b22b7c3-cc95-4b7a-888b-385c2f2dd83f/image_{s}.webp"},
  cintemani: {"ad": "Ottoman Çintemani Örtü", "url": "/ottoman-cintemani-desen-4-katli-muslin-yatak-ortusu", "fiyat": 2799, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/2cf9abb5-fec1-46bd-bb3a-59d4a8b475bf/image_{s}.webp"},
  sakura4: {"ad": "Sakura Çiçeği 4 Katlı Örtü", "url": "/sakura-cicegi-4-katli-muslin-yatak-ortusu-pike", "fiyat": 2799, "yorum": 8, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/86024a50-515e-4103-a061-47509778be4e/{s}/sakura.webp"},
  leylakKiremit: {"ad": "Leylak Örtü, Kiremit", "url": "/leylak-desenli-4-katli-muslin-kiremit-renk-yatak-ortusu", "fiyat": 2799, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/ddbca6cf-49a5-4d2a-a9cd-13dca51ed2f4/{s}/leylak-kiremit.webp"},
  leylakMavi: {"ad": "Leylak Örtü, Mavi", "url": "/leylak-desenli-4-katli-muslin-mavi-renk-yatak-ortusu", "fiyat": 2799, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/e47a9855-3890-44a2-a101-b5a18619325c/{s}/leylak-mavi.webp"},
  geoMavi: {"ad": "Geometrik Örtü, Mavi", "url": "/muslin-geometrik-desen-4-katli-mavi-yatak-ortusu", "fiyat": 2799, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/0ab7f9d9-2779-421b-b08e-ae13895c6946/{s}/dsf5486-copy.webp"},
  geoMurdum: {"ad": "Geometrik Örtü, Mürdüm", "url": "/muslin-geometrik-desen-4-katli-murdum-yatak-ortusu", "fiyat": 2799, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d8556d74-8ff5-4962-8049-47364203da11/{s}/gemetrik.webp"},
  duz4: {"ad": "Düz Renk 4 Katlı Örtü", "url": "/muslin-yatak-ortusu-pike-4-katli-duz-renkler", "fiyat": 1659, "yorum": 23, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/a843835f-2876-4b24-8e78-3083412771e0/image_{s}.webp"},
  waffle: {"ad": "Waffle Diamond Örtü", "url": "/muslin-waffle-diamond-desen-yatak-ortusu", "fiyat": 2999, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/eb13ae33-19c5-453d-a7cf-4f8cdce95369/{s}/bej.webp"},
  nazar: {"ad": "Nazar Etnik Örtü", "url": "/nazar-muslin-etnik-desen-yatak-ortusu", "fiyat": 2199, "yorum": 6, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/1aff811e-b9bb-4940-b72f-3456c405ddc1/image_{s}.webp"},
  nazarKiremit: {"ad": "Nazar Etnik Örtü, Kiremit", "url": "/nazar-etnik-desen-yatak-ortusu-kiremit", "fiyat": 2199, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/954bb4b2-b2ed-4fd4-a0c9-37283200e194/{s}/dsf0117-copy.webp"},
  kis7: {"ad": "Kış Desenli 7 Katlı Yorgan", "url": "/muslin-yorgan-kis-desenli-7-katli-dolgulu", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/8a585f90-3ee9-45a9-af41-6f79bb86a090/image_{s}.webp"},
  kalp7: {"ad": "Kalpli 7 Katlı Yorgan", "url": "/muslin--kalpli-7-katli-yorgan", "fiyat": 2699, "yorum": 7, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/39bf2cc8-2c9d-4cf5-bfef-3c9879b8513a/{s}/dsf3775-copy.webp"},
  fitilli7: {"ad": "Fitilli Soft Yorgan, Natural", "url": "/muslin-fitilli-soft-yorgan-7-katli-dolgulu-natural", "fiyat": 2799, "yorum": 8, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/0372be5c-da89-44c8-95ea-8bda9028dc53/{s}/dsf3046-copy.webp"},
  baklavaIndigo: {"ad": "Baklava Yorgan, İndigo", "url": "/baklava-desen-7-katli-muslin-yorgan-indigo", "fiyat": 2999, "yorum": 3, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/9a2c2cb4-dff5-459a-9008-996c3bd2907d/{s}/indigo-bkl.webp"},
  baklavaMurdum: {"ad": "Baklava Yorgan, Mürdüm", "url": "/baklava-desen-7-katli-muslin-yorgan-murdum", "fiyat": 2999, "yorum": 3, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/367d3905-9937-435e-b4d0-7f57bf2bee97/{s}/murdum-baklava.webp"},
  baklavaHaki: {"ad": "Baklava Yorgan, Haki", "url": "/baklava-desen-7-katli-muslin-yorgan-haki", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/213fe6f1-01b1-4709-bcff-c63526c62ed1/{s}/haki-bkl.webp"},
  baklavaBej: {"ad": "Baklava Yorgan, Bej", "url": "/baklava-desen-7-katli-muslin-yorgan-bej", "fiyat": 2999, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/c0600ae8-9aa0-4dcb-a0b5-40b68fa382be/{s}/bej-bkl.webp"},
  baklavaNatural: {"ad": "Baklava Yorgan, Natural", "url": "/baklava-desen-7-katli-muslin-yorgan-natural", "fiyat": 2999, "yorum": 4, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/6fa3ac28-61b8-43aa-af60-517c2f94763f/{s}/bej-bkl6.webp"},
  bloomMenekse: {"ad": "Bloom Menekşe Yorgan, Kırmızı", "url": "/bloom-collection-menekse-desen-7-katli-muslin-yorgan-kirmizi", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/a44e7272-5e30-4d60-8a39-a3f6d131a076/{s}/mnkkirmizi.webp", "arka": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/ab33def7-5287-4462-bd17-cac592c9bb5d/{s}/menekse-kirmizi.webp"},
  bloomMeneksemor: {"ad": "Bloom Menekşe Yorgan, Mor", "url": "/bloom-collection-menekse-desen-7-katli-muslin-yorgan-mor", "fiyat": 2999, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/4cfd636a-c4e3-4598-8ded-a5ddb3558cdd/{s}/menekse.webp"},
  bloomManolya: {"ad": "Bloom Manolya Yorgan, Sarı", "url": "/bloom-collection-manolya-desen-7-katli-muslin-yorgan-sari", "fiyat": 2999, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/76b3a46f-a39f-42aa-99cc-ef6b37aae7a3/{s}/manolyas.webp"},
  bloomManolyaMurdum: {"ad": "Bloom Manolya Yorgan, Mürdüm", "url": "/bloom-collection-manolya-desen-7-katli-muslin-yorgan-murdum", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/ee57cb9e-4d3b-4c4b-8339-fbee4e04fe79/{s}/manaolya.webp"},
  bloomLale: {"ad": "Bloom Lale Yorgan, Natural", "url": "/bloom-collection-lale-desen-7-katli-muslin-yorgan-natural", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d807dabc-8420-4d03-89d7-bf54654f46b5/{s}/lale1.webp"},
  bloomFas: {"ad": "Bloom Fas Yorgan", "url": "/bloom-collection-fas-desen-7-katli-muslin-yorgan", "fiyat": 2999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/cb8f66b9-f5ec-47a9-b62d-48de6715168e/{s}/fas5.webp"},
  sakura7: {"ad": "Sakura Çiçeği 7 Katlı Yorgan", "url": "/sakura-cicegi-7-katli-muslin-yorgan-kiremit", "fiyat": 2999, "yorum": 53, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/5fc587cb-fcaa-4732-8e4e-9b6051ba6aa3/{s}/dsf3614-copy.webp"},
  econGinkgo: {"ad": "Econom Ginkgo Yorgan, Bej", "url": "/econom-ginkgo-yapragi-7-katli-yorgan-cift-kisilik-bej", "fiyat": 1999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/3ca4d962-1111-495f-8c3f-4a527bec9007/{s}/ginkgo.webp"},
  econMimoza: {"ad": "Econom Mimoza Yorgan, Sarı", "url": "/econom-mimoza-desen7-katli-yorgan-cift-kisilik-sari", "fiyat": 1999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/537145ca-96f4-462e-9c11-390832cd4777/{s}/mimoza-sari.webp"},
  econKaranfil: {"ad": "Econom Karanfil Yorgan, Bej", "url": "/econom-karanfil-desen-7-katli-yorgan-cift-kisilik-bej", "fiyat": 1999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/4c9d973a-6ab5-4be2-b9cf-6b71e401bd6e/{s}/karanfil.webp"},
  econAdacayi: {"ad": "Econom Ginkgo Yorgan, Adaçayı", "url": "/econom-ginkgo-yapragi-7-katli-yorgan-cift-kisilik-adacayi", "fiyat": 1999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/cc09e7db-916d-4974-9a2b-dd0f1e33f85b/{s}/gingko.webp"},
  carsafMavi: {"ad": "Çarşaf Seti, Mavi", "url": "/muslin-cift-kisilik-carsaf-seti-mavi", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/1aed9a0d-5f7e-41dc-b718-4ce6edeef31f/{s}/1-carsaf.webp"},
  carsafYesil: {"ad": "Çarşaf Seti, Yeşil", "url": "/muslin-cift-kisilk-carsaf-seti-yesil", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/5705b4b3-535e-44e3-9228-67bb42208652/{s}/dsf4481-copy.webp"},
  carsafMurdum: {"ad": "Çarşaf Seti, Mürdüm", "url": "/muslin-cift-kisilik-carsaf-seti-murdum", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/bc19fbe4-b8d4-47a9-9124-78604b4a4126/{s}/dsf4493-copy.webp"},
  carsafPembe: {"ad": "Çarşaf Seti, Pembe", "url": "/muslin-cift-kisilik-carsaf-seti-pembe", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/01f67d38-b536-471c-b019-fcd16d87c6ec/{s}/pudra2.webp"},
  carsafNatural: {"ad": "Çarşaf Seti, Natural", "url": "/muslin-cift-kisilik-carsaf-seti-natural", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/aa297886-90f0-4cf6-9e74-54e4f7c98ac1/{s}/krem-renk-carsaf.webp"},
  yastik: {"ad": "4 Katlı Yastık Kılıfı, 2’li", "url": "/muslin-yastik-kilifi-4-katli-duz-renkler", "fiyat": 500, "yorum": 43, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/2916af7f-f0c5-4bc5-bf9b-d20713c5c052/image_{s}.webp"},
  kirlent: {"ad": "Püsküllü Natural Kırlent, 2’li", "url": "/puskullu-natural-muslin-2-li-kirlent", "fiyat": 650, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/f3de2a0f-d5ff-4ba0-a7c0-c8da94618007/{s}/kirlen-natural.webp"},
  nazarKirlent: {"ad": "Nazar Etnik Kırlent", "url": "/nazar-etnik-desen-kirlent", "fiyat": 235, "yorum": 5, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/be582ad4-e593-4b50-9d45-9ec50e3216fb/image_{s}.webp"},
  kimonoBej: {"ad": "Kimono Bornoz, Bej", "url": "/muslin-bornoz-sabahlik-kimono-modeli-bej", "fiyat": 1599, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/095350a2-946a-4354-a374-ab81350da70e/image_{s}.webp"},
  kimonoMavi: {"ad": "Kimono Bornoz, Mavi", "url": "/muslin-bornoz-sabahlik-kimono-modeli-mavi", "fiyat": 1599, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/a9eba8a1-86e8-41e4-9871-5fdb6d94762f/image_{s}.webp"},
  kimonoPudra: {"ad": "Kimono Bornoz, Pudra", "url": "/muslin-bornoz-sabahlik-kimono-modeli-pudra", "fiyat": 1599, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/911cb49b-47e4-474d-8283-efea70ee2bd0/image_{s}.webp"},
  kapLacivert: {"ad": "Kapüşonlu Bornoz, Lacivert", "url": "/muslin-bornoz-sabahlik-kapusonlu-model-lacivert", "fiyat": 799, "yorum": 3, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/46d7391f-28da-47be-90c1-69920b904cb3/image_{s}.webp"},
  kus: {"ad": "Kuş Desenli Peştemal", "url": "/kus-desenli-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/e0079d9d-f4e6-498b-b083-2c1f8eb52856/{s}/kus-desenli.webp"},
  incir: {"ad": "İncir Peştemal", "url": "/incir-desen-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 9, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/98776812-19c7-4f77-85ea-1b6685e6bbf9/{s}/incir1.webp"},
  balik: {"ad": "Balık Peştemal", "url": "/balik-desen-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 10, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d7064149-fd9b-485f-a99a-89440a862c8d/{s}/balikli3.webp"},
  vespa: {"ad": "Vespalı Kız Peştemal", "url": "/vespali-kiz-desenli-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 9, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/c10ddd8e-2f4d-4a17-8732-f100364e8dbb/{s}/vespali.webp"},
  kilim: {"ad": "Kilim Mirası Peştemal", "url": "/kilim-mirasi-desen-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 11, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/120292da-2852-43ae-92ba-1c56f5e8825f/{s}/kilim-mirasi4.webp"},
  karpuz: {"ad": "Karpuz Peştemal", "url": "/karpuz-desen-4-katli-muslin-pestamal", "fiyat": 999, "yorum": 4, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/f829f2ee-2ee9-4130-aa1d-3839572d678b/{s}/karpuz4.webp"},
  throwMavi: {"ad": "Retro Jakarlı Throw, Mavi", "url": "/retro-jakarli-dokuma-muslin-mavi-throw", "fiyat": 1450, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/7caa6038-c223-48d7-81db-97ba9e8ce792/{s}/retro.webp"},
  throwTuruncu: {"ad": "Kilim Mirası Throw, Turuncu", "url": "/kilim-mirasi-jakarli-dokuma-muslin-truncu-throw", "fiyat": 1450, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/8d9d9d15-f69c-448f-8f06-f3a6a87c76d0/{s}/kilim9.webp"},
  throwTurkuaz: {"ad": "Kilim Mirası Throw, Turkuaz", "url": "/kilim-mirasi-jakarli-dokuma-muslin-turkuaz-throw", "fiyat": 1450, "yorum": 1, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d66073dd-0359-4b42-9433-8570f7022b18/{s}/dsf5170-copy.webp"},
  bebekOrtu: {"ad": "4 Katlı Bebek Örtüsü", "url": "/4-katli-muslin-bebek-ortusu", "fiyat": 299, "yorum": 4, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/1ed78a24-e7ce-4bcf-adaf-cc5af0faaa25/image_{s}.webp"},
  bebekBattaniye: {"ad": "5 Katlı Bebek Battaniyesi", "url": "/muslin-bebek-battaniye-5-katli-dolgulu", "fiyat": 699, "yorum": 7, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/f3b2867a-b163-41cb-a780-9b39c559c8f3/image_{s}.webp"},
  kuzu: {"ad": "Kuzu Desenli Bebek Yorganı", "url": "/kuzu-desenli-7-katli-bebek-yorgani", "fiyat": 1199, "yorum": 14, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/64187ceb-f189-4918-8775-0eaf81d78e19/{s}/aa8857c5-bd3a-4c45-b267-35843e6c49b4.webp"},
  flamingo: {"ad": "Flamingo Bebek Yorganı", "url": "/flamingo-desenli-dolgulu-muslin-bebek-yorgani", "fiyat": 1199, "yorum": 4, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/2fd5cfa6-9706-4bd3-bb2c-879f500adb1a/{s}/1780635665413.webp"},
  devekusu: {"ad": "Deve Kuşu Bebek Yorganı", "url": "/deve-kusu-desenli-dolgulu-muslin-bebek-yorgani", "fiyat": 1199, "yorum": 5, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/fe48fb35-9fbb-43ab-80a6-6c8f8e5e4f2b/{s}/1780636187481.webp"},
  bakliyat: {"ad": "Bakliyat Kesesi, 5’li", "url": "/2-katli-muslin-bakliyat-kesesi-5-li", "fiyat": 250, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/5b651134-392d-46fa-87b4-3e5a1c094609/{s}/bakliyat-kesesi.webp"},
  waffleKiremit: {"ad": "Waffle Tek Kişilik Takım, Kiremit", "url": "/waffle-diamond-kiremit-tek-kisilik-yastikli-yatak-ortusu", "fiyat": 2499, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/8fbb5abe-b663-41a7-a0d0-0cc7af785067/{s}/dsf1224-copy.webp"},
  waffleYesil: {"ad": "Waffle Tek Kişilik Takım, Yağ Yeşili", "url": "/waffle-diamond-yag-yesili-tek-kisilik-yastikli-yatak-ortusu", "fiyat": 2499, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/fd29bd73-9270-4402-b4a3-a17de0a53c7d/{s}/dsf4990-.webp"},
  bohemKiremit: {"ad": "Bohem Şalvar Takım, Kiremit", "url": "/bohem-muslin-salvar-takim-kiremit", "fiyat": 1199, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d10ac782-c262-4427-ac44-99e7d39083b1/image_{s}.webp"},
  bohemHaki: {"ad": "Bohem Şalvar Takım, Haki", "url": "/bohem-muslin-salvar-takim-haki", "fiyat": 1199, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d96285d6-1354-412c-9f47-8c60a885a80a/image_{s}.webp"},
  sakuraPembe: {"ad": "Sakura Tek Kişilik Yorgan, Pembe", "url": "/sakura-desen-7-katli-tek-kisilik-pembe-yatak-ortusu", "fiyat": 2399, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/3c679bd2-1d25-4f08-a228-410859463ffa/{s}/sakura-pembe.webp"},
  fitilliHardal: {"ad": "Fitilli Tek Kişilik Örtü, Hardal", "url": "/fitilli-renkli-cizgili-3-katli-tek-kisilik-muslin-yatak-ortusu-hardal", "fiyat": 1699, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/30936d48-427e-4c36-a6c7-c34fd69a83b2/{s}/dsf7527-copy.webp"},
  cantali: {"ad": "Çantalı Throw ve Yastık Seti", "url": "/gelincik-desenli-cantali-yastikli-throw-yatak-ortusu-mor", "fiyat": 1500, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/e61d1bd5-3508-4747-baf8-2c0cbf13c82a/{s}/123.webp"},
  softMurdum: {"ad": "Maya Soft Rose Takım, Mürdüm", "url": "/maya-soft-rose-yastikli-yorgan-takimi-murdum", "fiyat": 3999, "yorum": 0, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/709be03d-b346-497a-bc0c-7c209998dbd0/{s}/mor-yeni.webp"},
  pamukPestemal: {"ad": "Pamuk Peştemal", "url": "/pamuk-pestamal", "fiyat": 550, "yorum": 2, "img": "https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/09084c34-53ee-4777-9f70-75197baea2a9/image_{s}.webp"}
};
const tl = n => n.toLocaleString('tr-TR') + '\u00a0₺';
const gorsel = (k, s = 720) => URUN[k].img.replace('{s}', s);
const link = k => SITE + URUN[k].url;
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const waLink = m => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(m);
const kart = k => `<a class="kart" href="${link(k)}" target="_top"><span class="foto"><img src="${gorsel(k)}" alt=""></span><span class="yazi"><b>${URUN[k].ad}</b><span class="fiyat">${tl(URUN[k].fiyat)}</span><span class="incele">İncele</span></span></a>`;
const ikon = (ad, b = 20) => `<svg width="${b}" height="${b}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${{ sol: 'M15 5l-7 7 7 7', sag: 'M9 5l7 7-7 7', tik: 'M5 12.5l4.5 4.5L19 7.5', carpi: 'M7 7l10 10M17 7L7 17', arti: 'M12 5v14M5 12h14' }[ad]}"/></svg>`;
/* Bir gruptaki butonlardan seçileni işaretler; tıklanınca değerini verir */
const isaretle = (grup, deger) => $$(grup + ' [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(deger)));
const secince = (grup, f) => $(grup).addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) f(b.dataset.v); });
/* iframe yüksekliğini ana sayfaya bildirir */
(() => {
  const id = location.pathname.split('/').pop().replace('.html', '');
  let son = 0;
  const bildir = () => { const h = Math.ceil(document.body.getBoundingClientRect().height); if (h !== son) { son = h; parent.postMessage({ mayaAlan: id, yukseklik: h }, '*'); } };
  addEventListener('load', bildir);
  document.addEventListener('DOMContentLoaded', () => { new ResizeObserver(bildir).observe(document.body); bildir(); });
})();

/* ---------- YILBAŞI SÜSLERİ ----------
   Motifler Kış Desenli yorganın dokumasından alındı: sekiz köşeli yıldız, geyik, çam. */
const YILBASI = new Date('2027-01-01T00:00:00+03:00');
const DAL = ['#013567', '#2E6299', '#7FA6CF'];
const rast = t => () => (t = (t * 16807) % 2147483647) / 2147483647;
const YILDIZ = Array.from({ length: 15 }, (_, r) => Array.from({ length: 15 }, (_, c) => {
  const a = Math.abs(c - 7), b = Math.abs(r - 7), k = Math.min(a, b), u = Math.max(a, b);
  return k >= 1 && k <= 3 && u > k && u <= k + 4 ? '#' : '.';
}).join(''));
const GEYIK = ['#.#.#.........', '#.###.........', '.###..........', '..##..........', '.####.........', '#####.........', '...##........#', '...###########', '...###########', '....#########.', '....##.....##.', '....#.#....#.#', '....#.#....#.#', '....#.#....#.#', '....#.#....#.#'];
const CAM = ['......#......', '.....###.....', '....#####....', '.....###.....', '....#####....', '...#######...', '....#####....', '...#######...', '..#########..', '...#######...', '..#########..', '.###########.', '#############', '.....###.....', '.....###.....'];
/* Motifi ilmek ilmek çizer */
const ilmek = (m, x = 0, y = 0, b = 1) => m.map((s, r) => [...s].map((h, c) => h === '#' ? `M${(x + c * b).toFixed(2)} ${(y + r * b).toFixed(2)}h${(b * .9).toFixed(2)}v${(b * .9).toFixed(2)}h-${(b * .9).toFixed(2)}z` : '').join('')).join('');
(() => {
  let x = 2, d = '';
  [YILDIZ, GEYIK, CAM, YILDIZ, CAM, GEYIK.map(s => [...s].reverse().join(''))].forEach(m => { d += ilmek(m, x, 3); x += m[0].length + 4; });
  const w = x - 2; for (let i = 0; i < w; i += 2) d += `M${i} 0h.9v.9h-.9zM${i} 20h.9v.9h-.9z`;
  document.documentElement.style.setProperty('--orgu', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 21" width="${w * 3}" height="63"><path d="${d}"/></svg>`)}")`);
})();
const fiyonk = (renk = '#FFC300', koyu = '#D9A300') => `<svg class="fiyonk" viewBox="0 0 120 92" aria-hidden="true"><g fill="${koyu}"><path d="M57 42C50 58 40 72 27 84l13-1 5 9c9-15 15-31 18-48z"/><path d="M63 42c7 16 17 30 30 42l-13-1-5 9C66 77 60 61 57 44z"/></g><g fill="${renk}"><path d="M60 38C46 10 16 0 9 13c-6 12-4 40 8 45 13 4 33-8 43-20z"/><path d="M60 38C74 10 104 0 111 13c6 12 4 40-8 45-13 4-33-8-43-20z"/></g><g fill="${koyu}"><path d="M56 37C44 22 26 15 19 21c-4 5-3 19 3 22 8 3 24-1 34-6z"/><path d="M64 37c12-15 30-22 37-16 4 5 3 19-3 22-8 3-24-1-34-6z"/></g><rect x="50" y="26" width="20" height="23" rx="8" fill="${renk}"/></svg>`;
const kose5 = (x, y, r, a = 0) => 'M' + Array.from({ length: 10 }, (_, i) => { const q = a - Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * .46 : r; return (x + R * Math.cos(q)).toFixed(1) + ' ' + (y + R * Math.sin(q)).toFixed(1); }).join('L') + 'Z';
/* Bir noktaya iki çam iğnesi ekler; yol: koyu, orta, açık tonların çizgileri */
const igne = (x, y, aci, r, yol, boy = 13) => { for (const s of [-1, 1]) { const q = aci + s * (.55 + r() * .75), L = boy * (.7 + r() * .55); yol[Math.floor(r() * 3)] += `M${x.toFixed(1)} ${y.toFixed(1)}l${(L * Math.cos(q)).toFixed(1)} ${(L * Math.sin(q)).toFixed(1)}`; } };
const ignele = (yol, kal = 2) => yol.map((d, i) => `<path d="${d}" fill="none" stroke="${DAL[i]}" stroke-width="${kal}" stroke-linecap="round"/>`).join('');
const isik = (x, y, r, b = 4.2) => `<g class="isik" style="animation-delay:${(-r() * 4).toFixed(1)}s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${b * 2.1}" fill="#FFC300" opacity=".28"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${b}" fill="#FFC300"/></g>`;
/* Genişliğe göre kendini yeniden çizen süs: <div class="sus" data-sus="cam"> veya "yildiz" */
function susle(el) {
  let eski = 0;
  const ciz = () => {
    const w = Math.round(el.clientWidth); if (!w || w === eski) return; eski = w;
    const cam = el.dataset.sus === 'cam', H = el.clientHeight, r = rast(977 + w), n = Math.max(2, Math.round(w / (cam ? 300 : 340))), g = w / n, ust = cam ? 18 : 6, sark = H - ust - (cam ? 22 : 16);
    const P = t => { const i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i; return [(i + u) * g, ust + sark * 4 * u * (1 - u)]; };
    const aci = t => { const [a, b] = P(Math.max(0, t - .002)), [c, d] = P(Math.min(1, t + .002)); return Math.atan2(d - b, c - a); };
    let ip = '', on = ''; const yol = ['', '', ''];
    for (let x = 0; x <= w; x += 6) { const [a, b] = P(x / w); ip += (x ? 'L' : 'M') + a.toFixed(1) + ' ' + b.toFixed(1); }
    if (cam) {
      for (let x = 2; x < w; x += 3) { const t = x / w, [a, b] = P(t); igne(a, b, aci(t) + (r() < .5 ? 0 : Math.PI), r, yol); }
      const k = Math.round(w / 44);
      for (let i = 0; i < k; i++) { const [a, b] = P((i + .5) / k), y = b + (r() - .5) * 12; on += i % 4 === 2 ? `<circle cx="${a}" cy="${y + 3}" r="7.5" fill="#EC6A3F"/><circle cx="${a - 2}" cy="${y + 1}" r="2" fill="#FFEBA0"/>` : isik(a, y, r); }
    } else {
      const k = Math.round(w / 46);
      for (let i = 0; i < k; i++) { const [a, b] = P((i + .5) / k); on += `<path d="${kose5(a, b + 5, 9, (r() - .5) * .5)}" fill="${i % 3 === 1 ? '#EC6A3F' : '#FFC300'}"/>`; }
    }
    el.innerHTML = `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" aria-hidden="true"><path d="${ip}" fill="none" stroke="#EC6A3F" stroke-width="${cam ? 3 : 1.4}"/>${ignele(yol)}${on}</svg>`;
  };
  new ResizeObserver(ciz).observe(el); ciz();
}
$$('[data-sus]').forEach(susle);
$$('[data-fiyonk]').forEach(e => e.innerHTML = e.dataset.fiyonk === 'koyu' ? fiyonk('#013567', '#111111') : fiyonk());
/* Kış Desenli yorganın öbür fotoğrafları */
const KIS = { yatak: s => gorsel('kis7', s), arka: s => 'https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/d59cc068-999b-4f14-842c-42d9d7ff8099/image_' + s + '.webp', yakin: s => 'https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/faae42b4-42c2-4316-8720-6f2d137aeccc/' + s + '/yilbasi.webp', sacak: s => 'https://cdn.myikas.com/images/4c086835-be8a-4da3-bbe1-6a7c1fed61f0/9825a3cf-afaf-4cfd-aa14-54d8f398130e/' + s + '/yilbasi.webp' };
