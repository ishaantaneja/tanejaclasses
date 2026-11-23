# YouTube video list

assets/videos.json drives the "More videos" row on the home page (the two featured videos are static HTML).

- Manual refresh: `python3 setup/youtube/update_videos.py` from the repo root, then commit assets/videos.json.
- Automatic refresh: copy `setup/youtube/youtube-workflow.yml` to `.github/workflows/youtube.yml` (add it on github.com, since the bot's token cannot push workflow files). It runs every 6 hours and commits only when the list changes.
