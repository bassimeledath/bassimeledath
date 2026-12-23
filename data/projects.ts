export interface Project {
  title: string;
  description: string;
  image?: string;
  imageFit?: "cover" | "contain";
  imagePoster?: string;
  link?: string;
  github?: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "ChowBench",
    description:
      "An evolved version of Kitchen Rush that measures how often an AI agent gets every order out on time and how much each win costs.",
    image: "/images/projects/chowbench.gif",
    imagePoster: "/images/projects/chowbench-poster.png",
    imageFit: "contain",
    link: "/blog/when-cheaper-llms-cost-you-more",
    github: "https://github.com/bassimeledath/chowbench",
    tags: ["Python", "AI", "Benchmark"],
  },
  {
    title: "Open Eval Standard",
    description:
      "Test your running agent through a command or URL. OES checks its replies, tool calls, and final state, so you can catch regressions in CI.",
    image: "/images/projects/open-eval-standard.svg",
    imageFit: "contain",
    github: "https://github.com/bassimeledath/open-eval-standard",
    tags: ["AI", "YAML", "Developer Tools"],
  },
  {
    title: "Betterloop",
    description:
      "Letterloop was costing my friend group $60 a year so I recreated it — Betterloop turns your friends’ answers, photos, and life updates into a private newsletter for everyone to enjoy.",
    image: "/images/projects/betterloop-letter.gif",
    imagePoster: "/images/projects/betterloop-letter-poster.png",
    imageFit: "contain",
    link: "https://betterloop.vocabulous.app",
    github: "https://github.com/bassimeledath/betterloop",
    tags: ["React", "Cloudflare", "Newsletters"],
  },
  {
    title: "Karen",
    description:
      "App feedback as easy as complaining. Point at your React app, speak what should change, and hand your coding agent the context.",
    image: "/images/projects/karen.gif",
    imageFit: "contain",
    github: "https://github.com/bassimeledath/karen",
    tags: ["React", "Voice", "Developer Tools"],
  },
  {
    title: "PDFandMe",
    description:
      "Adobe scammed my wife and me by silently charging us for their PDF editing product. So I built a free version of it with Fable.",
    image: "/images/projects/pdfandme.gif",
    link: "https://pdfandme.com/",
    tags: ["AI", "Fable", "PDF"],
  },
  {
    title: "Kitchen Rush",
    description:
      "Kitchen Rush is now ChowBench. The original benchmark tested how quickly and accurately an LLM could call tools while the kitchen clock kept ticking.",
    image: "/images/projects/kitchen-rush.gif",
    github: "https://github.com/bassimeledath/chowbench",
    tags: ["Python", "AI", "Benchmark"],
  },
  {
    title: "Dispatch",
    description:
      "10x your Claude Code context window. Your session becomes a lightweight orchestrator while workers execute in their own full contexts.",
    image: "/images/projects/dispatch.png",
    github: "https://github.com/bassimeledath/dispatch",
    tags: ["Claude Code", "AI", "Developer Tools"],
  },
  {
    title: "quizhp.com",
    description:
      "Turn any document into interactive mini-games.",
    image: "/images/projects/quizhp.gif",
    link: "https://quizhp.com",
    tags: ["Next.js", "AI", "EdTech"],
  },
  {
    title: "Vocabulous",
    description:
      "Learn new vocabulary words each time you open a new tab.",
    image: "/images/projects/vocabulous.gif",
    link: "https://chromewebstore.google.com/detail/vocabulous/pedoeikndannanckecjibighblgcddad?hl=en",
    tags: ["Chrome Extension", "AI", "EdTech"],
  },
  {
    title: "AristoBites",
    description:
      "AI-generated bite-sized philosophy videos with talking head narration.",
    image: "/images/projects/aristobites.gif",
    link: "https://youtu.be/1DLaAVLr9Ks",
    github: "https://github.com/bassimeledath/aristo_bites",
    tags: ["Python", "AI", "Video Generation"],
  },
  {
    title: "Le Khan Académie",
    description:
      "Text prompt to Khan Academy-style animated education videos.",
    image: "/images/projects/le-khan-academie.gif",
    link: "https://youtube.com/watch?v=73aglFxOqew",
    tags: ["Python", "AI", "Animation"],
  },
  {
    title: "Naturrate",
    description:
      "Give any video David Attenborough-style narration.",
    image: "/images/projects/naturrate.png",
    github: "https://github.com/bassimeledath/naturrate",
    tags: ["Python", "AI", "Audio"],
  },
  {
    title: "MSDS New Tab",
    description:
      "USF MSDS new tab with quick links, AI papers, and SF events.",
    image: "/images/projects/msds-newtab.gif",
    tags: ["Chrome Extension", "React"],
  },
];
