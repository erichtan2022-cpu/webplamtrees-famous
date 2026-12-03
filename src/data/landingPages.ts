import { images } from '@/data/siteContent';

export type LandingLang = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LandingPillar {
  title: LocalizedText;
  body: LocalizedText;
  icon: 'leaf' | 'heart' | 'users' | 'home' | 'sparkles' | 'scale' | 'hand' | 'sun';
}

export interface LandingTestimonial {
  quote: LocalizedText;
  author: LocalizedText;
}

export interface LandingFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface LandingPageData {
  key: 'montessori-bsd' | 'tk-montessori-serpong' | 'preschool-jelupang';
  path: string;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  badge: LocalizedText;
  heading: LocalizedText;
  intro: LocalizedText;
  heroImage: string;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  whyTitle: LocalizedText;
  whySubtitle: LocalizedText;
  featureBody?: LocalizedText;
  whyPillars: LandingPillar[];
  solutionTitle: LocalizedText;
  solutionPillars: LandingPillar[];
  agonyTitle: LocalizedText;
  agonyCards: LocalizedText[];
  testimonialsTitle: LocalizedText;
  testimonials: LandingTestimonial[];
  faq: LandingFaq[];
  formTitle: LocalizedText;
  formSubtitle: LocalizedText;
}

const sharedWhyPillars: LandingPillar[] = [
  {
    title: { id: 'Montessori Asli', en: 'Authentic Montessori' },
    body: {
      id: "Lingkungan terpersiapkan, material lengkap, dan guru berpengalaman dengan metode Montessori. Anak bebas memilih, mencoba, mengulang, dan menemukan rasa 'Aku Bisa!' dari dalam dirinya sendiri.",
      en: "A prepared environment, complete materials, and experienced teachers. Children are free to choose, try, repeat, and discover their own 'I Can!' from within.",
    },
    icon: 'leaf',
  },
  {
    title: { id: 'Program Inklusi', en: 'Inclusive Program' },
    body: {
      id: 'Mendukung setiap anak dengan pendekatan yang sesuai dengan kebutuhan dan gaya belajar mereka. Termasuk untuk Ananda yang mungkin memiliki speech delay atau kebutuhan dukungan khusus. Kami tidak terburu-buru. Kami berjalan di sampingnya.',
      en: 'Supporting every child with an approach that fits their needs and learning style. Including children with speech delay or special support needs. We never rush. We walk beside them.',
    },
    icon: 'heart',
  },
  {
    title: { id: 'Komunitas Hangat', en: 'Warm Community' },
    body: {
      id: 'Keluarga Palm Trees tumbuh bersama lewat kelas parenting & acara rutin. Bunda tidak sendiri.',
      en: 'Palm Trees families grow together through parenting classes & regular events. You are not alone.',
    },
    icon: 'users',
  },
];

const sharedSolutionPillars: LandingPillar[] = [
  {
    title: { id: 'Prepared Environment', en: 'Prepared Environment' },
    body: {
      id: 'Semua di kelas kami ada alasannya. Rak rendah yang bisa dijangkau sendiri, material Montessori yang indah dari kayu alami, dan setiap sudut yang tenang dan teratur. Di sini, anak tidak perlu meminta bantuan terus-menerus.',
      en: "Everything in our classroom has a purpose. Low shelves within reach, beautiful natural wood Montessori materials, and calm, orderly corners. Here, children don't need to keep asking for help.",
    },
    icon: 'home',
  },
  {
    title: { id: 'Rasio 1:5', en: '1:5 Ratio' },
    body: {
      id: 'Kami sengaja membatasi jumlah anak di kelas. Dengan rasio 1 guru untuk 5 anak, guru kami benar-benar mengenal setiap anak: apa yang ia suka, kapan ia butuh ditemani, dan kapan ia butuh diberi ruang.',
      en: 'We intentionally limit class size. With a 1:5 teacher-to-child ratio, our teachers truly know each child: what they love, when they need company, and when they need space.',
    },
    icon: 'scale',
  },
  {
    title: { id: 'Practical Life & Sensorial', en: 'Practical Life & Sensorial' },
    body: {
      id: 'Bukan dengan lembar kerja. Kemandirian tumbuh saat ia belajar menuang air tanpa tumpah, mengancingkan baju sendiri, mengupas telur, atau merasakan perbedaan kasar-halus dengan jarinya.',
      en: 'Not with worksheets. Independence grows when they learn to pour water without spilling, button their own shirt, peel an egg, or feel rough and smooth with their fingers.',
    },
    icon: 'hand',
  },
  {
    title: { id: 'Warm Space', en: 'Warm Space' },
    body: {
      id: 'Kami adalah ruang yang hangat dan memeluk. Kami menyambut setiap anak apa adanya, dengan keunikan dan waktunya masing-masing.',
      en: 'We are a warm and embracing space. We welcome every child as they are, with their own uniqueness and timing.',
    },
    icon: 'sun',
  },
];

const sharedFaq = (first: LandingFaq): LandingFaq[] => [
  first,
  {
    question: { id: 'Berapa biaya di Palm Trees Montessori?', en: 'How much are the fees at Palm Trees Montessori?' },
    answer: {
      id: 'Biaya kami disesuaikan dengan program (Preschool, TK, SD) dan kami akan kirimkan rincian lengkap via WhatsApp setelah Bunda mengikuti Tour Sekolah, agar Bunda bisa melihat langsung fasilitas dan bertemu gurunya.',
      en: 'Our fees depend on the program (Preschool, Kindergarten, Elementary) and we will send the full details via WhatsApp after you join a School Tour, so you can see the facilities and meet the teachers.',
    },
  },
  {
    question: { id: 'Apakah ada Free Trial Class?', en: 'Is there a Free Trial Class?' },
    answer: {
      id: 'Ya, kami membuka Free Montessori Experience Day setiap minggu, hanya 6 slot per minggu untuk menjaga rasio 1:5 dan ketenangan kelas. Silakan isi form di bawah untuk mengamankan slot.',
      en: 'Yes, we open a Free Montessori Experience Day every week, only 6 slots per week to maintain our 1:5 ratio and classroom calm. Please fill the form below to secure a slot.',
    },
  },
  {
    question: { id: 'Apakah sekolah menerima anak dengan speech delay atau kebutuhan khusus?', en: 'Does the school accept children with speech delay or special needs?' },
    answer: {
      id: 'Ya. Kami adalah sekolah inklusi. Kami menyambut setiap anak apa adanya dan mendukung dengan pendekatan yang sesuai dengan kebutuhan dan ritmenya, tanpa terburu-buru.',
      en: 'Yes. We are an inclusive school. We welcome every child as they are and support them with an approach that fits their needs and rhythm, without rushing.',
    },
  },
];

const sharedAgonyCards: LocalizedText[] = [
  { id: 'Rasanya susah lepas dari screen time, dan jadi sering tantrum.', en: 'It feels hard to get away from screen time, and tantrums happen more often.' },
  { id: 'Takut kalau sekolah biasa, anak saya jadi tertekan atau dipaksa.', en: 'Worried that in a regular school, my child will feel pressured or forced.' },
  { id: 'Di rumah maunya dilayani terus, susah fokus.', en: 'At home they always want to be served, and struggle to focus.' },
];

const sharedTestimonials: LandingTestimonial[] = [
  {
    quote: {
      id: 'Dulu Khalid susah sekali fokus 5 menit. Sekarang di rumah dia bisa menyusun puzzle 20 menit tanpa distraksi. Yang paling mengharukan, dia sudah mau membereskan piring makannya sendiri tanpa diminta.',
      en: 'Khalid used to struggle to focus for 5 minutes. Now at home he can do a puzzle for 20 minutes without distraction. The most touching part, he now clears his own plate without being asked.',
    },
    author: { id: 'Bunda Sarah, Mama Khalid (4 tahun, BSD)', en: 'Sarah, Mom of Khalid (4 years old, BSD)' },
  },
  {
    quote: {
      id: 'Aku sempat khawatir karena anakku speech delay dan pemalu. Di Palm Trees, Miss tidak pernah memaksa dia bicara. Pelan-pelan, sekarang dia jadi berani menyapa temannya duluan. Rasanya seperti menemukan rumah kedua.',
      en: 'I was worried because my child had speech delay and was shy. At Palm Trees, Miss never forced her to speak. Slowly, now she dares to greet her friends first. It feels like finding a second home.',
    },
    author: { id: 'Bunda Adinda, Mama Naura (3 tahun)', en: 'Adinda, Mom of Naura (3 years old)' },
  },
  {
    quote: {
      id: "Sebagai working mom, tantrum sore hari itu tantangan. Sejak di Palm Trees, dia jadi jauh lebih regulasi emosinya. Pulang sekolah ceritanya bukan 'belajar apa', tapi 'tadi aku berhasil...'.",
      en: "As a working mom, afternoon tantrums were a challenge. Since Palm Trees, his emotional regulation is much better. Coming home from school, his story is not 'what did you learn', but 'today I succeeded...'.",
    },
    author: { id: 'Bunda Citra, Mama Kenzo (5 tahun)', en: 'Citra, Mom of Kenzo (5 years old)' },
  },
];

const basePage = {
  whyPillars: sharedWhyPillars,
  solutionPillars: sharedSolutionPillars,
  agonyCards: sharedAgonyCards,
  testimonials: sharedTestimonials,
  solutionTitle: {
    id: 'Selamat Datang di Ruang yang Mempersiapkan Anak untuk Kehidupan, Bukan Hanya untuk Sekolah.',
    en: 'Welcome to a Space That Prepares Children for Life, Not Just for School.',
  },
  agonyTitle: {
    id: 'Menjadi Bunda di Zaman Sekarang, Tidak Selalu Mudah, Ya?',
    en: "Being a Parent Today Isn't Always Easy, Is It?",
  },
  testimonialsTitle: {
    id: 'Cerita dari Bunda yang Telah Lebih Dulu Merasakan',
    en: 'Stories from Moms Who Have Felt It First',
  },
  formSubtitle: {
    id: 'Kami membuka hanya 6 slot trial setiap minggunya. Bukan untuk menciptakan urgensi, tapi karena kami berkomitmen menjaga rasio 1:5 dan ketenangan kelas.',
    en: 'We open only 6 trial slots each week. Not to create urgency, but because we are committed to maintaining our 1:5 ratio and classroom calm.',
  },
};

export const landingPages: Record<LandingPageData['key'], LandingPageData> = {
  'montessori-bsd': {
    ...basePage,
    key: 'montessori-bsd',
    path: '/montessori-bsd',
    seoTitle: { id: 'Sekolah Montessori BSD | Palm Trees Montessori BSD City Sejak 2000', en: 'Montessori School BSD | Palm Trees Montessori BSD City Since 2000' },
    seoDescription: { id: 'Sekolah Montessori di BSD City yang hangat dan inklusif sejak 2000. Preschool, TK & SD. Ruang yang menerima setiap anak apa adanya. Daftar Free Experience Day.', en: 'A warm and inclusive Montessori school in BSD City since 2000. Preschool, Kindergarten and Elementary. A space that welcomes every child. Book a Free Experience Day.' },
    badge: { id: '🌿 Sekolah Montessori · BSD | Sejak 2000', en: '🌿 Montessori School · BSD | Since 2000' },
    heading: { id: 'Sekolah Montessori di BSD City yang Hangat dan Inklusif Sejak 2000', en: 'A Warm & Inclusive Montessori School in BSD City Since 2000' },
    intro: { id: 'Ruang belajar Montessori yang hangat dan menerima setiap anak apa adanya. Melayani keluarga BSD City, Serpong, Alam Sutera, dan Bintaro.', en: 'A warm Montessori learning space that welcomes every child for who they are. Serving families from BSD City, Serpong, Alam Sutera, and Bintaro.' },
    heroImage: images.classrooms[0],
    primaryCta: { id: 'Daftar Tour Sekolah', en: 'Book a School Tour' },
    secondaryCta: { id: 'Lihat Program Kami', en: 'See Our Programs' },
    whyTitle: { id: 'Tempat Anak Tumbuh dengan Hati', en: 'Where Children Grow with Heart' },
    whySubtitle: { id: 'Tiga pilar yang menjadi fondasi setiap hari di kelas kami.', en: 'Three pillars that shape every day in our classrooms.' },
    faq: sharedFaq({
      question: { id: 'Usia berapa yang bisa bergabung?', en: 'What ages can join?' },
      answer: {
        id: 'Kami melayani masa prasekolah hingga TK. Tim kami akan membantu Bunda menemukan program yang paling sesuai dengan usia dan kesiapan anak, namun sekolah membuka program untuk Preschool, TK dan SD.',
        en: "We serve preschool through kindergarten age. Our team will help you find the program that best fits your child's age and readiness, however the school offers programs for Preschool, Kindergarten and Elementary School.",
      },
    }),
    formTitle: { id: 'Yuk, Rasakan Sendiri Hangatnya Kelas Kami di Free Experience Day', en: 'Come and Feel the Warmth of Our Classroom at the Free Experience Day' },
  },
  'tk-montessori-serpong': {
    ...basePage,
    key: 'tk-montessori-serpong',
    path: '/tk-montessori-serpong',
    seoTitle: { id: 'TK Montessori Serpong | TK di Serpong Utara Dekat Jelupang & Melati Mas', en: 'Montessori Kindergarten Serpong | North Serpong Near Jelupang & Melati Mas' },
    seoDescription: { id: 'TK Montessori di Serpong Utara, 5 menit dari Melati Mas & BSD. TK 4-6 tahun yang tidak memburu-buru anak, persiapan SD tanpa tekanan. Daftar Trial TK.', en: "Montessori Kindergarten in North Serpong, 5 minutes from Melati Mas and BSD. Ages 4-6, no rushing, gentle preparation for elementary school. Book a trial." },
    badge: { id: 'TK · Serpong Utara | 5 Menit dari Melati Mas', en: 'Kindergarten · North Serpong | 5 Minutes from Melati Mas' },
    heading: { id: 'TK Montessori di Serpong Utara - 5 Menit dari Melati Mas & BSD', en: 'Montessori Kindergarten in North Serpong - 5 Minutes from Melati Mas & BSD' },
    intro: { id: 'Untuk Bunda di Serpong yang cari TK yang tidak memburu-buru anak. Di Jelupang, Serpong Utara, anak belajar mandiri, fokus, dan siap SD dengan caranya sendiri.', en: "For moms in Serpong looking for a kindergarten that doesn't rush children. In Jelupang, North Serpong, children learn independence, focus, and get ready for elementary school in their own way." },
    heroImage: images.programs.kindergarten,
    primaryCta: { id: 'Daftar Tour Sekolah', en: 'Book a School Tour' },
    secondaryCta: { id: 'Lihat Program Kami', en: 'See Our Programs' },
    whyTitle: { id: 'TK yang Mempersiapkan Anak untuk SD, Tanpa Menghilangkan Masa Kecilnya', en: 'Kindergarten That Prepares Children for Elementary School, Without Taking Away Their Childhood' },
    whySubtitle: { id: 'Fondasi tumbuh dengan tenang, tanpa memburu-buru masa kecil.', en: 'Strong foundations can grow calmly, without rushing childhood.' },
    featureBody: {
      id: 'Di TK Palm Trees, kami tidak mengejar anak untuk bisa baca-tulis cepat. Kami melatih fondasinya: fokus yang panjang, kemandirian, tanggung jawab, dan percaya diri. Saat fondasi ini kuat, baca-tulis dan berhitung akan datang dengan alami.',
      en: 'In Palm Trees Kindergarten, we do not push children to read and write quickly. We train the foundation: long focus, independence, responsibility, and confidence. When this foundation is strong, reading, writing and counting will come naturally.',
    },
    whyPillars: [
      { title: { id: 'Fondasi yang Kuat', en: 'Strong Foundations' }, body: { id: 'Kami tidak mengejar anak untuk bisa baca-tulis cepat. Kami melatih fokus, kemandirian, tanggung jawab, dan percaya diri.', en: "We don't push children to read and write quickly. We build focus, independence, responsibility, and confidence." }, icon: 'leaf' },
      { title: { id: 'Belajar Tanpa Tekanan', en: 'Learning Without Pressure' }, body: { id: 'Anak diberi waktu untuk memahami, mencoba, mengulang, dan merasa bangga pada prosesnya sendiri.', en: 'Children are given time to understand, try, repeat, and feel proud of their own process.' }, icon: 'heart' },
      { title: { id: 'Siap dengan Caranya', en: 'Ready in Their Own Way' }, body: { id: 'Saat fondasi ini kuat, baca-tulis dan berhitung akan datang dengan alami dan penuh percaya diri.', en: 'When these foundations are strong, reading, writing, and counting come naturally and with confidence.' }, icon: 'sparkles' },
    ],
    faq: sharedFaq({
      question: { id: 'Usia berapa untuk masuk TK di Palm Trees?', en: 'What age for Kindergarten at Palm Trees?' },
      answer: {
        id: 'Program TK kami untuk usia 4-6 tahun. Tim kami akan membantu Bunda menemukan kelas yang paling sesuai dengan usia dan kesiapan anak, namun sekolah membuka program untuk Preschool, TK dan SD.',
        en: "Our Kindergarten program is for ages 4-6. Our team will help you find the class that best fits your child's age and readiness, however the school offers programs for Preschool, Kindergarten and Elementary School.",
      },
    }),
    testimonials: [sharedTestimonials[0], sharedTestimonials[2], {
      quote: {
        id: 'Anak saya di TK lain dulu sering pulang dengan stres. Di Palm Trees Serpong, dia pulang dengan cerita “tadi aku berhasil mengancingkan baju sendiri”. Itu yang kami cari.',
        en: "My child at another kindergarten used to come home stressed. At Palm Trees Serpong, she comes home with stories like “today I managed to button my own shirt”. That's what we were looking for.",
      },
      author: { id: 'Bunda Rina, Mama Aira (5 tahun, Serpong)', en: 'Rina, Mom of Aira (5 years old, Serpong)' },
    }],
    formTitle: { id: 'Yuk, Coba Trial TK di Serpong Utara', en: 'Come, Try a Kindergarten Trial in North Serpong' },
  },
  'preschool-jelupang': {
    ...basePage,
    key: 'preschool-jelupang',
    path: '/preschool-jelupang',
    seoTitle: { id: 'Preschool Jelupang Serpong Utara | Preschool 2-4 Tahun Dekat Rumah', en: 'Preschool Jelupang North Serpong | Preschool Ages 2-4 Near Home' },
    seoDescription: { id: 'Preschool di Jelupang, Serpong Utara, 2-4 tahun. Dekat rumah, hangat seperti rumah. Rasio 1:5, dukungan speech delay. Daftar Free Experience Day.', en: 'Preschool in Jelupang, North Serpong, for ages 2-4. Close to home, warm like home. 1:5 ratio and speech delay support. Book a Free Experience Day.' },
    badge: { id: 'Preschool · Jelupang | Dekat Rumah', en: 'Preschool · Jelupang | Close to Home' },
    heading: { id: 'Preschool di Jelupang, Serpong Utara - Dekat Rumah, Hangat Seperti Rumah', en: 'Preschool in Jelupang, North Serpong - Close to Home, Warm Like Home' },
    intro: { id: 'Preschool untuk usia 2-4 tahun di Jl. Pesantren No.35, Jelupang. Lingkungan kecil, rasio 1:5, guru kenal setiap anak. Transisi pertama sekolah yang lembut, tanpa drama perpisahan yang menakutkan.', en: 'Preschool for ages 2-4 at Jl. Pesantren No.35, Jelupang. Small environment, 1:5 ratio, teachers know every child. A gentle first school transition, without scary separation drama.' },
    heroImage: images.programs.preschool,
    primaryCta: { id: 'Daftar Tour Sekolah', en: 'Book a School Tour' },
    secondaryCta: { id: 'Lihat Program Kami', en: 'See Our Programs' },
    whyTitle: { id: 'Pengalaman Sekolah Pertama yang Tidak Membuat Anak Takut', en: "A First School Experience That Doesn't Make Children Afraid" },
    whySubtitle: { id: 'Transisi pertama yang lembut, pelan-pelan, dan penuh rasa aman.', en: 'A gentle first transition, taken slowly and filled with a sense of safety.' },
    featureBody: {
      id: 'Kami tahu, perpisahan pertama itu berat untuk Bunda dan Ananda. Karena itu transisi di Palm Trees dilakukan pelan-pelan: Bunda boleh menemani di awal, guru membangun kedekatan dulu, dan anak diberi waktu sampai ia merasa aman. Tidak ada paksaan.',
      en: "We know, the first separation is hard for both mom and child. That's why transition at Palm Trees is done slowly: moms can accompany at first, teachers build closeness first, and children are given time until they feel safe. No forcing.",
    },
    whyPillars: [
      { title: { id: 'Transisi Pelan-Pelan', en: 'A Gentle Transition' }, body: { id: 'Bunda boleh menemani di awal, guru membangun kedekatan dulu, dan anak diberi waktu sampai ia merasa aman.', en: 'Moms can accompany at first, teachers build closeness first, and children are given time until they feel safe.' }, icon: 'heart' },
      { title: { id: 'Lingkungan Kecil', en: 'A Small Environment' }, body: { id: 'Dengan lingkungan yang kecil dan rasio 1:5, guru dapat benar-benar mengenal setiap anak dan kebutuhannya.', en: 'With a small environment and a 1:5 ratio, teachers can truly know every child and their needs.' }, icon: 'home' },
      { title: { id: 'Tanpa Paksaan', en: 'No Forcing' }, body: { id: 'Anak tidak dipaksa. Ia diberi ruang untuk merasa nyaman, membangun kepercayaan, dan menemukan kegembiraan bersekolah.', en: 'Children are never forced. They have room to feel comfortable, build trust, and discover the joy of school.' }, icon: 'sun' },
    ],
    faq: sharedFaq({
      question: { id: 'Usia berapa untuk Preschool di Jelupang?', en: 'What age for Preschool in Jelupang?' },
      answer: {
        id: 'Preschool kami untuk usia 2-4 tahun. Tim kami akan membantu Bunda menemukan program yang paling sesuai dengan usia dan kesiapan anak, namun sekolah membuka program untuk Preschool, TK dan SD.',
        en: "Our Preschool is for ages 2-4. Our team will help you find the program that best fits your child's age and readiness, however the school offers programs for Preschool, Kindergarten and Elementary School.",
      },
    }),
    testimonials: [sharedTestimonials[1], {
      quote: {
        id: 'Minggu pertama, anakku masih nangis. Miss-nya sabar banget, tidak dipaksa. Minggu ketiga, dia yang minta “Bunda, aku mau sekolah”. Rasanya mau nangis haru.',
        en: "First week, my child still cried. Miss was so patient, never forced. Third week, he asked “Mommy, I want to go to school”. I wanted to cry with joy.",
      },
      author: { id: 'Bunda Dina, Mama Zio (2.5 tahun, Jelupang)', en: 'Dina, Mom of Zio (2.5 years old, Jelupang)' },
    }, sharedTestimonials[0]],
    formTitle: { id: 'Amankan Slot Preschool Jelupang untuk Ananda', en: 'Secure a Jelupang Preschool Slot for Your Child' },
  },
};
