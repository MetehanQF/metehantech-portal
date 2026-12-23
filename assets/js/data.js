/* All content of the portal. Text fields are either a plain string or { en, tr }. */
window.PORTAL = {
  // Read live by the hero pill, the system map and the Lab section.
  statusApi: 'https://status.metehantech.com/api/status',

  groups: [
    { id: 'work', title: { en: 'Profile & work', tr: 'Profil ve işler' }, sites: ['portfolio', 'github', 'linkedin'] },
    { id: 'hosted', title: { en: 'Self-hosted', tr: 'Kendi sunucumda' }, sites: ['status', 'clan', 'cloud'] }
  ],

  sites: {
    portfolio: {
      url: 'https://portfolio.metehantech.com/',
      host: 'portfolio.metehantech.com',
      icon: 'user',
      kind: 'pages',
      badge: 'cv',
      featured: true,
      title: { en: 'Portfolio', tr: 'Portfolyo' },
      desc: {
        en: 'Engineering projects, software, skills and contact details — the address on my CV.',
        tr: 'Mühendislik projelerim, yazılımlarım, yeteneklerim ve iletişim bilgilerim. CV\'mdeki adres burası.'
      },
      tags: ['STM32', 'FPGA', 'PLC · HMI', 'RF']
    },
    github: {
      url: 'https://github.com/MetehanQF',
      host: 'github.com/MetehanQF',
      icon: 'github',
      kind: 'external',
      title: 'GitHub',
      desc: {
        en: 'Source code for every project, including this site.',
        tr: 'Bu site dahil bütün projelerimin kaynak kodu.'
      },
      tags: ['Python', 'C', 'Verilog', 'JavaScript']
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/metehan-%C3%B6zt%C3%BCrk/',
      host: 'linkedin.com/in/metehan-öztürk',
      icon: 'linkedin',
      kind: 'external',
      title: 'LinkedIn',
      desc: {
        en: 'Education, experience and professional updates.',
        tr: 'Eğitimim, deneyimlerim ve profesyonel paylaşımlarım.'
      },
      tags: []
    },
    status: {
      url: 'https://status.metehantech.com/',
      host: 'status.metehantech.com',
      icon: 'activity',
      kind: 'hosted',
      title: 'Control Center',
      desc: {
        en: 'Live health of my infrastructure: devices, services, seven-day history and incidents.',
        tr: 'Altyapımın canlı durumu: cihazlar, servisler, yedi günlük geçmiş ve olaylar.'
      },
      tags: ['Flask', { en: 'Monitoring', tr: 'İzleme' }]
    },
    clan: {
      url: 'https://clan.metehantech.com/',
      host: 'clan.metehantech.com',
      icon: 'crown',
      kind: 'hosted',
      service: 'MetehanTech Clan',
      title: 'Riverwatch',
      desc: {
        en: 'River Race tracking and clan statistics for my Clash Royale clan, built on live game data.',
        tr: 'Clash Royale klanım için nehir yarışı takibi ve klan istatistikleri; canlı oyun verisiyle çalışır.'
      },
      tags: ['Clash Royale API', { en: 'Live data', tr: 'Canlı veri' }]
    },
    cloud: {
      url: 'https://cloud.metehantech.com/',
      host: 'cloud.metehantech.com',
      icon: 'cloud',
      kind: 'hosted',
      badge: 'private',
      service: 'Personal Cloud',
      title: { en: 'Personal Cloud', tr: 'Kişisel Bulut' },
      short: 'Cloud',
      desc: {
        en: 'My own Nextcloud for files and backups. Sign-in required.',
        tr: 'Dosyalarım ve yedeklerim için kendi Nextcloud sunucum. Giriş gerektirir.'
      },
      tags: ['Nextcloud', 'Docker']
    }
  },

  flow: [
    {
      en: 'Cloudflare DNS sends each subdomain to the place it runs.',
      tr: 'Cloudflare DNS her alt alan adını çalıştığı yere yönlendirir.'
    },
    {
      en: 'This portal and the portfolio are static sites on GitHub Pages.',
      tr: 'Bu portal ve portfolyo GitHub Pages\'te statik site olarak yayınlanır.'
    },
    {
      en: 'The other subdomains reach the Raspberry Pi through a Cloudflare Tunnel, so no ports are open at home.',
      tr: 'Diğer alt alan adları Raspberry Pi\'ye Cloudflare Tunnel üzerinden ulaşır; evde dışarıya açık port yoktur.'
    },
    {
      en: 'The Control Center checks every device and service and records each change.',
      tr: 'Control Center her cihazı ve servisi kontrol eder, her durum değişikliğini kaydeder.'
    }
  ],

  stack: ['Raspberry Pi 5', 'Cloudflare Tunnel', 'Docker', 'Nextcloud', 'AdGuard Home', 'Tailscale', 'Flask · Gunicorn', 'GitHub Pages'],

  focus: {
    en: ['Embedded systems', 'FPGA', 'Industrial automation', 'RF & microwave', 'Homelab', 'Software'],
    tr: ['Gömülü sistemler', 'FPGA', 'Endüstriyel otomasyon', 'RF ve mikrodalga', 'Homelab', 'Yazılım']
  }
};

window.I18N = {
  en: {
    'meta.title': 'MetehanTech — Projects, Systems & Experiments',
    'meta.description': 'MetehanTech is Metehan Öztürk\'s engineering hub: the portfolio, live self-hosted systems and every service under metehantech.com.',
    'skip': 'Skip to content',
    'nav.primary': 'Primary',
    'nav.systems': 'Systems',
    'nav.lab': 'Lab',
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.menu': 'Menu',
    'lang.label': 'Language',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',

    'hero.eyebrow': 'MetehanTech Portal',
    'hero.title': 'Everything I build, in one place.',
    'hero.lead': 'MetehanTech is the hub for my work in electronics, embedded systems, automation and software — my portfolio, live systems and the services running on my own hardware.',
    'hero.ctaPortfolio': 'Open the portfolio',
    'hero.ctaSystems': 'Browse systems',

    'status.checking': 'Checking lab status…',
    'status.ok': 'Lab online · {up}/{total} services',
    'status.partial': 'Partial outage · {up}/{total} services',
    'status.error': 'Lab status unavailable',

    'map.title': 'System map',
    'map.work': 'Profile & work',
    'map.hosted': 'Self-hosted',

    'systems.kicker': '01 — Systems',
    'systems.title': 'Where to?',
    'systems.sub': 'Each one lives on its own subdomain. The portfolio runs on GitHub Pages; the rest run on my own hardware.',

    'state.live': 'Live',
    'state.down': 'Down',
    'state.checking': 'Checking…',
    'state.unknown': 'Status unknown',
    'kind.pages': 'GitHub Pages',
    'kind.external': 'External',
    'badge.cv': 'On my CV',
    'badge.private': 'Private',
    'card.open': 'Open',
    'card.signIn': 'Sign in',

    'lab.kicker': '02 — Lab',
    'lab.title': 'What runs behind the scenes',
    'lab.sub': 'A Raspberry Pi 5 and an old PC run these services around the clock. The numbers below are live.',
    'lab.devices': 'Devices online',
    'lab.services': 'Monitored services',
    'lab.servicesUp': 'Services up',
    'lab.uptime': 'Pi uptime',
    'lab.updated': 'Updated',
    'lab.how': 'How it is wired',
    'lab.stack': 'Stack',
    'lab.openControl': 'Open Control Center',
    'lab.error': 'Live data is unavailable right now. The Control Center has the full picture.',
    'lab.loading': 'Loading live data…',

    'ago.now': 'just now',
    'ago.s': '{n} s ago',
    'ago.m': '{n} min ago',
    'ago.h': '{n} h ago',

    'about.kicker': '03 — About',
    'about.title': 'What is MetehanTech?',
    'about.text': 'I\'m Metehan Öztürk, an Electrical & Electronics Engineering student in İstanbul. I design hardware, write firmware and run my own servers. MetehanTech is where all of it comes together — finished projects, experiments in progress and the systems that keep them running.',
    'about.contact': 'Get in touch',

    'footer.status': 'System status',
    'footer.source': 'Site source'
  },

  tr: {
    'meta.title': 'MetehanTech — Projeler, Sistemler ve Deneyler',
    'meta.description': 'MetehanTech, Metehan Öztürk\'ün mühendislik merkezi: portfolyo, canlı çalışan kendi sistemleri ve metehantech.com altındaki bütün servisler.',
    'skip': 'İçeriğe geç',
    'nav.primary': 'Ana menü',
    'nav.systems': 'Sistemler',
    'nav.lab': 'Lab',
    'nav.about': 'Hakkında',
    'nav.portfolio': 'Portfolyo',
    'nav.menu': 'Menü',
    'lang.label': 'Dil',
    'theme.toDark': 'Koyu temaya geç',
    'theme.toLight': 'Açık temaya geç',

    'hero.eyebrow': 'MetehanTech Portal',
    'hero.title': 'İnşa ettiğim her şey, tek bir yerde.',
    'hero.lead': 'MetehanTech; elektronik, gömülü sistemler, otomasyon ve yazılım çalışmalarımın merkezi. Portfolyom, canlı sistemlerim ve kendi donanımımda çalışan servislerim burada.',
    'hero.ctaPortfolio': 'Portfolyoyu aç',
    'hero.ctaSystems': 'Sistemlere göz at',

    'status.checking': 'Lab durumu kontrol ediliyor…',
    'status.ok': 'Lab çevrimiçi · {up}/{total} servis',
    'status.partial': 'Kısmi kesinti · {up}/{total} servis',
    'status.error': 'Lab durumu alınamadı',

    'map.title': 'Sistem haritası',
    'map.work': 'Profil ve işler',
    'map.hosted': 'Kendi sunucumda',

    'systems.kicker': '01 — Sistemler',
    'systems.title': 'Nereye gitmek istersin?',
    'systems.sub': 'Her biri kendi alt alan adında çalışıyor. Portfolyo GitHub Pages\'te, diğerleri kendi donanımımda.',

    'state.live': 'Canlı',
    'state.down': 'Kesinti',
    'state.checking': 'Kontrol ediliyor…',
    'state.unknown': 'Durum bilinmiyor',
    'kind.pages': 'GitHub Pages',
    'kind.external': 'Harici',
    'badge.cv': 'CV\'mde',
    'badge.private': 'Özel',
    'card.open': 'Aç',
    'card.signIn': 'Giriş yap',

    'lab.kicker': '02 — Lab',
    'lab.title': 'Arka planda neler çalışıyor?',
    'lab.sub': 'Bir Raspberry Pi 5 ve eski bir PC bu servisleri 7/24 çalıştırıyor. Aşağıdaki değerler canlı.',
    'lab.devices': 'Çevrimiçi cihaz',
    'lab.services': 'İzlenen servisler',
    'lab.servicesUp': 'Çalışan servis',
    'lab.uptime': 'Pi çalışma süresi',
    'lab.updated': 'Güncellendi',
    'lab.how': 'Nasıl bağlı?',
    'lab.stack': 'Kullandıklarım',
    'lab.openControl': 'Control Center\'ı aç',
    'lab.error': 'Canlı veriye şu an ulaşılamıyor. Ayrıntılar Control Center\'da.',
    'lab.loading': 'Canlı veri yükleniyor…',

    'ago.now': 'az önce',
    'ago.s': '{n} sn önce',
    'ago.m': '{n} dk önce',
    'ago.h': '{n} sa önce',

    'about.kicker': '03 — Hakkında',
    'about.title': 'MetehanTech nedir?',
    'about.text': 'Ben Metehan Öztürk; İstanbul\'da elektrik-elektronik mühendisliği öğrencisiyim. Donanım tasarlıyor, gömülü yazılım yazıyor ve kendi sunucularımı yönetiyorum. MetehanTech bunların hepsinin bir araya geldiği yer: tamamlanan projeler, süren deneyler ve hepsini ayakta tutan sistemler.',
    'about.contact': 'İletişime geç',

    'footer.status': 'Sistem durumu',
    'footer.source': 'Sitenin kaynağı'
  }
};
