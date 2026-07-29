// A minimal, runnable MCP server exposing a LinkedIn-style job search.
// Import paths use the @modelcontextprotocol/sdk package — after `npm install`,
// confirm these match your installed SDK version (paths shift between releases).
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// 1) Create the server — this is the "identity" a client sees.
const server = new McpServer({ name: "linkedin", version: "1.0.0" });

// --- real data source: Arbeitnow open job board API (no key, ToS-clean) ---
// The interface is unchanged (location, position in → job posts out); only the
// INSIDE swapped from a mock to a live API. The agent never notices the difference.
async function getFromLinkedIn(location: string, position: string) {
  const res = await fetch("https://www.arbeitnow.com/api/job-board-api", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Arbeitnow API error: ${res.status}`);
  const { data } = (await res.json()) as { data: any[] };

  // This endpoint returns a feed, not a search — so we filter client-side.
  const loc = location.toLowerCase();
  const pos = position.toLowerCase();
  return data
    .filter((j) => {
      const haystack = `${j.title} ${j.tags?.join(" ")}`.toLowerCase();
      const matchesPos = pos.split(/\s+/).some((w) => haystack.includes(w));
      const matchesLoc = (j.location ?? "").toLowerCase().includes(loc) || j.remote;
      return matchesPos && matchesLoc;
    })
    .slice(0, 10) // keep the payload small
    .map((j) => ({
      id: j.slug,
      company: j.company_name,
      title: j.title,
      location: j.location,
      remote: j.remote,
      // Arbeitnow gives created_at as a unix timestamp (seconds), not ISO.
      createdAt: new Date(j.created_at * 1000).toISOString(),
      url: j.url,
      // NOTE: Arbeitnow does not expose an applicant count, so it's omitted
      // rather than faked. Honest gaps beat invented data.
    }));
}

// 2) Register a TOOL — an action the model can call (your "hands").
server.registerTool(
  "fetchJobPosts",
  {
    description: "Fetch recent LinkedIn job posts for a location and position.",
    inputSchema: z.object({
      location: z.string().describe("City or region, e.g. 'Berlin'"),
      position: z.string().describe("Role keyword, e.g. 'frontend engineer'"),
    }),
  },
  async ({ location, position }) => {
    const posts = await getFromLinkedIn(location, position);
    return { content: [{ type: "text", text: JSON.stringify(posts, null, 2) }] };
  }
);

// Real lookup by id. Arbeitnow has no "get one job" endpoint, so we fetch the
// feed and find the posting whose slug matches the id (same fetch-then-filter
// pattern the tool uses). Returns null when nothing matches.
async function getJobById(id: string) {
  const res = await fetch("https://www.arbeitnow.com/api/job-board-api", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Arbeitnow API error: ${res.status}`);
  const { data } = (await res.json()) as { data: any[] };

  const job = data.find((j) => j.slug === id);
  if (!job) return null;
  return {
    id: job.slug,
    company: job.company_name,
    title: job.title,
    location: job.location,
    remote: job.remote,
    createdAt: new Date(job.created_at * 1000).toISOString(),
    description: job.description,
    url: job.url,
  };
}

// 3) Register a RESOURCE — read-only data the model can pull in for context.
//    Unlike a tool, a resource is addressed by a URI. `job://{id}` is a
//    *template*: the {id} placeholder gets parsed out and handed to the handler.
server.registerResource( 
  "job", // internal name
  new ResourceTemplate("job://{id}", { list: undefined }), // URI pattern
  {
    title: "Job Posting",
    description: "Read a single saved job posting by its id.",
  },
  async (uri, { id }) => { // handler gets the uri + parsed vars
    const job = await getJobById(String(id));
    const text = job
      ? JSON.stringify(job, null, 2)
      : `No job found with id "${id}". It may have dropped off the current feed.`;
    return {
      contents: [
        {
          uri: uri.href,  // echo which URI this content is for
          mimeType: job ? "application/json" : "text/plain",
          text,
        },
      ],
    };
  }
);

// 3b) A STATIC resource — one fixed URI, no {placeholder}, so the handler takes
//     only `uri` (nothing to parse out). Returns the whole current job list.
//     Empty filters mean "match everything" (includes("") is always true).
server.registerResource(
  "all-jobs",
  "jobs://all", // plain URI string instead of a ResourceTemplate
  {
    title: "All Jobs",
    description: "List all current job postings from the feed.",
  },
  async (uri) => {
    const jobs = await getFromLinkedIn("", "");
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(jobs, null, 2),
        },
      ],
    };
  }
);

// 4) Start listening over stdio (how Claude Desktop launches local servers).
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main();
