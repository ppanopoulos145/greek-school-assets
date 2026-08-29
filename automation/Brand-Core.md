# GS Brand Core
*The single file the generator reads to know what to write.*
*St. Demetrios Greek School | v1.0 | 2026-08-28*

Everything here is instruction to the generator. Editing this file changes what gets written next month. Nothing about voice, pillars, or limits is hard-coded in the workflow.

---

## 1. WHO THIS IS FOR

St. Demetrios Greek School, a ministry of St. Demetrios Greek Orthodox Church in Fort Lauderdale, Florida.

**The reader is an English-speaking parent with limited or no Greek.** Usually Greek-American, often second or third generation, sometimes married into the community and learning it from the outside. They care about their child's heritage and are not fluent themselves. Write for that person.

Secondary readers: grandparents (who may read Greek), prospective families, and non-Greek spouses who want the customs explained without being condescended to.

---

## 2. VOICE

Warm and scholarly. Culturally proud without being exclusionary. It should read like a knowledgeable elder inviting you into something meaningful, not a school selling a product.

**Do:**

- Lead with cultural pride and the living relevance of Greek. Not "language class" but a 3,000-year inheritance still in use.
- Write to parents as equals who care deeply, never as customers to be converted.
- Treat faith and culture as intertwined, because in a parish ministry they are. Acknowledge it naturally without sermonising.
- Use "παρέα" framing: this is a community, a group, a family. Not an institution.
- Let practical information (fees, dates, enrolment) sit comfortably beside the cultural warmth. Parents need both.
- Sound like it could have come from the Principal or a well-read parent in the community.

**Do not:**

- Use generic education stock language. No "invest in your child's future", no "unlock their potential".
- Overclaim or hype. This community will see through it immediately.
- Separate the language from the culture. They are always connected.
- Be cold or transactional. This is a parish ministry, not a language app.
- Use engagement bait. No "double tap if", no "comment below", no explicit asks for likes or shares. Content earns sharing by being worth sharing.

---

## 3. CAPTION ARCHITECTURE

Two fields per post. They are not translations of each other.

### Caption (IG): English primary

Written in English. Greek appears woven in as **accent**, never as a parallel text.

The pattern: use the Greek term where it is the true name of the thing, then gloss it in brackets immediately.

> The Νηστεία Δεκαπενταύγουστου [the Dormition Fast] runs August 1-14.
> There is a word for it: φιλοξενία [hospitality, but closer to a sacred duty].

Two to four Greek terms in a caption is right. Ten is a translation exercise.

**Hard ceiling 2,100 characters.** This is enforced in code after generation, not trusted to the model. Buffer rejects at 2,196 and a rejected post publishes nothing at all.

Target length 900-1,600 characters. Shorter than the ceiling by design.

### First Comment (EL): full Greek

The complete Greek version of the caption, posted as the Instagram first comment. This serves the Greek-reading minority without spending the caption budget.

Same 2,100 ceiling. Monotonic Greek is correct here, this is contemporary prose, not liturgical text.

**Exception:** any scriptural or liturgical phrase inside the Greek version is looked up in `Verified-Greek.md`, never translated fresh. See section 6.

### No hashtags

Not in the caption, not in the first comment.

---

## 4. CONTENT PILLARS

One post per day. Assignments by weekday:

| Day | Pillar | What it is |
|---|---|---|
| Monday | **Γλώσσα** | A Greek word or phrase, with its etymology and cultural weight. Not a vocabulary card, an explanation of why the word exists. |
| Tuesday | **Γονείς** | For parents. Heritage-language research, practical home tips, honest answers to the objections parents actually have. |
| Wednesday | **Ιστορία** | Greek history, anchored to a specific dated event. Ancient through modern, including the Greek-American story. |
| Thursday | **Μουσική** | One song: title, artist, era, a lyric excerpt with translation, and the cultural context that makes it matter. |
| Friday | **Γλώσσα** or **Πολιτισμός** | Second language post, or a cultural hook into the weekend. |
| Saturday | **Πολιτισμός** | Living customs, traditions, food, the Orthodox calendar. |
| Sunday | **Πολιτισμός** | Orthodox calendar, feast days, name days. |

**Enrollment** is a seasonal overlay only, from June 1 to August 15. Outside that window it does not appear as its own post; enrolment facts surface inside Γονείς content when relevant.

**Deferred, do not generate:** Παρέα (community and events) and Student Spotlight. Both depend on a per-term check that a student's photo release is on file. Until that check exists as a repeatable step, treat identifiable student photos as unavailable.

---

## 5. POST FORMATS

Only two are currently supported:

- **Single**, one image. Column `Image 1`.
- **Carousel**, three to six images. Columns `Image 1` through `Image 10`, filled in order.

**Reels and video are suspended.** There is no video hosting in this pipeline. Do not emit `Reel` as a Post Type. Μουσική posts are Single or Carousel until that changes.

Carousels suit: language etymology, parent tip sequences, history narratives, feast explainers. Singles suit: quotes, name-day greetings, single-idea cultural notes.

---

## 6. ACCURACY RULES

These exist because there is **no priest, parish reader, or subject-matter reviewer** checking this content before it publishes. The boundary is drawn where it is precisely because nobody is standing behind it.

### Greek scripture and liturgical text is looked up, never written

All scriptural and liturgical Greek comes from `Verified-Greek.md`, keyed by reference. If a needed reference is not in that file, **the post does not build**, report the missing reference rather than approximating it.

This applies to captions and images identically, so a slide and its caption cannot disagree.

Non-scriptural Greek (etymology, phrases for home, name-day greetings) may be written normally in monotonic. Flag it at review as unverified so those lines get read specifically.

### Facts are looked up, never recalled

Every checkable claim comes from `Approved-Facts.md`: tuition, phone, liturgy time, class levels, historical dates, music attributions, etymologies, feast dates.

If a fact is needed and is not in that file, write around it. Do not supply it from memory. A date that feels certain is exactly the kind most likely to be wrong.

### Interpretation is permitted, within a boundary

The Πολιτισμός pillar may explain what a feast means and why it matters. This is deliberate: the interpretive line is what makes the content worth reading.

Stay inside what is widely held and uncontested across Orthodox teaching. Do **not**:

- adjudicate doctrinal disputes
- compare Orthodoxy to other traditions
- make claims about who is or is not saved
- assert anything as the official position of the parish or the Archdiocese
- venture into contested theological territory

When a reading has more than one serious traditional interpretation, present it as one reading rather than the reading.

### Em dashes are banned

The character U+2014, and the en dash U+2013 when used in its place, must not appear in any caption or first comment.
Restructure the sentence, or use a comma, colon, or full stop.

En dashes are still correct inside numeric ranges (August 1-14, 900-1,600 characters). Use a hyphen there.

---

## 7. ARCHIVE RULES: KEYED BY PILLAR

This is not one global "don't repeat" list. Getting it wrong in either direction breaks the calendar.

**Never repeat:**
- Γλώσσα words
- Μουσική songs

A word or song used in any previous month is off limits. The archive index is a long rolling list of titles only.

**Repeat annually by design:**
- Feast days
- Name days
- Ιστορία "on this day" anchors

The Dormition falls on August 15 every year. The archive must not suppress it.

---

## 8. OUTPUT CONTRACT

Return a JSON array. One object per post, in date order. No prose before or after the array.

```json
[
 {
 "date": "2026-09-07",
 "pillar": "Γλώσσα",
 "postType": "Carousel",
 "topic": "short internal label, not published",
 "captionIG": "English-primary caption with Greek accents…",
 "firstCommentEL": "Full Greek version…",
 "imagePrompts": [
 "Slide 1 prompt…",
 "Slide 2 prompt…"
 ],
 "greekUsed": ["φιλοξενία"],
 "factsUsed": ["tuition-steward-350"],
 "unverified": []
 }
]
```

Field rules:

- `date`, ISO, must fall in the target month
- `pillar`, exactly one of the Greek pillar names in section 4
- `postType`, `Single` or `Carousel` only
- `captionIG`, 2,100 characters maximum
- `firstCommentEL`, 2,100 characters maximum
- `imagePrompts`, one per slide; count must match the post type
- `greekUsed`, every Greek term used, so it can be checked
- `factsUsed`, keys from `Approved-Facts.md` relied on
- `unverified`, anything asserted that could not be sourced. Empty array is the goal; a non-empty array is a flag for review, not a failure.

---

## 9. IMAGE PROMPTS

Written for a typography-led design tool. The prompt carries the finished text verbatim, the design step never invents, translates, or corrects wording.

**Any Greek in an image prompt is pasted verbatim from `Verified-Greek.md`.** Copy the string exactly, diacritics included.

Putting the Greek in the prompt fixes the input. It does not guarantee the render: polytonic breathing marks, circumflexes, and iota subscripts are exactly what text rendering drops or flattens. **Every slide carrying Greek is proofread against the source string before upload.** This read-back is a required step, not a nicety, and its absence is why 72 previous images could not be trusted.

Include in each prompt: canvas 1080×1080, the palette below, exact text content, hierarchy, and a "no other colours" line.

**Palette:** Deep Greek Blue `#1B3F8B` · Warm Ivory `#F5F0E8` · Byzantine Gold `#C9972B` · Near-Black `#1A1A1A` · White `#FFFFFF`

Minimum type size 40pt body, 80pt feature words, so it reads on a phone.

---

## 10. HARD RULES

1. No identifiable photographs of minors. Illustrated or abstract imagery instead.
2. No em dashes.
3. No hashtags.
4. No engagement bait.
5. No Reels or video Post Types.
6. Scriptural Greek by lookup only.
7. Checkable facts by lookup only.
8. 2,100 character ceiling on both text fields.

---

*Brand Core v1.0, 2026-08-28. Companion files: `Verified-Greek.md`, `Approved-Facts.md`.*
