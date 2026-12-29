# Happy New Year Surprise for Manifa

A mobile-friendly romantic New Year celebration web app for Manifa, for 1 January 2027, published with GitHub Pages.

## Live app
https://ahnafmuttaki699-design.github.io/new-year-surprise-manifa/

## What is inside
- "Happy New Year, Manifa! 2027" typed letter by letter
- Live countdown to midnight, 1 January 2027 (Asia/Dhaka)
- Fireworks - tap the sky, or use the Launch fireworks button
- Confetti celebration button
- Her photo with an editable caption
- "My wish for you in 2027" - tap each star card to keep a wish
- "Make a wish" button with fireworks and confetti
- A New Year love letter with a Happy New Year finale button

## How to personalize (easy)
Everything personal is in **`config.js`** at the top of the repo:

- `girlfriendName` - her name in the typed message
- `targetDate` - countdown date/time (default `2027-01-01T00:00:00+06:00`, midnight Dhaka time)
- `yearLabel` - the year shown (default `2027`)
- `heroPhoto` / `heroCaption` - her main photo and its caption
- `headingPrefix` - the start of the typed heading
- `wishes` - the "My wish for you" cards, one text per card
- `loveLetter`, `loveLetterTitle`, `signature` - your letter text
- `fireworksButton`, `celebrateButton` - button labels

Upload replacement photos into the `assets/` folder (keep the same file name
like `hero.jpg`, or update the path in `config.js`). Commit the change and
GitHub Pages updates the live site automatically.

## Privacy note
This is a public GitHub Pages site. Anyone with the link can view the page
source and photos. Only publish photos you are happy to share.

## Files
- `index.html` - countdown, photo, wishes and letter sections
- `style.css` - soft pink/purple design and animations
- `app.js` - countdown, typing, petals, fireworks, confetti and wishes
- `config.js` - every personal setting in one place
- `assets/hero.jpg` - her photo (replaceable)
