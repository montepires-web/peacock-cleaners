# Peacock Cleaners

One-page site for Peacock Cleaners, a trade name of Filter Run LLC. The page stays `noindex`. Do not change domains or DNS from this project.

## Brand

Edit [`src/config/brand.ts`](src/config/brand.ts) to change the public name, phone, email, quote from-address, and colors. The page reads those values from that file.

The logo is [`public/peacock-mark.png`](public/peacock-mark.png). `src/app/icon.png` and `src/app/apple-icon.png` are resized from that file. Replace the PNG and regenerate those icons together. Do not redraw the mark. The hero and the booking band show that mark, large, in a soft teal circle.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quote form

`POST /api/quote` validates the request and stores it in [`src/lib/store-quote.ts`](src/lib/store-quote.ts).

Where a submission goes:

1. A structured log line, `{"event":"peacock.quote","submission":{...}}`. On Vercel, open that deployment's runtime logs and search for `peacock.quote`. This is the record to use. It includes the request type, name, phone, email, town, package, add-ons, frequency, home size, preferred date, and notes. A free in-home estimate also includes the street address and the preferred days and times for the walkthrough. That address is not shown on the website. The email subject is `Booking request` or `Free estimate request`.
2. When the server can write to disk, the same JSON object is appended to `data/quote-submissions.jsonl`. That happens during `npm run dev` and `npm start`. The file is gitignored.
3. A best-effort copy is appended to `/tmp/peacock-quote-submissions.jsonl`. On Vercel that file lasts only as long as the function instance. Do not treat it as an inbox.
4. After that log write, the same lead is sent with Resend (`POST https://api.resend.com/emails`) when `RESEND_API_KEY` is set on the host. The message goes to `help@filterrun.com` from the `quoteFrom` address in the brand file, with reply-to set to the lead's email. The key is not in this repo. If the key is missing or Resend fails, the log line stays, the visitor still gets a success response, and the server logs `peacock.quote.email_failed`.

Spam submissions that fill the hidden company-website field receive a normal thank-you response and are not stored or emailed.
