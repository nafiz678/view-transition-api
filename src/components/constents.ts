interface Author {
  name: string
  handle: string
  avatar: string
}

const AUTHORS: Record<string, Author> = {
  'pixelwave': { name: 'Aiden Brooks', handle: 'pixelwave', avatar: '/avatars/pixelwave.png' },
  'lunacode': { name: 'Luna Martinez', handle: 'lunacode', avatar: '/avatars/lunacode.png' },
  'devforge': { name: 'Marcus Young', handle: 'devforge', avatar: '/avatars/devforge.jpg' },
  'skybyte': { name: 'Noah Kim', handle: 'skybyte', avatar: '/avatars/skybyte.png' },
  'inkstorm': { name: 'Mia Thompson', handle: 'inkstorm', avatar: '/avatars/inkstorm.png' },
}


export const POSTS = [
  {
    date: 'February 26th, 2025',
    title: 'Building Page Transitions in My Portfolio',
    slug: 'portfolio-page-transitions',
    description:
      'In this post, I break down how I implemented smooth page transitions and entrance animations in my portfolio using React and View Transitions.',
    features: [
      {
        title: 'Redesigned Animation Flow',
        description: 'I rebuilt the animation structure to make transitions reusable and cleaner.',
      },
      {
        title: 'Streaming Page Rendering',
        description: 'Pages now load instantly while animations run smoothly.',
      },
      {
        title: 'Performance Improvements',
        description: 'Reduced layout shift and improved perceived loading speed.',
      },
      {
        title: 'React View Transitions',
        description: 'I experimented with the new View Transitions API to create seamless page changes.',
      },
      {
        title: 'Reduced Motion Support',
        description: 'Users who prefer less motion now get a more static experience automatically.',
      },
    ],
    authors: ['pixelwave', 'lunacode'].map((author) => AUTHORS[author]),
    content: `After posting a YouTube video about adding animations to my portfolio, I decided to document the entire process in detail.

The main goal was to create a smooth experience when navigating between pages without hard cuts. I started by restructuring my layout components and introducing reusable animation wrappers.

I then experimented with the new React View Transitions API, which allowed me to animate between different views without losing state. This made the site feel much more dynamic and polished.

One of the biggest improvements came from optimizing rendering. Instead of blocking page loads, I allowed content to stream in while transitions played. The result is a faster and more fluid experience.

I also added reduced motion support for accessibility, something I didn’t cover in the video.

This blog post expands on the video and includes the code, challenges, and improvements I made afterward.`,
    image: '/post/w.png',
  },
  {
    date: 'January 3rd, 2025',
    title: 'My AI Blog Generator Project With Next.Js',
    slug: 'ai-blog-generator',
    description:
      'After creating a YouTube video about building an AI blog generator, I wanted to explain the full technical details here.',
    authors: ['inkstorm'].map((author) => AUTHORS[author]),
    features: [
      {
        title: 'Idea & Topic Generation',
        description: 'Users can generate unique blog ideas instantly.',
      },
      {
        title: 'Full Article Writer',
        description: 'The AI creates structured, readable blog posts.',
      },
      {
        title: 'Caching for Speed',
        description: 'Repeated generations are faster using custom caching logic.',
      },
      {
        title: 'Full Article Writer',
        description: 'The AI creates structured, readable blog posts.',
      },
      {
        title: 'Idea & Topic Generation',
        description: 'Users can generate unique blog ideas instantly.',
      },
    ],
    content: `In the video, I showed the basic functionality of my AI blog generator project. But there was a lot more happening behind the scenes that I couldn’t fully explain there.

In this article, I break down how I handled prompt engineering, response formatting, and caching. The cache system became a key feature—by storing previously generated content, I was able to reduce costs and speed up results.

I also improved the UI after the video, adding better formatting and metadata support so articles feel more complete.

If you're interested in building AI tools with Next.js and TypeScript, this blog post gives a deeper look than the video.`,
    image: '/post/gen.jpg',
  },
  {
    date: 'December 10th, 2024',
    title: 'KocialPilot – My Social Media Automation App',
    slug: 'kocialpilot',
    description:
      'This post expands on my YouTube video where I built the first version of KocialPilot, an AI-powered social media automation tool.',
    authors: ['devforge', 'skybyte'].map((author) => AUTHORS[author]),
    features: [
      {
        title: 'Self-Hosted Dashboard',
        description: 'A clean dashboard for managing scheduled posts.',
      },
      {
        title: 'AI Caption Generator',
        description: 'Automatically create engaging captions using AI.',
      },
      {
        title: 'Scheduling System',
        description: 'Set times and post automatically to social media.',
      },
      {
        title: 'Image Selection',
        description: 'AI recommends the best image for engagement.',
      },
      {
        title: 'Future Plans',
        description: 'Auto reposting, analytics, and platform expansion.',
      },
    ],
    content: `KocialPilot started as a challenge and quickly became one of my favorite projects. In the YouTube video, I showed how the system works from the user side, but in this article, I go deeper into the architecture.

I explain how I designed the dashboard UI, structured the scheduling logic, and planned integrations with social media APIs. One of the biggest challenges was handling scheduling reliably, especially when posts needed to go out at the exact time.

I also share improvements I made after the recording, including better UI layout and more reliable task handling.

This article is perfect for anyone who wants to build a SaaS tool or automation platform.`,
    image: '/post/social.jpg',
  },
]



export type Post = typeof POSTS[number]
