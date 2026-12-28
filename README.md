# free.uni

275 free lectures, courses, books and libraries from MIT, Stanford, Oxford, Harvard, Cambridge, ETH Zurich, Imperial and UC Berkeley. One page.

Plain HTML, no build step. Open `index.html`, or import the repo in Vercel and press Deploy.

You get the knowledge, not a diploma. This is an independent site and no university runs it.

## How the site opens

1. The visitor pastes a link to any X post.
2. The visitor follows the account in `FOLLOW` (in `data.js`).

The AI Camp tab has its own lock. Before it is open a visitor sees only the first screen: the companies, the pay and "Start step 1". Below it the courses are blurred under a lock (mixed letters, not the real names). "Start step 1" and the lock ask for a post link. Who already followed does not have to follow twice.

- Direct link to the tab: `https://YOUR-DOMAIN/ai-camp`
- To accept only one post there, put its link in `POST_AI` (in `data.js`).

Without X keys the site opens when the visitor comes back from X. That does not prove the follow.

## Turn on the real follow check (Vercel)

1. Make an app at https://console.x.com and buy credits.
2. In the app, turn on OAuth 2.0, type "Web App", permission "Read".
3. Callback URL: `https://YOUR-DOMAIN/api/callback`
4. In Vercel, open Settings, Environment Variables and add `X_CLIENT_ID` and `X_CLIENT_SECRET`. Never put them in this repo.
5. If the site has more than one domain, also add `SITE_URL`, for example `https://YOUR-DOMAIN`.
6. Redeploy. `/api/status` must show `"ready":true`.

To follow another account, change `FOLLOW` in `data.js` and add the same name as `FOLLOW` in Vercel.
If X does not answer, the visitor is let in.

## Files

- `index.html`: the page. `data.js`: all classes, books, prices and links. `shelf.js`: the 3D book shelf (built with three.js, MIT license).
- `ai.js`: the AI Camp tab with its courses, books, documentation, code and links. `p/ai-*.webp`, `logos.webp`: its pictures. `vercel.json`: the address `/ai-camp` (`/ai` goes there too).
- `banner.webp`, `p/`: the banner and the pictures of the universities. `things.webp`: the falling books and caps.

## Credits

Names and logos of the universities and companies belong to them. This site is independent.
