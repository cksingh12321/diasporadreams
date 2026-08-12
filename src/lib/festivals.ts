/**
 * Festivals of India — a diaspora guide.
 * Single source of truth for the /festivals topic page. Each festival carries
 * its 2026 date, why it is celebrated, how it is celebrated, a diaspora note,
 * and a credited image. `articleSlug` links a full Diaspora Dreams guide where
 * one exists. 2026 dates verified against Drik Panchang / mainstream calendars
 * (note: 2026 has an Adhik Maas, 17 May–15 Jun, which pushes the autumn
 * festivals ~20 days later than usual — e.g. Diwali on 8 November). Lunar dates
 * still shift each year; a panchang gives the exact day.
 */

export type Festival = {
  name: string;
  aka?: string;
  date2026: string;
  when: string;
  faith: string;
  why: string;
  how: string;
  diaspora: string;
  image: string;
  credit: string;
  articleSlug?: string;
};

export type FestivalSeason = {
  season: string;
  blurb: string;
  color: string;
  festivals: Festival[];
};

export const FESTIVAL_INTRO: string[] = [
  "India does not have a festival calendar so much as a festival year: barely a fortnight passes without one community somewhere lighting a lamp, tying a thread, or laying a carpet of flowers. This is a guide to the major ones for a family raising children far from home — what each festival is, why it is kept, and how.",
  "Two things to tell a child first. Most Indian festivals follow the moon, not the Gregorian calendar, so their dates move each year — the 2026 dates are given below, but a panchang (almanac) is the final word. And there is rarely one 'correct' way to celebrate: a festival looks different in Chennai, Kolkata and Patna, and different again in Toronto or Dubai. Keeping it your family's way, wherever you are, is the tradition.",
];

export const FESTIVALS: FestivalSeason[] = [
  {
    season: "Winter · January–February",
    blurb: "The year opens with harvest and the goddess of learning.",
    color: "#2563eb",
    festivals: [
      {
        name: "Makar Sankranti",
        aka: "Pongal · Lohri · Magh Bihu · Uttarayan",
        date2026: "14 January 2026",
        when: "The sun's entry into Capricorn — one of the few solar-fixed festivals",
        faith: "Pan-India · harvest",
        why: "Marks the sun's turn northward (Uttarayan) and the winter harvest — one of the few Indian festivals fixed to the solar calendar, so it lands on roughly the same date each year.",
        how: "Kite-flying in Gujarat, the boiling-over of new rice into Pongal in Tamil Nadu, Lohri bonfires in Punjab, Bihu feasts in Assam, and sesame-and-jaggery sweets everywhere.",
        diaspora: "Tamil and Gujarati associations abroad hold community Pongal meals and kite days; the sweets travel well in a suitcase.",
        image: "/article-img/festivals/makar-sankranti.jpg",
        credit: "YVSREDDY / Wikimedia (CC BY-SA 3.0)",
      },
      {
        name: "Vasant Panchami",
        aka: "Saraswati Puja",
        date2026: "23 January 2026",
        when: "Magha Shukla Panchami — the first day of spring",
        faith: "Hindu",
        why: "Honours Saraswati, goddess of knowledge, music and the arts, and greets the first day of spring — when the mustard fields turn gold.",
        how: "Families wear yellow, place books and instruments before the goddess, and often hold a child's Vidyarambham — the ceremony of writing their very first letters.",
        diaspora: "A natural fit for a diaspora child already learning to read: a day to bless the double task of two scripts.",
        image: "/article-img/festivals/vasant-panchami.jpg",
        credit: "Nitin Das / Wikimedia (CC BY-SA 3.0)",
      },
      {
        name: "Maha Shivaratri",
        aka: "The Great Night of Shiva",
        date2026: "15 February 2026",
        when: "The 14th night of the waning moon in Magha/Phalguna",
        faith: "Hindu",
        why: "The 'great night of Shiva' — kept for the god of destruction and renewal, and associated with the marriage of Shiva and Parvati.",
        how: "An all-night vigil and fast, with offerings of milk, water and bilva leaves poured over the Shiva lingam.",
        diaspora: "Temple night-vigils worldwide; in Mauritius it draws one of the Hindu world's great pilgrimages, to the sacred lake at Ganga Talao.",
        image: "/article-img/festivals/maha-shivaratri.jpg",
        credit: "Bijay Chaurasia / Wikimedia (CC BY-SA 4.0)",
      },
    ],
  },
  {
    season: "Spring · March–April",
    blurb: "Colour, new years, and the harvest of the north.",
    color: "#16a34a",
    festivals: [
      {
        name: "Holi",
        aka: "The Festival of Colours",
        date2026: "4 March 2026",
        when: "Phalguna full moon (Holika Dahan the night before, 3 March)",
        faith: "Hindu",
        why: "Celebrates the arrival of spring and the triumph of good over evil — the legend of Holika and the boy-devotee Prahlad — woven with the playful love of Krishna and Radha.",
        how: "A Holika bonfire the night before, then a joyous morning of throwing coloured powder and water, with sweets like gujiya.",
        diaspora: "One of the most exportable Indian festivals: 'Festival of Colours' events fill parks and campuses across the US, UK and Australia.",
        image: "/article-img/festivals/holi.jpg",
        credit: "FaceMePLS / Wikimedia (CC BY 2.0)",
      },
      {
        name: "Regional New Years",
        aka: "Ugadi · Gudi Padwa · Vishu · Puthandu · Poila Boishakh",
        date2026: "Gudi Padwa & Ugadi 19 March; Vishu, Puthandu & Poila Boishakh mid-April 2026",
        when: "The turn of the regional lunar/solar calendars",
        faith: "Regional",
        why: "A cluster of spring new-year festivals across the country — Ugadi (Deccan), Gudi Padwa (Maharashtra), Vishu (Kerala), Puthandu (Tamil), Poila Boishakh (Bengal) — each marking the turn of the local calendar and the coming harvest.",
        how: "New clothes, doorway decorations, a first meal of symbolic foods (the neem-and-jaggery of Ugadi, bitter and sweet, for life's mix), and family visits.",
        diaspora: "Regional associations abroad anchor the year for their communities, keeping a language and a calendar alive a generation on.",
        image: "/article-img/festivals/regional-new-years.jpg",
        credit: "Ramesh NG / Wikimedia (CC BY-SA 2.0)",
      },
      {
        name: "Ram Navami",
        date2026: "27 March 2026",
        when: "Chaitra Shukla Navami",
        faith: "Hindu",
        why: "Marks the birth of Lord Rama, hero of the Ramayana and, for many, the model of dharma.",
        how: "Readings and recitations of the Ramayana, temple celebrations, fasting and processions.",
        diaspora: "Temple readings and community bhajans; a gentle way to hand a child the Ramayana as a story before a scripture.",
        image: "/article-img/festivals/ram-navami.jpg",
        credit: "Ganesh Dhamodkar / Wikimedia (CC BY 3.0)",
      },
      {
        name: "Baisakhi",
        aka: "Vaisakhi",
        date2026: "14 April 2026",
        when: "The solar new year of Punjab (roughly fixed to 13–14 April)",
        faith: "Sikh · Punjabi harvest",
        why: "The Punjabi spring harvest — and the day in 1699 that Guru Gobind Singh founded the Khalsa, giving it deep meaning for Sikhs.",
        how: "Gurdwara services, nagar kirtan processions, langar (the free community kitchen), and bhangra and gidda dancing.",
        diaspora: "A landmark of the year for the Sikh diaspora in Canada and the UK, where Vaisakhi parades draw tens of thousands.",
        image: "/article-img/festivals/baisakhi.jpg",
        credit: "Shamrock23 / Wikimedia (CC BY-SA 3.0)",
      },
    ],
  },
  {
    season: "Summer & Monsoon · June–September",
    blurb: "Chariots, sibling bonds, and the births of gods.",
    color: "#ea580c",
    festivals: [
      {
        name: "Rath Yatra",
        aka: "The Chariot Festival",
        date2026: "16 July 2026",
        when: "Ashadha Shukla Dwitiya",
        faith: "Hindu",
        why: "The great chariot procession of Lord Jagannath, from the temple town of Puri in Odisha — the deity comes out to the people rather than the people to the deity.",
        how: "Vast wooden chariots are pulled through the streets by thousands of hands.",
        diaspora: "ISKCON has carried Rath Yatra worldwide — chariots now roll through London, New York and Durban.",
        image: "/article-img/festivals/rath-yatra.jpg",
        credit: "Krupasindhu Muduli / Wikimedia (CC BY-SA 3.0)",
      },
      {
        name: "Guru Purnima",
        date2026: "29 July 2026",
        when: "Ashadha full moon",
        faith: "Hindu · Buddhist · Jain",
        why: "A day to honour one's teachers and gurus — and the sage Vyasa, compiler of the Vedas.",
        how: "Students and disciples pay respects to their teachers; ashrams and music schools hold special observances.",
        diaspora: "A quiet favourite abroad: a day to thank a music teacher, a grandparent, anyone who passed something on.",
        image: "/article-img/festivals/guru-purnima.jpg",
        credit: "Rajesh Dhungana / Wikimedia (CC BY-SA 4.0)",
      },
      {
        name: "Raksha Bandhan",
        aka: "Rakhi",
        date2026: "28 August 2026",
        when: "Shravana full moon",
        faith: "Hindu",
        why: "Celebrates the bond between brothers and sisters: a promise of lifelong protection and love.",
        how: "A sister ties a decorative thread (rakhi) on her brother's wrist; he gives a gift and a pledge to look after her.",
        diaspora: "Rakhis are posted across oceans weeks in advance — one of the most faithfully kept rituals of the scattered family.",
        image: "/article-img/festivals/raksha-bandhan.jpg",
        credit: "Vishal Dutta / Wikimedia (CC BY 2.0)",
      },
      {
        name: "Onam",
        date2026: "Thiruvonam 26 August 2026 (ten days from 16 August)",
        when: "The star Thiruvonam in the month of Chingam",
        faith: "Kerala · harvest",
        why: "Kerala's harvest festival, marking the annual homecoming of the just king Mahabali — kept across religions as a Kerala festival, not only a Hindu one.",
        how: "The Pookkalam (a growing carpet of flower petals), the grand Onam Sadya feast on a banana leaf, new clothes, and the Vallam Kali snake-boat races.",
        diaspora: "Huge among the Malayali diaspora, especially in the Gulf — community sadyas fill halls from Sharjah to Houston.",
        image: "/article-img/heroes/onam-pookkalam-diaspora.jpg",
        credit: "Sidheeq / Wikimedia (CC BY-SA 4.0)",
        articleSlug: "onam-explained-diaspora-children",
      },
      {
        name: "Krishna Janmashtami",
        aka: "Gokulashtami",
        date2026: "4 September 2026",
        when: "Bhadrapada Krishna Ashtami (midnight)",
        faith: "Hindu",
        why: "Marks the midnight birth of Krishna, the flute-playing, butter-stealing, chariot-guiding god.",
        how: "Fasting until midnight, temple celebrations, and the Dahi Handi — teams forming human pyramids to break a pot of curd hung high overhead.",
        diaspora: "Temple midnight aartis and children dressed as the infant Krishna are a fixture from New Jersey to Sydney.",
        image: "/article-img/festivals/krishna-janmashtami.jpg",
        credit: "abhiriksh / Wikimedia (CC BY-SA 3.0)",
      },
      {
        name: "Ganesh Chaturthi",
        aka: "Vinayaka Chaturthi",
        date2026: "14 September 2026",
        when: "Bhadrapada Shukla Chaturthi (up to ten days)",
        faith: "Hindu",
        why: "Celebrates the birth of Ganesha, the elephant-headed remover of obstacles and patron of beginnings.",
        how: "Clay idols are installed in homes and pandals, worshipped for up to ten days, then carried in procession and immersed in water (visarjan).",
        diaspora: "Eco-friendly clay idols and backyard or community immersions have made this a growing diaspora festival, largest among Maharashtrians.",
        image: "/article-img/festivals/ganesh-chaturthi.jpg",
        credit: "AmanAgrahari01 / Wikimedia (CC BY-SA 4.0)",
      },
    ],
  },
  {
    season: "Autumn · October–November",
    blurb: "The goddess, the lamps, and the sun — India's festival high season.",
    color: "#b03a2e",
    festivals: [
      {
        name: "Navratri, Durga Puja & Dussehra",
        aka: "Navaratri · Durga Pujo · Vijayadashami",
        date2026: "Navratri from 11 October; Dussehra 20 October 2026",
        when: "Ashwin Shukla — nine nights, then the tenth day",
        faith: "Hindu",
        why: "Nine nights honouring the goddess Durga and her victory over the buffalo-demon Mahishasura, ending on the tenth day (Dussehra/Vijayadashami) with Rama's victory over Ravana — good over evil, twice told.",
        how: "Garba and Dandiya dancing in Gujarat, elaborate Durga Puja pandals in Bengal, and the burning of towering Ravana effigies in the north.",
        diaspora: "Garba nights and Durga Puja pandals are among the biggest diaspora gatherings of the year, from London to New Jersey.",
        image: "/article-img/festivals/navratri.jpg",
        credit: "calliopejen / Wikimedia (CC BY-SA 2.0)",
      },
      {
        name: "Diwali",
        aka: "Deepavali · the Festival of Lights",
        date2026: "8 November 2026 (Lakshmi Puja)",
        when: "Kartik new moon — the five days run early-to-mid November",
        faith: "Hindu · Sikh · Jain",
        why: "The festival of lights, and the biggest of all — marking, by region, Rama's return to Ayodhya, the worship of Lakshmi for prosperity, or Krishna's defeat of Narakasura; for Sikhs, the release of Guru Hargobind. Everywhere, light over darkness.",
        how: "Rows of diyas and lights, rangoli at the doorstep, Lakshmi puja, fireworks, new clothes and an ocean of sweets — often five days, from Dhanteras to Bhai Dooj.",
        diaspora: "Now a mainstream festival abroad: officially marked at the White House, Downing Street and in Times Square, and a school holiday in a growing number of places.",
        image: "/article-img/festivals/diwali.jpg",
        credit: "Arne Hückelheim / Wikimedia (CC BY-SA 3.0)",
      },
      {
        name: "Chhath",
        aka: "Chhath Puja",
        date2026: "13–16 November 2026",
        when: "Kartik Shukla Shashthi (a four-day rite)",
        faith: "Bihar · Mithila · eastern UP",
        why: "A thanksgiving to the sun god, Surya, and Chhathi Maiyya — kept above all for the wellbeing of one's children. The one major festival with no temple, no idol and no priest.",
        how: "A thirty-six-hour fast without food or water, and offerings (arghya) of fruit and thekua raised to the setting and then the rising sun, standing in water.",
        diaspora: "Because it needs only water and a sunrise, it travels anywhere — kept at lakes and parks from New Jersey to London.",
        image: "/article-img/heroes/chhath-puja-family-arghya.jpg",
        credit: "Punpuntrails / Wikimedia (CC BY-SA 4.0)",
        articleSlug: "chhath-explained-diaspora-children",
      },
      {
        name: "Guru Nanak Jayanti",
        aka: "Gurpurab · Guru Nanak's Prakash Utsav",
        date2026: "24 November 2026",
        when: "Kartik full moon",
        faith: "Sikh",
        why: "Celebrates the birth of Guru Nanak, the founder of Sikhism and its first Guru.",
        how: "A 48-hour continuous reading of the Guru Granth Sahib (Akhand Path), nagar kirtan processions, and langar; gurdwaras are lit up.",
        diaspora: "Gurdwaras worldwide mark it with kirtan and langar open to all — one of the Sikh diaspora's most public days.",
        image: "/article-img/festivals/guru-nanak.jpg",
        credit: "Apurbawiki / Wikimedia (CC BY-SA 3.0)",
      },
    ],
  },
];

/**
 * India is not one faith, and neither is its festival year. These are kept
 * across the country and carried by their own diasporas. (Eid dates depend on
 * the moon sighting and may shift by a day.)
 */
export const OTHER_FAITHS: { name: string; date2026: string; why: string }[] = [
  { name: "Eid al-Fitr", date2026: "~20–21 March 2026", why: "Marks the end of the month of fasting for India's Muslims — one of the country's largest festivals — with prayers, new clothes, and sheer khurma." },
  { name: "Mahavir Jayanti", date2026: "31 March 2026", why: "The birth of Mahavira, the last Tirthankara of Jainism and the teacher of non-violence (ahimsa)." },
  { name: "Buddha Purnima", date2026: "May 2026 (Vaishakha full moon)", why: "The birth, enlightenment and passing of the Buddha, all remembered on one full-moon day." },
  { name: "Eid al-Adha", date2026: "~27 May 2026", why: "The 'festival of sacrifice', remembering Ibrahim's devotion; marked with prayers and the sharing of meat with family, neighbours and the poor." },
  { name: "Christmas", date2026: "25 December 2026", why: "Widely kept by India's Christians — especially in Goa, Kerala and the Northeast — and increasingly a shared, secular celebration in the cities." },
];
