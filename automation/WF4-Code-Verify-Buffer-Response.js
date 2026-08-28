/**
 * WF4 — Code: Verify Buffer Response
 * GS Social Media | St. Demetrios Greek School
 * v1.0 — 2026-08-28
 *
 * NEW NODE. Insert between "Buffer - IG Post" and "Google Sheets - Update IG Status".
 *
 * Why this exists
 * ---------------
 * Buffer returns its GraphQL errors inside an HTTP 200 response. The body looks
 * like:
 *
 *   { "data": { "createPost": { "message": "Invalid post: Instagram posts
 *     cannot exceed 2196 characters." } } }
 *
 * n8n sees 200 OK and marks the node green. The workflow reports "Succeeded".
 * "Update IG Status" then runs and stamps the row as sent.
 *
 * Between 19 and 27 August 2026 every execution reported success and almost
 * nothing published. The sheet recorded failures as delivered. This node is
 * what makes a rejected post look like a failure.
 *
 * A successful response instead contains createPost.post with an id and status.
 */

const res = $input.first().json;

// The Buffer node may return the body directly or wrapped, depending on
// response settings. Handle both.
const body = res.data ? res : (res.body || res);
const createPost = body?.data?.createPost;

const ctx = $('Code - Build IG Payload').first().json;
const label = `${ctx.date} (${ctx.postType})`;

// ---------------------------------------------------------------- transport

if (body?.errors?.length) {
  const msgs = body.errors.map(e => e.message).join(' | ');
  throw new Error(`[GS WF4] Buffer GraphQL error for ${label}: ${msgs}`);
}

if (!createPost) {
  throw new Error(
    `[GS WF4] Unrecognised Buffer response for ${label}. ` +
    `Expected data.createPost, got: ${JSON.stringify(body).slice(0, 400)}`
  );
}

// ---------------------------------------------------------------- rejection

// MutationError branch: Buffer accepted the request but refused the post.
if (createPost.message) {
  throw new Error(`[GS WF4] Buffer REJECTED the post for ${label}: ${createPost.message}`);
}

// ---------------------------------------------------------------- success

const post = createPost.post;

if (!post || !post.id) {
  throw new Error(
    `[GS WF4] Buffer returned no post id for ${label}. ` +
    `Response: ${JSON.stringify(createPost).slice(0, 400)}`
  );
}

// First comment verification.
// Instagram firstComment was silently dropped by Buffer until the fix shipped
// (Buffer roadmap, "Released", as of 2026-08-26). If we sent one, say so in the
// output so a regression is visible in the execution log rather than invisible
// on Instagram.
const firstCommentNote = ctx.hasFirstComment
  ? 'first comment sent — confirm it appears on the published post'
  : 'no first comment';

return [{
  json: {
    ok: true,
    postId: post.id,
    status: post.status,
    dueAt: post.dueAt,
    date: ctx.date,
    rowNumber: ctx.rowNumber,
    postType: ctx.postType,
    igType: ctx.igType,
    assetCount: ctx.assetCount,
    captionLength: ctx.captionLength,
    firstCommentNote,
    sentAt: new Date().toISOString()
  }
}];
