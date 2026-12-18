// Artistes présentés sur le site (images dans public/img/artistes/)
// Ordre : celui de la présentation « Première saison d'expositions 2027 ».
// - name : nom de famille en MAJUSCULES (en premier pour les noms chinois)
// - country : 'ch' = Suisse, 'cn' = Chine, 'gb-ch' = anglo-suisse (libellés dans locales/*.js → artists.countries)
// - discipline : ligne sous le nom, dans chaque langue
// - bio (facultatif) : courte biographie, dans chaque langue
// - works : chaque œuvre existe en 2 tailles : <file>.jpg (grande) et <file>-800.jpg (vignette)
//   title (facultatif) : titre traduit, avec année et format si connus
// - sets (à la place de works) : plusieurs séries, chacune avec un titre traduit et ses œuvres
// - La première œuvre de chaque artiste est celle montrée sur la page d'accueil
module.exports = [
  {
    id: 'charles-morgan',
    name: 'Charles MORGAN',
    country: 'gb-ch',
    discipline: {
      fr: 'Art cinétique · métal, objets trouvés, lumière et mouvement',
      en: 'Kinetic art · metal, found objects, light and movement',
      de: 'Kinetische Kunst · Metall, Fundstücke, Licht und Bewegung',
      zh: '动态艺术 · 金属、拾得物、光与运动',
    },
    bio: {
      fr: 'Né en 1951 près de Londres, Charles MORGAN vit et travaille en Suisse depuis 1964. Bijoutier-joaillier de formation, installé à Vevey dès 1974, il crée des sculptures cinétiques à partir de métal, d’objets recyclés, de moteurs et d’électronique, mêlant précision mécanique, humour et poésie.',
      en: 'Born in 1951 near London, Charles MORGAN has lived and worked in Switzerland since 1964. Trained as a jeweller and based in Vevey since 1974, he creates kinetic sculptures from metal, recycled objects, motors and electronics, combining mechanical precision, humour and poetry.',
      de: 'Charles MORGAN, 1951 bei London geboren, lebt und arbeitet seit 1964 in der Schweiz. Der gelernte Goldschmied ist seit 1974 in Vevey ansässig und schafft kinetische Skulpturen aus Metall, recycelten Gegenständen, Motoren und Elektronik – zwischen mechanischer Präzision, Humor und Poesie.',
      zh: '查尔斯·摩根 1951 年生于伦敦附近，自 1964 年起在瑞士生活和工作。他早年学习珠宝金工，1974 年起定居沃韦，以金属、回收物件、马达与电子元件创作动态雕塑，融合机械的精准、幽默与诗意。',
    },
    works: [
      { file: 'charles-morgan-4', width: 1200, height: 1600, title: { fr: 'Time-Finder', en: 'Time-Finder', de: 'Time-Finder', zh: 'Time-Finder' }, year: 2023 },
      { file: 'charles-morgan-3', width: 1499, height: 1600, title: { fr: 'Fevi', en: 'Fevi', de: 'Fevi', zh: 'Fevi' }, year: 2019 },
      { file: 'charles-morgan-5', width: 1201, height: 1600, title: { fr: 'Tourne-Boule', en: 'Tourne-Boule', de: 'Tourne-Boule', zh: 'Tourne-Boule' }, year: 2022 },
      { file: 'charles-morgan-2', width: 901, height: 1600, title: { fr: 'Centurion', en: 'Centurion', de: 'Centurion', zh: 'Centurion' }, year: 2003 },
      { file: 'charles-morgan-1', width: 361, height: 600 },
    ],
  },
  {
    id: 'ma-jin',
    name: 'MA Jin',
    country: 'cn',
    discipline: {
      fr: 'Sculpture, installation et calligraphie tridimensionnelle',
      en: 'Sculpture, installation and three-dimensional calligraphy',
      de: 'Skulptur, Installation und dreidimensionale Kalligrafie',
      zh: '雕塑、装置与立体书法',
    },
    bio: {
      fr: 'Né en 1981 à Kashgar, dans le Xinjiang, MA Jin est diplômé en 2003 de la China Academy of Art. Après une dizaine d’années dans le design muséal, il entame une carrière d’artiste indépendant en 2015. Sa pratique mêle sculpture, installation et calligraphie tridimensionnelle, en intégrant modélisation numérique, impression 3D et autres technologies contemporaines.',
      en: 'Born in 1981 in Kashgar, Xinjiang, MA Jin graduated from the China Academy of Art in 2003. After some ten years in museum design, he began his career as an independent artist in 2015. His practice combines sculpture, installation and three-dimensional calligraphy, drawing on digital modelling, 3D printing and other contemporary technologies.',
      de: 'MA Jin, 1981 in Kaschgar (Xinjiang) geboren, schloss 2003 an der China Academy of Art ab. Nach rund zehn Jahren im Museumsdesign arbeitet er seit 2015 als freischaffender Künstler. Seine Praxis verbindet Skulptur, Installation und dreidimensionale Kalligrafie und nutzt digitale Modellierung, 3D-Druck und weitere zeitgenössische Technologien.',
      zh: '麻进 1981 年生于新疆喀什，2003 年毕业于中国美术学院。在博物馆设计领域工作约十年后，他于 2015 年开始独立艺术家生涯。他的创作融合雕塑、装置与立体书法，并运用数字建模、3D 打印等当代技术。',
    },
    works: [
      { file: 'ma-jin-1', width: 1200, height: 1600 },
      { file: 'ma-jin-2', width: 1066, height: 1600 },
      { file: 'ma-jin-3', width: 1600, height: 1200 },
      { file: 'ma-jin-4', width: 1200, height: 1600 },
    ],
  },
  {
    id: 'audrey-piguet',
    name: 'Audrey PIGUET',
    country: 'ch',
    discipline: {
      fr: 'Photographie mise en scène',
      en: 'Staged photography',
      de: 'Inszenierte Fotografie',
      zh: '摆拍摄影',
    },
    bio: {
      fr: 'Née en 1989 à Lausanne, Audrey PIGUET est diplômée avec mention du CEPV de Vevey en 2012. Elle développe une photographie très construite et picturale, associant croquis, costumes, mise en scène, lumière et postproduction. Ses images explorent des univers fantastiques où réel et imaginaire se rencontrent, autour de la métamorphose, de l’identité et de la dualité.',
      en: 'Born in 1989 in Lausanne, Audrey PIGUET graduated with honours from the CEPV in Vevey in 2012. Her photography is highly constructed and painterly, combining sketches, costumes, staging, light and post-production. Her images explore fantastical worlds where the real and the imaginary meet, around metamorphosis, identity and duality.',
      de: 'Audrey PIGUET, 1989 in Lausanne geboren, schloss 2012 mit Auszeichnung an der CEPV in Vevey ab. Ihre Fotografie ist stark konstruiert und malerisch und verbindet Skizzen, Kostüme, Inszenierung, Licht und Postproduktion. Ihre Bilder erkunden fantastische Welten, in denen Wirklichkeit und Fantasie aufeinandertreffen – rund um Metamorphose, Identität und Dualität.',
      zh: '奥黛丽·皮盖 1989 年生于洛桑，2012 年以优异成绩毕业于沃韦 CEPV 艺术学校。她的摄影构图严谨、富有绘画感，融合草图、服装、场景布置、灯光与后期制作。她的作品探索现实与想象交汇的奇幻世界，围绕蜕变、身份与二元性展开。',
    },
    works: [
      { file: 'audrey-piguet-1', width: 1600, height: 1142 },
      { file: 'audrey-piguet-2', width: 1600, height: 1137 },
      { file: 'audrey-piguet-3', width: 918, height: 1256 },
      { file: 'audrey-piguet-4', width: 898, height: 1254 },
    ],
  },
  {
    id: 'maleonn',
    name: 'MALEONN',
    country: 'cn',
    discipline: {
      fr: 'Photographie mise en scène · fiction, théâtre, mémoire et imaginaire',
      en: 'Staged photography · fiction, theatre, memory and imagination',
      de: 'Inszenierte Fotografie · Fiktion, Theater, Erinnerung und Fantasie',
      zh: '摆拍摄影 · 虚构、戏剧、记忆与想象',
    },
    bio: {
      fr: 'Né en 1972 à Shanghai, MALEONN (MA Liang) est photographe et artiste visuel. Formé aux beaux-arts, il a d’abord travaillé comme directeur artistique et réalisateur publicitaire. Il construit aujourd’hui des images très scénographiées, à la frontière du théâtre, de la photographie, de la vidéo et de l’installation, dans un univers onirique, métaphorique et souvent ironique.',
      en: 'Born in 1972 in Shanghai, MALEONN (MA Liang) is a photographer and visual artist. Trained in fine arts, he first worked as an art director and commercial film director. Today he creates highly staged images at the crossroads of theatre, photography, video and installation, in a dreamlike, metaphorical and often ironic world.',
      de: 'MALEONN (MA Liang), 1972 in Shanghai geboren, ist Fotograf und bildender Künstler. Nach einem Kunststudium arbeitete er zunächst als Art Director und Werbefilmregisseur. Heute schafft er stark inszenierte Bilder an der Grenze zwischen Theater, Fotografie, Video und Installation – in einer traumhaften, metaphorischen und oft ironischen Welt.',
      zh: '马良 1972 年生于上海，摄影师、视觉艺术家。他毕业于美术专业，早年担任艺术总监和广告导演。如今，他创作极具舞台感的影像，游走于戏剧、摄影、影像与装置之间，营造出梦幻、隐喻而常带讽刺意味的世界。',
    },
    works: [
      { file: 'maleonn-2', width: 1000, height: 1000 },
      { file: 'maleonn-1', width: 1284, height: 868 },
      { file: 'maleonn-5', width: 1200, height: 630 },
      { file: 'maleonn-7', width: 667, height: 1000 },
      { file: 'maleonn-4', width: 659, height: 439 },
      { file: 'maleonn-3', width: 1024, height: 632 },
      { file: 'maleonn-6', width: 595, height: 397 },
    ],
  },
  {
    id: 'lisa-voisard',
    name: 'Lisa VOISARD',
    country: 'ch',
    discipline: {
      fr: 'Illustration · nature, couleur, botanique et faune',
      en: 'Illustration · nature, colour, botany and wildlife',
      de: 'Illustration · Natur, Farbe, Botanik und Tierwelt',
      zh: '插画 · 自然、色彩、植物与动物',
    },
    bio: {
      fr: 'Née en 1992, Lisa VOISARD est illustratrice à Lausanne. Son univers graphique, poétique et coloré s’inspire de la botanique, des animaux, des paysages et du quotidien. Elle écrit et illustre également des livres de sensibilisation à la nature.',
      en: 'Born in 1992, Lisa VOISARD is an illustrator based in Lausanne. Her poetic, colourful graphic world draws on botany, animals, landscapes and everyday life. She also writes and illustrates books that raise awareness of nature.',
      de: 'Lisa VOISARD, 1992 geboren, ist Illustratorin in Lausanne. Ihre poetische, farbenfrohe Bildwelt ist von Botanik, Tieren, Landschaften und dem Alltag inspiriert. Sie schreibt und illustriert zudem Bücher, die für die Natur sensibilisieren.',
      zh: '丽莎·瓦萨尔生于 1992 年，现为洛桑的插画师。她诗意而多彩的画面灵感来自植物、动物、风景与日常生活。她还撰写并绘制关于自然保护的图书。',
    },
    works: [
      { file: 'lisa-voisard-5', width: 1204, height: 1600, title: { fr: 'Banksia speciosa', en: 'Banksia speciosa', de: 'Banksia speciosa', zh: 'Banksia speciosa' } },
      { file: 'lisa-voisard-3', width: 1600, height: 1204, title: { fr: 'Forêt', en: 'Forest', de: 'Wald', zh: '森林' } },
      { file: 'lisa-voisard-4', width: 1600, height: 1137, title: { fr: 'Huîtriers pies', en: 'Oystercatchers', de: 'Austernfischer', zh: '蛎鹬' } },
      { file: 'lisa-voisard-2', width: 753, height: 1000 },
      { file: 'lisa-voisard-6', width: 1600, height: 806, title: { fr: 'Baleine à bosse', en: 'Humpback whale', de: 'Buckelwal', zh: '座头鲸' } },
      { file: 'lisa-voisard-1', width: 459, height: 435 },
    ],
  },
  {
    id: 'caroline-tschumi',
    name: 'Caroline TSCHUMI',
    country: 'ch',
    discipline: {
      fr: 'Dessin et peinture · mythologie, figures fantastiques et imaginaire',
      en: 'Drawing and painting · mythology, fantastic figures and imagination',
      de: 'Zeichnung und Malerei · Mythologie, fantastische Figuren und Imagination',
      zh: '素描与绘画 · 神话、奇幻形象与想象',
    },
    bio: {
      fr: 'Née en 1983, Caroline TSCHUMI vit et travaille à Riex. Diplômée de la HEAD–Genève, elle développe une pratique centrée sur le dessin et la peinture, peuplée de figures mythologiques, fantastiques et psychédéliques. Son travail s’étend aussi à l’installation et au son.',
      en: 'Born in 1983, Caroline TSCHUMI lives and works in Riex. A graduate of HEAD–Geneva, she focuses on drawing and painting, populated by mythological, fantastic and psychedelic figures. Her work also extends to installation and sound.',
      de: 'Caroline TSCHUMI, 1983 geboren, lebt und arbeitet in Riex. Die Absolventin der HEAD–Genève konzentriert sich auf Zeichnung und Malerei, bevölkert von mythologischen, fantastischen und psychedelischen Figuren. Ihre Arbeit erstreckt sich auch auf Installation und Klang.',
      zh: '卡罗琳·楚米生于 1983 年，在 Riex 生活和工作。她毕业于日内瓦高等艺术与设计学院（HEAD–Genève），以素描和绘画为主，画中充满神话、奇幻与迷幻的形象。她的创作也延伸至装置与声音。',
    },
    works: [
      { file: 'caroline-tschumi-2', width: 1066, height: 1600, title: { fr: 'Spectres et plectres n°2', en: 'Spectres et plectres no. 2', de: 'Spectres et plectres Nr. 2', zh: 'Spectres et plectres 第 2 号' }, year: 2023, size: '29,7 × 21 cm' },
      { file: 'caroline-tschumi-4', width: 1600, height: 1067, title: { fr: 'Trois sur le toit', en: 'Three on the Roof', de: 'Drei auf dem Dach', zh: '屋顶上的三个' }, year: 2024, size: '50 × 70 cm' },
      { file: 'caroline-tschumi-3', width: 1066, height: 1600, title: { fr: 'Spectres et plectres n°7', en: 'Spectres et plectres no. 7', de: 'Spectres et plectres Nr. 7', zh: 'Spectres et plectres 第 7 号' }, year: 2023, size: '29,7 × 21 cm' },
      { file: 'caroline-tschumi-5', width: 1130, height: 1600, title: { fr: 'Sans titre', en: 'Untitled', de: 'Ohne Titel', zh: '无题' }, year: 2022, size: '42 × 29,7 cm' },
      { file: 'caroline-tschumi-1', width: 378, height: 529 },
    ],
  },
  {
    id: 'wang-yan-ling',
    name: 'WANG Yanling',
    country: 'cn',
    discipline: {
      fr: 'Photographie, peinture et matière',
      en: 'Photography, painting and matter',
      de: 'Fotografie, Malerei und Materie',
      zh: '摄影、绘画与物质',
    },
    bio: {
      fr: 'Artiste basée à Shanghai, WANG Yanling est diplômée d’un master en beaux-arts de la Shanghai Academy of Fine Arts, Shanghai University. Sa pratique traverse photographie, peinture et objets, avec un intérêt pour la mémoire, la transformation de la matière et les changements d’échelle. Son travail a notamment été présenté au MoCA Shanghai et au Duolun Museum of Art.',
      en: 'A Shanghai-based artist, WANG Yanling holds a master’s degree in fine arts from the Shanghai Academy of Fine Arts, Shanghai University. Her practice spans photography, painting and objects, with an interest in memory, the transformation of matter and shifts in scale. Her work has been shown at MoCA Shanghai and the Duolun Museum of Art, among others.',
      de: 'WANG Yanling lebt in Shanghai und hat einen Master in bildender Kunst der Shanghai Academy of Fine Arts (Shanghai University). Ihre Praxis umfasst Fotografie, Malerei und Objekte, mit einem Interesse für Erinnerung, die Verwandlung von Materie und Massstabswechsel. Ihre Arbeiten wurden unter anderem im MoCA Shanghai und im Duolun Museum of Art gezeigt.',
      zh: '王雁玲常驻上海，获上海大学上海美术学院美术硕士学位。她的创作横跨摄影、绘画与物件，关注记忆、物质的转化与尺度的变化。作品曾在上海当代艺术馆（MoCA Shanghai）、多伦现代美术馆等机构展出。',
    },
    // Plusieurs séries : chacune a son titre et ses œuvres
    sets: [
      {
        title: { fr: 'Second Matter, 2010–2026', en: 'Second Matter, 2010–2026', de: 'Second Matter, 2010–2026', zh: '第二物质，2010–2026' },
        works: [
          { file: 'wang-yan-ling-sm-1', width: 1600, height: 1600, title: { fr: 'Classoïde – Volcan', en: 'Classoid – Volcano', de: 'Klassoid – Vulkan', zh: '类质体-火山' } },
          { file: 'wang-yan-ling-sm-2', width: 1600, height: 1600, title: { fr: 'Classoïde – Volcan', en: 'Classoid – Volcano', de: 'Klassoid – Vulkan', zh: '类质体-火山' } },
          { file: 'wang-yan-ling-sm-3', width: 1600, height: 1600, title: { fr: 'Spécimens [R-r]', en: 'Specimens [R-r]', de: 'Präparate [R-r]', zh: '标本【R-r】' }, year: 2013, size: '30 × 30 × 30 cm' },
          { file: 'wang-yan-ling-sm-4', width: 1600, height: 1600, title: { fr: 'Spécimens [R]', en: 'Specimens [R]', de: 'Präparate [R]', zh: '标本【R】' }, year: 2010, size: '90 × 120 cm' },
          { file: 'wang-yan-ling-sm-5', width: 1600, height: 1066, title: { fr: 'Boîte à minerais', en: 'Ore Box', de: 'Erzkasten', zh: '矿箱' }, year: 2014, size: '45 × 45 × 45 cm' },
          { file: 'wang-yan-ling-sm-6', width: 1600, height: 1600, title: { fr: 'Classoïde', en: 'Classoid', de: 'Klassoid', zh: '类质体' }, year: 2014, size: '45 × 45 × 8 cm' },
          { file: 'wang-yan-ling-sm-7', width: 1600, height: 1600, title: { fr: 'Monument', en: 'Monument', de: 'Monument', zh: '碑' }, year: 2017, size: '< 30 × 30 cm' },
          { file: 'wang-yan-ling-sm-8', width: 1600, height: 1154, title: { fr: 'Imagination matérielle – Manuscrit', en: 'Material Imagination – Manuscript', de: 'Materielle Imagination – Manuskript', zh: '物质幻想-手稿' }, year: 2020, size: '53 × 38 cm' },
        ],
      },
      {
        title: { fr: 'Série « À Jenny », 2020–2022', en: '“To Jenny” series, 2020–2022', de: 'Serie «An Jenny», 2020–2022', zh: '《致珍妮》系列，2020–2022' },
        works: [
          { file: 'wang-yan-ling-1', width: 1549, height: 1600, title: { fr: 'Genévrier', en: 'Juniper', de: 'Wacholder', zh: '圆柏' }, year: 2021, size: '102 × 98 cm' },
          { file: 'wang-yan-ling-2', width: 1274, height: 1600, title: { fr: 'Obsidienne', en: 'Obsidian', de: 'Obsidian', zh: '曜岩' }, year: 2021, size: '120 × 97 cm' },
          { file: 'wang-yan-ling-3', width: 1600, height: 1158, title: { fr: 'Écaille de tortue', en: 'Tortoiseshell', de: 'Schildpatt', zh: '玳瑁' }, year: 2021, size: '68 × 95 cm' },
          { file: 'wang-yan-ling-4', width: 1483, height: 1600, title: { fr: 'Étoile', en: 'Star', de: 'Stern', zh: '星' }, year: 2022, size: '104 × 97 cm' },
        ],
      },
    ],
  },
  {
    id: 'joel-ferrari',
    name: 'Joël FERRARI',
    country: 'ch',
    discipline: {
      fr: 'Collage numérique · surréalisme, narration et détournement',
      en: 'Digital collage · surrealism, storytelling and subversion',
      de: 'Digitale Collage · Surrealismus, Erzählung und Verfremdung',
      zh: '数字拼贴 · 超现实主义、叙事与挪用',
    },
    bio: {
      fr: 'Né en Suisse en 1984 et installé à Vevey, Joël FERRARI est graphiste, directeur artistique et illustrateur. En parallèle de son travail de design, il développe une pratique de collage numérique entre surréalisme contemporain et poésie graphique. Ses images détournent objets, animaux et icônes populaires pour créer des scènes familières mais décalées, entre humour, beauté et malaise.',
      en: 'Born in Switzerland in 1984 and based in Vevey, Joël FERRARI is a graphic designer, art director and illustrator. Alongside his design work, he develops a practice of digital collage between contemporary surrealism and graphic poetry. His images subvert objects, animals and pop icons to create familiar yet off-kilter scenes, somewhere between humour, beauty and unease.',
      de: 'Joël FERRARI, 1984 in der Schweiz geboren und in Vevey ansässig, ist Grafiker, Art Director und Illustrator. Neben seiner Designarbeit entwickelt er eine Praxis der digitalen Collage zwischen zeitgenössischem Surrealismus und grafischer Poesie. Seine Bilder verfremden Gegenstände, Tiere und Popikonen zu vertrauten, aber verschobenen Szenen – zwischen Humor, Schönheit und Unbehagen.',
      zh: '乔尔·费拉里 1984 年生于瑞士，现居沃韦，是平面设计师、艺术总监和插画师。在设计工作之外，他从事数字拼贴创作，游走于当代超现实主义与图像诗意之间。他挪用物件、动物与流行符号，营造熟悉却错位的场景，介于幽默、美感与不安之间。',
    },
    works: [
      { file: 'joel-ferrari-1', width: 509, height: 720 },
      { file: 'joel-ferrari-2', width: 509, height: 720 },
      { file: 'joel-ferrari-3', width: 679, height: 960 },
      { file: 'joel-ferrari-4', width: 509, height: 720 },
    ],
  },
  {
    id: 'gu-zeng',
    name: 'GU Zeng',
    country: 'cn',
    discipline: {
      fr: 'Gravure sur bois · spiritualité, méditation et symboles',
      en: 'Woodcut · spirituality, meditation and symbols',
      de: 'Holzschnitt · Spiritualität, Meditation und Symbole',
      zh: '木刻版画 · 灵性、冥想与符号',
    },
    bio: {
      fr: 'Originaire de Shanghai et installée en Suisse, GU Zeng développe une pratique liée à la gravure sur bois, au dessin et à la méditation. Après la série « Thousand-Armed Guanyin », elle commence en 2015 « The Zen Meditation of Incense », inspirée par les textes bouddhistes et le rituel de l’encens. Le geste de graver devient chez elle une forme d’introspection lente, entre spiritualité, symbole et image.',
      en: 'Originally from Shanghai and now based in Switzerland, GU Zeng works with woodcut, drawing and meditation. After the “Thousand-Armed Guanyin” series, she began “The Zen Meditation of Incense” in 2015, inspired by Buddhist texts and the ritual of incense. For her, the act of carving becomes a slow form of introspection, between spirituality, symbol and image.',
      de: 'GU Zeng stammt aus Shanghai und lebt in der Schweiz. Ihre Praxis verbindet Holzschnitt, Zeichnung und Meditation. Nach der Serie «Thousand-Armed Guanyin» begann sie 2015 «The Zen Meditation of Incense», inspiriert von buddhistischen Texten und dem Räucherritual. Das Schneiden wird für sie zu einer langsamen Form der Innenschau – zwischen Spiritualität, Symbol und Bild.',
      zh: '顾锃来自上海，现定居瑞士，从事木刻版画、素描与冥想相关的创作。继《千手观音》系列之后，她于 2015 年开始创作《香之禅修》（The Zen Meditation of Incense），灵感来自佛经与焚香仪式。对她而言，刻版的动作成为一种缓慢的内省，游走于灵性、符号与图像之间。',
    },
    works: [
      { file: 'gu-zeng-1', width: 1102, height: 1104 },
      { file: 'gu-zeng-2', width: 1052, height: 1060 },
      { file: 'gu-zeng-3', width: 1136, height: 1146 },
      { file: 'gu-zeng-4', width: 1107, height: 1113 },
    ],
  },
  {
    id: 'xia-wei',
    name: 'XIA Wei',
    country: 'cn',
    discipline: { fr: 'Écrivain, musicien, peintre', en: 'Writer, musician, painter', de: 'Schriftsteller, Musiker, Maler', zh: '作家、音乐人、画家' },
    bio: {
      fr: 'Né en 1975 à Shanghai, XIA Wei est fasciné depuis l’enfance par toutes les formes d’art. Il a exercé différents métiers, qui lui ont apporté une riche expérience de vie. Auteur de quatre romans, il a également enregistré un album de musique instrumentale. Depuis 2020, il se passionne pour la peinture : en expérimentant divers matériaux – toile, papier, acrylique, huile, laque –, il dépeint les traces de la vie humaine.',
      en: 'Born in 1975 in Shanghai, XIA Wei has been fascinated by all forms of art since childhood. He has worked in a variety of professions, which have given him a rich experience of life. The author of four novels, he has also recorded an album of instrumental music. Since 2020 he has devoted himself to painting: experimenting with mixed media – canvas, paper, acrylic, oil and lacquer – he depicts the traces of human life.',
      de: 'XIA Wei, 1975 in Shanghai geboren, ist seit seiner Kindheit von allen Kunstformen fasziniert. Er hat in verschiedenen Berufen gearbeitet, die ihm eine reiche Lebenserfahrung geschenkt haben. Er hat vier Romane veröffentlicht und ein Album mit Instrumentalmusik aufgenommen. Seit 2020 widmet er sich der Malerei: Mit unterschiedlichen Materialien – Leinwand, Papier, Acryl, Öl und Lack – zeichnet er die Spuren menschlichen Lebens nach.',
      zh: '夏蔚1975年出生于上海，自幼迷恋各类艺术形式，从事过不同职业丰富的生活经验。出版过四篇长篇小说，录制过纯音乐专辑，从2020年开始迷恋绘画，通过尝试不同综合材料，画布，纸本，丙烯，油画，大漆等，描绘人类的生活痕迹。',
    },
    works: [
      { file: 'xia-wei-1', width: 1082, height: 1080 },
      { file: 'xia-wei-2', width: 880, height: 1048 },
      { file: 'xia-wei-3', width: 1600, height: 1514 },
      { file: 'xia-wei-4', width: 900, height: 1600 },
    ],
  },
];
