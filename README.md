# Happy New Year Surprise for Manifa — Locked Midnight Version

A mobile-friendly romantic New Year surprise for Manifa that stays **locked until midnight on 1 January 2027 (Asia/Dhaka, UTC+06:00)**, then unlocks by itself.

## Live app
https://ahnafmuttaki699-design.github.io/new-year-surprise-manifa/

Send her the plain link at **11:59pm on 31 December** and ask her to keep the page open. At 12:00 the locked countdown reaches zero and the surprise opens automatically — no code needed, no refresh needed. If she opens it after midnight, it is already unlocked.

## What she sees
- **Before midnight:** a lock screen with a live countdown (days / hours / mins / secs) to midnight, and a clear message that it unlocks at 12:00 AM on 1 January 2027 (Dhaka time).
- **At midnight:** fireworks and confetti burst, "Happy New Year, Manifa! 2027" types itself in, then a tap-through flow shows all **8 photos one by one** (tap the photo or the Next button; 1/8 … 8/8 with dots and captions).
- **Ending:** the love letter with your exact text, plus a Happy New Year finale button (more fireworks + confetti). Tapping the sky launches fireworks too.

## Owner preview (test before sending)
Add `?preview=1` to the link to see the unlocked surprise early, e.g.
https://ahnafmuttaki699-design.github.io/new-year-surprise-manifa/?preview=1
Never send her the preview link — send the plain link so midnight unlocks it for her.

## How to personalize (easy)
Everything personal is in **`config.js`** at the top of the repo:

- `girlfriendName` - her name
- `targetDate` - unlock time (default `2027-01-01T00:00:00+06:00`, midnight Dhaka time)
- `unlockLabel` - the unlock wording shown on the locked screen
- `yearLabel` - the year shown (default `2027`)
- `photos` - the tap-through photos and captions, in order (`assets/photo-1.jpg` … `assets/photo-8.jpg`)
- `letterTitle`, `letterIntro`, `letterText`, `signature` - the ending letter (shown exactly as written)

Upload replacement photos into the `assets/` folder keeping the same file names, commit, and GitHub Pages updates the live site automatically.

## Privacy note
This is a public GitHub Pages site. Anyone with the link can view the page source and photos. Only publish photos you are happy to share. Note the lock is a timed surprise, not real security — don't put secrets in it.

## Files
- `index.html` - locked screen, unlocked celebration/photos, and letter sections
- `style.css` - soft pink/purple design and animations
- `app.js` - countdown/auto-unlock, typing, petals, fireworks, confetti and photo tap-through
- `config.js` - every personal setting in one place
- `assets/photo-1.jpg` … `assets/photo-8.jpg` - her photos, one by one
