/**
 * Top 10 pessoas mais ricas do mundo — Bloomberg Billionaires Index, snapshot de 4/dez/2026.
 * Fotos: Wikimedia Commons (licenças livres; crédito exibido em cada cena).
 */
export const FPS = 30;

export type Person = {
  rank: number;
  key: string;
  name: string;
  /** de onde é */
  origin: string;
  /** de onde veio a fortuna */
  source: string;
  /** patrimônio em bilhões de US$ */
  worth: number;
  photo: string;
  credit: string;
  /** legenda (com *destaques*) */
  caption: string;
  audio: string;
  /** fim da fala em segundos (sem o silêncio final) */
  speech: number;
};

export const PEOPLE: Person[] = [
  {
    rank: 10, key: "alice", name: "Alice Walton", origin: "ARKANSAS, USA", source: "WALMART", worth: 149,
    photo: "assets/rich/alice.jpg", credit: "Photo: Stephen Ironside · CC BY 4.0",
    caption: "Number ten: *Alice Walton*, from Arkansas. Daughter of Walmart's founder, and the *richest woman in the world*.",
    audio: "assets/rich/voice-10.wav", speech: 7.0,
  },
  {
    rank: 9, key: "rob", name: "Rob Walton", origin: "OKLAHOMA, USA", source: "WALMART · DENVER BRONCOS", worth: 150,
    photo: "assets/rich/rob.jpg", credit: "Photo: Walmart Corporate · CC BY 2.0",
    caption: "Number nine: her brother *Rob Walton*. He chaired Walmart for over twenty years, and now owns the *Denver Broncos*.",
    audio: "assets/rich/voice-09.wav", speech: 6.98,
  },
  {
    rank: 8, key: "jim", name: "Jim Walton", origin: "ARKANSAS, USA", source: "WALMART", worth: 153,
    photo: "assets/rich/jim.jpg", credit: "Photo: Walmart · CC BY 2.0",
    caption: "Number eight: *Jim Walton*, the youngest brother. Together, the family still owns *almost half of Walmart*.",
    audio: "assets/rich/voice-08.wav", speech: 6.98,
  },
  {
    rank: 7, key: "ballmer", name: "Steve Ballmer", origin: "DETROIT, USA", source: "MICROSOFT · LA CLIPPERS", worth: 160,
    photo: "assets/rich/ballmer.jpg", credit: "Photo: Eric Garcetti · CC BY 2.0",
    caption: "Number seven: *Steve Ballmer*, from Detroit. Microsoft's *30th employee*, later its CEO, and now owner of the *LA Clippers*.",
    audio: "assets/rich/voice-07.wav", speech: 7.0,
  },
  {
    rank: 6, key: "dell", name: "Michael Dell", origin: "HOUSTON, USA", source: "DELL TECHNOLOGIES", worth: 202,
    photo: "assets/rich/dell.jpg", credit: "Photo: Village Global · CC BY 2.0",
    caption: "Number six: *Michael Dell*, from Houston. He started Dell Computer in his *college dorm room* with just *$1,000*.",
    audio: "assets/rich/voice-06.wav", speech: 6.98,
  },
  {
    rank: 5, key: "zuckerberg", name: "Mark Zuckerberg", origin: "NEW YORK, USA", source: "META (FACEBOOK)", worth: 222,
    photo: "assets/rich/zuckerberg.jpg", credit: "Photo: Anthony Quintano · CC BY 2.0",
    caption: "Number five: *Mark Zuckerberg*, from New York. He launched Facebook from his *Harvard dorm at 19*. Today, it's Meta.",
    audio: "assets/rich/voice-05.wav", speech: 6.96,
  },
  {
    rank: 4, key: "brin", name: "Sergey Brin", origin: "MOSCOW → USA", source: "GOOGLE (ALPHABET)", worth: 231,
    photo: "assets/rich/brin.jpg", credit: "Photo: Steve Jurvetson · CC BY 2.0",
    caption: "Number four: *Sergey Brin*, born in *Moscow*, who moved to America at six. He co-founded *Google* at Stanford.",
    audio: "assets/rich/voice-04.wav", speech: 6.98,
  },
  {
    rank: 3, key: "page", name: "Larry Page", origin: "MICHIGAN, USA", source: "GOOGLE (ALPHABET)", worth: 247,
    photo: "assets/rich/page.jpg", credit: "Photo: Stansfield PL · CC BY-SA 3.0",
    caption: "Number three: his Google co-founder, *Larry Page*, from Michigan. Their little search engine became *Alphabet*.",
    audio: "assets/rich/voice-03.wav", speech: 6.98,
  },
  {
    rank: 2, key: "bezos", name: "Jeff Bezos", origin: "NEW MEXICO, USA", source: "AMAZON", worth: 365,
    photo: "assets/rich/bezos.jpg", credit: "Photo: Seattle City Council · CC BY 2.0",
    caption: "Number two: *Jeff Bezos*, from New Mexico. He started Amazon *in his garage*, selling *books* online.",
    audio: "assets/rich/voice-02.wav", speech: 6.94,
  },
  {
    rank: 1, key: "musk", name: "Elon Musk", origin: "SOUTH AFRICA → USA", source: "TESLA · SPACEX", worth: 856,
    photo: "assets/rich/musk.jpg", credit: "Photo: U.S. Air Force / Trevor Cokley · Public domain",
    caption: "And number one: *Elon Musk*, born in South Africa. Tesla and SpaceX made him worth *more than the next two combined*.",
    audio: "assets/rich/voice-01.wav", speech: 7.0,
  },
];

export const HOOK = {
  audio: "assets/rich/voice-00.wav",
  speech: 6.8,
  caption: "The world's ten richest people are worth over *$2.7 trillion*. And *three of them are siblings*.",
};

export const OUTRO = {
  audio: "assets/rich/voice-11.wav",
  speech: 5.98,
  caption: "Who will be *number one* in ten years? Comment below, and follow for more.",
};

export const AUDIO_DELAY = 4; // quadros antes da voz entrar
export const TAIL = 10; // respiro depois da fala
export const OUTRO_HOLD = 30;

export const framesFor = (speech: number, last = false) =>
  AUDIO_DELAY + Math.ceil(speech * FPS) + TAIL + (last ? OUTRO_HOLD : 0);

export const TOTAL_FRAMES_RICH =
  framesFor(HOOK.speech) + PEOPLE.reduce((a, p) => a + framesFor(p.speech), 0) + framesFor(OUTRO.speech, true);
