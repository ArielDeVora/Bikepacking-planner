/**
 * What changed in each release, newest first, shown once to everyone after an update.
 * When deploying something worth telling people about, add an entry at the top. The id is the
 * release date (add a letter for a second release on the same day: "2026-11-12b").
 */
export interface Release {
  id: string;
  title: string;
  items: string[];
}

export const RELEASES: Release[] = [
  {
    id: '2026-12-19',
    title: 'Clearing out imported places',
    items: [
      'Every place now shows up in its category in the Places list, even in a trip with hundreds of them or when the category that replaced Other was deleted. Click a category’s name to select all its places, then “Delete” in the card on the right.',
      'With a filter on (status, “Added by”, search), clicking a category selects only the places the list shows.',
      'A category’s card has “Select its places”: then delete or move them all at once.',
      'In the Places list, Shift+click selects every place between two, and Cmd/Ctrl+click adds or removes one, like in the trip tree.',
      'Deleting a route whose file came with waypoints now offers to delete those places too (the ones nobody put in a category or gave a status).',
    ],
  },
  {
    id: '2026-11-22',
    title: 'Comments from followers',
    items: [
      'Family and friends can comment: turn on “Followers can comment” on a follow link. They write at the bottom of a route’s, stage’s, segment’s or place’s card, under the name they typed once, and can @mention you.',
      'Their comments show in purple with a “follower” tag. You get a notice when one arrives, and they appear in “Since your last visit”. Any member can delete them; followers can’t change or delete anything.',
    ],
  },
  {
    id: '2026-11-21',
    title: 'Plan your bike setup',
    items: [
      'Bike setup (bike button): tick your racks, bags and bottle cages and drag them onto a gravel bike drawn to scale. Then drag your gear into each bag, or onto “On me” for what you wear.',
      'See what each bag weighs (each pannier on its own), left against right, how the luggage presses on each wheel, and your loaded bike and climbing totals. Drag the bag itself from your gear list to count its weight.',
      'It is saved in your browser only, for each trip.',
      'Place search: when nothing is found, press Enter to search OpenStreetMap too, which also finds names written in other alphabets (such as Бокты for Bokty).',
    ],
  },
  {
    id: '2026-11-20',
    title: 'Badges, search, undo notices, a dark map and suggestions from followers',
    items: [
      'Family and friends can suggest places: turn on “Followers can suggest places” on a follow link. They type their name once, and their places land in their own category (“From Mum”). They can only add, never change or delete. Every member can now make follow links, not just the owner.',
      'Badges next to names in Sharing: Scout, GOAT whisperer, Cartographer, Quartermaster and more. Hover one to see what it’s for.',
      'Search the side panel (Cmd+Shift+F): routes, stages, segments and places, by name. The button next to it makes the list compact.',
      'After each change, a notice says what was done, with an Undo button (can be turned off in Settings).',
      'In dark mode, the map is dark too.',
      'Gear checklist: each price has its own currency (CHF, EUR, USD…), with totals in the trip’s currency and editable exchange rates.',
    ],
  },
  {
    id: '2026-11-19',
    title: 'Follow links, @mentions and a shared gear list',
    items: [
      'Follow links: the trip’s owner can make a read-only link (Sharing → Create a follow link) for family and friends to follow the trip without an account. A link can be stopped at any time.',
      'Type @ in a comment to mention someone: they get a notice, or see it when they next open the trip.',
      'Since your last visit: a card sums up what the others changed, commented and voted on while you were away.',
      'Gear checklist (backpack button): shared and personal gear, to buy → bought → packed, who bought what, weights, prices and who owes whom.',
      'Hover a segment on the map to see its stage, distance, climb and planned dates; click it to find it in the side panel.',
    ],
  },
  {
    id: '2026-11-18',
    title: 'Offline, and on your phone’s home screen',
    items: [
      'The planner works without a connection: it opens, shows your trips and keeps your changes until you’re back online.',
      'Save the map along a stage before leaving (Map for offline use, in its card); every map tile you’ve seen is kept too.',
      'Add it to your iPhone’s home screen (Safari → Share → Add to Home Screen) to open it like an app; sign in there with the code from the email.',
    ],
  },
  {
    id: '2026-11-17',
    title: 'Plan each segment of the calendar',
    items: [
      'The planning calendar has one line per segment, in the route’s order, with the flags of the countries it crosses. Each can have its own start date, km/day or number of days: click it, or drag its bar to move it and its right end to change its days.',
      'The names column of the calendar can be resized by dragging its edge.',
    ],
  },
  {
    id: '2026-11-16',
    title: 'Cmd shortcuts, segment pace, follow another segment',
    items: [
      'Every keyboard shortcut now uses Cmd (Ctrl on Windows): Cmd+D draws, Cmd+P adds a place, Cmd+K searches, Cmd+/ shows them all. A stray key no longer does anything.',
      'Planning: pick a segment in the calendar to give it its own km/day, or a number of days whatever its length. The countries list shows when we’re in each one and for how long (over 30 days is flagged, for visas).',
      'Follow… (segment card): replace a stretch of a segment with the same stretch of another one, e.g. to make an imported track follow a road you drew.',
      'The shared history takes much less space.',
    ],
  },
  {
    id: '2026-11-15',
    title: 'Planning: when we’ll be where',
    items: [
      'A planning view (calendar button at the top of the side panel): a calendar from March 2027 to April 2028 with every segment, split by country, and bars showing when we’ll be there.',
      'The background shows how good the season is: your own season table near the places you rated, climate averages elsewhere.',
      'Set the start date, daily distance, rest days and climbing effort per route; planned dates become fixed dates; drag across the dates to add rest periods.',
    ],
  },
  {
    id: '2026-11-14',
    title: 'Drag places and categories into order',
    items: [
      'Drag places in the Places list like segments: a line shows where they’ll go, before or after another place, in the same category or another one. The order is kept for everyone.',
      'Drag a category’s row to change the order of the categories, in the list and in the category picker.',
    ],
  },
  {
    id: '2026-11-13b',
    title: 'Crowns, and replacing built-in categories',
    items: [
      'A place at least three people approve of (👍 I’m in or 🐐 GOATED) wears a little gold crown, on the map and in the Places list.',
      'Made your own categories that double the built-in ones? Replace the built-in ones with yours (tag button in Places). Their places move over, and they disappear from the list and the category picker.',
    ],
  },
  {
    id: '2026-11-13',
    title: 'Categories are folders',
    items: [
      'Places are grouped by category in the Places list: each category is a folder you can fold, hide from the map with the eye, or drag places into to change their category.',
      'Make your own categories (folder button in Places, or + in a place’s category picker): pick a name, a colour and an icon from the set. Their places show that icon on the map.',
      'Folders made earlier are now categories, with their places in them.',
    ],
  },
  {
    id: '2026-11-12b',
    title: 'Vote on places, and GOATED',
    items: [
      'Vote on any place in its card: 🐐 GOATED, 👍 I’m in or 👎 Not for me. Everyone sees who voted what, and the Places list shows the counts.',
      'A new status above must-see: GOATED. Those places are bigger on the map, with a gold glow.',
      'The Booked status is gone; places that were booked are now must-see.',
    ],
  },
  {
    id: '2026-11-12',
    title: 'Coordinates in any format',
    items: [
      'The search box reads coordinates the way they’re usually written: 41°41\'24"N 44°48\'00"E (as Google Maps copies them), N 41° 41.4\' E 44° 48\', 41.69N 44.8E, or plain 41.69, 44.80. It shows the position it read; press Enter to go there.',
    ],
  },
  {
    id: '2026-11-11b',
    title: 'Folders for places, and who added which',
    items: [
      'Folders in the Places list: create one with the folder button, drag places onto it (or pick a folder in the place card). Fold them open and closed, hide a folder’s places from the map with the eye, rename or colour a folder in its card.',
      'On shared trips, each place shows a dot in the colour of the person who added it, on the map and in the Places list. The place card says who added it too.',
      'Places can be filtered by who added them, next to the status filter.',
      'Tick “By country” in Places to group them by country.',
      'What’s new now shows every update you missed since your last visit, and earlier ones are a click away.',
    ],
  },
  {
    id: '2026-11-11',
    title: 'Settings, and a place type for nature',
    items: [
      'A Settings window (the sliders button at the top of the side panel, or ⌘,): size of places on the map, when to show their names, route line thickness, the routing profile for new bike segments, theme (light, dark or match the system) and the What’s new window.',
      'A new place category, Nature & landscape (green mountain), for peaks, waterfalls, viewpoints and parks. Search results and map places like these get it automatically.',
      'Camp spots are now brown, so they don’t look like nature spots.',
    ],
  },
  {
    id: '2026-11-10d',
    title: 'Usual weather by week',
    items: [
      'Two new map overlays: usual temperature and usual rain, for any week of the year. Press play to watch the seasons and monsoons move.',
      'Click the map (with one of them on) for a place’s whole year: rain, daytime highs and night lows.',
      'Stage cards show the usual weather for their planned date.',
      'Base maps and overlays now drop down from the layers button at the top of the side panel (or press O), grouped, instead of sitting at the bottom of the panel.',
    ],
  },
  {
    id: '2026-11-10c',
    title: 'History of changes',
    items: [
      'Press H (or the clock button) to see every change to the trip: what, who and when, on a timeline with one lane per person.',
      'Restore the whole trip to any earlier point, or undo just one change. A restore is one step: you can undo it too.',
      'Each card has a “History of this item” link.',
    ],
  },
  {
    id: '2026-11-10b',
    title: 'Routes: several versions of the trip',
    items: [
      'Keep several routes in one trip (another group’s plan, your own variant), each with its own stages. Add one with the route button at the top of the side panel, then drag stages onto it.',
      'Duplicate a route to try a variant without touching the original, and give each route its own colour.',
      'The target button on a route shows only that route on the map. Stats compares the routes side by side.',
    ],
  },
  {
    id: '2026-11-10',
    title: 'Clearer selection and smarter fusing',
    items: [
      'Fusing segments puts them end to end first: in the right order, and turned round where they run the other way. Same for M (merge with next) and dropping a segment onto another.',
      '“Put in order” (selection, group and stage cards) sorts segments along the route and turns round the backward ones, without fusing them.',
      'The selected segment, group or stage glows yellow on the map, and the other routes fade.',
      'Resize the details card on the right: drag its left edge (width) or bottom edge (height). Double-click an edge to reset it.',
      'Reorder stages, groups and segments by dragging them in the side panel (the up/down arrows are gone).',
      'This “What’s new” window, and a short guide (open it any time from the ? button).',
    ],
  },
  {
    id: '2026-11-09',
    title: 'Groups and line styles',
    items: [
      'Group segments within a stage: select them and press G. Drag segments in and out of groups.',
      'Your own colour, width and pattern for any segment, or for several at once.',
      'Hide stages, groups or segments from the map with the eye, collapse them in the list, and drag stages to reorder them.',
      'The side panel can be made wider by dragging its right edge.',
    ],
  },
];
