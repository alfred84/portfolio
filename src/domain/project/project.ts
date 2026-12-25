import { z } from 'zod';
import { parseContent } from '../content/parse-content';
import { orPlaceholder } from '../content/placeholder';

const text = orPlaceholder(z.string().min(1));
const month = orPlaceholder(
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must be a month such as 2024-03'),
);
const slug = orPlaceholder(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'must be kebab-case'));
const webAddress = orPlaceholder(z.url({ protocol: /^https$/ }));

const periodSchema = z.strictObject({
  start: month,
  end: month.optional(),
});

const mediaSchema = z.strictObject({
  src: text,
  alt: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: text.optional(),
});

const diagramSchema = z.union([
  z.strictObject({
    src: text,
    alt: text,
    description: text,
  }),
  z.strictObject({
    mermaid: text,
    alt: text,
    description: text,
  }),
]);

const linksSchema = z.strictObject({
  repo: webAddress.optional(),
  demo: webAddress.optional(),
});

/** Frontmatter of one project file. */
export const projectSchema = z
  .strictObject({
    slug,
    title: orPlaceholder(z.string().min(1).max(80)),
    period: periodSchema,
    featured: z.boolean(),
    order: z.number().int().positive(),
    draft: z.boolean(),
    overview: orPlaceholder(z.string().min(1).max(240)),
    role: text,
    techStack: z
      .array(
        z.strictObject({
          category: text,
          items: z.array(text).min(1),
        }),
      )
      .min(1),
    keyFeatures: z.array(text).min(1).max(8),
    results: z
      .array(
        z.strictObject({
          statement: text,
          metric: text.optional(),
        }),
      )
      .min(1),
    media: z.array(mediaSchema).optional(),
    diagram: diagramSchema.optional(),
    links: linksSchema.optional(),
    confidentiality: z.enum(['public', 'anonymized', 'nda']),
    needsReview: z.boolean().optional(),
  })
  .superRefine((project, context) => {
    if (project.confidentiality !== 'public' && project.links !== undefined) {
      context.addIssue({ code: 'custom', path: ['links'], message: 'must be omitted' });
    }
    if (project.confidentiality === 'nda' && project.media !== undefined) {
      context.addIssue({ code: 'custom', path: ['media'], message: 'must be omitted' });
    }
  });

export type Project = z.infer<typeof projectSchema>;

function fileSlug(file: string): string {
  return file.replace(/^.*\//, '').replace(/\.mdx$/, '');
}

/** Parses a project and names the file when the content is invalid. */
export function parseProject(data: unknown, file: string): Project {
  const project = parseContent(projectSchema, data, file);
  if (project.slug !== fileSlug(file)) {
    throw new Error(`Invalid content in ${file}\n- slug: must equal the file name`);
  }
  return project;
}
