# Verba open data (Verba 3.0)

Some data in the Verba app (iOS) is adapted from material licensed under Creative Commons Attribution-ShareAlike 4.0.
The licence requires Verba to share that adapted material under the same licence. This folder is that material, the
same version as the data shipped in Verba 3.0, free to download without an account, without DRM and without
tracking. It holds what the licence requires and nothing more; the sections below say, dataset by dataset, why a dataset
is or isn't here. Section numbers (§) refer to the licence's legal code.

**Licence:** every data file here is licensed under the [Creative Commons Attribution-ShareAlike 4.0 International licence (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)
([legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en)). You may copy, change and share it, including commercially, if you credit the creators
named below, link to the licence, say what you changed and share your changes under the same licence. The material is
provided as-is, without warranties (§5 and §6).

**Nothing in the App Store licence limits your rights to this data under CC BY-SA 4.0.** Verba ships these files as plain
resources, without added encryption or obfuscation.

Verba is not affiliated with, sponsored or endorsed by the Wikimedia Foundation, Wiktionary, kaikki.org, the NGSL Project or the authors of wordfreq. Their names are used only to give credit.

**Contact:** support@verbavocab.com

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
| `word-lists/nawl-academic-en.tsv` | 857 | 15 KB | `7eaa00cfdaf3725df249d6af69cff78311e399ce754187564e37c0ae773145ad` |
| `word-lists/nawl-academic-exam-en.tsv` | 257 | 8 KB | `ecac08b87b0f139092ea20efb8560f994b4ce4f49df5845e2b3ecada8cb9b0ef` |

The JSON files in `wiktionary/` are byte-for-byte the files inside the app. The TSV files are UTF-8, tab-separated,
with a header row; the lines starting with `#` before it repeat the attribution (in pandas:
`read_csv(path, sep="\t", comment="#")`).

## 1. Verb tables and word origins (Wiktionary): published

- **Why it is here:** these files are Adapted Material (§1(a)): Verba selected, rearranged and reformatted Wiktionary
  content. Verba shares them in the app, so ShareAlike applies (§3(b)): they are licensed under CC BY-SA 4.0, and this is
  the copy.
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
    generate them (`conjugations-tr.json`), so they contain no Wiktionary data.

## 2. English academic words (New Academic Word List 1.2): published

- **Why it is here:** Verba's selection of NAWL headwords, kept in NAWL's order, is an adaptation of NAWL's selection
  and arrangement, so it is shared under CC BY-SA 4.0 (§3(b)). Only that is published: the headwords, their position and
  their NAWL rank. Verba's own CEFR levels, parts of speech, definitions, examples and translations are not derived from
  NAWL and are not included.
- **Files:**
  - `word-lists/nawl-academic-en.tsv`: the app's "Academic words" collection, 857 words. Columns: `order`
    (position in the collection), `headword`, `nawl_rank` (position in NAWL 1.2).
  - `word-lists/nawl-academic-exam-en.tsv`: the 257 rows of the English "Academic" exam-prep list
    (`en_exam_academic`, positions 44–300) that follow NAWL 1.2 order. Columns: `order` (position in
    the app's list), `headword`, `nawl_rank`, `source` (always `nawl-1.2`). The 43 words before them come from
    Verba's own seed table, not from NAWL, and are not included.
- **Work:** New Academic Word List (NAWL) 1.2: https://www.newgeneralservicelist.com/new-academic-word-list
- **Creators:** Charles Browne, Brent Culligan and Joseph Phillips. Recommended citation: Browne, C., Culligan, B. &
  Phillips, J. (2013). The New Academic Word List. Retrieved from https://www.newgeneralservicelist.com
- **Licence of the source:** CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
- **Changes (adapted material):** Verba selected 857 of the list's 959 headwords for the collection (mostly
  leaving out words it rates below CEFR B1), and 257 for the exam-prep list, and kept NAWL 1.2's order in both
  (`nawl_rank` is the word's position in NAWL 1.2).

## 3. wordfreq: not published, because nothing of it is shared

- **Why it is not here:** Verba used wordfreq's word frequencies only as a ranking signal, offline, when it chose and
  ordered its own CEFR-levelled words for the exam-prep lists. No wordfreq data is in the app or in this folder: no
  frequency values and no wordfreq word lists. So Verba does not Share anything of wordfreq (§1, "Share"), and the
  licence's conditions, which apply when the Licensed Material or Adapted Material is shared (§3), are not triggered;
  the licence does not restrict uses of material that need no permission under it (§8(a)). Its database clause (§4)
  applies only when all or a substantial portion of a database's contents is extracted, reused or shared, which Verba
  does not do. The exam-prep lists are therefore Verba's own selections and are not part of this folder (except the
  NAWL part of the English academic list, section 2).
- **Credit (courtesy, as in the app's Credits):** word frequencies come from wordfreq 3.1.1 by Robyn Speer
  (https://github.com/rspeer/wordfreq), under the Apache License 2.0, with data under CC BY-SA 4.0. Its sources include Wikipedia,
  OpenSubtitles, Google Books Ngrams, ParaCrawl, the Leeds Internet Corpus and the SUBTLEX word lists by Marc Brysbaert
  et al., which are freely available data.

## What else is in the app but not here, and why

- **Verba's own content:** definitions, example sentences, translations, notes, CEFR levels, parts of speech, audio and
  the app's code. These are separate works placed next to the licensed data, not adaptations of it, so ShareAlike
  doesn't reach them.
- **Exam-prep word lists** (all languages, apart from the NAWL part of the English academic list in section 2):
  Verba's own words in Verba's own order, see section 3. The task lists "Task Instructions" and "Letters and Emails"
  come only from Verba's own seed table and collection sentences.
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
