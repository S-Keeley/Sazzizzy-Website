export type Social = { url: string; icon?: string; label?: string }

const twitter = 'fa-brands fa-twitter'
const instagram = 'fa-brands fa-instagram'
const reddit = 'fa-brands fa-reddit'
const facebook = 'fa-brands fa-facebook'
const bluesky = 'fa-brands fa-bluesky'
const threads = 'fa-brands fa-threads'
const email = 'fa-solid fa-envelope'
const twitch = 'fa-brands fa-twitch'
const discord = 'fa-brands fa-discord'
const artstation = 'fa-brands fa-artstation'
const deviantart = 'fa-brands fa-deviantart'

export const socials: Record<string, Social[]> = {
  main: [
    { url: 'https://x.com/Sazzizzy', icon: twitter },
    { url: 'https://www.instagram.com/sazzizzy/', icon: instagram },
    { url: 'https://www.reddit.com/r/Sazzizzy/', icon: reddit },
    { url: 'https://www.facebook.com/Sazzizzy/', icon: facebook },
    { url: 'https://bsky.app/profile/sazzizzy.bsky.social', icon: bluesky },
    { url: 'https://www.threads.com/@sazzizzy', icon: threads },
    { url: 'mailto:sazzizzy@sazzizzy.com', icon: email },
    { url: 'https://www.twitch.tv/sazzizzy', icon: twitch },
    { url: 'https://discord.gg/BzQz44sJ8U', icon: discord },
    { url: 'https://www.artstation.com/sarahkeeley', icon: artstation },
    { url: 'https://www.deviantart.com/sazzizzy', icon: deviantart },
    { url: 'https://vgen.co/Sazzizzy', label: 'vgen' },
  ],
  marisearch: [
    { url: 'https://x.com/MarisearchGame/', icon: twitter },
    { url: 'https://www.instagram.com/MarisearchGame/', icon: instagram },
    { url: 'https://www.reddit.com/r/Marisearch/', icon: reddit },
    { url: 'https://www.facebook.com/Marisearch', icon: facebook },
    { url: 'mailto:marisearch@sazzizzy.com', icon: email },
  ],
  pipandlu: [
    { url: 'https://x.com/PipandLu', icon: twitter },
    { url: 'https://www.instagram.com/pipandlugame/', icon: instagram },
    { url: 'https://www.reddit.com/r/PipAndLu/', icon: reddit },
    { url: 'https://www.facebook.com/PipAndLu/', icon: facebook },
    { url: 'mailto:pipandlu@sazzizzy.com', icon: email },
    { url: 'https://discord.gg/BzQz44sJ8U', icon: discord },
  ],
  aslora: [
    { url: 'https://x.com/AsloraGame', icon: twitter },
    { url: 'https://www.instagram.com/AsloraGame/', icon: instagram },
    { url: 'https://www.reddit.com/r/Aslora/', icon: reddit },
    { url: 'https://www.facebook.com/AsloraGame/', icon: facebook },
    { url: 'mailto:aslora@sazzizzy.com', icon: email },
  ],
}