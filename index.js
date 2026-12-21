(() => {
  // Hide Clutter: a Revenge (Vendetta-format) plugin.
  // Hides system messages, blocked users' messages, typing indicators
  // and the "(edited)" tag, by filtering Discord's Flux events before
  // the stores see them. Each part can be switched on or off in settings.

  const { patcher, metro, plugin, storage, ui } = vendetta;
  const { FluxDispatcher, React } = metro.common;
  const { Forms } = ui.components;
  const { FormSection, FormSwitchRow, FormDivider, FormText } = Forms;

  const RelationshipStore = metro.findByStoreName("RelationshipStore");

  // Discord message types: https://discord.com/developers/docs/resources/message#message-object-message-types
  const TYPES = {
    joins: [7],                       // "X joined the server"
    boosts: [8, 9, 10, 11],           // "X boosted the server" / tier reached
    pins: [6],                        // "X pinned a message"
    other: [
      1, 2,                           // recipient added / removed
      3,                              // call
      4, 5,                           // channel name / icon change
      12,                             // channel follow added
      14, 15, 16, 17,                 // discovery notices
      18,                             // thread created
      24, 36, 37, 38, 39,             // AutoMod and raid alerts
      25, 26, 27, 28, 29, 30, 31, 32, // stage / role subscription / interaction premium
      44, 46,                         // purchase / poll result
    ],
  };

  const DEFAULTS = {
    joins: true,
    boosts: true,
    pins: false,
    other: false,
    blocked: true,
    typing: false,
    edited: false,
  };

  const s = plugin.storage;
  for (const [k, v] of Object.entries(DEFAULTS)) if (typeof s[k] !== "boolean") s[k] = v;

  function hiddenTypes() {
    const set = new Set();
    for (const key of Object.keys(TYPES)) if (s[key]) for (const t of TYPES[key]) set.add(t);
    return set;
  }

  function isBlocked(message) {
    const id = message?.author?.id;
    if (!id || !s.blocked || !RelationshipStore) return false;
    try { return RelationshipStore.isBlocked(id); } catch { return false; }
  }

  // True when the message should never reach the chat.
  function shouldHide(message, types) {
    if (!message) return false;
    return types.has(message.type) || isBlocked(message);
  }

  function stripEdited(message) {
    if (s.edited && message && message.edited_timestamp) message.edited_timestamp = null;
  }

  // Returns false to drop the event, true to let it through (possibly changed).
  function handle(action) {
    if (!action || typeof action.type !== "string") return true;
    const types = hiddenTypes();

    switch (action.type) {
      case "TYPING_START":
        return !s.typing;

      case "MESSAGE_CREATE":
        if (shouldHide(action.message, types)) return false;
        stripEdited(action.message);
        return true;

      case "MESSAGE_UPDATE":
        stripEdited(action.message);
        return true;

      case "LOAD_MESSAGES_SUCCESS":
      case "LOAD_MESSAGES_AROUND_SUCCESS":
      case "LOCAL_MESSAGES_LOADED":
        if (Array.isArray(action.messages)) {
          action.messages = action.messages.filter((m) => !shouldHide(m, types));
          action.messages.forEach(stripEdited);
        }
        return true;

      default:
        return true;
    }
  }

  let unpatch;

  function Settings() {
    vendetta.storage.useProxy(s);
    const row = (key, label, subLabel) =>
      React.createElement(FormSwitchRow, {
        key,
        label,
        subLabel,
        value: !!s[key],
        onValueChange: (v) => { s[key] = v; },
      });

    return React.createElement(
      vendetta.metro.common.ReactNative.ScrollView,
      { style: { flex: 1 } },
      React.createElement(
        FormSection,
        { title: "System messages" },
        row("joins", "Hide join messages", "\"X joined the server\""),
        row("boosts", "Hide boost messages", "\"X boosted the server\""),
        row("pins", "Hide pin notices", "\"X pinned a message\""),
        row("other", "Hide other system notices", "Threads, calls, renames, AutoMod alerts and more"),
      ),
      React.createElement(
        FormSection,
        { title: "Messages" },
        row("blocked", "Hide blocked users' messages", "Removes them and the \"blocked message\" placeholder"),
        row("edited", "Hide the (edited) tag", "Only for messages loaded after this is on"),
      ),
      React.createElement(
        FormSection,
        { title: "Status" },
        row("typing", "Hide typing indicators", "\"X is typing...\""),
      ),
      React.createElement(FormDivider, null),
      React.createElement(
        FormText,
        { style: { padding: 16 } },
        "Changes apply to messages loaded from now on. Reopen a channel, or restart Discord, to refresh what is already on screen.",
      ),
    );
  }

  return {
    onLoad() {
      unpatch = patcher.instead("dispatch", FluxDispatcher, (args, orig) => {
        let keep = true;
        try { keep = handle(args[0]); } catch (e) { vendetta.logger.error("Hide Clutter:", e); }
        if (!keep) return;
        return orig.apply(FluxDispatcher, args);
      });
    },
    onUnload() {
      unpatch?.();
    },
    settings: Settings,
  };
})()
