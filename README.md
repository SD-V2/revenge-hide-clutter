# Hide Clutter (Revenge plugin)

Hides clutter in Discord chats on Revenge. Each item can be turned on or off in the plugin's settings:

| Setting | Default |
|---|---|
| Join messages | on |
| Boost messages | on |
| Pin notices | off |
| Other system notices (threads, calls, renames, AutoMod…) | off |
| Blocked users' messages | on |
| "(edited)" tag | off |
| Typing indicators | off |

It works by dropping or changing Discord's internal events before they reach the chat, so changes apply to messages loaded after you flip a switch. Reopen the channel to refresh.

## Install

1. Host this folder somewhere public, for example GitHub Pages.
2. In Discord: Settings → Revenge → Plugins → **+**, and paste the folder's URL (ending in `/`).

After editing `index.js`, run `node build.js` so the hash in `manifest.json` changes and Revenge downloads the update.
