# Flip Clock

An online flip clock in a single HTML file. Nothing to install — just open it in a browser.

**Live site:** https://phu024.github.io/flip-clock/


## Features

- **Clock** – flipping hour and minute cards with the date, weekday, AM/PM and seconds
- **Study** – Pomodoro timer (work / short break / long break) with tasks, a daily goal and a 7-day chart
- **Timer** – presets from 15 seconds to 60 minutes, or set your own
- **Stopwatch** – accurate to 1/100 of a second, with laps
- **Countdown** – count down to any date and time, with holiday presets
- **Alarm** – multiple alarms, repeat days, snooze and 7 alarm sounds
- **World Clock** – times around the world with sunrise and sunset

### Easy to use

- **Tap the numbers** on Timer, Study, Countdown or Alarm to set a time in a pop-up
- **Pop-ups for adding things** – new countdowns and alarms open in a small window; tap an alarm to edit it
- **Short settings** – the essentials up front, everything else under "More settings"
- **Welcome tips** the first time you open it (you can show them again from Settings)

### Extras

- **Install as an app (PWA)** – add it to your home screen or install it on your computer, and it works offline
- **Keep screen on** – stops the screen from sleeping while the clock is open
- **Desktop notifications** – get notified when a timer, study session or alarm ends, even in another tab
- **Time left in the tab title** – e.g. `04:59 · Timer`
- **Multiple timers** – run several labelled timers at once on the Timer page
- **Share a countdown** – copy a link that opens the same countdown for anyone
- **Your own dates + public holidays by country** – save dates (one-off or yearly) and optionally show public holidays for a country you pick, loaded live from [Nager.Date](https://date.nager.at)
- **Hourly chime and spoken time** – a chime and/or a voice that says the time on the hour (press `S` to hear it any time)
- **Night dimming** – dims the screen between the hours you choose
- **Export CSV** – stopwatch laps and study stats
- **Focus sounds** – white, pink or brown noise, rain or ocean waves while you study
- **Keyboard shortcuts** – press `?` to see them all
- **Accent-colored favicon** – the tab icon follows your chosen color

Settings: theme (Dark / Light / Midnight / Sand), icon & accent color, flip style, layout, size, corner radius, and 12/24-hour time.

Keyboard shortcuts: `Space` start/pause, `R` reset, `L` lap, `1`–`6` switch pages, `W` world clock, `F` fullscreen, `T` theme, `S` speak the time, `,` settings, `?` help, `Esc` close.

## Project structure

```
flip-clock/
├── public/                     everything that goes on the website
│   ├── index.html              page markup
│   ├── manifest.webmanifest    install-as-app settings
│   ├── sw.js                   offline support (service worker)
│   ├── css/
│   │   └── style.css           all styles
│   ├── js/
│   │   ├── icons.js            icon shapes (Lucide)
│   │   ├── data.js             world-clock cities
│   │   └── app.js              app logic
│   └── assets/
│       ├── og.png              link-preview image
│       └── icons/              app icons
├── .github/workflows/pages.yml deploys public/ to GitHub Pages on every push
├── README.md
└── THIRD_PARTY_NOTICES.md      license for the Lucide icons
```

## Run locally

Download the `public` folder and double-click `index.html` to open it. (Installing as an app and offline mode only work when it is served over HTTPS, such as on GitHub Pages.) Your settings are saved in the browser's localStorage.

> Alarms and alert sounds only work while the page is open, and you need to click the page once before the browser allows sound to play.

## Credits

Icons from [Lucide](https://lucide.dev) (ISC License). See `THIRD_PARTY_NOTICES.md`.
