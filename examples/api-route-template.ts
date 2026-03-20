/**
 * Template for API routes. Referenced by .cursor/rules/api-conventions.mdc.
 * Use this pattern for request validation, error handling, and response shape.
 */

import { z } from 'zod';

// 1. Define input schema (never log request bodies that may contain secrets)
const CreateItemSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
});

export type CreateItemInput = z.infer<typeof CreateItemSchema>;

// 2. Validate and handle errors consistently
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = CreateItemSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;

  try {
    // 3. Business logic here; keep route thin
    const item = await createItem(input);
    return Response.json({ id: item.id, name: item.name }, { status: 201 });
  } catch (e) {
    // 4. Log error server-side; return generic message to client
    console.error('Create item failed', e);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function createItem(input: CreateItemInput) {
  return { id: '1', name: input.name };
}
