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

## Theme: Cyberpunk Neon

`themes/cyberpunk-neon.json` is a Revenge theme: a synthwave wallpaper (neon sun and grid) behind the chat, plus near-black purple colors with hot pink and cyan accents.

Note: on some Discord versions Revenge only applies a theme's wallpaper, not its colors. The wallpaper still works there.

Install: Discord → Settings → Revenge → Themes → **+**, and paste:

```
https://raw.githubusercontent.com/SD-V2/revenge-hide-clutter/main/themes/cyberpunk-neon.json
```

Then select it and restart Discord if some colors don't change.

### Animated version

`themes/cyberpunk-neon-animated.json` is the same theme with a moving GIF background. Install it the same way:

```
https://raw.githubusercontent.com/SD-V2/revenge-hide-clutter/main/themes/cyberpunk-neon-animated.json
```

If the background shows but doesn't move, your Discord build doesn't play animated wallpapers; use the still version.

### Valenced

Both themes also work in Valenced through the official **Legacy Themes** plugin: open it, paste a theme address, and tap **Import theme**.

### Neon Koi

`themes/neon-koi.json`: two neon koi, pink and cyan, circling over rippling water, animated, with the Cyberpunk Neon colors.

```
https://raw.githubusercontent.com/SD-V2/revenge-hide-clutter/main/themes/neon-koi.json
```

### Hologram Koi

`themes/hologram-koi.json`: two hologram koi swimming loops above a projector ring, animated, on black with acid yellow and cyan.

```
https://raw.githubusercontent.com/SD-V2/revenge-hide-clutter/main/themes/hologram-koi.json
```
