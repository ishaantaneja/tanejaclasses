# YouTube section (home page)

The home page `#youtube` section shows only the best of the channel, not every upload:

- **Top video**: the most-viewed long video (big player), with up to 3 more under "More top videos".
- **Playlists**: the channel's public playlists (title, video count, thumbnail, "View playlist"), up to 6.
  With no playlists it shows one "All videos on YouTube" card instead.
- **Top Shorts**: the 2 most-viewed Shorts.
- **Subscribe on YouTube** button.

Never shown: live streams (YouTube's live flag, or live/stream in the title), music / Mark Heaven
uploads, `j_WYrccx_Oo`, anything published before 23 Nov 2026, and playlists of only those.

## Refresh

From the repo root:

    python3 setup/youtube/update_videos.py

One run reads the channel (feed + Videos/Shorts/Playlists tabs, no API key), then rewrites
`assets/videos.json`, `setup/youtube/catalog.json` (every eligible video and its latest views, so
older hits stay ranked after they leave the 15-item feed) and the block between the
`yt:auto` markers plus the `yt-ld` VideoObject JSON-LD in `index.html`. Files are touched only when
something changed. If YouTube can't be reached, nothing is written and it exits 0.
Commit those three files and push.

Settings (top of the script): `TOP_LONG`, `TOP_SHORTS`, `MAX_PLAYLISTS`, `SHOW_VIEWS_FROM`
(view counts appear on the site only from 100 views), `BLOCKLIST`, `CUTOFF`, `EXCLUDE`.

## Automatic daily refresh

`youtube-workflow.yml` here runs the script daily (07:00 IST) and commits any change. It is not active
yet: the bot's GitHub token cannot push workflow files. To turn it on, create
`.github/workflows/youtube.yml` on github.com (Add file > Create new file) and paste this file in.

## Playlists

Make playlists on YouTube (for example by class or chapter: "Class 10 Maths | NCERT One Shots").
Public ones appear here on the next refresh, newest-updated first as YouTube lists them.
