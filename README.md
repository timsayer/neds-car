# Ned’s Car

[Play Ned’s Car](https://timsayer.github.io/neds-car/)

Turn a phone or tablet sideways. Tilt or use the steering buttons. On a computer use the arrow keys or WASD. C changes camera. P pauses solo play. Beginner drives automatically. Intermediate adds the brake. Advanced needs the accelerator.

## Hosting

GitHub Pages publishes the docs folder of main. The two solo circuits, practice, timed runs and computer races work independently of the online services. Solo times belong to the browser that set them. [Sound credits and licences](docs/credits.html).

## Friends

Use two to four devices. The host picks a track and difficulty, selects Race friends, chooses a made-up tag and creates a room. Copy the invitation to trusted friends. Guests can alternatively enter the six-character code. Check the tags, have the guests tap Ready, then start the race. A race lasts three laps. Results show other drivers crossing in real time. When everyone finishes, Copy results puts the finishing order and lap times on the clipboard. If the optional Google archive is connected it copies a read-only results link instead.

Anyone with a room code can join before the host starts. No free text or public matchmaking. Use distinct tags of one to three letters or digits. The host role passes to a connected guest when the host leaves the lobby. A short interruption triggers automatic reconnection. A reload in the same tab lets you rejoin with the saved seat key. After 15 seconds disconnected, a driver retires. Opening the menu during an online race leaves the clock running. Finish within one minute of the winner and eight minutes of the start.

Cloudflare runs each live race in a separate Durable Object. It accepts steering and pedals, computes the positions, bumps, lap times and finishing order, and sends updates to each device. The service has no persistent race state beyond the optional results archive. A server restart may end a room.

The separate Google Apps Script uses project properties to store results. Each record holds the race date, track, difficulty, tags and splits. Holders of a private results link can view it for up to 30 days. New saves prune expired records and retain at most 250 races. A tab holds its own seat key. A browser remembers the last racing tag, the last race results and any associated link. No Google or GitHub login is needed to drive.

## Development

Run the following commands from the repository root with Node 22 or later.

```sh
node tests/test.mjs
node tests/race.test.mjs
node tests/finish.test.mjs
node tests/network.mjs
node tests/scores.mjs
```

In separate terminals run `npx wrangler@4 dev --local --port 8877` and `python3 -m http.server 8080 --directory docs`. Open http://127.0.0.1:8080/ in two browsers. Motion controls require a secure context. With ws and Playwright available, run `node tests/rooms.cjs` and `LONG=1 node tests/friends.cjs`. Use CHROME to point to the local Chromium executable.

The Worker entry point is multiplayer/worker.js. Build from the repository root with `npx wrangler deploy`. Deploy the Apps Script in multiplayer/Code.gs as a separate web app, run prepare once as owner and set the same MATCH_KEY as an encrypted Worker runtime secret. Never commit the key. The Worker checks the results token hash and passes the service key only to the configured Google deployment. A failed save leaves the live finishing order available. The public game connects to neds-car-racing.tim-sayer.workers.dev. Its production Worker builds from the separate private repository timsayer/neds-car-racing. When publishing physics changes, update the server and client together.
