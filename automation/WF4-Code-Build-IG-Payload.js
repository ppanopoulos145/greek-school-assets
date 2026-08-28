/**
 * WF4 — Code: Build IG Payload
 * GS Social Media | St. Demetrios Greek School
 * v2.0 — 2026-08-28
 *
 * Replaces v1, which failed silently in three ways:
 *   1. Branched on postType === 'Video' while the sheet says 'Reel',
 *      so every Music post fell through to assets: [] and Buffer rejected it.
 *   2. Sent metadata type: post for every post, including Reels.
 *   3. No caption length check, so 12 of 31 August captions exceeded
 *      Buffer's 2196-character limit and were rejected.
 *
 * This node now THROWS on bad input rather than building a payload that
 * Buffer will reject. A thrown error stops the workflow, marks the execution
 * red, and prevents "Update IG Status" from marking a failed post as sent.
 */

const CHANNEL_ID   = '6a5660b680cc80cdcab28390'; // GS Instagram
const CAPTION_MAX  = 2100;   // our ceiling; Buffer hard-rejects at 2196
const COMMENT_MAX  = 2100;
const LEAD_MINUTES = 2;      // schedule this far ahead of now

const row = $input.first().json;

// ---------------------------------------------------------------- helpers

function fail(reason) {
  const d = row['Date'] || 'unknown date';
  throw new Error(`[GS WF4] Post not built for ${d}: ${reason}`);
}

// GraphQL string literal escape. Captions travel as variables, but URLs are
// interpolated into the query, so they get escaped defensively.
function gqlString(s) {
  return String(s)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

function validUrl(u) {
  const s = String(u || '').trim();
  return /^https:\/\/\S+$/.test(s) ? s : null;
}

// ---------------------------------------------------------------- read row

const postType     = String(row['Post Type'] || '').trim();
const caption      = String(row['Caption (IG)'] || '').trim();
const firstComment = String(row['First Comment (EL)'] || '').trim();
const ready        = row['Ready'];
const alreadySent  = String(row['IG Sent'] || '').trim();

// ---------------------------------------------------------------- guards

// Ready is a Google Sheets checkbox: boolean true, not the string "TRUE".
// Accept both so a manually typed value still works.
const isReady = ready === true || String(ready).toUpperCase() === 'TRUE';
if (!isReady) fail('Ready is not TRUE');

if (alreadySent) fail(`already sent (IG Sent = "${alreadySent}")`);

if (!postType) fail('Post Type is empty');

if (!caption) {
  fail('Caption (IG) is empty. A post with no caption must not publish.');
}

if (caption.length > CAPTION_MAX) {
  fail(
    `caption is ${caption.length} characters, over the ${CAPTION_MAX} ceiling ` +
    `(Buffer rejects at 2196). Shorten it in the sheet, or move the Greek ` +
    `into the First Comment (EL) column.`
  );
}

if (firstComment && firstComment.length > COMMENT_MAX) {
  fail(`first comment is ${firstComment.length} characters, over ${COMMENT_MAX}`);
}

// ---------------------------------------------------------------- assets

let assets = [];
let igType = 'post';

if (postType === 'Single') {
  const img = validUrl(row['Image 1']);
  if (!img) fail('Post Type is Single but Image 1 is missing or not an https URL');
  assets = [`{ image: { url: "${gqlString(img)}" } }`];

} else if (postType === 'Carousel') {
  for (let i = 1; i <= 10; i++) {
    const img = validUrl(row['Image ' + i]);
    if (img) assets.push(`{ image: { url: "${gqlString(img)}" } }`);
  }
  if (assets.length < 2) {
    fail(`Post Type is Carousel but only ${assets.length} valid image URL(s) found`);
  }
  // Instagram carousels are type "post" with multiple assets, not type "carousel".
  igType = 'post';

} else if (postType === 'Reel' || postType === 'Video') {
  const vid = validUrl(row['Video URL']);
  if (!vid) {
    fail(
      'Post Type is Reel but no Video URL is present. Reels require a hosted ' +
      'MP4; a JPG thumbnail is not sufficient. Either add a Video URL or change ' +
      'this row to Single/Carousel.'
    );
  }
  assets = [`{ video: { url: "${gqlString(vid)}" } }`];
  igType = 'reel';

} else {
  fail(`unrecognised Post Type "${postType}". Expected Single, Carousel, or Reel.`);
}

// ---------------------------------------------------------------- metadata

const metaParts = [`type: ${igType}`, 'shouldShareToFeed: true'];
if (firstComment) metaParts.push('firstComment: $firstComment');

const dueAt = new Date(Date.now() + LEAD_MINUTES * 60 * 1000).toISOString();

// ---------------------------------------------------------------- mutation

const varDecls = ['$text: String!'];
if (firstComment) varDecls.push('$firstComment: String');

const query = [
  `mutation CreatePost(${varDecls.join(', ')}) {`,
  '  createPost(',
  '    input: {',
  '      text: $text',
  `      channelId: "${CHANNEL_ID}"`,
  '      schedulingType: automatic',
  '      mode: customScheduled',
  `      dueAt: "${dueAt}"`,
  `      assets: [${assets.join(', ')}]`,
  `      metadata: { instagram: { ${metaParts.join(', ')} } }`,
  '    }',
  '  ) {',
  '    ... on PostActionSuccess { post { id text dueAt status } }',
  '    ... on MutationError { message }',
  '  }',
  '}'
].join('\n');

const variables = { text: caption };
if (firstComment) variables.firstComment = firstComment;

return [{
  json: {
    igBody: { query, variables },
    // carried through for the verify node and the sheet update
    date: row['Date'],
    rowNumber: row['row_number'],
    postType,
    igType,
    assetCount: assets.length,
    captionLength: caption.length,
    hasFirstComment: Boolean(firstComment)
  }
}];
