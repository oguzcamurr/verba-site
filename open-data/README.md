# Verba open data (Verba 3.0)

This is the free copy of the data in the Verba app (iOS) that is adapted from Creative Commons
Attribution-ShareAlike sources. It is the same version as the data shipped in Verba 3.0, and it is free to
download without an account, without DRM and without tracking.

**Licence:** every data file here is licensed under the [Creative Commons Attribution-ShareAlike 4.0 International licence (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)
([legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en)). You may copy, change and share it, including commercially, if you credit the creators
named below, link to the licence, say what you changed and share your changes under the same licence. The material is
provided as-is, without warranties (sections 5 and 6 of the licence).

**Nothing in the App Store licence limits your rights to this data under CC BY-SA 4.0.** Verba ships these files as plain
resources, without added encryption or obfuscation.

Verba is not affiliated with, sponsored or endorsed by the Wikimedia Foundation, Wiktionary, kaikki.org, the NGSL Project or the authors of wordfreq. Their names are used only to give credit.

## Files

| File | Entries | Size | SHA-256 |
|---|---:|---:|---|
| `wiktionary/conjugations-de.json` | 1,049 | 1.3 MB | `d9b97c00e4127d5d63bf10d994b896facc3eeb92b064cabc74ab1430f0ec5557` |
| `wiktionary/conjugations-en.json` | 84 | 52 KB | `3ef4e98cd55050ef371aaa8d3069dcbd60f0ebcd6d8f5a60bcc6e16c6daaeea5` |
| `wiktionary/conjugations-es.json` | 1,184 | 2.0 MB | `989cad68185ec9947afa48ec065457833e5afa5f222c40dc478aa5d7cc851682` |
| `wiktionary/conjugations-fr.json` | 1,122 | 1.8 MB | `575eb5eefa8d12b7cb5feacdfcd100d974069e661f5b0a579c5253ae1eccd1aa` |
| `wiktionary/etymology-de.json` | 3,769 | 390 KB | `f47bfa58c2db39de5e091716ca068650d9127513be077be74ada2dd70d4b2d9d` |
| `wiktionary/etymology-en.json` | 3,852 | 422 KB | `e1b90ef569634b1fbbec3d1ea4a249170549e5286f3886ece157260ff0a3d1af` |
| `wiktionary/etymology-es.json` | 3,794 | 360 KB | `686849319bc9a9674e20879f40bd911d75117be3c273d4514ceaf9a0b7998530` |
| `wiktionary/etymology-fr.json` | 3,657 | 383 KB | `b0990922e969b44e97ac5ff5b552b46c8096e35e9e3a06501526d18f3a87022b` |
| `wiktionary/etymology-tr.json` | 2,893 | 278 KB | `ce73e20f9f579d04599ffa2ccc356639c2b9e78b4db281fdef75fa73c12f8f89` |
| `word-lists/exam-lists-de.tsv` | 3,669 | 156 KB | `9bffa726b967cb48f9549c3c742844d5a30c3bc172e7694ae3efac49baa0068a` |
| `word-lists/exam-lists-en.tsv` | 2,450 | 106 KB | `aa99e1f7f3fa24e6ed764d38343f5f878fb0ed9b5dbe83555c03a5d38adb269d` |
| `word-lists/exam-lists-es.tsv` | 3,634 | 152 KB | `1fc88cbe1470e8503c0adebabe8fa51562482b8296e6328421c1df734390b283` |
| `word-lists/exam-lists-fr.tsv` | 3,625 | 152 KB | `efc9eb951cf6551fcff125fe76065ed371ed75cdad99ebab9a0c23626052680c` |
| `word-lists/exam-lists-tr.tsv` | 3,308 | 137 KB | `bc8a824bffc957fe94f2b574b56b391edd01fbe7c3f0baa1e74a56cb54e06c14` |
| `word-lists/nawl-academic-en.tsv` | 857 | 30 KB | `888bcf8843f565e58c873e038f662fb006e8eeced49c0f1bf96b5826ae71f55a` |

The JSON files in `wiktionary/` are byte-for-byte the files inside the app. The TSV files are UTF-8, tab-separated,
with a header row; the lines starting with `#` before it repeat the attribution (in pandas:
`read_csv(path, sep="\t", comment="#")`).

## 1. Verb tables and word origins (Wiktionary)

- **Files:** `wiktionary/conjugations-<de|en|es|fr>.json` (verb tables: German 1,049, English 84, Spanish 1,184, French 1,122 verbs) and
  `wiktionary/etymology-<de|en|es|fr|tr>.json` (word origins: German 3,769, English 3,852, Spanish 3,794, French 3,657, Turkish 2,893 words).
- **Work:** Wiktionary, the free dictionary, English edition: https://en.wiktionary.org
- **Creators:** Wiktionary contributors. The authors of each entry are in its page history
  (`https://en.wiktionary.org/wiki/<page>?action=history`). Every file stores the Wiktionary page title of each entry
  in its `pages` field, keyed like the entries.
- **Licence of the source:** Wiktionary text is dual-licensed under CC BY-SA 4.0 and the GFDL. Verba uses it under
  **CC BY-SA 4.0 only**: https://creativecommons.org/licenses/by-sa/4.0/
- **Extraction:** Wiktextract by Tatu Ylonen (https://github.com/tatuylonen/wiktextract, code under the MIT licence),
  via the kaikki.org per-language dictionaries (https://kaikki.org): structured data extracted by kaikki.org on
  2026-10-30 from the English Wiktionary dump of 2026-10-01. Citation: Tatu Ylonen, "Wiktextract: Wiktionary as
  Machine-Readable Structured Data", *Proceedings of LREC 2022*, pp. 1317–1325.
- **Changes (adapted material):**
  - Verb tables: Verba selected the verbs in its word packs and took their forms from Wiktionary's conjugation tables.
    It spelled out compound tenses, reflexive pronouns, separable prefixes, negation, French elision and *être*
    agreement as whole forms. Where Wiktionary allows two auxiliaries, it chose one. English tables are kept only for
    irregular verbs.
  - Word origins: Verba selected the words in its packs and read only Wiktionary's etymology templates, never the
    prose. It turned them into at most three steps (language code, form, inherited or borrowed). Where a page has
    several etymologies, it chose one by meaning.
  - Nothing was added that the source does not contain. Turkish verb tables are not here: Verba's own grammar rules
    generate them, so they contain no Wiktionary data.

## 2. English academic words (New Academic Word List 1.2)

- **Files:** `word-lists/nawl-academic-en.tsv` (the app's "Academic words" collection) and the `en_exam_academic`
  list in `word-lists/exam-lists-en.tsv`.
- **Work:** New Academic Word List (NAWL) 1.2: https://www.newgeneralservicelist.com/new-academic-word-list
- **Creators:** Charles Browne, Brent Culligan and Joseph Phillips. Recommended citation: Browne, C., Culligan, B. &
  Phillips, J. (2013). The New Academic Word List. Retrieved from https://www.newgeneralservicelist.com
- **Licence of the source:** CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
- **Changes (adapted material):** Verba selected 857 of the list's 959 headwords (mostly leaving out words it
  rates below CEFR B1) and kept NAWL 1.2's order (`nawl_rank` is the word's position in NAWL 1.2). The CEFR level and
  part of speech are Verba's own. For `en_exam_academic`, a few words from Verba's own seed table come first, then
  Verba's words in NAWL 1.2 order up to 300. Verba's definitions, examples and translations are not part of this
  data.

## 3. Exam-prep word lists ranked with wordfreq (all five languages)

- **Files:** `word-lists/exam-lists-<de|en|es|fr|tr>.tsv`.
- **Source used:** wordfreq 3.1.1 by Robyn Speer (https://github.com/rspeer/wordfreq). Its code is under the Apache License 2.0 and its
  data under CC BY-SA 4.0. The data includes Google Books Ngrams (http://books.google.com/ngrams), Wikipedia,
  OpenSubtitles 2018 (via OPUS, http://opus.nlpl.eu/OpenSubtitles.php, from http://www.opensubtitles.org), ParaCrawl,
  the Leeds Internet Corpus, and the SUBTLEX word lists (SUBTLEX-US, -UK, -DE and others) created by Marc Brysbaert et
  al. (http://crr.ugent.be/programs-data/subtitle-frequencies). SUBTLEX is freely available data. wordfreq citation:
  Robyn Speer (2022), rspeer/wordfreq: v3.0, Zenodo, https://doi.org/10.5281/zenodo.7199437. The full list of sources
  and citations is in wordfreq's README.
- **What Verba did:** the words are Verba's own CEFR-levelled words. Verba ranked them by wordfreq Zipf frequency, plus
  a bonus for the exam topic areas mapped to its own themes, and kept the top words per level. No frequency value is
  included. These are Verba's selections, not official exam lists, and they don't predict any exam's questions. They
  are published under CC BY-SA 4.0 because they were made with CC BY-SA 4.0 data.
- **Lists included:**

| Language | List | Name in the app | Words | Source tags |
|---|---|---|---:|---|
| German | `de_exam_a1` | Exam Prep A1 | 450 | wordfreq |
| German | `de_exam_a2` | Exam Prep A2 | 550 | wordfreq |
| German | `de_exam_b1` | Exam Prep B1 | 749 | wordfreq |
| German | `de_exam_b2` | Exam Prep B2 | 700 | wordfreq |
| German | `de_exam_c1` | Exam Prep C1 | 500 | wordfreq |
| German | `de_exam_c2` | Exam Prep C2 | 300 | wordfreq |
| German | `de_exam_academic` | Academic | 300 | verba-seed, wordfreq |
| German | `de_exam_argument` | Opinion and Discussion | 120 | function-wordfreq, verba-seed |
| English | `en_exam_b1` | Exam Prep B1 | 500 | wordfreq |
| English | `en_exam_b2` | Exam Prep B2 | 600 | wordfreq |
| English | `en_exam_c1` | Exam Prep C1 | 600 | wordfreq |
| English | `en_exam_c2` | Exam Prep C2 | 300 | wordfreq |
| English | `en_exam_academic` | Academic | 300 | nawl-1.2, verba-seed |
| English | `en_exam_argument` | Opinion and Discussion | 150 | verba-function, verba-seed |
| Spanish | `es_exam_a1` | Exam Prep A1 | 425 | wordfreq |
| Spanish | `es_exam_a2` | Exam Prep A2 | 550 | wordfreq |
| Spanish | `es_exam_b1` | Exam Prep B1 | 750 | wordfreq |
| Spanish | `es_exam_b2` | Exam Prep B2 | 700 | wordfreq |
| Spanish | `es_exam_c1` | Exam Prep C1 | 500 | wordfreq |
| Spanish | `es_exam_c2` | Exam Prep C2 | 300 | wordfreq |
| Spanish | `es_exam_academic` | Academic | 300 | verba-seed, wordfreq |
| Spanish | `es_exam_argument` | Opinion and Discussion | 109 | function-wordfreq, verba-seed |
| French | `fr_exam_a1` | Exam Prep A1 | 405 | wordfreq |
| French | `fr_exam_a2` | Exam Prep A2 | 550 | wordfreq |
| French | `fr_exam_b1` | Exam Prep B1 | 750 | wordfreq |
| French | `fr_exam_b2` | Exam Prep B2 | 700 | wordfreq |
| French | `fr_exam_c1` | Exam Prep C1 | 500 | wordfreq |
| French | `fr_exam_c2` | Exam Prep C2 | 300 | wordfreq |
| French | `fr_exam_academic` | Academic | 300 | verba-seed, wordfreq |
| French | `fr_exam_argument` | Opinion and Discussion | 120 | function-wordfreq, verba-seed |
| Turkish | `tr_exam_a1` | Exam Prep A1 | 443 | wordfreq |
| Turkish | `tr_exam_a2` | Exam Prep A2 | 550 | wordfreq |
| Turkish | `tr_exam_b1` | Exam Prep B1 | 695 | wordfreq |
| Turkish | `tr_exam_b2` | Exam Prep B2 | 700 | wordfreq |
| Turkish | `tr_exam_c1` | Exam Prep C1 | 500 | wordfreq |
| Turkish | `tr_exam_academic` | Academic | 300 | verba-seed, wordfreq |
| Turkish | `tr_exam_argument` | Opinion and Discussion | 120 | function-wordfreq, verba-seed |

- **Source tags** (`source` column):
  - `wordfreq`: chosen and ordered by wordfreq frequency within Verba's words of that level (or Verba's academic
    words).
  - `nawl-1.2`: placed in New Academic Word List 1.2 order (English academic list only).
  - `function-wordfreq`: a conjunction or discourse adverb from Verba's bank, ordered by wordfreq frequency (opinion and
    discussion lists).
  - `verba-function`: taken from a Verba collection in its own order (the English connectors).
  - `verba-seed`: from Verba's own seed table of functional words, in the table's order.
- The task lists "Task Instructions" and "Letters and Emails" are not here: they come only from Verba's own seed table
  and collection sentences, with no CC BY-SA 4.0 source.

## What is in the app but not here, and why

- **Verba's own content:** definitions, example sentences, translations, notes, audio and the app's code. These are
  separate works placed next to the licensed data, not adaptations of it, so ShareAlike doesn't reach them.
- **Turkish verb tables** (`conjugations-tr.json`): made by Verba's own grammar rules, no outside data.
- **Synonyms, word families, extra meanings and the other collections** (`word-relations-*`, `word-senses-*`,
  `collections*`): written for Verba. For synonyms, word families and collections, Wiktionary data served at most as
  a list of candidates or as a check; no Wiktionary text was copied.
- **New General Service List (NGSL):** not used in any shipped file.
- **Pronunciations (IPA)**: generated offline by the eSpeak NG program; no CC BY-SA 4.0 data.
- **Department word lists:** candidate words were found by counting how often words occur in OpenStax textbooks.
  Only the counts were used; no text from the books was copied or included, and the words are Verba's own cards.
- **Word pictures:** Noto Emoji (Apache License 2.0 / SIL Open Font License 1.1), not ShareAlike; credited in the app.

## How this folder is made

`python3 -I tools/content/open_data.py build OUT_DIR` in the Verba source, from the files the app ships. The output is
deterministic: the same app data always gives the same bytes. Built for Verba 3.0.
