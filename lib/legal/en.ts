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
        "A training diary with challenges. You log the workout you did — the photo or video, the exercises, the sets —, follow people who train with you, like, comment and create challenge groups — open or closed — to challenge your crew. Each day you train and log earns points.",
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
        "**You choose where each log shows up.** On your profile, it's visible to anyone with a Reps Club account — or only to friends (people you follow who follow you back) if your account is private. In a group, to the group's members. You can pick both. Your profile (name, @, bio and photo) is seen by everyone with an account. Only log what you're fine with those people seeing.",
        "People in a group with you see what you log in it, even if they leave or are removed later — what's already been logged stays in the group until you delete it.",
        "The content is still yours. You allow us to store and show the photos and videos on the network, and to resize the photos for display, and only for that. Once deleted, it leaves the network.",
        "Don't post: photos or videos of other people without their permission, nudity, sexual content, violence, hate, harassment, misleading advertising or anything illegal. We remove what breaks this, and may suspend accounts that keep doing it.",
      ],
    },
    {
      titulo: "Points",
      paragrafos: [
        "Points record your consistency. Today: **10 points for each day you train and post with a photo or video, plus 5 when the post lists the exercises**. One post counts per day. Delete the post and its points come off your balance.",
        "**Challenges:** a group's leaderboard adds up the points of the logs made in it, between the challenge's start and end, with the same rule — a day counts once. Whoever creates the group picks the dates, the name, the photo and whether it's open (anyone joins from search) or closed (people who find it ask to join, and the creator accepts or declines); changes the invite link, removes members and can delete the group. The group's name, photo and type show up in search for the whole network: pick a name and photo everyone can see. Challenges carry no prize from Reps Club; anything the members agree on is between them.",
        "**Points are not money.** They can't be bought, sold, transferred to someone else or exchanged for cash. Today the balance doesn't buy anything.",
        "When points can be redeemed for products or discounts, that will come with its own rules — what can be redeemed, for how many points and until when — and you'll be told beforehand.",
        "We may change the scoring rules, always with notice in the app. **Made-up workouts, photos or videos that aren't from the workout, duplicate accounts or any way of gaming the score** cancel the points earned that way, and may get the account suspended.",
      ],
    },
    {
      titulo: "Connected apps and watches",
      paragrafos: [
        "Connecting other workout apps and watches isn't available yet. When it is, connecting will be your choice, can be undone whenever you want, and your use of that app will follow its own terms.",
        "And nothing will be posted on its own: a workout brought in from another app will only show up on the network when you choose to post it.",
      ],
    },
    {
      titulo: "What is not allowed",
      paragrafos: [
        "Trying to access other people's data or logs from groups you're not part of, automating accounts, scraping the network, overloading the service or getting around the security and scoring safeguards.",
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
        "**Changed on December 14, 2026:** posts accept video, not just photos; the feed also shows logs from people you don't follow; and groups got a photo, search and an open or closed type, with requests to join.",
        "**Changed on December 13, 2026:** challenge groups, with a points leaderboard, and private accounts arrived. Each log shows up where you choose.",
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
        "**Posts:** the photo or video, title, caption, duration, exercises and sets (reps and weight) and the date.",
        "**Network:** who you follow and who follows you, your likes and your comments, and whether your account is private.",
        "**Groups:** the challenge groups you created or joined (name, photo, dates, whether it's open or closed and members), the requests to join you made and which groups each of your logs was made in.",
        "**Points:** the history of what you earned and what was reversed.",
      ],
    },
    {
      titulo: "Who sees each thing",
      paragrafos: [
        "**Your profile** (name, @, bio, photo, how many workouts, followers and following) is seen by anyone with a Reps Club account, even with a private account. People without an account see nothing.",
        "**The logs on your profile**, with likes and comments, are seen by anyone with an account — or, with a **private account** turned on, only by friends: people you follow who follow you back. They also show up in the feed of people who don't follow you — a private account keeps you out of it.",
        "**A log made in a group** is seen by that group's members, and only by them if you don't also tick your profile. **The group:** its name, photo, dates, how many members it has, who created it and whether it's open or closed show up in group search for anyone with an account. Who the members are and the leaderboard are seen only by members. When you ask to join a closed group, its creator sees your request.",
        "**Only you see** your email and your points balance and history. A group's leaderboard shows only the points of the logs made in it, within the challenge dates.",
        "Blocking people doesn't exist yet.",
        "We sell no data and show no ads.",
      ],
    },
    {
      titulo: "What we use it for",
      paragrafos: [
        "To make the network work: show what you post to the people who can see it, build your feed from the people you follow and your groups, count points and build the challenge leaderboards. The legal basis is the performance of the contract these terms describe.",
        "We don't use your data to train artificial intelligence or for advertising profiles.",
      ],
    },
    {
      titulo: "Who helps us store it",
      paragrafos: [
        "The database, the photos and the videos live on Supabase, on servers in São Paulo. The site runs on Vercel, and account emails (confirmation and password recovery) go out through Hostinger. They store and carry the data for us, and don't use it for anything of their own."
      ],
    },
    {
      titulo: "For how long",
      paragrafos: [
        "For as long as your account exists. A deleted post goes away right away, with its photo or video. The points history keeps the reversal of a deleted post (the number, not the post).",
        "Someone who leaves a group, or is removed by its creator, stops seeing the group; the logs they already made in it remain visible to the members until deleted. A deleted group disappears for everyone, and each log stays with whoever logged it.",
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
        "**Changed on December 14, 2026:** posts accept video; your profile logs also show up in the feed of people who don't follow you (a private account keeps you out of it); and groups show up in search — name, photo, dates, how many members, who created it and whether it's open or closed.",
        "**Changed on December 13, 2026:** challenge groups and private accounts arrived. Each log shows up where you choose — on your profile and/or in closed groups —, and a private account shows your profile logs only to friends.",
        "**Changed on November 29, 2026:** Reps Club became a social network for training. Profiles and posts are now visible to anyone with an account, and followers and points come in.",
      ],
    },
  ],
};
