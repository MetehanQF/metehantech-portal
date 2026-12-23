/* All content of metehantech.com. Text fields are either a plain string or { en, tr }. */
window.PORTAL = {
  github: 'MetehanQF',
  // Read live by the "Right now" card and the Lab status panel.
  statusApi: 'https://status.metehantech.com/api/status',
  timeZone: 'Europe/Istanbul',

  focus: {
    en: ['Embedded systems', 'FPGA', 'Industrial automation', 'RF & microwave', 'Homelab'],
    tr: ['Gömülü sistemler', 'FPGA', 'Endüstriyel otomasyon', 'RF ve mikrodalga', 'Homelab']
  },

  // Keep in step with the "Now" section of the portfolio.
  now: [
    {
      title: { en: 'Graduation project — Application-Specific PLC', tr: 'Bitirme projesi — Uygulamaya Özel PLC' },
      short: { en: 'Application-Specific PLC', tr: 'Uygulamaya Özel PLC' },
      text: {
        en: 'Design phase complete. Next: PCB manufacturing and assembly, and porting the firmware to the on-board STM32F103.',
        tr: 'Tasarım aşaması tamamlandı. Sırada PCB üretimi ve montajı, ardından yazılımın karttaki STM32F103\'e taşınması var.'
      },
      url: 'https://github.com/MetehanQF/application-specific-plc'
    },
    {
      title: { en: 'Prototype 02 — autonomous rover', tr: 'Prototip 02 — otonom rover' },
      text: {
        en: 'A four-wheel vehicle that keeps the STM32 and adds a Raspberry Pi 5, a camera and a LiDAR. Design finished, first hull test-printed.',
        tr: 'STM32\'yi koruyup Raspberry Pi 5, kamera ve LiDAR ekleyen dört tekerli bir araç. Tasarım bitti, ilk gövdenin test baskısı alındı.'
      },
      url: 'https://github.com/MetehanQF/rc-car-stm32-fpga'
    }
  ],

  groups: [
    { title: { en: 'Profile & work', tr: 'Profil ve işler' }, sites: ['portfolio', 'github', 'linkedin'] },
    { title: { en: 'Running on my own hardware', tr: 'Kendi donanımımda çalışanlar' }, sites: ['status', 'clan', 'cloud'] }
  ],

  sites: {
    portfolio: {
      url: 'https://portfolio.metehantech.com/',
      host: 'portfolio.metehantech.com',
      icon: 'user',
      kind: 'pages',
      featured: true,
      title: { en: 'Portfolio', tr: 'Portfolyo' },
      desc: {
        en: 'Engineering projects, software, skills and contact details.',
        tr: 'Mühendislik projelerim, yazılımlarım, yeteneklerim ve iletişim bilgilerim.'
      }
    },
    github: {
      url: 'https://github.com/MetehanQF',
      host: 'github.com/MetehanQF',
      icon: 'github',
      kind: 'external',
      title: 'GitHub',
      desc: {
        en: 'Source code, reports and schematics for every project.',
        tr: 'Bütün projelerimin kaynak kodu, raporları ve şemaları.'
      }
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
      }
    },
    status: {
      url: 'https://status.metehantech.com/',
      host: 'status.metehantech.com',
      icon: 'activity',
      kind: 'hosted',
      title: 'Control Center',
      desc: {
        en: 'Live health of my servers and services, with history and incidents.',
        tr: 'Sunucularımın ve servislerimin canlı durumu, geçmişi ve olayları.'
      }
    },
    clan: {
      url: 'https://clan.metehantech.com/',
      host: 'clan.metehantech.com',
      icon: 'crown',
      kind: 'hosted',
      service: 'MetehanTech Clan',
      title: 'Riverwatch',
      desc: {
        en: 'River Race tracking and statistics for my Clash Royale clan.',
        tr: 'Clash Royale klanım için nehir yarışı takibi ve istatistikler.'
      }
    },
    cloud: {
      url: 'https://cloud.metehantech.com/',
      host: 'cloud.metehantech.com',
      icon: 'cloud',
      kind: 'hosted',
      private: true,
      service: 'Personal Cloud',
      title: { en: 'Personal Cloud', tr: 'Kişisel Bulut' },
      desc: {
        en: 'My own Nextcloud for files and backups. Sign-in required.',
        tr: 'Dosyalarım ve yedeklerim için kendi Nextcloud sunucum. Giriş gerektirir.'
      }
    }
  }
};

window.I18N = {
  en: {
    'meta.title': 'Metehan Öztürk — MetehanTech',
    'meta.description': 'Metehan Öztürk, Electrical & Electronics Engineering student in İstanbul: who I am, what I am working on right now, and links to my portfolio, code and self-hosted services.',
    'skip': 'Skip to content',
    'nav.primary': 'Primary',
    'nav.live': 'Live',
    'nav.links': 'Links',
    'nav.portfolio': 'Portfolio',
    'nav.menu': 'Menu',
    'lang.label': 'Language',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',

    'hero.role': 'Electrical & Electronics Engineering Student',
    'hero.location': 'İstanbul, Türkiye',
    'hero.title': 'Hi, I\'m Metehan.',
    'hero.lead': 'I build complete systems where hardware meets software: microcontroller firmware, FPGA logic, analog and RF circuits, and industrial control. I also run my own servers, and everything I make ends up here.',
    'hero.portfolio': 'See my work',
    'hero.contact': 'Contact',

    'card.title': 'Right now',
    'card.time': 'Local time in İstanbul',
    'card.working': 'Working on',
    'card.commit': 'Latest commit',
    'card.lab': 'Home lab',
    'card.more': 'Full live feed',
    'card.loading': 'Loading…',
    'card.none': 'Unavailable',

    'live.kicker': '01 — Live',
    'live.title': 'What I\'m up to',
    'live.sub': 'This section updates itself from GitHub and from my own servers.',

    'feed.title': 'Latest on GitHub',
    'feed.loading': 'Loading activity from GitHub…',
    'feed.error': 'GitHub activity could not be loaded right now.',
    'feed.empty': 'No public activity in the last few weeks.',
    'feed.all': 'All activity on GitHub',
    'feed.push': 'Pushed {n} commits',
    'feed.pushOne': 'Pushed a commit',
    'feed.branch': 'Created branch {ref}',
    'feed.tag': 'Tagged {ref}',
    'feed.fork': 'Forked to work on it',
    'feed.forkOf': 'Fork of {repo}',
    'feed.update': 'Updated the repository',
    'feed.star': 'Starred',
    'feed.release': 'Published release {ref}',
    'feed.public': 'Made the repository public',

    'now.title': 'Working on',

    'lab.title': 'Home lab',
    'lab.devices': 'Devices online',
    'lab.services': 'Services up',
    'lab.uptime': 'Pi uptime',
    'lab.updated': 'Updated',
    'lab.ok': '{up}/{total} services online',
    'lab.partial': '{up}/{total} services · outage',
    'lab.open': 'Open Control Center',
    'lab.error': 'Live data is unavailable right now. The Control Center has the full picture.',
    'lab.loading': 'Loading live data…',

    'links.kicker': '02 — Links',
    'links.title': 'Where to find me',
    'links.sub': 'My portfolio and profiles, and the sites I run on my own hardware.',

    'state.live': 'Live',
    'state.down': 'Down',
    'state.checking': 'Checking…',
    'state.unknown': 'Status unknown',
    'kind.pages': 'GitHub Pages',
    'kind.external': 'External',
    'badge.private': 'Private',
    'site.open': 'Open',
    'site.signIn': 'Sign in',

    'footer.source': 'Site source'
  },

  tr: {
    'meta.title': 'Metehan Öztürk — MetehanTech',
    'meta.description': 'Metehan Öztürk, İstanbul\'da elektrik-elektronik mühendisliği öğrencisi: kim olduğum, şu an ne üzerinde çalıştığım ve portfolyoma, koduma ve kendi servislerime giden linkler.',
    'skip': 'İçeriğe geç',
    'nav.primary': 'Ana menü',
    'nav.live': 'Canlı',
    'nav.links': 'Linkler',
    'nav.portfolio': 'Portfolyo',
    'nav.menu': 'Menü',
    'lang.label': 'Dil',
    'theme.toDark': 'Koyu temaya geç',
    'theme.toLight': 'Açık temaya geç',

    'hero.role': 'Elektrik-Elektronik Mühendisliği Öğrencisi',
    'hero.location': 'İstanbul, Türkiye',
    'hero.title': 'Merhaba, ben Metehan.',
    'hero.lead': 'Donanımla yazılımın buluştuğu noktada eksiksiz sistemler kuruyorum: mikrodenetleyici yazılımı, FPGA mantığı, analog ve RF devreler, endüstriyel kontrol. Kendi sunucularımı da yönetiyorum; yaptığım her şey burada.',
    'hero.portfolio': 'Çalışmalarımı gör',
    'hero.contact': 'İletişim',

    'card.title': 'Şu an',
    'card.time': 'İstanbul\'da saat',
    'card.working': 'Üzerinde çalıştığım',
    'card.commit': 'Son commit',
    'card.lab': 'Ev laboratuvarı',
    'card.more': 'Canlı akışın tamamı',
    'card.loading': 'Yükleniyor…',
    'card.none': 'Alınamadı',

    'live.kicker': '01 — Canlı',
    'live.title': 'Neler yapıyorum?',
    'live.sub': 'Bu bölüm kendini GitHub\'dan ve kendi sunucularımdan güncelliyor.',

    'feed.title': 'GitHub\'da son çalışmalar',
    'feed.loading': 'GitHub etkinliği yükleniyor…',
    'feed.error': 'GitHub etkinliği şu an yüklenemedi.',
    'feed.empty': 'Son haftalarda herkese açık etkinlik yok.',
    'feed.all': 'GitHub\'daki tüm etkinlik',
    'feed.push': '{n} commit gönderildi',
    'feed.pushOne': 'Bir commit gönderildi',
    'feed.branch': '{ref} dalı oluşturuldu',
    'feed.tag': '{ref} etiketlendi',
    'feed.fork': 'Üzerinde çalışmak için forklandı',
    'feed.forkOf': '{repo} deposunun forku',
    'feed.update': 'Depo güncellendi',
    'feed.star': 'Yıldızlandı',
    'feed.release': '{ref} sürümü yayınlandı',
    'feed.public': 'Depo herkese açıldı',

    'now.title': 'Üzerinde çalıştıklarım',

    'lab.title': 'Ev laboratuvarı',
    'lab.devices': 'Çevrimiçi cihaz',
    'lab.services': 'Çalışan servis',
    'lab.uptime': 'Pi çalışma süresi',
    'lab.updated': 'Güncellendi',
    'lab.ok': '{up}/{total} servis çevrimiçi',
    'lab.partial': '{up}/{total} servis · kesinti',
    'lab.open': 'Control Center\'ı aç',
    'lab.error': 'Canlı veriye şu an ulaşılamıyor. Ayrıntılar Control Center\'da.',
    'lab.loading': 'Canlı veri yükleniyor…',

    'links.kicker': '02 — Linkler',
    'links.title': 'Beni nerede bulabilirsin?',
    'links.sub': 'Portfolyom ve profillerim, bir de kendi donanımımda çalıştırdığım siteler.',

    'state.live': 'Canlı',
    'state.down': 'Kesinti',
    'state.checking': 'Kontrol ediliyor…',
    'state.unknown': 'Durum bilinmiyor',
    'kind.pages': 'GitHub Pages',
    'kind.external': 'Harici',
    'badge.private': 'Özel',
    'site.open': 'Aç',
    'site.signIn': 'Giriş yap',

    'footer.source': 'Sitenin kaynağı'
  }
};
