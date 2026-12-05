export const site = {
  name: "5bigbits",
  whatsapp: "https://wa.me/919741437140",
  email: "5bigbits@gmail.com", // TODO confirm
  github: "https://github.com/saisridhar77",
};

export const marquee = ["Web design", "Content writing", "Video editing", "Made in Goa", "Fast delivery"];

export const services = [
  { no: "01", title: "Web design", color: "#d4ff3a", href: "#w-web", cta: "See web work",
    text: "Custom sites for shops, cafes, stays and student events. Designed from scratch, not a template with your logo on it. Fast, mobile first, easy for you to update.",
    tags: ["Business sites", "Redesigns", "Event sites", "Web apps"] },
  { no: "02", title: "Content writing", color: "#ff5a36", href: "#w-write", cta: "See writing samples",
    text: "Website copy, Instagram captions, blogs, product descriptions and brand voice. Clear, warm, and written for the people who will actually read it.",
    tags: ["Web copy", "Social posts", "Blogs", "Brand voice"] },
  { no: "03", title: "Video editing", color: "#7cc4ff", href: "#w-video", cta: "See video work",
    text: "Reels, promos, event recaps and YouTube cuts. Tight pacing, clean sound, captions and colour that match your brand.",
    tags: ["Reels & shorts", "Promos", "Event recaps", "Captions"] },
];

// kind: live | concept | app | site | ph
export const groups = [
  { id: "w-web", title: "Web design: college sites", note: "Live, in daily use", items: [
    { n: "01", tag: "Live", live: true, title: "BGIIES", url: "https://www.bgiies.com/", label: "bgiies.com",
      desc: "The live site for BGIIES, in daily use by real people. Designed and built by us." },
    { n: "02", tag: "Live", live: true, title: "Waves 2026", url: "https://wavesbitsg.org/", label: "wavesbitsg.org",
      desc: "Website for Waves, the BITS Goa fest. Real event, real audience." },
    { n: "03", tag: "Live", live: true, title: "Spree", url: "https://www.bits-spree.in/", label: "www.bits-spree.in",
      desc: "The main Spree website, live for students and visitors." },
    { n: "04", tag: "Live", live: true, title: "Spree Registration", url: "https://register.bits-spree.in/", label: "register.bits-spree.in",
      desc: "The registration portal for Spree, where participants sign up." },
  ]},
  { title: "Concept designs for local Goa businesses", note: "Sample work, not live clients", items: [
    { n: "05", tag: "Concept", title: "Joet's, Bogmalo", url: "https://joets.vercel.app/", label: "joets.vercel.app",
      desc: "A heritage, old-Goa styled concept for a beach shack. Built to show what a custom look can do." },
    { n: "06", tag: "Concept", title: "Zraa Hattke", url: "https://zarahatke-eta.vercel.app/", label: "zarahatke-eta.vercel.app",
      desc: "A concept site with its own story and identity, written from public sources." },
    { n: "07", tag: "Concept", title: "Twin Bakes", url: "https://twinbakes.vercel.app/", label: "twinbakes.vercel.app",
      desc: "A warm, menu-led concept for a neighbourhood bakery cafe." },
      { n: "08", tag: "Concept", title: "Auslyn Guest House, Bogmalo", url: "https://auslyn-six.vercel.app/", label: "auslyn-six.vercel.app",
  desc: "A clean, minimal concept for a family-run guest house, built from real reviews and listings." },
  ]},
  { title: "Campus tools", note: "Made for students to use", items: [
    { n: "09", tag: "Web app", title: "Task Scroller", url: "https://task-scroller.vercel.app", label: "Open",
      desc: "A task app built around scrolling, made for campus students." },
    { n: "10", tag: "Web app", title: "Resume Builder", url: "https://resume-builder-55oc.vercel.app", label: "Open",
      desc: "Build and tweak a resume live in the browser, made for campus students." },
  ]},
  { id: "w-write", title: "Content writing", note: "Samples coming", items: [
    { n: "11", tag: "Placeholder", ph: true, title: "Website copy sample", label: "Soon", desc: "[Add a before and after of real copy here.]" },
    { n: "12", tag: "Placeholder", ph: true, title: "Instagram caption pack", label: "Soon", desc: "[Add 6 to 9 captions for a sample brand.]" },
  ]},
  { id: "w-video", title: "Video editing", note: "Samples coming", items: [
    { n: "13", tag: "Placeholder", ph: true, title: "Reel / promo cut", label: "Soon", desc: "[Embed a 30 to 45 second reel here.]" },
    { n: "14", tag: "Placeholder", ph: true, title: "Event recap", label: "Soon", desc: "[Embed a fest or event recap here.]" },
  ]},
];

export const steps = [
  ["01", "Talk", "Tell us what you sell and who you sell to. A short chat on WhatsApp is enough."],
  ["02", "Sketch", "We send a first look, a design, a draft or a rough cut, before you commit to the full thing."],
  ["03", "Build", "We make it with your photos, words and footage. You give feedback, we adjust."],
  ["04", "Launch", "It goes live, and you own it. We stay around for tweaks."],
];

export const facts = [
  ["3", "services under one roof"], ["4", "live college sites"],
  ["9", "projects shown here"], ["Goa", "based, working with anyone"],
];
