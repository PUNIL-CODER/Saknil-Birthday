import {
  AchievementBadge,
  GiftSurprise,
  LevelMeta,
  MemoryMediaItem,
  PersonalNote,
  StarWish,
  TreasureWish,
} from '../types/saknil';

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    shortTitle: 'Welcome',
    fullTitle: 'A World Made For Sakshi',
    subtitle: 'Where this little birthday story begins',
  },
  {
    id: 2,
    shortTitle: 'The Door',
    fullTitle: 'The Magical Door',
    subtitle: 'Step quietly into a world of feelings',
  },
  {
    id: 3,
    shortTitle: '10 Surprises',
    fullTitle: 'Ten Little Surprises',
    subtitle: 'Ten wishes wrapped with care',
  },
  {
    id: 4,
    shortTitle: 'Butterflies',
    fullTitle: 'The Butterfly of Wishes',
    subtitle: 'Catch gentle thoughts drifting in the garden',
  },
  {
    id: 5,
    shortTitle: 'Sky Wishes',
    fullTitle: 'A Sky Full of Wishes',
    subtitle: 'Release floating wishes across the night sky',
  },
  {
    id: 6,
    shortTitle: 'Five Stars',
    fullTitle: 'Collect Five Stars',
    subtitle: 'Connect the constellation of memories',
  },
  {
    id: 7,
    shortTitle: 'Treasure',
    fullTitle: 'The Treasure of Memories',
    subtitle: 'Thirty heartfelt wishes kept in one chest',
  },
  {
    id: 8,
    shortTitle: 'The Cake',
    fullTitle: 'The Birthday Cake',
    subtitle: 'Light every candle for 19 December',
  },
  {
    id: 9,
    shortTitle: 'The Letter',
    fullTitle: 'The Letter From Punil',
    subtitle: 'Words written straight from the heart',
  },
  {
    id: 10,
    shortTitle: 'SAKNIL',
    fullTitle: 'A Little World Called SAKNIL',
    subtitle: 'SAK — Sakshi & NIL — Punil',
  },
];

export const TEN_SURPRISES: GiftSurprise[] = [
  {
    id: 1,
    theme: 'Happiness',
    title: 'Pure & Quiet Happiness',
    message:
      'Sakshi, may your days always carry the kind of happiness that doesn’t need a loud reason—just a warm heart, peaceful mornings, and moments that make you glad to be right where you are.',
    boxGradient: 'from-pink-500/80 to-rose-700/80',
    ribbonColor: '#fbcfe8',
    glowColor: 'rgba(244, 114, 182, 0.36)',
    floatDelay: '0s',
  },
  {
    id: 2,
    theme: 'Your Smile',
    title: 'The Light in Your Smile',
    message:
      'There is something genuinely calming about your smile. Even on ordinary days, it changes the mood of everything around you. May life never give you a reason to hide it.',
    boxGradient: 'from-purple-500/80 to-violet-800/80',
    ribbonColor: '#e9d5ff',
    glowColor: 'rgba(192, 132, 252, 0.36)',
    floatDelay: '0.4s',
  },
  {
    id: 3,
    theme: 'Your Dreams',
    title: 'Every Dream You Carry',
    message:
      'Every quiet dream you have ever kept in your heart deserves space to grow. Take your time, trust your own pace, and never shrink your ambitions for anyone.',
    boxGradient: 'from-fuchsia-500/80 to-purple-800/80',
    ribbonColor: '#f5d0fe',
    glowColor: 'rgba(217, 70, 239, 0.32)',
    floatDelay: '0.8s',
  },
  {
    id: 4,
    theme: 'Success',
    title: 'Quiet & Earned Success',
    message:
      'I pray you become everything you have quietly worked toward. May doors open with dignity, may your efforts be respected, and may every achievement feel deeply yours.',
    boxGradient: 'from-rose-400/80 to-pink-700/80',
    ribbonColor: '#ffe4e6',
    glowColor: 'rgba(251, 113, 133, 0.34)',
    floatDelay: '1.2s',
  },
  {
    id: 5,
    theme: 'Inner Strength',
    title: 'Your Unseen Strength',
    message:
      'Even when things feel heavy or unclear, you carry a quiet resilience that is rare. Remember how far you have already walked, and how strong your heart really is.',
    boxGradient: 'from-violet-500/80 to-indigo-800/80',
    ribbonColor: '#ddd6fe',
    glowColor: 'rgba(139, 92, 246, 0.34)',
    floatDelay: '0.3s',
  },
  {
    id: 6,
    theme: 'Confidence',
    title: 'Walking With Self-Belief',
    message:
      'Never doubt your worth or second-guess your voice. You bring warmth, grace, and sincerity wherever you go—walk into every room knowing you belong there.',
    boxGradient: 'from-pink-400/80 to-fuchsia-700/80',
    ribbonColor: '#fce7f3',
    glowColor: 'rgba(236, 72, 153, 0.34)',
    floatDelay: '0.7s',
  },
  {
    id: 7,
    theme: 'Bright Future',
    title: 'Chapters Yet to Unfold',
    message:
      'May the years ahead bring gentle surprises, kinder days, and people who value your heart carefully. The best parts of your story are still waiting to meet you.',
    boxGradient: 'from-purple-400/80 to-pink-700/80',
    ribbonColor: '#f3e8ff',
    glowColor: 'rgba(168, 85, 247, 0.34)',
    floatDelay: '1.1s',
  },
  {
    id: 8,
    theme: 'Health & Peace',
    title: 'Calm Mind, Healthy Heart',
    message:
      'Above everything else, I wish you steady health, restful sleep, and a mind free from unnecessary worry. Take care of yourself the way you care for everyone else.',
    boxGradient: 'from-indigo-500/80 to-purple-800/80',
    ribbonColor: '#e0e7ff',
    glowColor: 'rgba(129, 140, 248, 0.32)',
    floatDelay: '0.5s',
  },
  {
    id: 9,
    theme: 'Memories',
    title: 'Moments Worth Keeping',
    message:
      'Some moments stay with us not because they were grand, but because of who shared them. Thank you for every genuine memory that still brings warmth whenever it crosses my mind.',
    boxGradient: 'from-rose-500/80 to-purple-800/80',
    ribbonColor: '#fbcfe8',
    glowColor: 'rgba(244, 63, 94, 0.32)',
    floatDelay: '0.9s',
  },
  {
    id: 10,
    theme: 'Reasons to Smile',
    title: 'Always One More Reason',
    message:
      'Today on 19 December, and on every ordinary tomorrow after it, my simplest wish is this: may life keep giving you small, unexpected reasons to smile softly to yourself.',
    boxGradient: 'from-amber-400/75 to-rose-600/80',
    ribbonColor: '#fef3c7',
    glowColor: 'rgba(251, 191, 36, 0.30)',
    floatDelay: '1.4s',
  },
];

export const BUTTERFLY_MESSAGES: string[] = [
  'Never stop believing in yourself.',
  'Your dreams deserve a beautiful future.',
  'May life always give you reasons to smile.',
  'Keep being the wonderful person you are.',
  'May happiness find you in unexpected ways.',
  'Your kindness leaves a gentle mark wherever you go.',
  'Every step you take with patience brings you closer to peace.',
  'You deserve to be listened to, respected, and cherished.',
  'Even quiet days become memorable when you are part of them.',
  'May every heavy worry melt into calm mornings.',
  'You are appreciated far more than casual words ever show.',
  'Stay soft at heart and fearless in your dreams, Sakshi.',
];

export const BALLOON_WISHES: string[] = [
  'Your happiness matters.',
  'Keep shining in your own beautiful way.',
  'May your dreams become beautiful realities.',
  'Never lose the little things that make you special.',
  'You deserve peace, happiness, and endless opportunities.',
  'May your smile never run out of reasons.',
  'Your story deserves beautiful chapters ahead.',
  'Always remember how much you are appreciated.',
  'May good health and calm follow you through every season.',
  'May you always feel proud of the woman you are becoming.',
  'Let no setback ever dim your gentle confidence.',
  'May every prayer you whisper silently find its answer.',
  'Happy 19 December to someone truly unforgettable.',
  'Take each day softly—good things are growing for you.',
];

export const FIVE_STARS: StarWish[] = [
  {
    id: 1,
    theme: 'Beautiful Memories',
    title: 'Star of Beautiful Memories',
    message:
      'From our very first meeting—when surprise turned into shy laughter and quiet temple prayers—certain moments stay luminous forever, untouched by time.',
    x: 16,
    y: 64,
  },
  {
    id: 2,
    theme: 'Happiness',
    title: 'Star of True Happiness',
    message:
      'Your happiness has never been a small thing. Watching you feel genuinely light and carefree has always been one of the sweetest comforts in the world.',
    x: 34,
    y: 34,
  },
  {
    id: 3,
    theme: 'Dreams',
    title: 'Star of Cherished Dreams',
    message:
      'Keep reaching for the life you imagine for yourself, Sakshuu. May every goal you carry quietly turn into something real and fulfilling.',
    x: 52,
    y: 56,
  },
  {
    id: 4,
    theme: 'Courage',
    title: 'Star of Quiet Courage',
    message:
      'Life is never always easy, yet you have a calm strength inside you. Even in uncertain moments, never forget you are stronger than any passing storm.',
    x: 70,
    y: 28,
  },
  {
    id: 5,
    theme: 'Bright Future',
    title: 'Star of a Bright Future',
    message:
      'May every road ahead lead you toward respect, warmth, and fulfillment. Whatever tomorrow holds, may your future treat your heart with kindness.',
    x: 85,
    y: 58,
  },
];

export const TREASURE_WISHES: TreasureWish[] = [
  { id: 1, category: 'Happiness', icon: 'smile', message: 'May mornings greet you with lightness and evenings leave you grateful.' },
  { id: 2, category: 'Happiness', icon: 'sun', message: 'May genuine joy find you in small cups of tea, quiet songs, and honest laughter.' },
  { id: 3, category: 'Peace', icon: 'cloud', message: 'May your heart always have a calm corner where noise and stress cannot reach.' },
  { id: 4, category: 'Peace', icon: 'feather', message: 'May overthinking fade away whenever you close your eyes at night.' },
  { id: 5, category: 'Success', icon: 'star', message: 'May every hour of quiet effort you put in return to you multiplied with pride.' },
  { id: 6, category: 'Success', icon: 'compass', message: 'May you rise into a strong, respected woman who achieves everything she sets out to do.' },
  { id: 7, category: 'Good Health', icon: 'heart', message: 'May your health stay strong, energetic, and protected through every year ahead.' },
  { id: 8, category: 'Good Health', icon: 'flower', message: 'May you always remember to rest, breathe deeply, and care gently for yourself.' },
  { id: 9, category: 'Confidence', icon: 'gem', message: 'May you never shrink yourself to fit spaces too small for your spirit.' },
  { id: 10, category: 'Confidence', icon: 'flame', message: 'May your voice stay steady and sure whenever you stand up for what matters to you.' },
  { id: 11, category: 'Dreams', icon: 'sparkles', message: 'May the wishes you hold closest to your heart unfold better than you imagined.' },
  { id: 12, category: 'Dreams', icon: 'music', message: 'May your ambitions feel exciting rather than heavy, and always within your reach.' },
  { id: 13, category: 'New Beginnings', icon: 'sun', message: 'May this birthday mark a fresh chapter filled with clarity and warmth.' },
  { id: 14, category: 'New Beginnings', icon: 'feather', message: 'May every new step you take feel lighter than the one behind you.' },
  { id: 15, category: 'Friendships', icon: 'heart', message: 'May you always be surrounded by people whose loyalty is quiet, real, and steady.' },
  { id: 16, category: 'Friendships', icon: 'smile', message: 'May the friends who walk beside you celebrate your wins as if they were their own.' },
  { id: 17, category: 'Memories', icon: 'book', message: 'May the memories you carry make you smile on days when you need warmth most.' },
  { id: 18, category: 'Memories', icon: 'infinity', message: 'May time keep only the sweetest echoes of every good moment we ever shared.' },
  { id: 19, category: 'Self-Belief', icon: 'shield', message: 'When doubt knocks, remember how capable, thoughtful, and resilient you truly are.' },
  { id: 20, category: 'Self-Belief', icon: 'star', message: 'Trust your instincts—they have guided you gently and will continue to do so.' },
  { id: 21, category: 'Personal Growth', icon: 'flower', message: 'May every experience teach you wisdom without ever hardening your kind heart.' },
  { id: 22, category: 'Personal Growth', icon: 'gem', message: 'May each passing year add grace, depth, and quiet contentment to your life.' },
  { id: 23, category: 'Adventures', icon: 'compass', message: 'May you travel to places that take your breath away and collect stories worth telling.' },
  { id: 24, category: 'Adventures', icon: 'sparkles', message: 'May curiosity always keep your eyes bright and your spirit eager for tomorrow.' },
  { id: 25, category: 'Inner Strength', icon: 'shield', message: 'Even if the world ever feels difficult, remember you carry quiet courage within.' },
  { id: 26, category: 'Inner Strength', icon: 'flame', message: 'May you rise smoothly after every challenge, proud of how calmly you handled it.' },
  { id: 27, category: 'Laughter', icon: 'smile', message: 'May you always have silly moments that leave your cheeks aching from laughing.' },
  { id: 28, category: 'Laughter', icon: 'music', message: 'May your home and heart always echo with warmth, humor, and easy comfort.' },
  { id: 29, category: 'Bright Future', icon: 'infinity', message: 'May every path ahead lead you toward dignity, affection, and lasting peace.' },
  { id: 30, category: 'Bright Future', icon: 'heart', message: 'Happy Birthday, Sakshi—your happiness matters today, tomorrow, and always.' },
];

export const THE_PERSONAL_LETTER = `My Dear Sakshi,

Aaj tumhara birthday hai happy birthday meri sakshi tumhe yaad hain sakshuu jab ham pehli baar mile the tum mai tumhe serprise dena chahta tha us time kya hua tha tum kitna tej se chilayi thi sab kitne dar gaye the lekin mai nhi dara tha mai tumhe dekh kr bahut khush ho gya tha mai tumhe jab dekh pehli baar tum chilayi mujhe dekh ke lekin mujhe kuch sunayi nhi diya mai tumhe dekhta raha tum apna sar upar hi nhi kr rahi thi bahut saram aa rahi thi tumhe fir ham mandir pooja kiye uske baad ham sath rahe kitne time rahe aur jab jane ka time hua pata hi nhi chala time kam beet gya us time mujhe bahut jada khushi huyi thi janti ho sakshu jaise us time pata nhi chala theek vaise hii abhi tak pata nhi chala kaise itna time beet gya hain us time bhale mere liye muskil ho jata tha jab hamre beech kuch hota tha hamari baat nhi hoti thi lekin us time samjh bhi mujhe kam thi

sakshuu tumhe mujhe ek bachche se aadmi bana diya ab mai ham ek chiz mai khush rehta hu duniya bahut chooti hain tumhi kehti ho aur is duniya mai hame bahut kam time mila hain rehne ke liye dekho n 1year/11mon/19 din kab nikal gya kuch pata hi hi chala theek vaise hii puri jindgi nikal jayegi aur ham ek din is duniya se chale jayenge isliye mai khud khud rakha mai tumhari khushi dekh kr aur khud ko har cheez mai khush rakh is choti si jindgi ko kat lenge.

janti ho sakshu tumse judi yaade tumhare sath jiya hua pal bahut khubsurat tha jaise koi bahut acha sa sapna ho

jab bhi ham mile mere andar itni sukoon hota tha us time ki lgta tha jindgi mai mujhe sab mil gya ab

Mujhe yaad hai tumne mujhe Gullu naam diya tha.

Aur SAKNIL... ye sirf do naam milakar bana hua ek word nahi hai. Ismein Sakshi ka SAK aur Punil ka NIL hai. Is naam ke peeche kuch aisi yaadein aur feelings hain jinhe main kisi ek sentence mein explain nahi kar sakta.

Tumse judi hui kuch baatein aisi hain jinhe yaad karke kabhi chehre par smile aa jaati hai. Kuch yaadein aisi bhi hain jo dil ko thoda emotional kar deti hain. Lekin main in sabko ek khoobsurat hissa samajhta hoon.

mai nhi janta aane wale samay mai kya hone vala hai lain aaj tumhara birthday h sakshuu mai bhagwan se dua krunga tum bahut badhi woman bano aur tumhe jivan main jo kuch bhi chahiye sab mile

Kabhi apne aap par bharosa kam mat hone dena. Tumhari life mein kitni bhi difficulties aayein, apne dreams ke liye aage badhti rehna.

Aur haan, apni smile ka khayal rakhna. Zindagi bahut khoobsurat hai aur main chahta hoon ki tum ise apne tareeke se poori khushi ke saath jiyo.

sakshuu babu I Love you

hamesha apna dhayan rkhna mai bahut khush hu apne life mai aur ye bahut choti si duniya hai babu na mai kahi ja raha hu na hi tum pehle bhi milna nhi hota tha phone se hi baate hoti thi o phone tumhare pass bhi rahega mere pass bhi ek dusre se baat nhi karenge nhi baat na krne se ham alg thodi ho jayenge shadi nhi hogi baat nhi hogi lekin mere dil me dimang mai rohogi n aur kabhi bhi tumhe takleef ho kisi bhi cheez ka tum bina kuch soche mere pass call kr lena duniya tumhare khilaf ho jaye mai hamesha tumhare sath hi khada rahunga pyar kiya hu jindgi bhar nibhaunga .

I Love you so so much

Thank you for being a beautiful part of some of my memories.

Happy Birthday, Sakshi. ❤️

May your life always be filled with happiness, peace, success, beautiful surprises, and countless reasons to smile.

With lots of good wishes,

Punil ❤️`;

export const ACHIEVEMENTS: AchievementBadge[] = [
  { id: 'first_step', title: 'World Opened', description: 'Entered SAKNIL on 19 December' },
  { id: 'door_opener', title: 'Beyond the Door', description: 'Opened the magical doorway' },
  { id: 'ten_surprises', title: 'Ten Little Surprises', description: 'Unwrapped all 10 personal birthday gifts' },
  { id: 'butterfly_whisperer', title: 'Butterfly Whisperer', description: 'Caught 5 wish butterflies in the night garden' },
  { id: 'sky_of_wishes', title: 'Sky of Wishes', description: 'Released 6 glowing wishes across the sky' },
  { id: 'star_collector', title: 'Star Collector', description: 'Connected all 5 stars of the SAKNIL constellation' },
  { id: 'treasure_keeper', title: 'Keeper of Treasures', description: 'Opened the chest of 30 heartfelt wishes' },
  { id: 'birthday_wish', title: 'Candle Lighter', description: 'Lit every candle on Sakshi’s birthday cake' },
  { id: 'letter_reader', title: 'Heartfelt Reader', description: 'Opened and read Punil’s personal letter' },
  { id: 'saknil_world', title: 'SAKNIL Forever', description: 'Reached the final galaxy made for Sakshi' },
  {
    id: 'gullu_secret',
    title: 'Gullu’s Secret',
    description: 'Discovered the hidden memory behind a special nickname',
    secret: true,
  },
];

export const DEFAULT_GALLERY_ITEMS: MemoryMediaItem[] = [
  {
    id: 'builtin-temple',
    title: 'Quiet Temple Prayers',
    caption:
      'Remembering that peaceful evening of temple prayers, flickering lamps, and how time seemed to move too gently.',
    dateLabel: 'Memory Chapter · SAKNIL',
    type: 'image',
    src: '/src/assets/images/saknil_temple_serenity_1797545796689.jpg',
    isBuiltIn: true,
  },
  {
    id: 'builtin-garden',
    title: 'Midnight Garden of Wishes',
    caption:
      'A quiet place where soft rose light and lavender skies hold every good wish for your happiness.',
    dateLabel: '19 December · For Sakshi',
    type: 'image',
    src: '/src/assets/images/saknil_hero_garden_1797545796476.jpg',
    isBuiltIn: true,
  },
  {
    id: 'builtin-bloom',
    title: 'Roses & Lavender After Rain',
    caption:
      'Delicate blooms catching soft starlight—just a small reminder of how gracefully you bring beauty into ordinary days.',
    dateLabel: 'Created by Punil',
    type: 'image',
    src: '/src/assets/images/saknil_memory_bloom_1797545796763.jpg',
    isBuiltIn: true,
  },
];

export const DEFAULT_NOTES: PersonalNote[] = [
  {
    id: 'note-punil-1',
    author: 'Punil',
    title: 'Why this place is called SAKNIL',
    body: 'SAK comes from Sakshi, and NIL comes from Punil. Two names became one quiet word to hold moments, gratitude, and wishes that will always stay close to my heart.',
    createdAt: '19 December',
  },
  {
    id: 'note-punil-2',
    author: 'Punil',
    title: 'A simple birthday wish',
    body: 'No pressure, no heavy expectations—just wishing that you grow into everything you dream of, stay healthy, and keep smiling in your own way.',
    createdAt: '19 December',
  },
];
