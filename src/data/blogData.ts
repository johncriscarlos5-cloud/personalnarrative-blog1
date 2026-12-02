export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Personal Narrative' | 'HUMSS Reflections' | 'Family & Roots' | 'Campus & Life';
  date: string;
  readTime: string;
  featured?: boolean;
  excerpt: string;
  paragraphs: string[];
  pullQuote?: string;
}

export const AUTHOR_PROFILE = {
  authorName: 'John Cris Carlos',
  blogTitle: 'Sunlit Margins',
  tagline: 'Notes, narratives, and everyday reflections by John Cris Carlos, a Grade 12 HUMSS student.',
  role: 'Grade 12 HUMSS Student · Age 18',
  schoolStrand: 'Humanities and Social Sciences (HUMSS)',
  shortIntro:
    'I am John Cris Carlos, an 18-year-old Grade 12 HUMSS student who loves turning quiet everyday moments, family stories, and unexpected trips into written memories.',
  aboutBio: [
    'Hi, I am John Cris Carlos. Being in the Humanities and Social Sciences (HUMSS) strand has taught me that every person carries a story worth listening to. Between research papers, literature discussions, and late-afternoon study sessions, writing has become the space where I slow down and make sense of growing up.',
    'At 18, I have realized that the days I expect the least often stay with me the longest—like a sudden family visit to La Union that turned into a sunset beach swim, loud laughter over home-cooked food, and a quiet coffee hunt by the shore.',
    'This blog is my digital notebook: a clean corner on the web in blue, yellow, and white where I keep my personal narratives, HUMSS reflections, and favorite memories.',
  ],
  interests: [
    {
      title: 'Creative Nonfiction',
      detail: 'Writing personal narratives grounded in real places, family warmth, and honest reflection.',
    },
    {
      title: 'Humanities & Society',
      detail: 'Exploring Philippine culture, community stories, and how everyday hospitality shapes who we are.',
    },
    {
      title: 'Coastal Coffee Hunts',
      detail: 'Slowing down at golden hour with a warm cup of coffee and a small notebook in hand.',
    },
    {
      title: 'Senior Year Milestones',
      detail: 'Documenting Grade 12 HUMSS essays, debates, and the transition toward college life.',
    },
  ],
  contact: {
    phone: '09617304383',
    facebookUrl: 'https://www.facebook.com/share/1DdVrouhed/?mibextid=wwXIfr',
    facebookLabel: 'Connect on Facebook',
    location: 'Philippines',
  },
};

export const ELYU_TIMELINE = [
  {
    time: 'Morning Arrival',
    title: 'Warm Smiles & Hugs',
    detail:
      'What I expected to be an ordinary visit to my mommylola and cousins opened with genuine hospitality at the doorstep.',
  },
  {
    time: 'Midday Table',
    title: 'Echoes of Laughter & Home-Cooked Food',
    detail:
      'My uncle’s funny jokes filled the whole house while everyone gathered around a table of delicious home-cooked dishes.',
  },
  {
    time: 'Afternoon Shore',
    title: 'Smiling Sun & Dancing Waves',
    detail:
      'Instead of resting indoors, we headed straight to the beach to swim and share an effortless family bond.',
  },
  {
    time: 'Golden Hour',
    title: 'Sunset Chillin’ & Coffee Hunt',
    detail:
      'As the sun dipped toward the horizon, we slowed down together for a relaxed seaside coffee hunt.',
  },
  {
    time: 'Night Reflection',
    title: 'Grateful Heart',
    detail:
      'Before falling asleep, I looked back on every hour and realized the trip I almost underestimated became the best day of my life.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'la-union-core-memory',
    slug: 'la-union-core-memory',
    title: 'The Day I Almost Underestimated: My Core Memory in La Union',
    subtitle: 'March 9, 2019 — How an ordinary family visit turned into the best day of my life.',
    category: 'Personal Narrative',
    date: 'March 9, 2019',
    readTime: '4 min read',
    featured: true,
    excerpt:
      'Throughout my 18 years of living, there are so many core memories that I will never forget, but one of those is in La Union—a trip I expected nothing from that gave me everything.',
    pullQuote: 'Elyu, you have a very special place in my heart.',
    paragraphs: [
      'Throughout my 18 years of living, there are so many core memories that I will never forget, but one of those is in La Union.',
      'March 9, 2019 is the day of our trip. At first, I wasn’t expecting much from that trip — no excitement, no expectation. I thought that trip would be boring because my mom told me that we would only visit my mommylola and cousins.',
      'But I was completely wrong. When we arrived at the destination, we were welcomed with warm smiles and hugs; they were so accommodating and very hospitable. After that, loud laughs echoed through the house because my uncle’s jokes were so funny. Then, we ate delicious, home-cooked food together.',
      'I thought that after eating, we would just rest, but no, I was wrong again. We went to the beach and swam — the smiling sun, dancing waves, and the bond — oh, it was so perfect. And then, as the sun was about to set, we were just chillin’ that time and went on a coffee hunt.',
      'When I was about to sleep, I was reflecting on what happened that day, and I was just so grateful that the boring trip I expected turned out to be the best day in my life.',
      'Elyu, you have a very special place in my heart.',
    ],
  },
  {
    id: 'why-humss-taught-me-to-listen',
    slug: 'why-humss-taught-me-to-listen',
    title: 'Why Choosing HUMSS Taught Me to Listen Closer',
    subtitle: 'Reflections from Grade 12 on empathy, dialogue, and paying attention to ordinary stories.',
    category: 'HUMSS Reflections',
    date: 'October 14, 2026',
    readTime: '3 min read',
    excerpt:
      'People sometimes ask what we actually learn in Humanities and Social Sciences. Beyond essays and recitations, it taught me how to notice the quiet details in people’s lives.',
    pullQuote: 'Listening carefully is the first chapter of every honest story.',
    paragraphs: [
      'When I first entered Senior High School under the HUMSS strand, I thought it would mostly be about memorizing dates, theories, and giving speeches in front of the class. Now in Grade 12, I realize those were only the surface.',
      'Our lessons in Creative Nonfiction, Philippine Politics, and Trends in the 21st Century constantly brought us back to one shared skill: understanding people. Whether we were interviewing elders in the neighborhood or discussing social issues with classmates, every activity asked us to pause and truly listen.',
      'That habit followed me outside the classroom too. I started noticing how my mommylola tells stories through the dishes she cooks, or how a simple drive with cousins holds lessons about warmth and belonging. Writing them down in this blog feels like keeping my HUMSS notebook open even after the school bell rings.',
    ],
  },
  {
    id: 'sunday-mornings-home-cooked-food',
    slug: 'sunday-mornings-home-cooked-food',
    title: 'Home-Cooked Food and the Sound of Family Laughter',
    subtitle: 'Why the loudest dining tables are often the places where we feel safest.',
    category: 'Family & Roots',
    date: 'September 22, 2026',
    readTime: '3 min read',
    excerpt:
      'Long before I learned how to outline an essay, I learned how stories travel across a dining table—between shared plates, teasing jokes, and second helpings.',
    pullQuote: 'Hospitality is rarely loud in speeches; it shows up in warm plates and open doors.',
    paragraphs: [
      'If you visit a Filipino relative’s house, you learn quickly that nobody leaves hungry—and nobody sits quietly for long. A greeting starts with a hug, moves straight to the kitchen, and soon turns into an afternoon of uncles trading punchlines.',
      'Looking back at our 2019 trip to La Union, half of what made that day unforgettable happened before we even saw the ocean. It was the warmth of being welcomed without hesitation, the comfort of home-cooked meals made for sharing, and laughter echoing from wall to wall.',
      'As Grade 12 gets busier with college applications and capstone requirements, those slow family meals remind me what keeps me grounded.',
    ],
  },
  {
    id: 'coffee-hunts-and-senior-year',
    slug: 'coffee-hunts-and-senior-year',
    title: 'Coffee Hunts, Golden Hour, and Writing Before Midnight',
    subtitle: 'Balancing Senior High deadlines with quiet moments of gratitude.',
    category: 'Campus & Life',
    date: 'November 8, 2026',
    readTime: '3 min read',
    excerpt:
      'Between reviewing notes for Social Science quizzes and drafting personal essays, taking an hour at sunset to breathe and reflect makes all the difference.',
    pullQuote: 'Gratitude turns an ordinary evening into something worth remembering.',
    paragraphs: [
      'Senior year moves fast. One week you are rehearsing a group presentation, and the next you are finalizing your portfolio and thinking about what comes after graduation.',
      'Whenever everything starts feeling rushed, I think back to sunset coffee hunts—walking slowly, watching the sky turn gold over blue water, and letting the day settle before night falls. Even on regular school weeks, taking fifteen minutes before sleep to reflect on what went right changes my whole outlook.',
      'That is why I built this personal blog: not to chase perfection, but to keep an honest record of who I am at 18.',
    ],
  },
];
