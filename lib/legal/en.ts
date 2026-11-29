import { OPERADOR, type Documento } from "./documentos";

/**
 * Termos e política em inglês — **tradução de referência** (decisão do Otávio,
 * 05/10). A página avisa no topo que a versão que vale é a em português.
 *
 * Segue `termos.ts` e `privacidade.ts` seção por seção, na mesma ordem e com
 * as mesmas âncoras: mudou lá, muda aqui.
 */
export const TERMOS_EN: Documento = {
  slug: "termos",
  titulo: "Terms of use",
  resumo: "The rules of the network: what you post, who sees it, how points work and who is responsible for what.",
  secoes: [
    {
      titulo: "What Reps Club is",
      paragrafos: [
        "A social network for training. You post the workout you did — the photo, the exercises, the sets —, follow people who train with you, like and comment. Each day you train and post earns points.",
        `The service is run by ${OPERADOR.nome}. To reach us: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Reps Club doesn't give training advice",
      paragrafos: [
        "**We are not a health service.** We give no medical, nutritional or training advice. What shows up here is a record of what each person says they did, not a recommendation — someone else's workout is not yours.",
        "Before starting or changing an exercise program, see a doctor and, if you can, a qualified trainer. If you feel pain, dizziness or anything unusual, stop.",
      ],
    },
    {
      titulo: "Your account",
      paragrafos: [
        "Anyone aged 18 or over creates their own account, with an email, a password and a @username.",
        "Your password is yours and is not to be shared. If you suspect someone accessed your account, change your password and let us know.",
        "Your @username is your address on the network. Don't use another person's or company's name or brand to pass as them.",
      ],
    },
    {
      titulo: "What you post",
      paragrafos: [
        "**What you post is visible to anyone with a Reps Club account**: the photo, title, caption, exercises and sets, plus your profile (name, @, bio and photo). Only post what you're fine with the network seeing.",
        "The content is still yours. You allow us to store, show and resize the photos to display them on the network, and only for that. Once deleted, it leaves the network.",
        "Don't post: photos of other people without their permission, nudity, sexual content, violence, hate, harassment, misleading advertising or anything illegal. We remove what breaks this, and may suspend accounts that keep doing it.",
      ],
    },
    {
      titulo: "Points",
      paragrafos: [
        "Points record your consistency. Today: **10 points for each day you train and post with a photo, plus 5 when the post lists the exercises**. One post counts per day. Delete the post and its points come off your balance.",
        "**Points are not money.** They can't be bought, sold, transferred to someone else or exchanged for cash. Today the balance doesn't buy anything.",
        "When points can be redeemed for products or discounts, that will come with its own rules — what can be redeemed, for how many points and until when — and you'll be told beforehand.",
        "We may change the scoring rules, always with notice in the app. **Made-up workouts, photos that aren't from the workout, duplicate accounts or any way of gaming the score** cancel the points earned that way, and may get the account suspended.",
      ],
    },
    {
      titulo: "Connected apps and watches",
      paragrafos: [
        "You can connect another workout app (today, Hevy) to bring in a ready-made workout. Connecting is your choice, can be undone whenever you want, and your use of that app follows its own terms.",
        "Nothing is posted on its own: an imported workout only shows up on the network when you choose to post it.",
      ],
    },
    {
      titulo: "What is not allowed",
      paragrafos: [
        "Trying to access other people's data, automating accounts, scraping the network, overloading the service or getting around the security and scoring safeguards.",
      ],
    },
    {
      titulo: "Availability and liability",
      paragrafos: [
        "Reps Club is under construction. It may go down, change or lose features. We do our best not to lose what you posted, but we don't promise the service will be uninterrupted.",
        "We are not responsible for what other people post, nor for injuries resulting from training — including a workout copied from another post.",
      ],
    },
    {
      titulo: "Closing your account",
      paragrafos: [
        `You can delete any post at any time. To close your account and delete everything that's yours, write to ${OPERADOR.contato}: we reply within 15 days. The points of a closed account cease to exist.`,
      ],
    },
    {
      titulo: "Changes to these terms",
      paragrafos: [
        "If we change something relevant, we let you know in the app and ask for your acceptance again. The version date is at the bottom of this page.",
        "**Changed on November 29, 2026:** Reps Club stopped being a trainer-and-client tool and became a social network for training, with public profiles, followers and points.",
      ],
    },
    {
      titulo: "Law and jurisdiction",
      paragrafos: [
        "These terms follow Brazilian law. The courts of the user's place of residence have jurisdiction, as the Brazilian Consumer Protection Code requires.",
      ],
    },
  ],
};

export const PRIVACIDADE_EN: Documento = {
  slug: "privacidade",
  titulo: "Privacy policy",
  resumo: "What Reps Club keeps about you, who sees each thing and how to delete it.",
  secoes: [
    {
      titulo: "Who takes care of your data",
      paragrafos: [
        `${OPERADOR.nome} decides what is done with the network's data (the controller, under Brazil's LGPD). For any request about your data: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "What we keep",
      paragrafos: [
        "**Account:** email and password (the password is stored encrypted; no one reads it).",
        "**Profile:** name, @username, bio and profile photo — the last three if you fill them in.",
        "**Posts:** the photo, title, caption, duration, exercises and sets (reps and weight) and the date.",
        "**Network:** who you follow and who follows you, your likes and your comments.",
        "**Points:** the history of what you earned and what was reversed.",
        "**Connected apps:** if you connect Hevy, its access key, stored encrypted. Workouts from there only go through Reps Club when you open the list or choose to post one.",
      ],
    },
    {
      titulo: "Who sees each thing",
      paragrafos: [
        "**Anyone with a Reps Club account sees** your profile (name, @, bio, photo, how many workouts, followers and following), your posts in full, likes and comments. People without an account see none of it.",
        "**Only you see** your email, your points balance and history, and your Hevy connection.",
        "Private accounts and blocking don't exist yet. Until they do, only post what you're fine with the network seeing.",
        "We sell no data and show no ads.",
      ],
    },
    {
      titulo: "What we use it for",
      paragrafos: [
        "To make the network work: show what you post, build your feed from the people you follow, count points and bring in workouts from the app you connected. The legal basis is the performance of the contract these terms describe.",
        "We don't use your data to train artificial intelligence or for advertising profiles.",
      ],
    },
    {
      titulo: "Who helps us store it",
      paragrafos: [
        "The database and the photos live on Supabase, on servers in São Paulo. The site runs on Vercel, and account emails (confirmation and password recovery) go out through Hostinger. They store and carry the data for us, and don't use it for anything of their own.",
        "When you connect Hevy, Reps Club talks to Hevy on your behalf, with the key you gave.",
      ],
    },
    {
      titulo: "For how long",
      paragrafos: [
        "For as long as your account exists. A deleted post goes away right away, with its photo. The points history keeps the reversal of a deleted post (the number, not the post).",
        "When the account is closed, we delete everything that's yours within 15 days, except what the law requires us to keep.",
      ],
    },
    {
      titulo: "Your rights",
      paragrafos: [
        "You can see and correct your profile at any time, in Profile → Edit profile, and delete any of your posts or comments.",
        `To ask for a copy of your data, to close your account or for any other LGPD right, write to ${OPERADOR.contato}. We reply within 15 days.`,
      ],
    },
    {
      titulo: "Cookies",
      ancora: "cookies",
      paragrafos: [
        "Today we only use **essential** cookies: your session (so you stay signed in), the language you chose and your answer to the cookie notice. None of them identifies you to third parties.",
        "If we ever use a usage-measurement tool, it will only load if you accepted it in the notice. To change your answer, use the “Cookies” link in the home page footer.",
      ],
    },
    {
      titulo: "If you joined the list on the website",
      ancora: "contato-pelo-site",
      paragrafos: [
        "Until 11/29/2026 the home page had a “Join the list” field for people who didn't use Reps Club yet. It kept your email and which version of the page you came from — nothing else —, and is only for us to write to you.",
        `To see or delete it, write to ${OPERADOR.contato}. We delete it within 15 days.`,
      ],
    },
    {
      titulo: "If you used Reps Club before 11/29/2026",
      paragrafos: [
        "Until November 29, 2026 Reps Club was a trainer-and-client tool. That product's data (programs, sessions, assessments, schedule, notes) no longer shows up on any screen. It is exported, archived for anyone who asks for a copy, and then deleted from the database.",
        `If you'd like the copy, or for us to delete it sooner, write to ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Minors",
      paragrafos: ["Reps Club is for people aged 18 or over."],
    },
    {
      titulo: "Changes to this policy",
      paragrafos: [
        "If we change what we keep, what for, who we share it with or for how long, we let you know in the app and ask for your acceptance again. The version date is at the bottom of this page.",
        "**Changed on November 29, 2026:** Reps Club became a social network for training. Profiles and posts are now visible to anyone with an account, and followers, points and the Hevy connection come in.",
      ],
    },
  ],
};
