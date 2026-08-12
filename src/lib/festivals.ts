/**
 * Festivals of India — a diaspora guide.
 * Single source of truth for the /festivals topic page. Each festival carries
 * why it is celebrated, how it is celebrated, and a diaspora note (keeping it
 * alive abroad). `articleSlug` links a full Diaspora Dreams guide where one
 * exists. Dates are given as month windows because the Hindu/regional calendars
 * are lunar and shift each Gregorian year — the full guides carry exact dates.
 */

export type Festival = {
  name: string;
  aka?: string;
  when: string;
  faith: string;
  why: string;
  how: string;
  diaspora: string;
  articleSlug?: string;
};

export type FestivalSeason = {
  season: string;
  blurb: string;
  festivals: Festival[];
};

export const FESTIVAL_INTRO: string[] = [
  "India does not have a festival calendar so much as a festival year: barely a fortnight passes without one community somewhere lighting a lamp, tying a thread, or laying a carpet of flowers. This is a guide to the major ones for a family raising children far from home — what each festival is, why it is kept, and how.",
  "Two things to tell a child first. Most Indian festivals follow the moon, not the Gregorian calendar, so their dates move each year — a panchang (almanac) gives the exact day. And there is rarely one 'correct' way to celebrate: a festival looks different in Chennai, Kolkata and Patna, and different again in Toronto or Dubai. Keeping it your family's way, wherever you are, is the tradition.",
];

export const FESTIVALS: FestivalSeason[] = [
  {
    season: "Winter · January–February",
    blurb: "The year opens with harvest and the goddess of learning.",
    festivals: [
      {
        name: "Makar Sankranti",
        aka: "Pongal · Lohri · Magh Bihu · Uttarayan",
        when: "Mid-January (around 14 January)",
        faith: "Pan-India · harvest",
        why: "Marks the sun's turn northward (Uttarayan) and the winter harvest — one of the few Indian festivals fixed to the solar calendar, so it lands on roughly the same date each year.",
        how: "Kite-flying in Gujarat, the boiling-over of new rice into Pongal in Tamil Nadu, Lohri bonfires in Punjab, Bihu feasts in Assam, and sesame-and-jaggery sweets everywhere.",
        diaspora: "Tamil and Gujarati associations abroad hold community Pongal meals and kite days; the sweets travel well in a suitcase.",
      },
      {
        name: "Vasant Panchami",
        aka: "Saraswati Puja",
        when: "Late January–February",
        faith: "Hindu",
        why: "Honours Saraswati, goddess of knowledge, music and the arts, and greets the first day of spring.",
        how: "Families wear yellow, place books and instruments before the goddess, and often hold a child's Vidyarambham — the ceremony of writing their very first letters.",
        diaspora: "A natural fit for a diaspora child already learning to read: a day to bless the double task of two scripts.",
      },
      {
        name: "Maha Shivaratri",
        aka: "The Great Night of Shiva",
        when: "February–March",
        faith: "Hindu",
        why: "The 'great night of Shiva' — kept for the god of destruction and renewal, and associated with the marriage of Shiva and Parvati.",
        how: "An all-night vigil and fast, with offerings of milk, water and bilva leaves poured over the Shiva lingam.",
        diaspora: "Temple night-vigils worldwide; in Mauritius it draws one of the Hindu world's great pilgrimages, to the sacred lake at Ganga Talao.",
      },
    ],
  },
  {
    season: "Spring · March–April",
    blurb: "Colour, new years, and the harvest of the north.",
    festivals: [
      {
        name: "Holi",
        aka: "The Festival of Colours",
        when: "March (Phalguna full moon)",
        faith: "Hindu",
        why: "Celebrates the arrival of spring and the triumph of good over evil — the legend of Holika and the boy-devotee Prahlad — woven with the playful love of Krishna and Radha.",
        how: "A Holika bonfire the night before, then a joyous morning of throwing coloured powder and water, with sweets like gujiya.",
        diaspora: "One of the most exportable Indian festivals: 'Festival of Colours' events fill parks and campuses across the US, UK and Australia.",
      },
      {
        name: "Regional New Years",
        aka: "Ugadi · Gudi Padwa · Vishu · Puthandu · Poila Boishakh · Baisakhi",
        when: "March–April",
        faith: "Regional",
        why: "A cluster of spring new-year festivals across the country — Ugadi (Deccan), Gudi Padwa (Maharashtra), Vishu (Kerala), Puthandu (Tamil), Poila Boishakh (Bengal) — each marking the turn of the local calendar and the coming harvest.",
        how: "New clothes, doorway decorations, a first meal of symbolic foods (the neem-and-jaggery of Ugadi, bitter and sweet, for life's mix), and family visits.",
        diaspora: "Regional associations abroad anchor the year for their communities, keeping a language and a calendar alive a generation on.",
      },
      {
        name: "Ram Navami",
        when: "March–April",
        faith: "Hindu",
        why: "Marks the birth of Lord Rama, hero of the Ramayana and, for many, the model of dharma.",
        how: "Readings and recitations of the Ramayana, temple celebrations, fasting and processions.",
        diaspora: "Temple readings and community bhajans; a gentle way to hand a child the Ramayana as a story before a scripture.",
      },
      {
        name: "Baisakhi",
        aka: "Vaisakhi",
        when: "13–14 April",
        faith: "Sikh · Punjabi harvest",
        why: "The Punjabi spring harvest — and the day in 1699 that Guru Gobind Singh founded the Khalsa, giving it deep meaning for Sikhs.",
        how: "Gurdwara services, nagar kirtan processions, langar (the free community kitchen), and bhangra and gidda dancing.",
        diaspora: "A landmark of the year for the Sikh diaspora in Canada and the UK, where Vaisakhi parades draw tens of thousands.",
      },
    ],
  },
  {
    season: "Summer & Monsoon · June–August",
    blurb: "Chariots, sibling bonds, and the births of gods.",
    festivals: [
      {
        name: "Rath Yatra",
        aka: "The Chariot Festival",
        when: "June–July",
        faith: "Hindu",
        why: "The great chariot procession of Lord Jagannath, from the temple town of Puri in Odisha — the deity comes out to the people rather than the people to the deity.",
        how: "Vast wooden chariots are pulled through the streets by thousands of hands.",
        diaspora: "ISKCON has carried Rath Yatra worldwide — chariots now roll through London, New York and Durban.",
      },
      {
        name: "Guru Purnima",
        when: "July",
        faith: "Hindu · Buddhist · Jain",
        why: "A day to honour one's teachers and gurus — and the sage Vyasa, compiler of the Vedas.",
        how: "Students and disciples pay respects to their teachers; ashrams and music schools hold special observances.",
        diaspora: "A quiet favourite abroad: a day to thank a music teacher, a grandparent, anyone who passed something on.",
      },
      {
        name: "Raksha Bandhan",
        aka: "Rakhi",
        when: "August (Shravana full moon)",
        faith: "Hindu",
        why: "Celebrates the bond between brothers and sisters: a promise of lifelong protection and love.",
        how: "A sister ties a decorative thread (rakhi) on her brother's wrist; he gives a gift and a pledge to look after her.",
        diaspora: "Rakhis are posted across oceans weeks in advance — one of the most faithfully kept rituals of the scattered family.",
      },
      {
        name: "Krishna Janmashtami",
        aka: "Gokulashtami",
        when: "August–September",
        faith: "Hindu",
        why: "Marks the midnight birth of Krishna, the flute-playing, butter-stealing, chariot-guiding god.",
        how: "Fasting until midnight, temple celebrations, and the Dahi Handi — teams forming human pyramids to break a pot of curd hung high overhead.",
        diaspora: "Temple midnight aartis and children dressed as the infant Krishna are a fixture from New Jersey to Sydney.",
      },
      {
        name: "Onam",
        when: "August–September",
        faith: "Kerala · harvest",
        why: "Kerala's harvest festival, marking the annual homecoming of the just king Mahabali — kept across religions as a Kerala festival, not only a Hindu one.",
        how: "The Pookkalam (a growing carpet of flower petals), the grand Onam Sadya feast on a banana leaf, new clothes, and the Vallam Kali snake-boat races.",
        diaspora: "Huge among the Malayali diaspora, especially in the Gulf — community sadyas fill halls from Sharjah to Houston.",
        articleSlug: "onam-explained-diaspora-children",
      },
      {
        name: "Ganesh Chaturthi",
        aka: "Vinayaka Chaturthi",
        when: "August–September",
        faith: "Hindu",
        why: "Celebrates the birth of Ganesha, the elephant-headed remover of obstacles and patron of beginnings.",
        how: "Clay idols are installed in homes and pandals, worshipped for up to ten days, then carried in procession and immersed in water (visarjan).",
        diaspora: "Eco-friendly clay idols and backyard or community immersions have made this a growing diaspora festival, largest among Maharashtrians.",
      },
    ],
  },
  {
    season: "Autumn · September–November",
    blurb: "The goddess, the lamps, and the sun — India's festival high season.",
    festivals: [
      {
        name: "Navratri, Durga Puja & Dussehra",
        aka: "Navaratri · Durga Pujo · Vijayadashami",
        when: "September–October",
        faith: "Hindu",
        why: "Nine nights honouring the goddess Durga and her victory over the buffalo-demon Mahishasura, ending on the tenth day (Dussehra/Vijayadashami) with Rama's victory over Ravana — good over evil, twice told.",
        how: "Garba and Dandiya dancing in Gujarat, elaborate Durga Puja pandals in Bengal, and the burning of towering Ravana effigies in the north.",
        diaspora: "Garba nights and Durga Puja pandals are among the biggest diaspora gatherings of the year, from London to New Jersey.",
      },
      {
        name: "Diwali",
        aka: "Deepavali · the Festival of Lights",
        when: "October–November (Kartik new moon)",
        faith: "Hindu · Sikh · Jain",
        why: "The festival of lights, and the biggest of all — marking, by region, Rama's return to Ayodhya, the worship of Lakshmi for prosperity, or Krishna's defeat of Narakasura; for Sikhs, the release of Guru Hargobind. Everywhere, light over darkness.",
        how: "Rows of diyas and lights, rangoli at the doorstep, Lakshmi puja, fireworks, new clothes and an ocean of sweets — often five days, from Dhanteras to Bhai Dooj.",
        diaspora: "Now a mainstream festival abroad: officially marked at the White House, Downing Street and in Times Square, and a school holiday in a growing number of places.",
      },
      {
        name: "Chhath",
        aka: "Chhath Puja",
        when: "October–November (Kartik Shashthi)",
        faith: "Bihar · Mithila · eastern UP",
        why: "A thanksgiving to the sun god, Surya, and Chhathi Maiyya — kept above all for the wellbeing of one's children. The one major festival with no temple, no idol and no priest.",
        how: "A thirty-six-hour fast without food or water, and offerings (arghya) of fruit and thekua raised to the setting and then the rising sun, standing in water.",
        diaspora: "Because it needs only water and a sunrise, it travels anywhere — kept at lakes and parks from New Jersey to London.",
        articleSlug: "chhath-explained-diaspora-children",
      },
      {
        name: "Guru Nanak Jayanti",
        aka: "Gurpurab · Guru Nanak's Prakash Utsav",
        when: "November",
        faith: "Sikh",
        why: "Celebrates the birth of Guru Nanak, the founder of Sikhism and its first Guru.",
        how: "A 48-hour continuous reading of the Guru Granth Sahib (Akhand Path), nagar kirtan processions, and langar.",
        diaspora: "Gurdwaras worldwide mark it with kirtan and langar open to all — one of the Sikh diaspora's most public days.",
      },
    ],
  },
];

/**
 * India is not one faith, and neither is its festival year. These are kept
 * across the country and carried by their own diasporas.
 */
export const OTHER_FAITHS: { name: string; when: string; why: string }[] = [
  { name: "Eid al-Fitr", when: "End of Ramadan (date moves ~11 days earlier each year)", why: "Marks the end of the month of fasting for India's Muslims — one of the country's largest festivals — with prayers, new clothes, and sheer khurma." },
  { name: "Eid al-Adha", when: "About two months after Eid al-Fitr", why: "The 'festival of sacrifice', remembering Ibrahim's devotion; marked with prayers and the sharing of meat with family, neighbours and the poor." },
  { name: "Christmas", when: "25 December", why: "Widely kept by India's Christians — especially in Goa, Kerala and the Northeast — and increasingly a shared, secular celebration in the cities." },
  { name: "Buddha Purnima", when: "April–May (Vaisakha full moon)", why: "The birth, enlightenment and passing of the Buddha, all remembered on one full-moon day." },
  { name: "Mahavir Jayanti", when: "March–April", why: "The birth of Mahavira, the last Tirthankara of Jainism and the teacher of non-violence (ahimsa)." },
];
