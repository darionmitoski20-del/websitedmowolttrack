# Jersey Spark Electric website demo

A one-page demo site for an electrical contractor. Plain HTML, CSS and a few lines of JavaScript, with no build step.

Open `index.html` in a browser to view it.

## Before going live

- Replace the placeholders: `[YOUR LICENSE NUMBER]`, `[YEAR]`, `[+ your towns]` and the phone number (973) 555-0142.
- Connect the callback form. Right now it only shows a thank-you message and sends nothing.
- Replace the stock photos under "Recent work" with real jobs.
- Remove the `noindex` tag in `index.html` so Google can find the site.

## Image credits

- "Recent work" photos: [Pexels](https://www.pexels.com/license/)
- Map: USGS The National Map

## Personalized demo links

Add the company to the link and the page changes to their name, town and phone, with a "Website demo for …" ribbon on top:

```
https://darionmitoski20-del.github.io/websitedmowolttrack/?n=Fastrak%20Electric&c=Lodi&p=2014813551
```

- `n` company name, `c` town, `p` phone (digits only).
- Nothing about the company is stored in this repo; everything comes from the link.
- Without parameters the page shows Jersey Spark Electric as before.
