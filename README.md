# Finnish Foreign Office 1.2

A fictional diplomatic simulation dashboard adapted from the SISU national-headquarters interface.

## What's new in 1.2
- Adds an external international news monitor to World Watch.
- Provides regional desks for Finland, Nordic affairs, Europe/EU, NATO/security, Ukraine/Russia and global affairs.
- Headlines link to the originating publisher where available and show publisher/domain attribution.
- Includes manual refresh, regional filtering, cached headlines and explicit separation between real-world reporting and fictional campaign events.
- Retains and completes the interactive embassy and mission directory introduced in the 1.1 development pass: mission profiles, ministerial posture and priority, standing instructions, incoming reports, reporting history and follow-up task creation.
- All twelve diplomatic mission map markers open their corresponding mission profiles.

## News feed connection
The browser dashboard retrieves Google News RSS search feeds through the public RSS2JSON bridge configured in `news-config.js`. The app does not fabricate fallback headlines: if the external bridge or network is unavailable, World Watch displays a connection error.

For a production deployment, replace the public bridge with a ministry-controlled RSS-to-JSON proxy or serverless endpoint by changing `window.FFO_NEWS_CONFIG.rssProxy` in `news-config.js`. This avoids depending on a public third-party conversion service and gives you control over feed allowlists, caching, rate limits and source selection.

## Publish on GitHub Pages
1. Upload the contents of this package to the root of your GitHub Pages repository, replacing the prior application files.
2. Commit and push the changes.
3. Open the GitHub Pages URL and hard-refresh to clear cached assets.

The package uses canonical filenames (`index.html`, `app.js`, `styles.css`) so it can replace the prior release directly.

## Chat connection
`chat-config.js` retains the existing Cloudflare Worker endpoint. The companion diplomatic chat Worker must remain deployed and configured as described in the earlier release.

## Persistence and simulation boundaries
- Mission posture, priority, notes, reports, decisions, tasking, cables reviewed, scenarios, agreements, objective notes, news cache and chat history are stored in browser localStorage.
- Browser localStorage does not synchronize between devices or browsers.
- News is external reporting retrieved when World Watch is opened or refreshed. It is not an official Finnish government feed and should not be treated as a verified ministry assessment.
- Foreign counterpart channels and campaign records are fictional role-play. They do not contact actual governments or real officials.
- Map tiles are provided by OpenStreetMap through Leaflet. Internet access is required for map tiles and news feeds.
