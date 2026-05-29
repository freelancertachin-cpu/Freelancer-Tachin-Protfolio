export interface Review {
  id: number;
  stars: number;
  text: string;
  author: string;
  country: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  link: string;
  isFeatured?: boolean;
}

export interface Service {
  id: string;
  name: string;
  priceUSD: number;
  priceBDT: number;
  features: string[];
  icon: string;
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    stars: 5.0,
    text: "Freelancer Tachin completely redesigned our business website from scratch. The UI looks modern, professional, and very responsive on every device. He also optimized speed and SEO which improved our online visibility a lot. Working with him was honestly one of the best experiences we’ve had with a creative developer.",
    author: "Ethan Walker",
    country: "USA 🇺🇸"
  },
  {
    id: 2,
    stars: 4.7,
    text: "Really impressive branding and digital marketing skills. The ad campaigns looked clean and professional, and engagement improved noticeably after launch. Mobile responsiveness and smooth transitions were excellent. He also helped with Facebook Pixel and conversion tracking.",
    author: "Lucas Martin",
    country: "France 🇫🇷"
  },
  {
    id: 3,
    stars: 5.0,
    text: "I hired Tachin for video editing and short-form content creation. The reels looked cinematic, trendy, and highly engaging for social media audiences. Cinematic elements, music, pacing, subtitles, and sound syncing were all handled flawlessly. Engagement on our content increased noticeably.",
    author: "Amelia Scott",
    country: "Australia 🇦🇺"
  },
  {
    id: 4,
    stars: 4.5,
    text: "Very creative web designer with a modern aesthetic sense. The portfolio design felt unique and visually polished. Clean layout, dark aesthetic, smooth animations, and hover effects make it feel futuristic. SEO basics and speed optimization were also included.",
    author: "Noah Bennett",
    country: "Canada 🇨🇦"
  },
  {
    id: 5,
    stars: 5.0,
    text: "Tachin handled our SEO setup and complete branding professionally. Logo direction, color palette, and overall identity felt premium, memorable, and matched our business vision perfectly. Website ranking and loading performance improved significantly.",
    author: "Sophia Carter",
    country: "UK 🇬🇧"
  },
  {
    id: 6,
    stars: 4.6,
    text: "We needed a modern business website with strong branding and smooth user experience. Tachin delivered a very polished frontend with attractive animations and responsive design. Banners and promotional visuals were designed beautifully.",
    author: "Daniel Brooks",
    country: "Germany 🇩🇪"
  },
  {
    id: 7,
    stars: 5.0,
    text: "Tachin is genuinely talented in digital branding and creative web design. The project included copywriting, landing page design, and social media content. Copywriting sounded natural, persuasive, and targeted perfectly.",
    author: "Olivia White",
    country: "Italy 🇮🇹"
  },
  {
    id: 8,
    stars: 4.4,
    text: "Excellent frontend development skills. The animations and transitions were smooth without affecting performance. The interface became much smoother and visually appealing afterward. Excellent project delivery overall.",
    author: "Henry Cooper",
    country: "USA 🇺🇸"
  },
  {
    id: 9,
    stars: 5.0,
    text: "One thing I really appreciated about Freelancer Tachin was the creativity. Most freelancers follow generic design patterns, but his work felt original and modern. The website UI looked premium, interactive, and beautifully balanced.",
    author: "Chloe Martin",
    country: "France 🇫🇷"
  },
  {
    id: 10,
    stars: 4.7,
    text: "Tachin helped redesign our old portfolio website completely. The final result looked clean, fast, and visually impressive. The dark UI and animation style gave it a modern identity. Mobile responsiveness was handled very well.",
    author: "Ethan Brooks",
    country: "USA 🇺🇸"
  },
  {
    id: 11,
    stars: 5.0,
    text: "We worked with Tachin for social media branding, copywriting, and ad creative design. The visuals immediately looked more premium and engaging than our previous content. Captions and marketing text were written naturally.",
    author: "Isabella Moore",
    country: "Canada 🇨🇦"
  },
  {
    id: 12,
    stars: 4.5,
    text: "The website design quality was very strong overall. Smooth scrolling, modern transitions, and responsive layout all worked perfectly. Tachin also improved the loading speed significantly. The design style looked cinematic and high-end.",
    author: "Jack Wilson",
    country: "Australia 🇦🇺"
  },
  {
    id: 13,
    stars: 5.0,
    text: "Freelancer Tachin helped us with complete digital branding and optimization. From logo visuals to landing page UI, everything looked polished and professional. The website performance became much better after optimization.",
    author: "Benjamin Lee",
    country: "Singapore 🇸🇬"
  },
  {
    id: 14,
    stars: 4.6,
    text: "Very creative freelancer with strong visual design understanding. The portfolio and branding visuals looked premium and modern. I liked the smooth animations and clean page structure. Digital marketing suggestions were helpful.",
    author: "Leo Turner",
    country: "Ireland 🇮🇪"
  },
  {
    id: 15,
    stars: 5.0,
    text: "We hired Tachin mainly for branding and social media marketing visuals. The final designs looked extremely polished and attractive. Every post and banner matched our business identity. The copywriting style was engaging without sounding pushy.",
    author: "Amelia Johnson",
    country: "USA 🇺🇸"
  },
  {
    id: 16,
    stars: 4.4,
    text: "Very modern web development and UI design skills. The website felt smooth, responsive, and visually clean. Animations and transitions were subtle but effective. The branding style matched current design trends very well.",
    author: "Mason Reed",
    country: "Canada 🇨🇦"
  },
  {
    id: 17,
    stars: 5.0,
    text: "The quality of video editing and creative branding work was honestly impressive. Reels and promotional videos looked cinematic and highly engaging. The website redesign also improved our overall business presentation online.",
    author: "Sophia Williams",
    country: "Australia 🇦🇺"
  },
  {
    id: 18,
    stars: 4.7,
    text: "Tachin redesigned our company website and improved the overall user experience significantly. The interface became cleaner, faster, and easier to navigate. Branding visuals and marketing banners also looked very professional.",
    author: "Oliver Green",
    country: "Germany 🇩🇪"
  },
  {
    id: 19,
    stars: 5.0,
    text: "One of the best experiences we’ve had working with a freelancer online. Tachin handled web design, branding, and digital marketing materials professionally. Friendly communication, incredible creativity and top technical quality.",
    author: "Emily Scott",
    country: "UK 🇬🇧"
  },
  {
    id: 20,
    stars: 4.5,
    text: "Very skilled in frontend design and branding presentation. The UI looked premium and smooth across devices. Performance optimization and SEO setup were useful additions to the project. Highly recommended freelancer.",
    author: "Nathan Clark",
    country: "USA 🇺🇸"
  },
  {
    id: 21,
    stars: 5.0,
    text: "Tachin helped us create a modern landing page for our startup. Everything from UI to optimization was handled professionally with great attention to detail.",
    author: "Benjamin Lee",
    country: "Singapore 🇸🇬"
  },
  {
    id: 22,
    stars: 4.3,
    text: "Very skilled in social media design and visual presentation. The graphics looked clean, beautiful and highly engaging.",
    author: "Elena Petrova",
    country: "Russia 🇷🇺"
  },
  {
    id: 23,
    stars: 5.0,
    text: "Professional freelancer with strong creative vision. The website design looked futuristic while still being user-friendly and incredibly quick to load.",
    author: "Mason Reed",
    country: "Canada 🇨🇦"
  },
  {
    id: 24,
    stars: 4.6,
    text: "Video editing style was smooth and cinematic. Perfect for TikTok, Instagram Reels, and promotional content. Transitions and text synchronisation were perfect.",
    author: "Chloe Martin",
    country: "France 🇫🇷"
  },
  {
    id: 25,
    stars: 5.0,
    text: "Tachin built an optimized eCommerce website for our brand. Fast loading speed, clean design, and excellent mobile responsiveness. High conversion optimization built-in.",
    author: "Liam Walker",
    country: "Australia 🇦🇺"
  },
  {
    id: 26,
    stars: 4.4,
    text: "Very professional communication and project handling. The final web design looked modern, sleek and premium. Would definitely hire again.",
    author: "David Kim",
    country: "South Korea 🇰🇷"
  },
  {
    id: 27,
    stars: 5.0,
    text: "Excellent understanding of branding and audience targeting. The digital marketing strategy helped us increase customer reach quickly and organically.",
    author: "Ethan Brooks",
    country: "USA 🇺🇸"
  },
  {
    id: 28,
    stars: 4.5,
    text: "The graphic design work was visually attractive and well-balanced. Social media banners looked highly professional and increased click-throughs.",
    author: "Jack Wilson",
    country: "Ireland 🇮🇪"
  },
  {
    id: 29,
    stars: 5.0,
    text: "Tachin has a great eye for modern UI and user experience. The portfolio website felt smooth, interactive, and memorable.",
    author: "Isabella Moore",
    country: "Italy 🇮🇹"
  },
  {
    id: 30,
    stars: 3.9,
    text: "Good overall experience working together. A few revisions were needed, but the final branding result turned out great.",
    author: "Ryan Mitchell",
    country: "USA 🇺🇸"
  },
  {
    id: 31,
    stars: 5.0,
    text: "SEO optimization and technical setup were done perfectly. The site performance improved more than expected, doubling our site speed.",
    author: "Oliver James",
    country: "UK 🇬🇧"
  },
  {
    id: 32,
    stars: 4.8,
    text: "Creative developer with excellent presentation skills. The animations and cinematic visuals made the website stand out instantly.",
    author: "Nathan Clark",
    country: "Germany 🇩🇪"
  },
  {
    id: 33,
    stars: 5.0,
    text: "Very talented in AI-assisted workflow solutions and automation ideas. The productivity improvements were extremely helpful for our business.",
    author: "Sophia Williams",
    country: "Canada 🇨🇦"
  },
  {
    id: 34,
    stars: 4.2,
    text: "The web development quality was strong overall. Clean markup, fast execution, with beautiful UI elements.",
    author: "Samuel Green",
    country: "USA 🇺🇸"
  },
  {
    id: 35,
    stars: 5.0,
    text: "Tachin designed a visually stunning landing page for our campaign. The UI looked modern, smooth, and conversion-focused.",
    author: "Amelia Johnson",
    country: "Australia 🇦🇺"
  },
  {
    id: 36,
    stars: 4.7,
    text: "Excellent creative direction and branding knowledge. Everything from typography to color usage felt intentional.",
    author: "Leo Turner",
    country: "France 🇫🇷"
  },
  {
    id: 37,
    stars: 5.0,
    text: "One of the best freelancers I’ve worked with for frontend design and branding. Professional, creative, and detail-oriented.",
    author: "Daniel Evans",
    country: "USA 🇺🇸"
  },
  {
    id: 38,
    stars: 4.4,
    text: "The video editing quality was really good. Transitions and pacing matched modern social media trends perfectly and boosted our engagement.",
    author: "Emily Scott",
    country: "UK 🇬🇧"
  },
  {
    id: 39,
    stars: 5.0,
    text: "Modern design sense with excellent optimization skills. The website became noticeably faster and more responsive.",
    author: "Benjamin Carter",
    country: "Singapore 🇸🇬"
  },
  {
    id: 40,
    stars: 4.6,
    text: "Very creative approach to graphic design and branding visuals. The promotional materials looked premium and attractive.",
    author: "Victoria Reed",
    country: "Canada 🇨🇦"
  },
  {
    id: 41,
    stars: 5.0,
    text: "Professional web developer with strong UI/UX understanding. The final website looked elegant and highly polished.",
    author: "Sebastian King",
    country: "Germany 🇩🇪"
  },
  {
    id: 42,
    stars: 4.5,
    text: "The copywriting work felt natural and engaging. Marketing content quality was much better than expected.",
    author: "Ava Harris",
    country: "Australia 🇦🇺"
  },
  {
    id: 43,
    stars: 5.0,
    text: "Tachin helped us improve our website branding and social media presence. The overall visual identity became much stronger.",
    author: "Ethan Cooper",
    country: "USA 🇺🇸"
  },
  {
    id: 44,
    stars: 4.3,
    text: "Very responsive freelancer with solid technical skills. Frontend interactions and UI animations were smooth.",
    author: "Lucas White",
    country: "Canada 🇨🇦"
  },
  {
    id: 45,
    stars: 5.0,
    text: "The game concept visuals and creative ideas were surprisingly impressive. Very innovative style and presentation.",
    author: "Chloe Bennett",
    country: "UK 🇬🇧"
  },
  {
    id: 46,
    stars: 4.6,
    text: "SEO setup and optimization were done professionally. Search visibility improved steadily after implementation.",
    author: "Noah Adams",
    country: "Germany 🇩🇪"
  },
  {
    id: 47,
    stars: 5.0,
    text: "The branding package looked extremely professional. Colors, typography, and design direction matched our vision perfectly.",
    author: "Grace Mitchell",
    country: "Italy 🇮🇹"
  },
  {
    id: 48,
    stars: 4.5,
    text: "Really liked the modern aesthetic and smooth website performance. Everything felt polished and user-friendly.",
    author: "Henry Walker",
    country: "USA 🇺🇸"
  },
  {
    id: 49,
    stars: 5.0,
    text: "Tachin’s digital marketing strategy delivered noticeable engagement growth. The ad creatives were visually appealing.",
    author: "Mia Thompson",
    country: "Australia 🇦🇺"
  },
  {
    id: 50,
    stars: 4.7,
    text: "Highly creative freelancer with strong digital marketing and web development skills. Solid technical layouts and fast replies.",
    author: "Daniel Cooper",
    country: "USA 🇺🇸"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "tachin-ai",
    title: "Tachin AI",
    tagline: "Featured Project",
    description: "A powerful, self-owned AI server delivering advanced NLP capabilities, automated solutions, and smart workflows. Fully calibrated for business intelligence.",
    image: "https://private-user-images.githubusercontent.com/22714469/403486014-3c4557e7-6392-4928-b8a9-7b2476ef4edd.png",
    link: "https://tachin-ai-server--tachinahmed.replit.app/",
    isFeatured: true
  },
  {
    id: "vintorex-shop",
    title: "VintoreX Shop.bd",
    tagline: "E-Commerce",
    description: "Premium retail store delivering high-end fashion, tech accessories, and lifestyle goods with lightning-fast delivery across Bangladesh.",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEhZOWlu8J_GUvOg5k-2eYu_JI6CgjjIBAnd9aMLmIAQuVoyKQnWd7XhCL_pUssu-UVTG6STWPemWRuenOgQG5m9tbV_GW1gMhO3LP2y8IDAUHW6e0nB8C-kG9PwxQsMMJo93hel3mkzHUVkxyKSq5htMicl8gHxv1cHgpRMSLUyN2LLm2XchbrBqXIvajs=w320-h320",
    link: "https://www.facebook.com/share/1CjhN8K5Sn/"
  },
  {
    id: "vintoxbd",
    title: "Vintoxbd",
    tagline: "Brand & Social Commerce",
    description: "A curated modern lifestyle and creative merchandise brand centered on strong social presence and customer relationships.",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpH8C0DNiqU7IdbjLs4_oVE_8reiTx0jKbH_HbTi2fnVwFvjJoeAiJd52RgsmEjVDBMbvEnB95hhXFYbaNH-fssxAa6i6eDnK3-CgMI62YJ8uZAj2_Ak1wHgX01WVf-0mTCl6Dd116q0sjf3oRxcOPw07fXH-yaLgqjcQcIFA7-jCa2b2BEA-vB4-LDsQ/w400-h395/645641622_122110314705236958_3710449495955151941_n.jpg",
    link: "https://www.facebook.com/share/1GrG7xvJks/"
  },
  {
    id: "vintorex-resell",
    title: "Vintorex Resell",
    tagline: "Reselling Network",
    description: "Highly interactive resell ecosystem facilitating transparent, secure, and competitive deals on premium curated products.",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR18apFLbjTIVejDrz8AuVYhs6SIUnMPzoVJLq1Dcmkwte2qh5GoiUVcE9HuuyQZJGeQoJHmxD0Ywbdh7Iy9OP-93ET12Wuj9FvLIr4UX7Cm0Yx4hqWOrYU291oHnxZ-yOf4moImkKIO3Vuh6KFbXVRjsh95XVOESjB1ollgIhD06PzdJYYC2xBW830sc/s960/613737063_122116763583060271_1932556993178885357_n%20(1).jpg",
    link: "https://www.facebook.com/share/1CTXf5tgbw/"
  }
];

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    name: "Web Development",
    priceUSD: 25,
    priceBDT: 3250,
    features: [
      "Custom React & Vite Build",
      "High Performance Animations",
      "Responsive Layouts (Mobile/Desktop)",
      "Blogger-Friendly Custom HTML Export",
      "Full API & Database Integrations"
    ],
    icon: "Code"
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    priceUSD: 15,
    priceBDT: 1950,
    features: [
      "Custom Premium Logo Design",
      "High-converting Social Banners",
      "Full Brand Identity Guidelines",
      "Source Files Included (AI/PSD)",
      "Stunning Modern Aesthetic Theory"
    ],
    icon: "Palette"
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    priceUSD: 30,
    priceBDT: 3900,
    features: [
      "Targeted Meta Ad Campaigns",
      "Advanced Pixel & Event Tracking",
      "SEO Ranking & Audits",
      "Audience Segmentation Research",
      "Comprehensive ROI Analytics"
    ],
    icon: "Megaphone"
  },
  {
    id: "video-editing",
    name: "Video Editing",
    priceUSD: 20,
    priceBDT: 2600,
    features: [
      "Cinematic Reels & Shorts Grading",
      "Pacing & Sound Effects Syncing",
      "Auto-captions, Text Overlays",
      "Viral Formatting Styles",
      "Full 4K Ultra-HD Delivery"
    ],
    icon: "Video"
  },
  {
    id: "copywriting",
    name: "Copywriting",
    priceUSD: 12,
    priceBDT: 1560,
    features: [
      "SEO Content Copy",
      "Persuasive Landing Page Hooks",
      "Attractive Social Captions",
      "High CTR Email Design Copy",
      "Tone Matching for Premium Brands"
    ],
    icon: "PenTool"
  },
  {
    id: "data-entry",
    name: "Data Entry",
    priceUSD: 8,
    priceBDT: 1040,
    features: [
      "Excel & Google Sheets Database",
      "Fast & 100% Error-free Input",
      "Web Scraping & Organization",
      "CRM Updates & Management",
      "Super-fast Confidential Execution"
    ],
    icon: "Database"
  },
  {
    id: "smm-panel",
    name: "SMM Panel Services",
    priceUSD: 18,
    priceBDT: 2340,
    features: [
      "Targeted Organic Social Growth",
      "Automated Page Setup Hooks",
      "Cross-platform Sync Settings",
      "High-rent Customer Engagement",
      "Complete Interaction Analytics"
    ],
    icon: "TrendingUp"
  }
];

export const SOCIALS = [
  { name: "X", icon: "XIcon", link: "https://x.com/Tachin101" },
  { name: "LinkedIn", icon: "LinkedInIcon", link: "http://www.linkedin.com/in/freelancer-tachin-343906372" },
  { name: "TikTok", icon: "TikTokIcon", link: "https://www.tiktok.com/@freelancer.tachin?is_from_webapp=1&sender_device=pc" },
  { name: "YouTube", icon: "YoutubeIcon", link: "https://www.youtube.com/@FreelancerTachin" },
  { name: "Facebook", icon: "FacebookIcon", link: "https://www.facebook.com/ravit.boss.2024/" },
  { name: "WhatsApp", icon: "WhatsappIcon", link: "https://wa.me/8801790735166?text=Hello%20I%20want%20to%20know%20about%20your%20" }
];

export const STATS = [
  { value: 2076, label: "Projects Completed" },
  { value: 2038, label: "Happy Clients" },
  { value: 126, label: "Awards Earned" },
  { value: 20932, label: "Facebook Likes" },
  { value: 182393, label: "Website Views" }
];
