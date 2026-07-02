-- ============================================================
-- SterlingByte Technologies Limited Seed Data — Computers, Peripherals & Software
-- Run via: GET /api/db/seed?secret=seed-db-2024
-- ============================================================

-- ── Categories ──────────────────────────────────────────────────────────────

-- Parent categories
INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count) VALUES
  ('Laptops & Notebooks',      'laptops-notebooks',      'Portable computers for work, study and gaming',                 NULL, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 0),
  ('Desktop Computers',        'desktop-computers',      'Towers, all-in-ones and workstations for home and office',      NULL, 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400', 0),
  ('Monitors & Displays',      'monitors-displays',      'From productivity screens to ultrawide gaming monitors',         NULL, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', 0),
  ('Keyboards & Mice',         'keyboards-mice',         'Mechanical keyboards, ergonomic mice and desktop combos',       NULL, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', 0),
  ('Printers & Scanners',      'printers-scanners',      'Inkjet, laser and all-in-one printers and flatbed scanners',    NULL, 'https://images.unsplash.com/photo-1612197527762-8cfb55b618a9?w=400', 0),
  ('Storage & Drives',         'storage-drives',         'SSDs, HDDs, NAS and USB flash storage',                         NULL, 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400', 0),
  ('Software & Licenses',      'software-licenses',      'Operating systems, productivity, design and security software',  NULL, 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=400', 0),
  ('Networking & Connectivity','networking-connectivity','Routers, switches, USB hubs and network accessories',            NULL, 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400', 0)
ON CONFLICT (slug) DO NOTHING;

-- Sub-categories (parent resolved by slug)
INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Gaming Laptops', 'gaming-laptops', 'High-performance laptops built for gaming', id, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'laptops-notebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Business Laptops', 'business-laptops', 'Slim, secure laptops for productivity professionals', id, 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'laptops-notebooks'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'All-in-One PCs', 'all-in-one-pcs', 'Space-saving all-in-one desktop computers', id, 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'desktop-computers'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Mechanical Keyboards', 'mechanical-keyboards', 'Premium tactile and clicky mechanical keyboards', id, 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'keyboards-mice'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Wireless Mice', 'wireless-mice', 'Ergonomic wireless mice for all-day comfort', id, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'keyboards-mice'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Laser Printers', 'laser-printers', 'Fast, economical laser printers for office use', id, 'https://images.unsplash.com/photo-1612197527762-8cfb55b618a9?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'printers-scanners'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'External Drives', 'external-drives', 'Portable and desktop external storage solutions', id, 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'storage-drives'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'Antivirus & Security', 'antivirus-security', 'Endpoint protection and internet security software', id, 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'software-licenses'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sterlingbyte_technologies_categories (name, slug, description, parent_id, image_url, count)
SELECT 'USB Hubs & Docks', 'usb-hubs-docks', 'USB hubs, docking stations and port expanders', id, 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400', 0
FROM sterlingbyte_technologies_categories WHERE slug = 'networking-connectivity'
ON CONFLICT (slug) DO NOTHING;

-- ── Products ─────────────────────────────────────────────────────────────────

-- 1. Apple MacBook Pro 14" M3 Pro
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Apple MacBook Pro 14" M3 Pro',
  'apple-macbook-pro-14-m3-pro',
  'APL-MBP14-M3',
  'The MacBook Pro 14" with M3 Pro chip delivers extraordinary performance for professional workflows. Features an 11-core CPU, 14-core GPU, up to 18GB unified memory, a stunning Liquid Retina XDR display, Thunderbolt 4, HDMI 2.1, SD card slot, and up to 18 hours of battery life. Perfect for software developers, video editors and engineers who demand the best.',
  'Professional laptop with M3 Pro chip, Liquid Retina XDR and 18hr battery',
  1850000, 1950000, 1850000, 'instock', 8, 19, 4.90, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 2. Dell XPS 15 (Intel Core i7, 2024)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Dell XPS 15 (Intel Core i7, 2024)',
  'dell-xps-15-2024',
  'DEL-XPS15-i7',
  'The Dell XPS 15 packs serious performance into a premium slim chassis. Intel Core i7-13700H processor, NVIDIA GeForce RTX 4060 GPU, 15.6" OLED 3.5K 60Hz display, 32GB DDR5 RAM, 1TB NVMe SSD, and Thunderbolt 4. The six-speaker Waves MaxxAudio system delivers studio-quality audio. Designed for creators and power users who will not compromise.',
  'Premium creator laptop with RTX 4060, OLED 3.5K and 32GB DDR5',
  1280000, 1380000, 1280000, 'instock', 10, 14, 4.60, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 3. HP Pavilion 15 (Ryzen 5 7530U)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'HP Pavilion 15 Laptop (Ryzen 5 7530U)',
  'hp-pavilion-15-ryzen5',
  'HP-PAV15-R5',
  'The HP Pavilion 15 is the ideal everyday laptop for students and office workers. AMD Ryzen 5 7530U processor, 15.6" FHD IPS anti-glare micro-edge display, 8GB DDR4 RAM (expandable), 512GB PCIe SSD, AMD Radeon integrated graphics, and up to 8.5 hours battery. A reliable balance of performance, portability and value.',
  'Everyday productivity laptop with AMD Ryzen 5 and FHD IPS display',
  580000, 620000, 580000, 'instock', 25, 16, 4.30, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 4. Lenovo ThinkPad X1 Carbon Gen 12
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Lenovo ThinkPad X1 Carbon Gen 12',
  'lenovo-thinkpad-x1-carbon-gen12',
  'LEN-X1C-G12-i7',
  'The ThinkPad X1 Carbon Gen 12 is the gold standard for enterprise mobility. Intel Core Ultra 7 165U processor, 14" IPS touchscreen (1920x1200, 400 nits), 16GB LPDDR5 RAM, 512GB SSD, Intel vPro platform security, MIL-SPEC 810H durability (12 tests), four Thunderbolt 4 ports, and up to 15 hours battery. Ultra-light at just 1.12 kg.',
  'Ultra-light enterprise laptop with Intel vPro, MIL-SPEC durability, 15hr battery',
  1450000, 1550000, 1450000, 'instock', 7, 12, 4.75, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 5. ASUS ROG Strix G16 Gaming Laptop (2024)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'ASUS ROG Strix G16 Gaming Laptop (2024)',
  'asus-rog-strix-g16-2024',
  'ASU-ROG-G16-4080',
  'The ROG Strix G16 is engineered for serious gaming dominance. Intel Core i9-14900HX processor, NVIDIA GeForce RTX 4080 Laptop GPU (175W TDP), 16" QHD+ 240Hz ROG Nebula Display, 32GB DDR5 RAM, 1TB PCIe 4.0 NVMe SSD, per-key Aura RGB keyboard, and Tri-Fan Technology for sustained thermal performance under full load.',
  'Top-tier gaming laptop with RTX 4080, i9-14900HX and 240Hz QHD+ display',
  1580000, 1680000, 1580000, 'instock', 6, 22, 4.80, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 6. HP ENVY 27 All-in-One (2024)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'HP ENVY 27 All-in-One Desktop (2024)',
  'hp-envy-27-all-in-one-2024',
  'HP-ENV27-AIO-i7',
  'The HP ENVY 27 All-in-One merges a complete workstation into one elegant panel. Intel Core i7-13700 processor, Intel Arc A770M discrete GPU, 27" 4K UHD IPS touchscreen (3840x2160), 16GB DDR5 RAM, 1TB SSD, built-in 5MP IR camera with privacy shutter, B&O-tuned 5-speaker system, and Windows 11 Home preloaded.',
  'Elegant 4K touchscreen all-in-one with Intel Core i7 and B&O speakers',
  720000, 780000, 720000, 'instock', 5, 10, 4.55, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 7. Dell OptiPlex 7010 Tower Desktop
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Dell OptiPlex 7010 Tower Business Desktop',
  'dell-optiplex-7010-tower',
  'DEL-OPT7010-i5',
  'The Dell OptiPlex 7010 Tower is built for business reliability. Intel Core i5-13500 processor, Intel UHD 770 graphics, 8GB DDR5 RAM (expandable to 128GB), 256GB NVMe SSD, Windows 11 Pro preloaded, TPM 2.0 chip, three DisplayPort outputs, and Dell''s commercial 5-year ProSupport service option. Engineered for manageability and longevity.',
  'Reliable business tower with Intel i5, Win 11 Pro and commercial-grade build',
  480000, 520000, 480000, 'instock', 15, 8, 4.40, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 8. LG UltraWide 34" QHD Monitor
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'LG UltraWide 34" QHD Curved Monitor (34WP65C-B)',
  'lg-ultrawide-34-qhd-monitor',
  'LG-34WP65C-B',
  'The LG 34WP65C-B delivers a panoramic 21:9 QHD (3440x1440) curved VA experience for multitasking and immersive media. 100Hz refresh rate, AMD FreeSync Premium, USB-C 65W power delivery, 2x HDMI 2.0, DisplayPort 1.4, HDR10, and OnScreen Control software. Replace two monitors with one seamless ultra-wide workspace.',
  'Curved 34" QHD UltraWide with USB-C 65W, 100Hz and FreeSync Premium',
  385000, 420000, 385000, 'instock', 12, 18, 4.70, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 9. Samsung Odyssey G7 27" 240Hz Gaming Monitor
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Samsung Odyssey G7 27" 240Hz QHD Gaming Monitor',
  'samsung-odyssey-g7-27-240hz',
  'SAM-ODY-G7-27-240',
  'The Samsung Odyssey G7 is engineered for competitive gaming. 27" 1000R curved QLED VA panel, QHD (2560x1440) resolution, 240Hz refresh rate, 1ms response time (MPRT), NVIDIA G-Sync Compatible, AMD FreeSync Premium Pro, HDR600 with 600-nit peak brightness, DisplayPort 1.4, and 2x HDMI 2.0.',
  'Curved 27" QHD gaming monitor — 240Hz, 1ms, HDR600 and G-Sync Compatible',
  320000, 355000, 320000, 'instock', 14, 24, 4.65, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 10. Dell UltraSharp 27" 4K USB-C Monitor
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Dell UltraSharp 27" 4K USB-C Hub Monitor (U2723QE)',
  'dell-ultrasharp-27-4k-usbc',
  'DEL-U2723QE',
  'The Dell UltraSharp U2723QE IPS Black panel delivers a 2000:1 contrast ratio at true 4K (3840x2160) for exceptional colour accuracy. USB-C 90W power delivery, Thunderbolt 4, built-in RJ45 Ethernet, 4x USB-A 3.2 hub, 99% sRGB, 99% Rec.709. The professional''s monitor for design, data analysis and software development.',
  'Professional 4K IPS Black monitor with Thunderbolt 4, USB-C 90W and USB hub',
  350000, 385000, 350000, 'instock', 9, 16, 4.75, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 11. Logitech MX Keys S Wireless Keyboard
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Logitech MX Keys S Wireless Illuminated Keyboard',
  'logitech-mx-keys-s',
  'LOG-MXKS-GRY',
  'The MX Keys S is Logitech''s most comfortable productivity keyboard. Spherically-dished backlit keys, Smart Actions programmable shortcuts, Easy-Switch for up to three devices, Logi Bolt + Bluetooth, USB-C fast charging (10-day battery per charge, 5 months backlit-off), and full cross-platform support for Windows, macOS, Linux, iOS, and Android.',
  'Backlit wireless keyboard with Smart Actions, 3-device switch and USB-C charging',
  95000, 108000, 95000, 'instock', 30, 25, 4.65, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 12. Corsair K100 RGB Optical-Mechanical Keyboard
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Corsair K100 RGB Optical-Mechanical Gaming Keyboard',
  'corsair-k100-rgb-optical',
  'COR-K100-RGB-BLK',
  'The K100 RGB is Corsair''s ultimate mechanical keyboard. Corsair OPX optical-mechanical switches with 1mm actuation, 44-billion-colour per-key AXON RGB, an iCUE control wheel, dedicated media controls, aircraft-grade aluminium frame, 8MB onboard storage for 50 profiles, and an industry-first 4,000Hz polling rate for near-zero input latency.',
  'Flagship optical-mechanical keyboard with 4000Hz polling and aluminium frame',
  185000, 210000, 185000, 'instock', 12, 20, 4.70, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 13. Logitech MX Master 3S Wireless Mouse
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Logitech MX Master 3S Wireless Mouse',
  'logitech-mx-master-3s',
  'LOG-MXM3S-GRY',
  'The MX Master 3S is Logitech''s most advanced productivity mouse. 8000 DPI MagSpeed electromagnetic scroll wheel for ultra-fast, precise scrolling, whisper-quiet click buttons, USB-C fast charging (1 minute = 3 hours use), Logi Bolt + Bluetooth, multi-device and multi-OS support. Works on glass. Ergonomic shape for all-day comfort.',
  'Advanced ergonomic mouse with MagSpeed scrolling, quiet clicks and USB-C',
  98000, 110000, 98000, 'instock', 20, 28, 4.70, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 14. HP LaserJet Pro M404n Printer
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'HP LaserJet Pro M404n Monochrome Printer',
  'hp-laserjet-pro-m404n',
  'HP-LJP-M404N',
  'The HP LaserJet Pro M404n delivers fast, professional monochrome laser printing for busy offices. Print speeds up to 38 ppm, 1200x1200 dpi resolution, 250-sheet input tray + 50-sheet multipurpose tray, Gigabit Ethernet networking, JetIntelligence toner cartridge (up to 9,000-page yield), and HP Sure Start BIOS security. Energy Star certified.',
  'Fast 38ppm office laser printer with Gigabit Ethernet and 9000-page toner yield',
  220000, 248000, 220000, 'instock', 18, 14, 4.45, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 15. Epson EcoTank L3250 Wi-Fi All-in-One
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Epson EcoTank L3250 Wi-Fi All-in-One Inkjet Printer',
  'epson-ecotank-l3250-wifi',
  'EPS-L3250-WHT',
  'The Epson EcoTank L3250 eliminates cartridge costs with its high-capacity ink tank system — print up to 4,500 black and 7,500 colour pages per bottle fill. Wi-Fi + Wi-Fi Direct connectivity, Epson Smart Panel app control, print/copy/scan, 5760x1440 dpi colour resolution, and up to 10ppm mono. One-year warranty included.',
  'Ink tank all-in-one with Wi-Fi — print/copy/scan at ultra-low running cost',
  165000, 188000, 165000, 'instock', 22, 20, 4.50, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 16. Samsung Portable SSD T7 1TB
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Samsung Portable SSD T7 1TB',
  'samsung-portable-ssd-t7-1tb',
  'SAM-T7-1TB-GRY',
  'The Samsung T7 Portable SSD delivers up to 1,050 MB/s sequential read and 1,000 MB/s write via USB 3.2 Gen 2. AES 256-bit hardware encryption, optional password protection via Samsung Magician software, compact aluminium chassis (58g), drop-resistant up to 2 metres, and includes USB-C to C and USB-C to A cables.',
  '1TB portable SSD — 1050MB/s, AES-256 encryption and drop-resistant aluminium',
  85000, 96000, 85000, 'instock', 40, 35, 4.75, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 17. WD Blue SN580 2TB NVMe SSD
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'WD Blue SN580 2TB NVMe PCIe Gen 4 SSD',
  'wd-blue-sn580-2tb-nvme',
  'WD-SN580-2TB',
  'The WD Blue SN580 brings PCIe Gen 4 performance to the mainstream. Sequential read and write speeds up to 4,150 MB/s, 2TB capacity in M.2 2280 form factor, 900 TBW endurance rating, and 5-year limited warranty. Dramatically faster boot times, application loads and file transfers compared to any SATA SSD or HDD.',
  '2TB NVMe Gen 4 SSD — 4150MB/s read/write with 5-year warranty',
  65000, 74000, 65000, 'instock', 50, 22, 4.60, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 18. Seagate Backup Plus Slim 4TB Portable HDD
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Seagate Backup Plus Slim 4TB Portable HDD',
  'seagate-backup-plus-slim-4tb',
  'SEA-BKP-4TB-BLK',
  'The Seagate Backup Plus Slim 4TB holds your entire digital archive. USB 3.0 at up to 120 MB/s, compatible with Windows and macOS, includes 4 months Adobe Creative Cloud Photography, 2-year Seagate Rescue data recovery service, and a slim metal design at 14.8mm thin. Store, back up and transfer files wherever you go.',
  '4TB slim portable HDD — USB 3.0, 2yr rescue service, Adobe CC plan included',
  78000, 88000, 78000, 'instock', 35, 18, 4.40, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 19. Microsoft 365 Home (1 Year, 6 Users)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Microsoft 365 Home — 1 Year (6 Users)',
  'microsoft-365-home-1yr',
  'MSF-M365H-1YR',
  'Microsoft 365 Home gives your whole family premium productivity apps and cloud services. Includes Word, Excel, PowerPoint, Outlook, OneNote, Teams, and 1TB OneDrive cloud storage per person for up to 6 users. Always up-to-date across PC, Mac, tablet and phone. Advanced security, 60 Skype call minutes per month, and Microsoft Copilot AI included. Digital license key.',
  'Microsoft 365 for 6 users — Word, Excel, PowerPoint + 1TB OneDrive each',
  52000, 60000, 52000, 'instock', 100, 45, 4.80, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 20. Norton 360 Deluxe (5 Devices, 1 Year)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Norton 360 Deluxe — 5 Devices, 1 Year',
  'norton-360-deluxe-5dev-1yr',
  'NOR-360D-5D-1YR',
  'Norton 360 Deluxe protects up to 5 devices (PC, Mac, Android, iOS) with real-time threat detection, smart firewall, 50GB cloud backup, Secure VPN with unlimited data, Dark Web Monitoring for your personal info, Password Manager, and SafeCam PC webcam protection. Activate instantly via digital delivery. Trusted by over 50 million people worldwide.',
  '5-device antivirus with VPN, 50GB backup, dark web monitoring and SafeCam',
  38000, 45000, 38000, 'instock', 80, 38, 4.55, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 21. Adobe Creative Cloud All Apps (1 Year)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Adobe Creative Cloud All Apps — 1 Year',
  'adobe-creative-cloud-all-apps-1yr',
  'ADB-CC-ALL-1YR',
  'Adobe Creative Cloud All Apps is the complete toolkit for creatives and professionals. Includes 20+ desktop and mobile apps: Photoshop, Illustrator, InDesign, Premiere Pro, After Effects, Lightroom, Acrobat Pro, XD, Audition, and more. Plus 100GB cloud storage, Adobe Fonts, Behance portfolio hosting, and 24/7 technical support. Digital license for 1 user.',
  'Full Adobe suite — 20+ apps including Photoshop, Premiere Pro and Acrobat Pro',
  120000, 140000, 120000, 'instock', 60, 30, 4.70, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- 22. Microsoft Windows 11 Pro (OEM License Key)
INSERT INTO sterlingbyte_technologies_products (name, slug, sku, description, short_description, price, regular_price, sale_price, stock_status, stock_quantity, rating_count, average_rating, status)
VALUES (
  'Microsoft Windows 11 Pro — OEM License Key',
  'microsoft-windows-11-pro-oem',
  'MSF-WIN11P-OEM',
  'Windows 11 Pro includes everything in Windows 11 Home plus business-grade features: BitLocker device encryption, Windows Information Protection, Remote Desktop, Hyper-V virtualisation, Windows Sandbox, and Group Policy support for IT management. OEM license — full perpetual use on a single PC. Digital delivery with instant email activation.',
  'Windows 11 Pro OEM — BitLocker, Remote Desktop and Hyper-V included',
  28000, 35000, 28000, 'instock', 120, 55, 4.60, 'publish'
) ON CONFLICT (slug) DO NOTHING;

-- ── Product Images ────────────────────────────────────────────────────────────

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600', 'MacBook Pro 14 M3 Pro', 'Apple MacBook Pro 14 M3 Pro', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'apple-macbook-pro-14-m3-pro' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600', 'Dell XPS 15', 'Dell XPS 15 2024', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'dell-xps-15-2024' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600', 'HP Pavilion 15', 'HP Pavilion 15 Ryzen 5', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'hp-pavilion-15-ryzen5' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600', 'Lenovo ThinkPad X1 Carbon', 'Lenovo ThinkPad X1 Carbon Gen 12', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'lenovo-thinkpad-x1-carbon-gen12' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600', 'ASUS ROG Strix G16', 'ASUS ROG Strix G16 Gaming Laptop', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'asus-rog-strix-g16-2024' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600', 'HP ENVY 27 All-in-One', 'HP ENVY 27 All-in-One Desktop', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'hp-envy-27-all-in-one-2024' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600', 'Dell OptiPlex 7010 Tower', 'Dell OptiPlex 7010 Tower Desktop', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'dell-optiplex-7010-tower' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600', 'LG UltraWide 34 Monitor', 'LG UltraWide 34 QHD Monitor', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'lg-ultrawide-34-qhd-monitor' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1585974738771-84483dd9f89f?w=600', 'Samsung Odyssey G7 27', 'Samsung Odyssey G7 27 Gaming Monitor', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'samsung-odyssey-g7-27-240hz' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600', 'Dell UltraSharp 27 4K', 'Dell UltraSharp 27 4K Monitor', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'dell-ultrasharp-27-4k-usbc' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600', 'Logitech MX Keys S', 'Logitech MX Keys S Keyboard', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'logitech-mx-keys-s' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600', 'Corsair K100 RGB', 'Corsair K100 RGB Optical Keyboard', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'corsair-k100-rgb-optical' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600', 'Logitech MX Master 3S', 'Logitech MX Master 3S Mouse', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'logitech-mx-master-3s' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1612197527762-8cfb55b618a9?w=600', 'HP LaserJet Pro M404n', 'HP LaserJet Pro M404n Printer', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'hp-laserjet-pro-m404n' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1612197527762-8cfb55b618a9?w=600', 'Epson EcoTank L3250', 'Epson EcoTank L3250 Printer', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'epson-ecotank-l3250-wifi' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600', 'Samsung T7 1TB Portable SSD', 'Samsung Portable SSD T7 1TB', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'samsung-portable-ssd-t7-1tb' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600', 'WD Blue SN580 2TB NVMe', 'WD Blue SN580 2TB NVMe SSD', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'wd-blue-sn580-2tb-nvme' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', 'Seagate Backup Plus 4TB', 'Seagate Backup Plus Slim 4TB HDD', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'seagate-backup-plus-slim-4tb' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=600', 'Microsoft 365 Home', 'Microsoft 365 Home 1 Year', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'microsoft-365-home-1yr' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600', 'Norton 360 Deluxe', 'Norton 360 Deluxe 5 Devices', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'norton-360-deluxe-5dev-1yr' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600', 'Adobe Creative Cloud', 'Adobe Creative Cloud All Apps', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'adobe-creative-cloud-all-apps-1yr' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_images (product_id, src, name, alt, position)
SELECT p.id, 'https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=600', 'Windows 11 Pro License', 'Microsoft Windows 11 Pro OEM', 0
FROM sterlingbyte_technologies_products p WHERE p.slug = 'microsoft-windows-11-pro-oem' ON CONFLICT DO NOTHING;

-- ── Product → Category Links ──────────────────────────────────────────────────

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'apple-macbook-pro-14-m3-pro' AND c.slug IN ('laptops-notebooks','business-laptops')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'dell-xps-15-2024' AND c.slug IN ('laptops-notebooks','business-laptops')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'hp-pavilion-15-ryzen5' AND c.slug IN ('laptops-notebooks','business-laptops')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'lenovo-thinkpad-x1-carbon-gen12' AND c.slug IN ('laptops-notebooks','business-laptops')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'asus-rog-strix-g16-2024' AND c.slug IN ('laptops-notebooks','gaming-laptops')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'hp-envy-27-all-in-one-2024' AND c.slug IN ('desktop-computers','all-in-one-pcs')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'dell-optiplex-7010-tower' AND c.slug = 'desktop-computers'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'lg-ultrawide-34-qhd-monitor' AND c.slug = 'monitors-displays'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'samsung-odyssey-g7-27-240hz' AND c.slug = 'monitors-displays'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'dell-ultrasharp-27-4k-usbc' AND c.slug = 'monitors-displays'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'logitech-mx-keys-s' AND c.slug IN ('keyboards-mice','mechanical-keyboards')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'corsair-k100-rgb-optical' AND c.slug IN ('keyboards-mice','mechanical-keyboards')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'logitech-mx-master-3s' AND c.slug IN ('keyboards-mice','wireless-mice')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'hp-laserjet-pro-m404n' AND c.slug IN ('printers-scanners','laser-printers')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'epson-ecotank-l3250-wifi' AND c.slug = 'printers-scanners'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'samsung-portable-ssd-t7-1tb' AND c.slug IN ('storage-drives','external-drives')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'wd-blue-sn580-2tb-nvme' AND c.slug = 'storage-drives'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'seagate-backup-plus-slim-4tb' AND c.slug IN ('storage-drives','external-drives')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'microsoft-365-home-1yr' AND c.slug = 'software-licenses'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'norton-360-deluxe-5dev-1yr' AND c.slug IN ('software-licenses','antivirus-security')
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'adobe-creative-cloud-all-apps-1yr' AND c.slug = 'software-licenses'
ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_categories (product_id, category_id)
SELECT p.id, c.id FROM sterlingbyte_technologies_products p, sterlingbyte_technologies_categories c
WHERE p.slug = 'microsoft-windows-11-pro-oem' AND c.slug = 'software-licenses'
ON CONFLICT DO NOTHING;

-- ── Product Attributes ────────────────────────────────────────────────────────

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'RAM', ARRAY['18GB', '36GB'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'apple-macbook-pro-14-m3-pro' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Storage', ARRAY['512GB SSD', '1TB SSD', '2TB SSD'], 1 FROM sterlingbyte_technologies_products WHERE slug = 'apple-macbook-pro-14-m3-pro' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Color', ARRAY['Space Black', 'Silver'], 2 FROM sterlingbyte_technologies_products WHERE slug = 'apple-macbook-pro-14-m3-pro' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'RAM', ARRAY['16GB DDR5', '32GB DDR5', '64GB DDR5'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'dell-xps-15-2024' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Storage', ARRAY['512GB SSD', '1TB SSD', '2TB SSD'], 1 FROM sterlingbyte_technologies_products WHERE slug = 'dell-xps-15-2024' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'RAM', ARRAY['16GB DDR5', '32GB DDR5'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'asus-rog-strix-g16-2024' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Storage', ARRAY['1TB NVMe', '2TB NVMe'], 1 FROM sterlingbyte_technologies_products WHERE slug = 'asus-rog-strix-g16-2024' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Color', ARRAY['Eclipse Gray', 'Volt Green'], 2 FROM sterlingbyte_technologies_products WHERE slug = 'asus-rog-strix-g16-2024' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Size', ARRAY['27"', '32"'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'samsung-odyssey-g7-27-240hz' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Capacity', ARRAY['500GB', '1TB', '2TB'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'samsung-portable-ssd-t7-1tb' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Color', ARRAY['Indigo Blue', 'Beige', 'Titanium Gray'], 1 FROM sterlingbyte_technologies_products WHERE slug = 'samsung-portable-ssd-t7-1tb' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Color', ARRAY['Graphite', 'Pale Gray', 'Rose'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'logitech-mx-keys-s' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Subscription', ARRAY['1 Year', '2 Years'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'microsoft-365-home-1yr' ON CONFLICT DO NOTHING;

INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Devices', ARRAY['3 Devices', '5 Devices', '10 Devices'], 0 FROM sterlingbyte_technologies_products WHERE slug = 'norton-360-deluxe-5dev-1yr' ON CONFLICT DO NOTHING;
INSERT INTO sterlingbyte_technologies_product_attributes (product_id, name, options, position)
SELECT id, 'Duration', ARRAY['1 Year', '2 Years'], 1 FROM sterlingbyte_technologies_products WHERE slug = 'norton-360-deluxe-5dev-1yr' ON CONFLICT DO NOTHING;

-- ── Update category product counts ───────────────────────────────────────────

UPDATE sterlingbyte_technologies_categories c
SET count = (
  SELECT COUNT(*) FROM sterlingbyte_technologies_product_categories pc WHERE pc.category_id = c.id
);
