import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'

// What the top of each page can say. CLAUDE.md explains it.
const guide = defineCollection({
  loader: glob({ pattern: ['*.mdx', '{part-1,part-2,reference}/*.mdx'], base: './src/content/guide' }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string().optional(),            // for the card in Part 2 or the Reference
    group: z.string().optional(),                  // which part of the Reference it belongs to

    // Only for the steps in Part 1
    stage: z.number().optional(),
    goal: z.string().optional(),
    why: z.string().optional(),
    leaveOutOfGit: z.string().optional(),
    before: z.string().optional(),                 // replaces the usual "Before you start", for steps before SQL Server is running
    noSqlServer: z.boolean().default(false),       // SQL Server is not set up at the end of this step
    webstorm: z.boolean().default(false),          // the step uses WebStorm
    claude: z.boolean().default(false),            // the step asks Claude for something
    apps: z.array(z.enum(['staff', 'api', 'customer'])).default([]),   // the apps that are still running at the end
  }),
})

// The page at the start of each stage of Part 1: stages/stage-2.mdx is stage 2. Its name is in `stages`, in src/lib/guide.ts.
const stages = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/guide/stages' }),
  schema: z.strictObject({}),
})

export const collections = { guide, stages }
