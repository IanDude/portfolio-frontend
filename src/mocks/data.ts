// MOCK DATA: everything in this file is made up. It answers the API calls during development
// (see handlers.ts) and is left out of the live build.
import type { CareerEntry, ContactMessage, Post, Project, SkillGroup } from "../types.ts";

export const projects: Project[] = [
  {
    id: 1,
    slug: "parceltrack-api",
    title: "ParcelTrack API",
    summary:
      "A shipment tracking service that pulls updates from several couriers into one clean timeline. Background jobs handle slow couriers, so customers always get a fast response.",
    stack: ["NestJS", "PostgreSQL", "Redis"],
    category: "Backend",
    demoUrl: "#",
    repoUrl: "#",
    featured: true,
    status: "Published",
    updated: "Dec 12, 2026",
    role: "Sole developer",
    timeline: "Three months",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Each courier reports progress in its own format, on its own schedule, and some of them take several seconds to answer. A shop that uses three couriers ends up with three different ideas of where a parcel is.",
          "The goal was one endpoint that always answers quickly and always speaks the same language.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "Couriers are never called while a customer waits. Background jobs collect updates and store them, and the API reads only from its own database.",
          "Each courier has a small adapter that turns its data into one shared event format. Adding a courier means writing one adapter, not touching the rest of the system.",
          "Couriers sometimes send the same update twice, so every event carries an ID and is saved only once.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Response time no longer depends on the slowest courier, and an outage at one of them delays updates instead of breaking the page.",
          "Next time I would add per-courier dashboards earlier. Most support questions turned out to be about one courier at a time.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "tableturn",
    title: "TableTurn",
    summary: "Reservations and live table status for small restaurants, with a simple view for the front desk.",
    stack: ["React", "NestJS", "PostgreSQL"],
    category: "Full-stack",
    demoUrl: "#",
    repoUrl: "#",
    featured: true,
    status: "Published",
    updated: "Nov 28, 2026",
    role: "Full-stack developer",
    timeline: "Ten weeks",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Small restaurants often take bookings by phone, on paper and through messages. On a busy night, nobody is sure which tables are free, and double bookings happen.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "The front desk gets one screen that shows the room as it is right now. Everything else sits a tap away.",
          "Two people can try to book the same table at the same moment, so the database enforces the rule, not the interface. PostgreSQL rejects overlapping bookings, and the second person sees the next free slot.",
          "Changes appear on every open screen without a refresh, using WebSockets.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          'Staff can answer "do you have a table at eight?" without leaving the main screen, and overlapping bookings are no longer possible.',
          "Next time I would test with real staff sooner. The first version had filters nobody used.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "budget-buddy",
    title: "Budget Buddy",
    summary: "A personal budgeting app that works offline and shows where the month's money went.",
    stack: ["React", "TypeScript", "Vite"],
    category: "Frontend",
    demoUrl: "#",
    repoUrl: "#",
    featured: true,
    status: "Published",
    updated: "Oct 9, 2026",
    role: "Design and development",
    timeline: "Six weeks",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Most budgeting apps want a bank connection and an account before they show anything useful. I wanted something that opens instantly and works on a train with no signal.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "All data stays on the device, in the browser's own database. There is no account, no server and nothing to leak.",
          "Amounts are stored as whole cents, not decimals, because adding decimals in JavaScript slowly drifts away from the right total.",
          "One chart answers the main question, which is where the money went this month. I removed three others that looked good and said little.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "The app loads offline after the first visit, and adding an expense takes a few seconds.",
          "The trade-off is that data does not follow you to another device. Export and import cover that for now.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "notifly",
    title: "Notifly",
    summary: "One API for sending email, SMS and push notifications, with retries, templates and delivery logs.",
    stack: ["Node.js", "RabbitMQ", "Docker"],
    category: "Backend",
    demoUrl: "#",
    repoUrl: "#",
    featured: false,
    status: "Published",
    updated: "Aug 21, 2026",
    role: "Backend developer",
    timeline: "Two months",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Email, SMS and push messages usually grow up separately, each with its own code, templates and way of failing. When someone says they never got a message, there is no single place to look.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "Applications send one request that says who and what. Notifly chooses the channel, fills in the template and puts the message in a queue.",
          "Each channel has its own queue, so a slow SMS provider cannot hold up password reset emails.",
          'Every attempt is logged with the provider\'s answer, which makes "did it arrive?" a quick lookup.',
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Adding notifications to a new application takes one API call, and failed messages are retried and recorded instead of disappearing.",
          "Next time I would version the templates from the start. Changing one while messages are queued is harder than it sounds.",
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "clinicdesk",
    title: "ClinicDesk",
    summary: "Appointment booking and patient queues for a small clinic. Still in progress.",
    stack: ["React", "NestJS", "MySQL"],
    category: "Full-stack",
    demoUrl: "#",
    repoUrl: "#",
    featured: false,
    status: "Draft",
    updated: "Dec 20, 2026",
    role: "Full-stack developer",
    timeline: "In progress",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Patients at a small clinic wait without knowing how long, and the front desk answers the same question all day.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "Booked and walk-in patients share one queue, and patients can check their place in it from their own phone.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "Booking works. The live queue is being built.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "palette-lab",
    title: "Palette Lab",
    summary: "A color palette builder that checks text contrast as you work and exports CSS variables.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    demoUrl: "#",
    repoUrl: "#",
    featured: false,
    status: "Published",
    updated: "Jun 3, 2026",
    role: "Design and development",
    timeline: "Three weeks",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "It is easy to pick colors that look good together and hard to notice that the text on them cannot be read. Contrast checkers exist, but usually as a separate step that people skip.",
        ],
      },
      {
        heading: "What I decided",
        paragraphs: [
          "Contrast is checked while you choose, for every text and background pair at once. A failing pair is marked right away.",
          "When a color fails, the tool suggests the nearest shade that passes, so the palette keeps its character.",
          "The palette lives in the page address. Sharing a link shares the palette, with no account needed.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "You leave with a palette that is already readable, exported as CSS variables ready to paste.",
          "Next time I would start with the export format. It shaped more of the design than I expected.",
        ],
      },
    ],
  },
];

export const publishedProjects = projects.filter((p) => p.status === "Published");

export const posts: Post[] = [
  {
    id: 1,
    slug: "background-jobs-that-recover",
    title: "Designing background jobs that recover on their own",
    excerpt:
      "Jobs fail. Networks drop, couriers time out and servers restart halfway through. Here is how I use retries, idempotency keys and a dead-letter queue so a failure at 3 a.m. can wait until morning.",
    date: "Dec 15, 2026",
    tags: ["Backend"],
    featured: true,
    status: "Published",
    sections: [
      {
        heading: "Assume every job will run twice",
        paragraphs: [
          "Most queues promise to deliver a job at least once, not exactly once. If a worker crashes after doing the work but before confirming it, the job comes back. So the first question I ask is not how to stop that, but what happens when it does.",
          "My answer is to give every event an ID and record it in the same database transaction as the change itself. If the job runs again, the ID is already there and the work is skipped. If the job crashes halfway, both writes roll back together.",
        ],
        code: `await db.transaction(async (tx) => {
  const isNew = await tx.processedEvents.insertIfAbsent(event.id);
  if (!isNew) return;

  await tx.shipments.applyUpdate(event);
});`,
      },
      {
        heading: "Retry, but give the other side room",
        paragraphs: [
          "When a courier's API is struggling, retrying immediately makes things worse. I wait longer after each attempt, and add a little randomness so hundreds of jobs do not all return at the same moment.",
          "I also split errors into two groups. A timeout is worth retrying. An invalid tracking number is not, because it will be just as invalid in ten seconds.",
        ],
        code: `await queue.add("courier-update", event, {
  attempts: 5,
  backoff: { type: "exponential", delay: 1000 },
});`,
      },
      {
        heading: "Give failed jobs somewhere to go",
        paragraphs: [
          "After the last attempt, the job moves to a dead-letter queue with its error message and original data. Nothing is lost, and the main queue keeps moving.",
          "I set the alert on that queue, not on single failures. One failed job is normal. Fifty in ten minutes means something is broken.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Most failures now fix themselves within a minute. The rest wait in one place, with enough detail to replay them after a fix. That is the real goal: not zero failures, but failures that can wait until morning.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "jwt-auth-in-nestjs",
    title: "JWT authentication in NestJS, step by step",
    excerpt: "Guards, refresh tokens and the mistakes I made the first time.",
    date: "Nov 30, 2026",
    tags: ["Tutorials"],
    status: "Published",
    sections: [
      {
        heading: "Two tokens, two jobs",
        paragraphs: [
          "The access token proves who you are on each request, and it expires after about 15 minutes. The refresh token lasts longer and does one thing: it gets you a new access token.",
          "Keeping them separate limits the damage if an access token leaks, without asking people to log in every quarter of an hour.",
        ],
      },
      {
        heading: "Write the guard",
        paragraphs: [
          "A guard runs before the route handler and decides whether the request may continue. This one reads the header, verifies the token and attaches the user to the request.",
        ],
        code: `@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const [type, token] = request.headers.authorization?.split(" ") ?? [];
    if (type !== "Bearer" || !token) throw new UnauthorizedException();

    try {
      request.user = await this.jwt.verifyAsync(token);
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}`,
      },
      {
        heading: "Rotate refresh tokens",
        paragraphs: [
          "Each refresh token works once. When it is used, I issue a new one and mark the old one as spent. If a spent token ever shows up again, someone may have copied it, so I end that whole session.",
          "I store only a hash of each refresh token. If the database leaks, the tokens in it cannot be used.",
        ],
      },
      {
        heading: "Mistakes I made the first time",
        paragraphs: [
          "I put the user's role in the token and forgot that it stays there until the token expires, even after the role changes. I kept the secret in the code. And I stored the refresh token in local storage, where any injected script could read it. It now lives in an HTTP-only cookie.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "first-year-lessons",
    title: "What my first year as a developer taught me",
    excerpt: "Ask earlier, write things down and read the error message twice.",
    date: "Nov 8, 2026",
    tags: ["Career"],
    status: "Published",
    sections: [
      {
        heading: "Ask earlier",
        paragraphs: [
          "I once spent two days on a problem that a teammate solved in five minutes. I thought asking would make me look slow. Staying quiet for two days was much slower.",
          "Now I give myself about 30 minutes. If I am still stuck, I write down what I tried and ask. Quite often, writing it down solves the problem before I press send.",
        ],
      },
      {
        heading: "Write things down",
        paragraphs: [
          "I keep a plain text file for each project with commands, decisions and odd bugs. It is not pretty, but it has saved me more time than any tool I have installed.",
          "The most useful notes explain why. The code already shows what I did.",
        ],
      },
      {
        heading: "Read the error message twice",
        paragraphs: [
          "Early on I would see red text, panic and start changing things. Most of the time the message named the file, the line and the problem. The second read is usually where I notice that.",
        ],
      },
      {
        heading: "Small changes win",
        paragraphs: [
          "My first big pull request took a week to review and still broke something. Small ones get reviewed the same day, and when they go wrong it is easy to see why.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "postgres-indexes-notes",
    title: "Notes on PostgreSQL indexes",
    excerpt: "When an index helps, when it hurts and how to read EXPLAIN.",
    date: "Oct 17, 2026",
    tags: ["Notes"],
    status: "Published",
    sections: [
      {
        heading: "When an index helps",
        paragraphs: [
          "An index pays off when a query needs a small part of a large table. If the query returns most of the rows, PostgreSQL will usually ignore the index and read the whole table, and it is right to do so.",
          "For an index on several columns, order matters. I put the columns compared with equals first, then the one used for sorting or ranges.",
        ],
        code: `CREATE INDEX shipments_customer_created_idx
  ON shipments (customer_id, created_at DESC);`,
      },
      {
        heading: "When it hurts",
        paragraphs: [
          "Every index has to be updated on every insert, and on many updates too. A table with ten indexes pays for all ten on each new row, so I remove the ones nobody uses.",
          "On a busy table I create indexes with CONCURRENTLY. It takes longer, but it does not block writes while it runs.",
        ],
      },
      {
        heading: "How to read EXPLAIN",
        paragraphs: [
          "EXPLAIN shows the plan. EXPLAIN ANALYZE also runs the query and shows what really happened, so be careful using it with updates and deletes.",
          "I look at two things first: a sequential scan on a big table, and a large gap between estimated and actual rows. A large gap often means the table statistics are out of date, and running ANALYZE can fix it.",
        ],
        code: `EXPLAIN ANALYZE
SELECT id, status
FROM shipments
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;`,
      },
    ],
  },
  {
    id: 5,
    slug: "caching-with-redis",
    title: "Caching with Redis without serving stale data",
    excerpt: "Three invalidation strategies and how I choose between them.",
    date: "Sep 2, 2026",
    tags: ["Backend"],
    status: "Published",
    sections: [
      {
        heading: "Start with the question",
        paragraphs: [
          "Before caching anything, I ask how old the data is allowed to be. A product description can be an hour old. A stock count at checkout cannot. The answer picks the strategy.",
        ],
      },
      {
        heading: "1. Let it expire",
        paragraphs: [
          "Set a time limit and accept that data may be stale until then. It is the simplest option, and I use it whenever a short delay does no harm.",
        ],
        code: `const cached = await redis.get(key);
if (cached) return JSON.parse(cached);

const product = await db.products.findById(id);
await redis.set(key, JSON.stringify(product), "EX", 300);
return product;`,
      },
      {
        heading: "2. Delete on write",
        paragraphs: [
          "When the data changes, delete the cached copy and let the next read fill it again. I delete instead of updating, because two updates at the same moment can finish in the wrong order and leave the older value behind.",
          "I still set an expiry as a safety net, in case a delete is ever missed.",
        ],
      },
      {
        heading: "3. Put a version in the key",
        paragraphs: [
          "For lists and search results, it is hard to know which keys to delete. So I keep a version number for the group and make it part of every key. Raising the number makes all the old entries unreachable, and they expire on their own.",
        ],
      },
      {
        heading: "How I choose",
        paragraphs: [
          "Expiry by default, delete on write for single records that people edit, and versioned keys for lists. If none of them feels safe, that is usually a sign the data should not be cached.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "dockerize-a-vite-app",
    title: "Putting a Vite app in a small Docker image",
    excerpt: "A multi-stage build, explained line by line.",
    date: "Dec 22, 2026",
    tags: ["Tutorials"],
    status: "Draft",
    sections: [
      {
        heading: "Why two stages",
        paragraphs: [
          "Building the app needs Node.js and every dependency. Serving it needs only a web server and a folder of static files. A multi-stage build keeps the first part out of the final image.",
        ],
        code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html`,
      },
    ],
  },
];

export const publishedPosts = posts.filter((p) => p.status === "Published");

export const career: CareerEntry[] = [
  {
    id: 1,
    role: "Full-stack Developer",
    company: "Sample Logistics Co.",
    period: "2024 – Present",
    summary: "Build the shipment tracking platform. Moved slow courier calls to background jobs and cut page load times.",
  },
  {
    id: 2,
    role: "Backend Developer",
    company: "Example Software Studio",
    period: "2023 – 2024",
    summary: "Built REST APIs and payment integrations for client projects, and added the team's first automated tests.",
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "Placeholder Digital",
    period: "2022 – 2023",
    summary: "Built and maintained company websites, and moved the largest one from plain JavaScript to React.",
  },
];

export const skills: SkillGroup[] = [
  { group: "Backend", items: ["Node.js", "NestJS", "PostgreSQL", "Redis"] },
  { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite"] },
  { group: "Tools", items: ["Docker", "Git", "GitHub Actions", "Linux"] },
];

export const messages: ContactMessage[] = [
  { id: 1, sender: "Maya Sample", preview: "Are you free for a project in January?", read: false },
  { id: 2, sender: "Leo Example", preview: "Loved your post on background jobs", read: false },
  { id: 3, sender: "Test Recruiter", preview: "Backend role, remote", read: true },
];
