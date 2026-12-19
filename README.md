# Clash Royale Emotes

Every Clash Royale emote in one place, at [x8.nu](https://x8.nu). Search and filter by character, season and how to get it.

## Files

| Path | What it is |
|---|---|
| `public/index.html` | The page |
| `public/style.css` | The design |
| `public/script.js` | Search, filters, sorting, links and the info box |
| `public/emotes.js` | All emotes, one per line |
| `wrangler.jsonc` | Cloudflare Worker settings |

No build step. Open `public/index.html` in a browser to run it locally.

When you change `style.css`, `script.js` or `emotes.js`, also change the number after `?v=` in `index.html`, so that browsers load the new file.

## Deploy

The Worker is connected to this repository, so every push to `main` updates the site. To deploy by hand, run `npx wrangler deploy`.

## Credits

Emote images, logo and fonts come from the [Supercell Fan Kit](https://fankit.supercell.com/d/BmehSDJrZNff/game-assets-1?asset-type16=Emotes) and belong to Supercell.

This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy.
