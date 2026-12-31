/*
  JCLDEV portfolio content.
  Everything shown on the site comes from this file, so this is the only file
  you need to edit to add games, videos and images.

  Leave a value as "" to show an empty placeholder slot for it.

  Videos: paste a YouTube or Streamable link, or a path to an .mp4 file you put
  in the assets folder (for example "assets/videos/combat-system.mp4").
  Images: a path in the assets folder (for example "assets/ui/shop-menu.png")
  or a full https:// link.

  YouTube videos open on YouTube in a new tab. Showcase clips can start partway in:
  set start ("2:40"). YouTube can't stop at a set time, so end is only a note of where
  the clip finishes. Set credit to the name of whoever recorded it. The credit links to the
  original video. When you swap in your own upload, change video and update or
  delete start, end and credit.
*/
window.SITE = {
  name: "JCLDEV",
  title: "Computer Engineer · UI/UX Designer · Game Designer",
  bio: "Programming for 10+ years, fullstack.",
  photo: "assets/photo.jpg", // e.g. "assets/photo.jpg"

  highlights: [
    { value: "10+", label: "Years programming" },
    { value: "Fullstack", label: "Engineering" }
  ],

  skills: [
    { name: "Programming", description: "" },
    { name: "UI/UX Design", description: "" },
    { name: "Game Design", description: "" }
  ],

  // Shown as chips under the skills.
  experience: ["Roblox Events", "Ad Integrations"],

  workedWith: [
    { name: "Tencell Studios", logo: "", link: "https://tencellstudios.com/" },
    { name: "Splitbrick Studio", logo: "", link: "https://www.splitbrickstudio.com/" }
  ],

  // One entry per game. Copy a block to add more; delete a block to remove one.
  games: [
    {
      link: "https://www.roblox.com/games/6403373529/Slap-Battles",          // Roblox game link
      role: "Producer, Lead Programmer, Game Design",
      stats: [
        { label: "Peak players", value: "150,000+" }
      ],
      video: ""
    },
    {
      link: "https://www.roblox.com/games/18799085098/Hide-or-OOF",
      role: "Lead Programmer",
      stats: [
        { label: "Peak players", value: "60,000+" }
      ],
      video: ""
    },
    {
      link: "https://www.roblox.com/games/13278651209/Pet-Store-Tycoon-2",
      role: "Lead Programmer",
      stats: [
        { label: "Peak players", value: "2,000+" }
      ],
      video: ""
    },
    {
      link: "https://www.roblox.com/games/12981384028/Sword-Swing-Simulator",
      role: "Lead Programmer",
      stats: [
        { label: "Peak players", value: "8,000+" }
      ],
      video: ""
    }
  ],

  // Showcase of your work, split into tabs. Each item can have a video, an image, or both.
  showcase: [
    {
      tab: "Slap Battles",
      items: [
        {
          title: "Pim Bossfight",
          caption: "Boss fight that unlocks the Marewarder and Static gloves.",
          video: "https://www.youtube.com/watch?v=apq6A3vMVvc", start: "12:25", end: "13:05",
          credit: "Qukeblox"
        },
        {
          title: "Jumping Dimensions",
          caption: "Evil Barzil boss fight.",
          video: "https://www.youtube.com/watch?v=PnVrrR1ezYk", start: "7:30", end: "8:05",
          credit: "Bilify"
        },
        {
          title: "Reawoken",
          caption: "Boss fight that unlocks the Slasher glove.",
          video: "https://www.youtube.com/watch?v=kBom4IywTW8", start: "2:40", end: "3:20",
          credit: "Qukeblox"
        },
        {
          title: "Shattered Reality",
          caption: "Mirror dimension boss fight that unlocks the Reflect glove.",
          video: "https://www.youtube.com/watch?v=wMR1xLyIv-Q", start: "4:00", end: "4:33",
          credit: "Qukeblox"
        },
        {
          title: "Penguin",
          caption: "Ice slide race, one of the minigames that unlock the Penguin glove.",
          video: "https://www.youtube.com/watch?v=8zpRwTOCqEE", start: "1:20", end: "2:08",
          credit: "Bilify"
        },
        {
          title: "Bullseye",
          caption: "Archery minigame that unlocks the Riftshot glove.",
          video: "https://www.youtube.com/watch?v=TvWTFJw32ag", start: "5:55", end: "6:28",
          credit: "Qukeblox"
        },
        {
          title: "Find The Gloves",
          caption: "Hidden glove hunt that unlocks the Collector glove.",
          video: "https://www.youtube.com/watch?v=fubJSGWwltQ", start: "2:42", end: "3:25",
          credit: "Bilify"
        },
        {
          title: "Color Splash",
          caption: "Team paint battle that unlocks the Paint glove.",
          video: "https://www.youtube.com/watch?v=SsCz5l9Ehec", start: "5:28", end: "6:08",
          credit: "PremiumSalad"
        },
        {
          title: "King of the Snowhill",
          caption: "Winter snowball fight mode.",
          video: "https://www.youtube.com/watch?v=TwrX8t3VZ1E", start: "0:32", end: "0:48",
          credit: "Awesome Gumball"
        }
      ]
    },
    {
      tab: "Roblox Events",
      items: [
        {
          title: "The Takeover",
          caption: "Slap Battles in Roblox's platform-wide event, September 2025.",
          video: "https://www.youtube.com/watch?v=Pu5ATXY1WFQ", start: "8:10", end: "8:53",
          credit: "Nitro G"
        }
      ]
    },
    {
      tab: "More games",
      items: [
        {
          title: "Hide or Die",
          caption: "Hide and seek with prop hunt, now called Hide or OOF!",
          video: "https://www.youtube.com/watch?v=8qQsrYxUk4M", start: "3:24", end: "3:58",
          credit: "Cutie The Bunny"
        },
        {
          title: "Sword Swing Simulator",
          caption: "Training, zones and sword upgrades.",
          video: "https://www.youtube.com/watch?v=qoSYh72pel0", start: "2:23", end: "2:49",
          credit: "Little Dewy"
        }
      ]
    }
  ],

  tools: [
    { group: "Roblox development", items: ["Roblox Studio", "Rojo", "Wally"] },
    { group: "Code", items: ["VS Code", "Cursor", "Claude", "Git + GitHub"] },
    { group: "Design", items: ["Figma", "Affinity"] },
    { group: "Planning", items: ["Confluence", "Jira", "Trello", "Notion", "Linear"] },
    { group: "Office", items: ["PowerPoint", "Excel", "Word"] },
    { group: "Communication", items: ["Discord"] }
  ],

  commissions: "Contact me for info.",

  contact: {
    discord: "jcl.",
    email: "joshuaclarke.lua@gmail.com",
    roblox: { name: "JCLDEV", url: "https://www.roblox.com/users/70480254/profile" },
    creatorHub: "https://create.roblox.com/talent/creators/70480254"
  }
};
