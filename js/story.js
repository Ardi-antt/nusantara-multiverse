'use strict';
// ===== STORY MODE: SAGA PUSAKA NUSANTARA — 5 Bab Interaktif Beralur Rapi, Bahasa Natural, 3 Jalur Reputasi =====

const HERO_STORY_PROFILE = {
  ayu:    { motto: 'Dengan jurus Garuda dan Tameng Batik, aku siap menjaga Nusantara!', style: 'kelincahan batik Nusantara' },
  raka:   { motto: 'Ketenangan batin lebih tajam daripada seribu bilah keris.', style: 'jurus jubah dan bayangan' },
  bayu:   { motto: 'Angin dan kabut dingin Bromo sudah menempaku sejak dulu!', style: 'badai embun pegunungan' },
  dimas:  { motto: 'Di balik kabut malam, gerakanku selalu satu langkah lebih cepat.', style: 'teknik cakra siluman' },
  arga:   { motto: 'Api tekadku menyala lebih panas dari letusan Krakatau!', style: 'hantaman naga bara' },
  jawara: { motto: 'Selama bumi Nusantara berpijak, silat sejati tak akan padam!', style: 'silat petir dan gempa' },
  bima:   { motto: 'Otot baja dan nyali pantang mundur — ayo buktikan di arena!', style: 'tenaga otot raksasa' },
  pakbos: { motto: 'Setiap kekacauan butuh keputusan tegas dan ketokan palu keadilan!', style: 'wibawa eksekutif Nusantara' },
  reza:   { motto: 'Santai dulu bro, tapi kalau Nusantara memanggil aku maju paling depan!', style: 'gaya jalanan tongkrongan' },
  fajar:   { motto: 'Tarik napas, seruput kopi, lalu selesaikan semuanya dengan tenang.', style: 'aliran santuy mematikan' },
  rebirth: { motto: 'Hukum kemenangan sudah kutentukan! Mari mulai eksperimen di Nusantara!', style: 'kombinasi energi Rabbit-Tank' },
  decade:  { motto: 'Aku hanya pengembara dimensi yang kebetulan lewat untuk menjaga dunia ini.', style: 'pedang dimensi dan kartu takdir' },
  bimax:   { motto: 'Berubah! Dengan Power Stone Merah, aku Satria Garuda BIMA-X akan melindungi Nusantara!', style: 'api Satria Garuda dan pedang Helios' },
  torga:   { motto: 'Berubah! Dengan raungan petir Satria Harimau Torga, tak ada kejahatan yang lolos!', style: 'cakaran petir dan meriam Atlas' },
  naruto6: { motto: 'Dattebayo! Dengan kekuatan Petapa Enam Jalan dan Kurama, aku akan melindungi semua orang!', style: 'chakra Rikudou Sennin dan Gudoudama' },
  baryon:  { motto: 'Ini adalah pertaruhan terakhir kami — Baryon Mode menyala sampai batas maksimal!', style: 'kecepatan dan energi nuklir Baryon Mode' },
  sasuke:    { motto: 'Sebagai shinobi musafir, pedang Kusanagi dan Rinnegan ini menjaga kedamaian dari balik bayangan.', style: 'pedang Kusanagi, Chidori, dan Rinnegan' },
  itachi:    { motto: 'Setiap jurus memiliki celah... dan Mangekyo Sharingan sudah melihat akhir pertarungan ini.', style: 'genjutsu Tsukuyomi, Amaterasu, dan Susanoo' },
  amba_psht:  { motto: 'Selama matahari masih bersinar, semangat Pendekar Terate akan selalu menjaga Nusantara!', style: 'sabetan Mori Putih dan Tenaga Dalam PSHT' },
  amba_jas:   { motto: 'Tampil rapi dengan jas hitam dan mawar merah — pesona gentleman selalu memenangkan laga!', style: 'lemparan Mawar Merah dan pesona Rizz Gentleman' },
  kratos_old: { motto: 'Disiplin dan ketenangan lebih kuat daripada amarah buta. Kapak Leviathan siap bertempur.', style: 'kapak es Leviathan dan amarah Dewa Perang Nordik' },
  kratos_yng: { motto: 'Tak ada dewa atau penguasa mana pun yang bisa menghentikan Blades of Chaos!', style: 'rantai api Blades of Chaos dan pedang Olympus' },
  uzero:      { motto: 'Kau 20.000 tahun terlalu cepat untuk mengalahkanku! Cahaya Nebula M78 tak akan padam!', style: 'Zero Twin Slugger dan Wide Zero Shot' },
  mas_rusdi:  { motto: 'Dari Ngawi Barbershop sampai kolam kemenangan — gunting cukur & gelas segarku siap menyambut!', style: 'Cukur Rapih Barbershop dan Gelas Segar Rusdi' },
  si_imut:    { motto: 'Jangan remehkan kuncir dua yang imut — namamu bisa langsung masuk Buku Hitam Ngawi!', style: 'Sabetan Kuncir Dua dan Buku Hitam Ngawi' },
  king_nasir: { motto: 'Last Man Standing! Dengan durag hitam & otot juara, tak ada yang bisa menggoyahkan tahta King Nasir!', style: 'Sigma Flex Slam dan Durag Phonk Rush' },
  mas_gatot:  { motto: 'Berjas beludru ungu-emas di panggung Nusantara — penampilan VIP selalu menjadi pemenang!', style: 'Jas Beludru Emas dan Kilau Kacamata VIP' }
};

function getHeroProfile(id) {
  return HERO_STORY_PROFILE[id] || HERO_STORY_PROFILE.ayu;
}

// Rival tematik per bab (5 lawan unik & beragam termasuk 4 karakter baru, ditutup Final Boss di Borobudur!)
function pickStoryRivals(heroId) {
  const thematic = {
    ayu:    ['reza', 'bayu', 'raka', 'pakbos', 'jawara'],
    raka:   ['fajar', 'dimas', 'ayu', 'bima', 'jawara'],
    bayu:   ['reza', 'dimas', 'arga', 'pakbos', 'jawara'],
    dimas:  ['fajar', 'bayu', 'raka', 'bima', 'jawara'],
    arga:   ['bima', 'bayu', 'ayu', 'pakbos', 'jawara'],
    jawara: ['bima', 'bayu', 'reza', 'pakbos', 'raka'],
    bima:   ['reza', 'arga', 'bayu', 'pakbos', 'jawara'],
    pakbos: ['fajar', 'dimas', 'bima', 'raka', 'jawara'],
    reza:   ['fajar', 'bima', 'ayu', 'pakbos', 'jawara'],
    fajar:   ['reza', 'dimas', 'bima', 'pakbos', 'jawara'],
    rebirth: ['dimas', 'bayu', 'bima', 'decade', 'jawara'],
    decade:  ['raka', 'arga', 'pakbos', 'rebirth', 'jawara'],
    bimax:   ['arga', 'bayu', 'rebirth', 'torga', 'jawara'],
    torga:   ['bima', 'pakbos', 'decade', 'bimax', 'jawara'],
    naruto6: ['itachi', 'sasuke', 'bimax', 'baryon', 'jawara'],
    baryon:  ['sasuke', 'itachi', 'torga', 'naruto6', 'jawara'],
    sasuke:    ['raka', 'itachi', 'decade', 'naruto6', 'jawara'],
    itachi:    ['dimas', 'sasuke', 'raka', 'naruto6', 'jawara'],
    amba_psht:  ['reza', 'bima', 'pakbos', 'amba_jas', 'jawara'],
    amba_jas:   ['fajar', 'pakbos', 'arga', 'amba_psht', 'jawara'],
    kratos_old: ['bima', 'bayu', 'torga', 'kratos_yng', 'jawara'],
    kratos_yng: ['arga', 'sasuke', 'bimax', 'kratos_old', 'jawara'],
    uzero:      ['rebirth', 'decade', 'bimax', 'naruto6', 'jawara'],
    mas_rusdi:  ['fajar', 'amba_jas', 'si_imut', 'amba_psht', 'jawara'],
    si_imut:    ['reza', 'amba_psht', 'mas_rusdi', 'amba_jas', 'jawara'],
    king_nasir: ['bima', 'kratos_old', 'mas_gatot', 'mas_rusdi', 'jawara'],
    mas_gatot:  ['amba_jas', 'pakbos', 'king_nasir', 'si_imut', 'jawara']
  };
  const base = (thematic[heroId] || ['reza', 'bayu', 'bima', 'pakbos', 'jawara']).filter(id => id !== heroId);
  const pool = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot', 'jawara'].filter(id => id !== heroId && !base.includes(id));
  while (base.length < 5 && pool.length) base.push(pool.shift());
  return base.slice(0, 5);
}

function buildStoryChapters(heroId) {
  const hero = CH[heroId] || CH.ayu;
  const heroName = hero.name;
  const hp = getHeroProfile(heroId);
  const rivals = pickStoryRivals(heroId);
  const guideId = heroId === 'jawara' ? 'raka' : 'jawara';
  const rName = id => (CH[id] && CH[id].name) || 'LAWAN';
  const rTitle = id => (CH[id] && CH[id].title) || 'Pendekar';

  return [
    // ===== BAB 1: ALUN-ALUN MONAS JAKARTA =====
    {
      num: 1,
      code: 'MONAS',
      title: 'BAB 1: GEJOLAK TUGU EMAS MONAS',
      arcLabel: 'AWAL PERJALANAN',
      stage: 'alun',
      rival: rivals[0],
      synopsis: 'Api emas di puncak Monas bergetar hebat dan membangunkan lima Segel Alam Nusantara. Di tengah ramainya warga Jakarta, kamu harus melewati ujian pertama demi meraih Lencana Penjaga.',
      objective: 'Kalahkan penjaga Monas untuk membuka perjalanan ke Bromo.',
      intro: [
        { id: guideId, pose: 'taunt', voice: 'taunt', t: heroName + ', lihat puncak Monas! Lima Segel Alam Nusantara mulai bergejolak dari Jakarta sampai Borobudur.' },
        { id: heroId,  pose: 'idle',  voice: 'atk',   t: hp.motto + ' Kalau alam Nusantara butuh bantuan, aku siap berangkat sekarang!' },
        { id: rivals[0], pose: 'punch', voice: 'taunt', t: 'Tahan dulu, ' + heroName + '! Aku ' + rName(rivals[0]) + ', ' + rTitle(rivals[0]) + '. Sebelum keluar dari Monas, uji dulu ' + hp.style + ' milikmu melawanku!' },
        { id: heroId,  pose: 'block', voice: 'heavy', t: 'Warga Jakarta sudah ramai menonton. Baiklah, mari kita mulai ujian pertama ini!' }
      ],
      choices: [
        {
          t: 'SAPA WARLOK & MINTA RESTU (+25 NYAWA)',
          tag: 'KSATRIA', path: 'ksatria', bonusHP: 25, bonusEN: 0,
          reply: 'Warga Monas langsung bersorak mendukungmu! Sikap terhormat — ayo bertarung dengan jujur!',
          pose: 'win', fxCol: '#68ffaa'
        },
        {
          t: 'TANTANG KERAS DI DEPAN TUGU (+75 ENERGI)',
          tag: 'GARANG', path: 'garang', bonusHP: 0, bonusEN: 75,
          reply: 'Ucapanmu bikin suasana Monas makin panas! Rasakan jurus andalanku sekarang juga!',
          pose: 'punch', fxCol: '#ff6838'
        },
        {
          t: 'BACA KUDA-KUDA LAWAN (+12 HP, +45 EN)',
          tag: 'CERDIK', path: 'cerdik', bonusHP: 12, bonusEN: 45,
          reply: 'Matamu tajam sekali membaca gerakanku... Menarik! Coba tahan seranganku ini!',
          pose: 'block', fxCol: '#58d4ff'
        }
      ],
      outro: [
        { id: rivals[0], pose: 'hurt', voice: 'hurt', t: 'Hebat sekali, ' + heroName + '! Kamu memang pantas membawa Lencana Segel Pertama ini.' },
        { id: guideId,   pose: 'win',  voice: 'win',  t: 'Bagus! Getaran segel kedua terdeteksi kuat di puncak Gunung Bromo. Segeralah berangkat ke Jawa Timur!' },
        { id: heroId,    pose: 'win',  voice: 'atk',  t: 'Terima kasih atas pertarungan serunya! Tujuan berikutnya: Kawah Bromo!' }
      ]
    },

    // ===== BAB 2: PUNCAK KAWAH BROMO =====
    {
      num: 2,
      code: 'BROMO',
      title: 'BAB 2: AMUK LAHAR KAWAH BROMO',
      arcLabel: 'UJIAN ALAM',
      stage: 'bromo',
      rival: rivals[1],
      synopsis: 'Kabut tebal dan gempa kecil menyelimuti lautan pasir Tengger. Penjaga lereng Bromo salah mengira lencanamu memicu letusan kawah — buktikan niat tulusmu lewat duel!',
      objective: 'Taklukkan penjaga Bromo dan tenangkan Segel Api kawah.',
      intro: [
        { id: heroId,    pose: 'idle',  voice: 'atk',   t: 'Angin Bromo dingin menusuk, tapi tanah di bawah kaki terus bergetar... Kawahnya mulai memanas!' },
        { id: rivals[1], pose: 'taunt', voice: 'taunt', t: 'Berhenti, ' + heroName + '! Sejak orang luar datang membawa lencana itu, kabut Bromo makin pekat. Jangan maju selangkah pun!' },
        { id: heroId,    pose: 'block', voice: 'atk',   t: 'Kamu salah paham, ' + rName(rivals[1]) + '! Aku justru datang untuk meredam Segel Api sebelum laharnya meluap!' },
        { id: rivals[1], pose: 'kick',  voice: 'heavy', t: 'Di puncak Tengger, ucapan harus dibuktikan dengan nyali! Tunjukkan kalau kamu sanggup menahan amukan Bromo!' }
      ],
      choices: [
        {
          t: 'UTAMAKAN WARGA TENGGER (+28 NYAWA)',
          tag: 'KSATRIA', path: 'ksatria', bonusHP: 28, bonusEN: 0,
          reply: 'Kamu melindungi warga dulu sebelum bertarung? Aku salut — tapi ujian Bromo tetap berjalan!',
          pose: 'block', fxCol: '#68ffaa'
        },
        {
          t: 'SERAP HAWA PANAS KAWAH (+85 ENERGI)',
          tag: 'GARANG', path: 'garang', bonusHP: 0, bonusEN: 85,
          reply: 'Luar biasa, kamu malah menyerap hawa panas gunung! Ayo kita adu jurus pamungkas di sini!',
          pose: 'upper', fxCol: '#ff6838'
        },
        {
          t: 'MANFAATKAN KABUT TENGGER (+15 HP, +50 EN)',
          tag: 'CERDIK', path: 'cerdik', bonusHP: 15, bonusEN: 50,
          reply: 'Pintar sekali memanfaatkan arah kabut! Aku tidak akan lengah sedetik pun darimu!',
          pose: 'idle', fxCol: '#58d4ff'
        }
      ],
      outro: [
        { id: rivals[1], pose: 'hurt', voice: 'hurt', t: 'Getaran kawahnya mereda... Maaf sempat curiga, ' + heroName + '. Kamu memang penjaga alam yang sejati.' },
        { id: rivals[1], pose: 'idle', voice: 'atk',  t: 'Gelombang energi berikutnya mengarah ke Pulau Bali. Temui penjaga Gapura Candi Bentar di sana!' },
        { id: heroId,    pose: 'win',  voice: 'win',  t: 'Dua segel sudah tenang! Sekarang saatnya menyeberang ke Pulau Dewata!' }
      ]
    },

    // ===== BAB 3: PURA & GAPURA BALI =====
    {
      num: 3,
      code: 'BALI',
      title: 'BAB 3: UJIAN GERBANG DEWATA BALI',
      arcLabel: 'TITIK BALIK',
      stage: 'bali',
      rival: rivals[2],
      synopsis: 'Di pelataran megah Pura Bali, warga lokal berkumpul menyaksikan ujian keselarasan batin. Penjaga Gapura mengujimu agar mampu mengendalikan kekuatan satwa dan alam Nusantara.',
      objective: 'Menangkan ujian di Pura Bali demi membuka jalan ke IKN.',
      intro: [
        { id: rivals[2], pose: 'taunt', voice: 'taunt', t: 'Selamat datang di Bali, ' + heroName + '! Kabar keberhasilanmu di Monas dan Bromo sudah menyebar ke seluruh desa.' },
        { id: heroId,    pose: 'idle',  voice: 'atk',   t: 'Suasana pura ini megah sekali, ' + rName(rivals[2]) + '. Tapi aku merasakan arus petir berputar di balik gapura!' },
        { id: rivals[2], pose: 'upper', voice: 'heavy', t: 'Benar! Hanya pendekar yang selaras dengan roh Nusantara yang bisa lolos ke IKN. Bersiaplah menghadapi ujianku!' }
      ],
      choices: [
        {
          t: 'HORMATI ADAT & PURA BALI (+30 NYAWA)',
          tag: 'KSATRIA', path: 'ksatria', bonusHP: 30, bonusEN: 0,
          reply: 'Penghormatan yang tulus! Semoga restu Pulau Dewata menyertai pertarungan kita hari ini!',
          pose: 'win', fxCol: '#68ffaa'
        },
        {
          t: 'BANGKITKAN AURA SUMMON (+95 ENERGI)',
          tag: 'GARANG', path: 'garang', bonusHP: 0, bonusEN: 95,
          reply: 'Aura pamungkasmu langsung menyala terang! Mari guncang halaman pura dengan kekuatan penuh!',
          pose: 'punch', fxCol: '#ff6838'
        },
        {
          t: 'SELARASKAN NAPAS & RITME (+16 HP, +55 EN)',
          tag: 'CERDIK', path: 'cerdik', bonusHP: 16, bonusEN: 55,
          reply: 'Ketenanganmu seirama dengan gamelan Bali... Ini akan jadi duel teknik tingkat tinggi!',
          pose: 'block', fxCol: '#58d4ff'
        }
      ],
      outro: [
        { id: rivals[2], pose: 'hurt', voice: 'hurt', t: 'Sorakan warga Bali jadi buktinya! Segel Ketiga kini tenang di tanganmu, ' + heroName + '!' },
        { id: rivals[2], pose: 'idle', voice: 'atk',  t: 'Hati-hati di Kalimantan Timur... ' + rName(rivals[3]) + ' menunggumu di Istana Garuda IKN dengan ambisi besar!' },
        { id: heroId,    pose: 'win',  voice: 'win',  t: 'Apa pun rintangan di Istana Garuda, aku siap menghadapinya!' }
      ]
    },

    // ===== BAB 4: ISTANA GARUDA IKN =====
    {
      num: 4,
      code: 'IKN',
      title: 'BAB 4: BENTROK ISTANA GARUDA IKN',
      arcLabel: 'KLIMAKS RIVAL',
      stage: 'ikn',
      rival: rivals[3],
      synopsis: 'Di bawah sayap raksasa Istana Garuda Nusantara, rival terkuatmu menghadang di depan warga IKN. Ia berniat merebut seluruh Lencana Segel demi menguasai puncak Borobudur sendirian!',
      objective: 'Kalahkan rival terkuatmu di IKN untuk meraih tiket Final.',
      intro: [
        { id: rivals[3], pose: 'taunt', voice: 'taunt', t: 'Akhirnya sampai juga di Istana Garuda, ' + heroName + '. Serahkan tiga Lencana Segel itu — biar aku yang mengendalikan Pusaka Nusantara!' },
        { id: heroId,    pose: 'punch', voice: 'heavy', t: 'Tidak akan kubiarkan, ' + rName(rivals[3]) + '! Kekuatan Nusantara ada untuk melindungi rakyat, bukan untuk dikuasai sendiri!' },
        { id: rivals[3], pose: 'upper', voice: 'super', t: 'Cita-cita tinggi harus dibuktikan di arena! Di bawah sayap Garuda ini, hanya yang terkuat yang berhak melangkah ke Borobudur!' }
      ],
      choices: [
        {
          t: 'TEGUHKAN JANJI BELA RAKYAT (+32 NYAWA)',
          tag: 'KSATRIA', path: 'ksatria', bonusHP: 32, bonusEN: 0,
          reply: 'Tekadmu kokoh seperti baja! Mari kita lihat apakah semangatmu sanggup menahan gempuranku!',
          pose: 'block', fxCol: '#68ffaa'
        },
        {
          t: 'LEDAKKAN ENERGI PAMUNGKAS (+110 ENERGI)',
          tag: 'GARANG', path: 'garang', bonusHP: 0, bonusEN: 110,
          reply: 'Energi Supermu langsung penuh?! Bagus! Aku memang menantikan duel habis-habisan!',
          pose: 'upper', fxCol: '#ff6838'
        },
        {
          t: 'PATAHKAN TAKTIK RIVAL (+18 HP, +65 EN)',
          tag: 'CERDIK', path: 'cerdik', bonusHP: 18, bonusEN: 65,
          reply: 'Kamu sudah mempelajari seluruh jurusku dari jauh?! Jangan harap mudah menjatuhkanku!',
          pose: 'kick', fxCol: '#58d4ff'
        }
      ],
      outro: [
        { id: rivals[3], pose: 'hurt', voice: 'hurt', t: 'Aku kalah telak... Ternyata tekadmu untuk melindungi Nusantara jauh lebih kuat dariku, ' + heroName + '.' },
        { id: rivals[3], pose: 'idle', voice: 'atk',  t: 'Ambillah Segel Keempat ini. Saat senja di Candi Borobudur, ' + rName(rivals[4]) + ' menunggumu untuk ujian terakhir!' },
        { id: heroId,    pose: 'win',  voice: 'win',  t: 'Tinggal satu langkah lagi! Candi Borobudur Senja — aku datang!' }
      ]
    },

    // ===== BAB 5: CANDI BOROBUDUR SENJA (FINAL) =====
    {
      num: 5,
      code: 'FINAL',
      title: 'BAB 5: FINAL BOROBUDUR SENJA',
      arcLabel: 'BABAK FINAL',
      stage: 'candi',
      rival: rivals[4],
      synopsis: 'Langit Borobudur memerah keemasan saat empat Segel Alam bersinar di pelataran stupa. Di hadapanmu berdiri Sang Penjaga Terakhir Nusantara — duel penentu gelar legenda dimulai!',
      objective: 'Tumbangkan Penjaga Terakhir & raih gelar Pendekar Nusantara!',
      intro: [
        { id: rivals[4], pose: 'idle',  voice: 'taunt', t: 'Senja telah tiba di Candi Borobudur... Selamat datang, ' + heroName + '. Empat arena besar menjadi saksi ketangguhanmu.' },
        { id: heroId,    pose: 'taunt', voice: 'atk',   t: rName(rivals[4]) + '! Aku membawa empat segel dari Monas, Bromo, Bali, hingga IKN. Aku siap menghadapi ujian terakhir!' },
        { id: rivals[4], pose: 'upper', voice: 'super', t: 'Untuk menyatukan Pusaka Nusantara, kamu harus melampaui batasmu sendiri. Keluarkan Jurus Spesial, Summon, dan Finishing terbaikmu!' },
        { id: heroId,    pose: 'punch', voice: 'heavy', t: 'Inilah puncaknya! Seluruh perjalananku bermuara pada pertarungan hari ini!' }
      ],
      choices: [
        {
          t: 'SUMPAH PELINDUNG NUSANTARA (+35 HP, +45 EN)',
          tag: 'KSATRIA', path: 'ksatria', bonusHP: 35, bonusEN: 45,
          reply: 'Sumpah seorang ksatria sejati! Langit Borobudur ikut bersinar menyambut pertarungan kita!',
          pose: 'win', fxCol: '#68ffaa'
        },
        {
          t: 'KERAHKAN SEMUA KEKUATAN (+140 ENERGI)',
          tag: 'GARANG', path: 'garang', bonusHP: 0, bonusEN: 140,
          reply: 'Gelombang energimu menggetarkan stupa! Tunjukkan badai pamungkasmu, ' + heroName + '!',
          pose: 'upper', fxCol: '#ff6838'
        },
        {
          t: 'SATUKAN KETENANGAN & TAKTIK (+24 HP, +85 EN)',
          tag: 'CERDIK', path: 'cerdik', bonusHP: 24, bonusEN: 85,
          reply: 'Keseimbangan sempurna antara raga dan pikiran! Mari ciptakan duel paling legendaris!',
          pose: 'block', fxCol: '#58d4ff'
        }
      ],
      outro: [
        { id: rivals[4], pose: 'hurt', voice: 'hurt', t: 'Luar biasa... Kelima Segel Alam kini kembali tenang dan menyatu dalam dirimu, ' + heroName + '!' },
        { id: rivals[4], pose: 'win',  voice: 'win',  t: 'Dengan ini aku menyerahkan gelar agung Pendekar Terkuat Nusantara kepadamu!' },
        { id: heroId,    pose: 'win',  voice: 'win',  t: 'Kemenangan ini untuk seluruh rakyat Indonesia dari Sabang sampai Merauke!' }
      ]
    }
  ];
}

function getStoryEndingInfo(heroId, karma) {
  karma = karma || { ksatria: 0, garang: 0, cerdik: 0 };
  const heroName = (CH[heroId] && CH[heroId].name) || 'PENDEKAR';
  const k = karma.ksatria || 0, g = karma.garang || 0, c = karma.cerdik || 0;
  if (g >= k && g >= c && g > 0) {
    return {
      rank: 'SANG BADAI TAK TERKALAHKAN',
      badgeCol: '#ff6838',
      epilog: heroName + ' menaklukkan 5 arena dengan keberanian berapi-api dan jurus pamungkas dahsyat! Namamu menggema di seluruh Nusantara sebagai legenda.'
    };
  }
  if (c >= k && c >= g && c > 0) {
    return {
      rank: 'MAHASTRATEGI NUSANTARA',
      badgeCol: '#58d4ff',
      epilog: 'Dengan ketenangan batin dan kecerdikan membaca lawan, ' + heroName + ' menyatukan kelima Segel Alam dengan sempurna. Para pendekar pun datang berguru padamu!'
    };
  }
  return {
    rank: 'KSATRIA PELINDUNG NUSANTARA',
    badgeCol: '#ffe048',
    epilog: 'Didukung doa warga dari Monas, Bromo, Bali, IKN, hingga Borobudur, ' + heroName + ' dinobatkan sebagai Ksatria Pelindung Nusantara yang dicintai rakyat!'
  };
}
