import type { Service } from '@/types/service';

export const services: Service[] = [
  // GIG-001: Game Server Hosting
  {
    id: 'GIG-001',
    slug: 'game-server-hosting',
    name: 'Game Server Hosting',
    icon: '/images/icons/game-server.svg',
    shortDescription: 'Managed high-performance game servers on dedicated hardware with 10 Gbit connection, DDoS protection, and 100% uptime guarantee.',
    fullDescription: 'Managed Game Server Hosting on dedicated High-Performance Hardware. Fully managed solution with professional infrastructure, DDoS protection, and daily backups. Get a lag-free, highly available gaming environment with complete technical administration. Your server is ready to play without technical effort.',
    priceRange: '$25 - $85',
    tiers: [
      {
        level: 'basic',
        name: 'Starter Gaming Slot',
        price: 25,
        deliveryTime: '1 day',
        revisions: 1,
        features: [
          '4GB RAM dedicated slot',
          'Perfect for small vanilla servers',
          '1 month hosting included',
          '1 hour setup time',
          'Custom subdomain (e.g., your-name.ragepvp.de)',
        ],
        suitableFor: [
          'Vanilla Minecraft Server (5-10 players)',
          'Small private gaming sessions',
          'Test environments',
        ],
      },
      {
        level: 'standard',
        name: 'Pro Gamer Slot',
        price: 45,
        deliveryTime: '2 days',
        revisions: 2,
        features: [
          '8GB RAM dedicated slot',
          'Ideal for modded servers and more players',
          '1 month hosting included',
          '2 hours setup time',
          'Custom subdomain included',
        ],
        suitableFor: [
          'Modded Minecraft Server (Paper, Forge, Fabric)',
          'Rust, ARK, Valheim servers',
          '10-20 players simultaneously',
        ],
      },
      {
        level: 'premium',
        name: 'Elite Community Host',
        price: 85,
        deliveryTime: '3 days',
        revisions: 3,
        features: [
          '16GB RAM dedicated slot',
          'For large modpacks or networks with Priority Support',
          '1 month hosting included',
          '4 hours setup time',
          'Custom subdomain included',
        ],
        suitableFor: [
          'Large Modpacks (e.g., All The Mods, FTB)',
          'Server networks with Proxy (BungeeCord/Velocity)',
          'Premium communities with high requirements',
        ],
      },
    ],
    deliverables: [
      'Server IP address or Custom Subdomain (e.g., your-name.ragepvp.de)',
      'Admin access credentials (RCON, FTP)',
      'Brief documentation for server management',
      'Backup information and restore guide',
    ],
    techStack: [
      'Intel Xeon E-2288G (up to 5.0 GHz)',
      'DDR4 RAM',
      'NVMe SSD Storage',
      '10 Gbit Network',
      'Professional DDoS Protection',
    ],
    faqs: [
      {
        question: 'What games do you support?',
        answer: 'I support Minecraft (all versions), Rust, ARK, Valheim, and most other popular game servers. If you have a specific game in mind, just ask!',
      },
      {
        question: 'Can I install custom plugins/mods?',
        answer: 'Absolutely! You can provide a list of plugins/mods during order, and I will install them for you. You also get FTP access for future modifications.',
      },
      {
        question: 'What happens after 1 month of hosting?',
        answer: 'You can choose to extend hosting on a monthly basis or migrate the server to your own infrastructure. I provide full support for migrations.',
      },
      {
        question: 'Do you provide backups?',
        answer: 'Yes! Daily automated backups at 04:00 UTC are included. I also provide a restore guide so you can restore your server if needed.',
      },
      {
        question: 'What is your uptime guarantee?',
        answer: '100% uptime guarantee with professional monitoring. If issues occur, response time is under 2 hours.',
      },
    ],
    hardwareSpecs: {
      processor: 'Intel Xeon E-2288G (up to 5.0 GHz)',
      ram: 'DDR4, amount depends on package',
      storage: 'NVMe SSD',
      network: '10 Gbit connection',
      protection: 'Professional DDoS Protection',
      availability: '100% Uptime Guarantee',
    },
  },

  // GIG-002: Professional Website Development
  {
    id: 'GIG-002',
    slug: 'website-development',
    name: 'Professional Website Development',
    icon: '/images/icons/website-dev.svg',
    shortDescription: 'Custom websites built with React and TypeScript. No templates – clean code, SEO-optimized, fully responsive, and production-ready.',
    fullDescription: 'Professional web development with Clean Code. Custom-built websites without templates, developed with React and TypeScript for maximum performance and security. I deliver high-quality, fully responsive websites with a focus on performance, SEO, and modern design.',
    priceRange: '$80 - $280',
    tiers: [
      {
        level: 'basic',
        name: 'Simple One-Pager',
        price: 80,
        deliveryTime: '3 days',
        revisions: 1,
        features: [
          '1 polished page',
          'Clean design, contact form, responsive',
          '2 plugins/extensions installation',
          'Opt-in form included',
          'Social media icons included',
          'Functional website guaranteed',
        ],
        suitableFor: [
          'Landing pages',
          'Portfolio pages',
          'Simple presentation websites',
        ],
      },
      {
        level: 'standard',
        name: 'Professional Website',
        price: 150,
        deliveryTime: '6 days',
        revisions: 2,
        features: [
          'Up to 5 pages',
          'Custom layout, SEO optimized, professional design',
          '5 plugins/extensions installation',
          'Content upload service (you provide texts/images)',
          'Opt-in form and social media icons',
          'Speed optimization included',
        ],
        suitableFor: [
          'Business websites',
          'Service presentations',
          'Professional portfolios',
        ],
      },
      {
        level: 'premium',
        name: 'Full Business Solution',
        price: 280,
        deliveryTime: '10 days',
        revisions: 3,
        features: [
          'Full site + 1 month support',
          'Up to 10 pages',
          'Hosting setup on my server included',
          '10 plugins/extensions installation',
          'Payment integration (Stripe/PayPal)',
          'Autoresponder integration (e.g., Mailchimp)',
          'Speed optimization & SEO included',
        ],
        suitableFor: [
          'Complete business websites',
          'E-commerce foundations',
          'Complex company presences',
        ],
      },
    ],
    deliverables: [
      'Production-ready source code (GitHub repository or ZIP)',
      'Deployed website (live and accessible)',
      'Basic documentation for maintenance',
      'SEO report (Meta-tags, Performance score)',
      'Responsive design test report (Mobile/Tablet/Desktop)',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS / CSS Modules',
      'Vite / Next.js',
      'Own server infrastructure',
    ],
    faqs: [
      {
        question: 'Do you use templates?',
        answer: 'No! All websites are built from scratch with custom code tailored to your needs. No WordPress, no templates.',
      },
      {
        question: 'What if I don\'t have content (texts, images)?',
        answer: 'You need to provide your own content (texts, images, logo). I can help with structure suggestions, but content creation is not included.',
      },
      {
        question: 'Can you host my website?',
        answer: 'Yes! The Premium package includes hosting setup on my professional server infrastructure. For other packages, I can deploy to your hosting or provide deployment instructions.',
      },
      {
        question: 'Will my website be mobile-friendly?',
        answer: 'Absolutely! All websites are fully responsive and tested on mobile, tablet, and desktop devices.',
      },
      {
        question: 'What about SEO?',
        answer: 'All websites include SEO optimization with meta tags, structured data, and performance optimization to achieve Lighthouse SEO scores > 85.',
      },
    ],
  },

  // GIG-003: Python Automation Scripts
  {
    id: 'GIG-003',
    slug: 'python-automation',
    name: 'Python Automation Scripts',
    icon: '/images/icons/python.svg',
    shortDescription: 'Automate repetitive tasks with custom Python scripts. Data processing, web scraping, GUI tools, and file management with clean, maintainable code.',
    fullDescription: 'Automation of repetitive tasks with Python. Professionally developed scripts for data processing, web scraping, file management, and GUI tools. I deliver maintainable, well-documented Python solutions following PEP-8 standards to save you time through automation.',
    priceRange: '$10 - $50',
    tiers: [
      {
        level: 'basic',
        name: 'Simple Script / Fix',
        price: 10,
        deliveryTime: '2 days',
        revisions: 1,
        features: [
          'Small script for simple task automation OR bugfix in existing code',
          'Source code included',
          'Under 100 lines of code',
        ],
        suitableFor: [
          'Simple file operations',
          'Basic CSV processing',
          'Small bugfixes in existing code',
          'Simple automation tasks',
        ],
      },
      {
        level: 'standard',
        name: 'Automation Tool',
        price: 25,
        deliveryTime: '4 days',
        revisions: 2,
        features: [
          'Medium script with logic, data processing (Pandas) OR web scraping',
          'Source code included',
          'Detailed code comments',
        ],
        suitableFor: [
          'Excel/CSV data processing with Pandas',
          'Web scraping of multiple pages',
          'Automation with complex logic',
          'API integration (REST APIs)',
        ],
      },
      {
        level: 'premium',
        name: 'Complex App / GUI',
        price: 50,
        deliveryTime: '7 days',
        revisions: 3,
        features: [
          'Advanced tool with User Interface (GUI), API integration OR database connection',
          'Source code with detailed comments',
          'Design customization (GUI styling)',
        ],
        suitableFor: [
          'GUI applications (Tkinter/PyQt)',
          'Database integration (SQLite, MySQL, MongoDB)',
          'Complex web scraping systems',
          'Multi-threading/Async processing',
        ],
      },
    ],
    deliverables: [
      'Python source code (.py files)',
      'requirements.txt with all dependencies',
      'README.md with installation guide',
      'Example configuration files (if relevant)',
      'For GUI: Executable (.exe) for Windows (optional, on request)',
    ],
    techStack: [
      'Python 3.9+',
      'pandas, openpyxl, csv',
      'beautifulsoup4, scrapy, requests',
      'tkinter, PyQt5',
      'selenium, playwright',
    ],
    faqs: [
      {
        question: 'What tasks can you automate?',
        answer: 'I can automate file operations, data processing (Excel/CSV), web scraping, report generation, API interactions, and much more. Just describe your repetitive task!',
      },
      {
        question: 'Do you provide executable files?',
        answer: 'Yes! For GUI applications, I can provide a Windows .exe file on request so you don\'t need Python installed.',
      },
      {
        question: 'What if I need modifications later?',
        answer: 'The source code is fully documented and follows PEP-8 standards, making it easy to modify. I also offer support for changes within 7 days after delivery.',
      },
      {
        question: 'Can you work with Excel files?',
        answer: 'Absolutely! I use pandas and openpyxl for Excel automation, including reading, writing, formatting, and complex data transformations.',
      },
    ],
  },

  // GIG-004: Custom Discord Bots
  {
    id: 'GIG-004',
    slug: 'discord-bots',
    name: 'Custom Discord Bots',
    icon: '/images/icons/discord-bot.svg',
    shortDescription: 'Professional Discord bots in Python or JavaScript with optional 24/7 hosting. Moderation, fun commands, economy systems, and API integrations.',
    fullDescription: 'Custom Discord bots in Python or JavaScript. Professionally developed bots with clean code, optionally with 24/7 hosting on my own infrastructure. 100% custom code without bot-builder tools. I provide functional Discord bots for moderation, support, economy systems, or API integrations.',
    priceRange: '$10 - $50',
    tiers: [
      {
        level: 'basic',
        name: 'Simple Commands',
        price: 10,
        deliveryTime: '2 days',
        revisions: 1,
        features: [
          'Simple bot (Python or JS) with 1-3 commands',
          'Examples: Welcome messages, dice rolls, basic polls',
          'No source code provided (Basic package only)',
        ],
        suitableFor: [
          'Welcome/Goodbye messages',
          'Simple fun commands',
          'Basic polls or dice rolls',
        ],
      },
      {
        level: 'standard',
        name: 'Moderation & Fun',
        price: 25,
        deliveryTime: '4 days',
        revisions: 2,
        features: [
          'Medium bot with database',
          'Examples: Moderation (Kick/Ban/Mute), Economy, Tickets, Levels',
          'Source code included',
          'API integration included',
          'Database integration (MongoDB/SQLite)',
        ],
        suitableFor: [
          'Moderation bots (Auto-Kick, Ban, Mute, Anti-Spam)',
          'Economy systems (Currency, Shop, Gambling)',
          'Ticket systems with logging',
          'Level/XP systems',
        ],
      },
      {
        level: 'premium',
        name: 'Full System / API',
        price: 50,
        deliveryTime: '7 days',
        revisions: 3,
        features: [
          'Complex bot with API integration and dashboard OR complex logic',
          'Source code included',
          'API integration included',
          'Database integration',
          'Optional 24/7 hosting on my servers',
        ],
        suitableFor: [
          'API integration (YouTube, Twitter, Crypto, Custom APIs)',
          'Web dashboard for bot configuration',
          'Complex moderation + economy + levels combined',
          'Multi-server bot with central database',
        ],
      },
    ],
    deliverables: [
      'Bot source code (GitHub repository or ZIP)',
      'config.json template for bot configuration',
      'README.md with setup guide',
      'requirements.txt or package.json',
      'For hosting: Bot invite link and uptime confirmation',
    ],
    techStack: [
      'Python (discord.py / py-cord)',
      'JavaScript (discord.js / TypeScript)',
      'SQLite, MySQL, MongoDB',
      'Optional 24/7 hosting on my servers',
    ],
    faqs: [
      {
        question: 'Can you host the bot 24/7?',
        answer: 'Yes! For Standard and Premium packages, I can host the bot on my servers with 99.9% uptime, automatic restarts, and monitoring.',
      },
      {
        question: 'Python or JavaScript - which is better?',
        answer: 'Both work great! Python (discord.py) is easier to read and modify. JavaScript (discord.js) has more community resources. I recommend Python for most use cases.',
      },
      {
        question: 'Can I get the source code?',
        answer: 'Yes! All Standard and Premium packages include full source code. Basic package does not include source code.',
      },
      {
        question: 'What databases do you support?',
        answer: 'I work with SQLite (simple, file-based), MySQL (professional, scalable), and MongoDB (NoSQL, flexible). I recommend MongoDB for most bots.',
      },
      {
        question: 'Can you integrate external APIs?',
        answer: 'Absolutely! I can integrate YouTube, Twitter, Twitch, crypto APIs, weather APIs, and custom REST APIs into your bot.',
      },
    ],
  },

  // GIG-005: Minecraft Plugin Development
  {
    id: 'GIG-005',
    slug: 'minecraft-plugins',
    name: 'Minecraft Plugin Development',
    icon: '/images/icons/minecraft.svg',
    shortDescription: 'Custom Minecraft plugins for Spigot, Paper, Purpur, and Bukkit. Performance-optimized Java development for SMP, RPG, or minigame servers.',
    fullDescription: 'Custom Minecraft plugins for Spigot, Paper, Purpur, and Bukkit. Performance-optimized Java development for SMP, RPG, or minigame servers. I provide efficient, lag-free plugins with a focus on performance and configurability through config.yml.',
    priceRange: '$10 - $50',
    tiers: [
      {
        level: 'basic',
        name: 'Simple Plugin',
        price: 10,
        deliveryTime: '2 days',
        revisions: 'Flexible',
        features: [
          '1 simple plugin',
          'Examples: Chat messages, join messages, simple commands',
        ],
        suitableFor: [
          'Custom join/leave messages',
          'Simple commands (/heal, /feed)',
          'Chat formatting',
        ],
      },
      {
        level: 'standard',
        name: 'Advanced Plugin',
        price: 30,
        deliveryTime: '4 days',
        revisions: 'Flexible',
        features: [
          'Medium plugin with config file and GUIs',
          'Examples: Backpacks, Jobs, Warps',
          'Up to 2 plugins',
        ],
        suitableFor: [
          'Interactive GUIs (chest menus)',
          'Custom items with NBT tags',
          'Backpack systems',
          'Job/Skills systems',
          'Teleport/Warp systems',
        ],
      },
      {
        level: 'premium',
        name: 'Complex System',
        price: 50,
        deliveryTime: '7 days',
        revisions: 'Flexible',
        features: [
          'Large system or minigame with database support',
          'MySQL and API integration included',
          'Up to 3 plugins',
        ],
        suitableFor: [
          'Minigames (BedWars, SkyWars, etc.)',
          'RPG systems (Classes, Skills, Quests)',
          'Economy systems with MySQL',
          'Ranking/Leaderboard systems',
          'API integration (Discord, Vault)',
        ],
      },
    ],
    deliverables: [
      'Compiled plugin (.jar file)',
      'Source code (Java project)',
      'config.yml with all settings',
      'README.md with installation guide',
      'For database: SQL schema or setup guide',
    ],
    techStack: [
      'Java 8-21',
      'Spigot API, Paper API, Bukkit API',
      'Minecraft versions 1.8 to 1.21+',
      'MySQL, SQLite, MongoDB',
      'Vault, DiscordSRV, PlaceholderAPI',
    ],
    faqs: [
      {
        question: 'What Minecraft versions do you support?',
        answer: 'I support all versions from 1.8 to 1.21+. Just specify your server version when ordering.',
      },
      {
        question: 'Which server software do you support?',
        answer: 'I develop for Spigot, Paper, Purpur, and Bukkit. Paper is recommended for best performance.',
      },
      {
        question: 'Can I customize the plugin later?',
        answer: 'Yes! All plugins include source code and a config.yml file for easy customization. Most settings can be changed without recompiling.',
      },
      {
        question: 'Do you provide database support?',
        answer: 'Yes! Premium packages include MySQL, SQLite, or MongoDB integration for persistent data storage.',
      },
      {
        question: 'Can you integrate with Vault or PlaceholderAPI?',
        answer: 'Absolutely! I can integrate with Vault (economy), PlaceholderAPI (placeholders), DiscordSRV, and other popular plugins.',
      },
    ],
  },

  // GIG-006: Linux Server Deployment
  {
    id: 'GIG-006',
    slug: 'linux-deployment',
    name: 'Linux Server Deployment',
    icon: '/images/icons/linux-server.svg',
    shortDescription: 'Professional deployment and hosting of web apps, bots, and websites on Linux servers. Managed hosting or setup on your own VPS with Docker and Nginx.',
    fullDescription: 'Professional deployment and hosting of web apps, bots, and websites on Linux servers. Choose between managed hosting on my infrastructure or setup on your own server. 24/7 uptime, DDoS protection, and automated backups included with managed hosting.',
    priceRange: '$10 - $50',
    tiers: [
      {
        level: 'basic',
        name: 'Simple Deployment',
        price: 10,
        deliveryTime: '2 days',
        revisions: 1,
        features: [
          'Deploy 1 simple app/bot or static site',
          'On my server or your VPS',
          'Installation and configuration included',
          'Functional environment guaranteed',
        ],
        suitableFor: [
          'Simple Discord/Telegram bots',
          'Static HTML/CSS websites',
          'Portfolio pages',
          'Single container apps',
        ],
      },
      {
        level: 'standard',
        name: 'Docker & Database',
        price: 25,
        deliveryTime: '3 days',
        revisions: 2,
        features: [
          'Deploy app with Docker Compose + Database',
          'MySQL/MongoDB connection',
          'Source code included (for customer VPS setup)',
          'Installation and configuration',
        ],
        suitableFor: [
          'Node.js apps with MongoDB',
          'Python Flask/Django apps with MySQL',
          'React/Next.js apps with backend',
          'Multi-container setups',
        ],
      },
      {
        level: 'premium',
        name: 'Full VPS Security Suite',
        price: 50,
        deliveryTime: '4 days',
        revisions: 3,
        features: [
          'Complete setup: App + Docker + Nginx Proxy + SSL (HTTPS) + Firewall',
          'Source code included',
          'Full documentation (server access, backup guide)',
          'Production-ready deployment',
        ],
        suitableFor: [
          'Production-ready deployments',
          'Custom domain with SSL',
          'Multiple apps on one server',
          'Complex infrastructure (proxy, load balancer)',
        ],
      },
    ],
    deliverables: [
      'Fully configured server',
      'Live URL of hosted application (for managed hosting)',
      'Documentation for maintenance',
      'Docker Compose files (if applicable)',
      'Nginx configuration',
      'SSL certificate (for Premium)',
    ],
    techStack: [
      'Linux (Debian/Ubuntu)',
      'Docker, Docker Compose',
      'Nginx, Apache',
      'Let\'s Encrypt SSL',
      'UFW Firewall, Fail2Ban',
    ],
    faqs: [
      {
        question: 'Managed hosting or my own server?',
        answer: 'You can choose! Managed hosting (Option A): I host on my servers with 1 month included. Customer VPS (Option B): I set up your VPS (Hetzner, DigitalOcean, AWS, etc.).',
      },
      {
        question: 'What happens after 1 month of managed hosting?',
        answer: 'You can extend monthly or migrate to your own server. I provide full migration support.',
      },
      {
        question: 'Do you provide SSL certificates?',
        answer: 'Yes! Premium packages include free Let\'s Encrypt SSL certificates for HTTPS.',
      },
      {
        question: 'Can you deploy multiple apps on one server?',
        answer: 'Absolutely! With the Premium package, I can deploy multiple apps with Nginx reverse proxy configuration.',
      },
      {
        question: 'What about backups?',
        answer: 'Managed hosting includes daily automated backups. For customer VPS, I can set up backup scripts and provide documentation.',
      },
    ],
  },
];

// Helper functions
export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((s) => s.slug === slug);
};

export const getAllServiceSlugs = (): string[] => {
  return services.map((s) => s.slug);
};

export const getServiceById = (id: string): Service | undefined => {
  return services.find((s) => s.id === id);
};
