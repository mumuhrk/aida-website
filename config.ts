// Single source of truth for external links / contact info.
// Update these values when URLs change — no need to touch page components.

export const SITE = {
  name: 'Aida あいだ',
  tagline: {
    th: 'สตรีม YouTube เข้า Discord ในคลิกเดียว',
    en: 'Stream YouTube to Discord in one click',
  },
  domain: 'aida-bot.xyz',
  apiBase: 'https://api.aida-bot.xyz',
  email: 'contact@aida-bot.xyz',
  github: 'https://github.com/mumuhrk/discord-youtube-bot',
  chromeStore:
    'https://chromewebstore.google.com/detail/aida-%E3%81%82%E3%81%84%E3%81%A0/hdbpledfgdbocjkdhbfinaepmkjochem',
  // TODO: replace `#` with actual Discord invite once community server is created
  discordInvite: '#',
  // TODO: replace `#` with bot OAuth invite URL once generated in Discord Developer Portal
  // Format: https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=3147776&scope=bot+applications.commands
  botInvite: 'https://discord.com/oauth2/authorize?client_id=1497585004874694857&permissions=2184268800&integration_type=0&scope=bot+applications.commands',
  kofi: 'https://ko-fi.com/aidabot',
  promptpayId: '0933285457',
} as const;

export const LOCALES = ['th', 'en'] as const;
export const DEFAULT_LOCALE = 'th';
export type Locale = (typeof LOCALES)[number];
