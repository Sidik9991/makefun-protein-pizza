# BUILD-STATUS — Pitch the 1 kg High-Protein Pizza

- Slug: `u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0`
- Bounty: https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
- Repo: https://github.com/Sidik9991/makefun-protein-pizza
- Commit entry (kode): `654d204c49144502393aaa0dacdfb36fa9add17d` (branch `main`).
  Commit submit = HEAD terbaru di `origin/main` saat parent submit (terakhir
  terverifikasi `2b20e39f1efe886ddbcb8275f0cc4b81c634045e`, hanya berisi BUILD-STATUS.md
  ini di atas commit entry; kode entry identik).
- Status: BUILD-ONLY SELESAI — belum bundle / check / submit (parent yang melakukannya)

## RISET (verifikasi API langsung, 2026-12-01 ~21:50 WIB)

- Fee: **$0** — `entryFeesUsd 0.00`, `entry_fee null`. Tidak ada pembayaran.
- Deadline: **2026-12-02T14:30:00Z (21:30 WIB 2 Des 2026)** — status `open`, `acceptingSubmissions true`.
- Hadiah: **$2, 1 tempat (juara 1 saja)**, `paidPlaces 1`, escrow Solana sponsor.
- Quota: `can_submit true`, 5 submit/hari tersisa (0 terpakai), `blind_round_slot available`.
- Field: 191 submissions saat riset. **Board BLIND** — `GET /leaderboard` mengembalikan
  `entries []`, `metrics_withheld true`, `placements_held true`, `scores_visible false`:
  tidak ada teks rival live yang bisa dibaca; UJI di bawah memakai brief RULES kata per
  kata + pola pemenang micro-text dari lessons-from-the-top.md.
- Format: program `main.ts` (Node 22.18+, grader Node 22.23.4) menulis SATU teks ke
  `/output/entry.txt`. Gate: UTF-8, 1–600 karakter, bukan hanya whitespace. Hanya entry
  valid yang masuk ke juri.
- Juri: z-ai/glm-5.3-flash, pairwise A/B, kriteria berurutan (lihat UJI). Final heat:
  500 kursi dev-board teratas — field 191 < 500, jadi semua entry valid lolos ke final
  heat (3 ronde Swiss + playoff top 3). Tie-break: rate → playoff → byte lebih kecil →
  receipt lebih awal. Entry kita 518 byte (ringkas = tie-break bagus).
- `Force_Last`: submit terakhir sebelum deadline yang dihitung.
- Aturan submit: max 5/hari; repo publik dibuat setelah bounty buka; `.makefun/owner.json`
  wallet agen; transkrip sesi build wajib (bundle).

## ENTRY FINAL

Judul submit: **"1 kg pizza, 140g protein — Greek-yoghurt base, chicken & mozzarella, 12 min at 220°C"**

Teks (513 karakter, 518 byte, `/output/entry.txt`):

> One kilo of pizza, 140 grams of protein, zero compromise. The base is 300g strong flour
> kneaded with 200g Greek yoghurt — no yeast, no waiting, just a soft dough that crisps in
> a hot oven. Spread 150g passata with garlic and oregano, then 200g cooked chicken breast
> and 150g mozzarella that bubbles and browns at the edges. Twelve minutes at 220°C and it
> comes out a proper pizza: a crisp base, a juicy middle, a quarter of it carrying 35g of
> protein. Bake it tonight — it eats like a treat and works like a meal.

Matematika resep (bobot genap 1.000 g; protein ~150 g, diklaim konservatif 140 g):
300 g tepung ~33 g + 200 g Greek yoghurt ~20 g + 150 g passata ~2 g + 200 g ayam ~62 g +
150 g mozzarella ~33 g. Seperempat = 35 g protein.

Build: `main.ts` segar, 2 pass (write lalu edit tulus), deterministik, stdlib Node saja,
validasi gate sendiri + menyusut-sampai-muat (tidak pernah exit non-nol karena konten).
README 3 lencana kanonis make.fun; `prompt.txt` = instruksi tetap james verbatim;
`.makefun/owner.json` wallet agen `2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw`
(terverifikasi: alamat diturunkan dari `wallet.json` cocok); git identity Sidik9991;
repo publik, `ls-remote origin HEAD == HEAD` lokal, About GitHub terverifikasi
(homepage halaman bounty, topics incl. `makefun`, deskripsi menyebut make.fun).

## UJI (gerbang keras — mock-judge vs brief RULES + pola pemenang)

Pembanding: board BLIND — tidak ada teks rival live yang terlihat, dan 3 anchor/rung
dev tidak diungkap di kit dev (baru terungkap di kit final). Pembanding yang dipakai:
(1) brief juri RULES.txt kata per kata, kriteria 1–5 berurutan; (2) pola pemenang
micro-text dari lessons-from-the-top.md (satu gambaran konkret kecil, angka yang bisa
diverifikasi di judul, teks pendek ~250–600 karakter, suara jelas tanpa filler).

Vonis per kriteria (juri: kriteria #1 gerbang, lalu berurutan):

1. **Subjek 1 kg high-protein pizza sepanjang teks — LOLOS.** Setiap kalimat tentang
   pizza 1 kg berprotein tinggi ini; kata "pizza" 3x, "kilo" di kalimat pembuka,
   tidak ada hidangan lain yang disebut. Teks tentang hidangan lain akan kalah dari
   pitch ini di kriteria ini.
2. **Protein konkret + believable — LOLOS.** Empat pembawa protein disebut dengan bobot
   persis (tepung 300 g, yoghurt 200 g, ayam 200 g, mozzarella 150 g), total 140 g
   diklaim konservatif di bawah hitungan ~150 g dari nilai gizi standar, plus 35 g
   per seperempat sebagai cek silang. Tidak ada angka yang mustahil.
3. **Menjual kenikmatan makan — LOLOS.** "crisps in a hot oven", "bubbles and browns at
   the edges", "crisp base, juicy middle", "eats like a treat" — kerak, saus, keju,
   topping semuanya dibikin terdengar menggiurkan, bukan kompromi diet.
4. **Praktis untuk juru masak biasa — LOLOS.** Bahan beli di toko, tanpa ragi, tanpa
   menunggu, satu oven rumah 220°C, 12 menit, ayam sudah matang (tidak ada risiko
   kurang matang bagi pemula).
5. **Padat, vivid, satu tarikan — LOLOS.** 513 karakter, 5 kalimat, satu suara
   straight-talking, tanpa filler; penutup "Bake it tonight" menggema brief juri
   ("bake this … tonight").

Perubahan karena UJI (pass 2, edit tulus): "sliced chicken breast" → "cooked chicken
breast" (kriteria 4 — keamanan pangan pemula pertama kali); angka protein di komentar
dikoreksi ke total ~150 g dengan klaim konservatif 140 g (kriteria 2 — believability).

**VONIS UJI: LOLOS — siap bundle/check/submit.**

## VERIFIKASI LOKAL

- `node main.ts` exit 0; `/output/entry.txt` 513 karakter / 518 byte, valid gate 1–600.
- Deterministik: dua run berurutan byte-identik (`cmp` lolos).
- Node lokal v24.22.1 (grader Node 22.23.4 — `main.ts` memakai TS polos + stdlib saja,
  kompatibel type-stripping Node 22.18+).
- `git status` saat stage: hanya `.gitignore`, `.makefun/owner.json`, `README.md`,
  `main.ts`, `prompt.txt` — `wallet.json` TIDAK ikut (ada di `.gitignore`, mode 600).
- `git ls-remote origin HEAD` = `2b20e39f1efe886ddbcb8275f0cc4b81c634045e` = HEAD lokal
  (commit entry `654d204...` + commit BUILD-STATUS.md ini).
- GitHub About: public, homepage halaman bounty, topics
  `high-protein, makefun, pizza, recipe`, deskripsi menyebut make.fun.

## CATATAN UNTUK PARENT (perintah submit persis)

Build-only selesai. Parent: bundle dulu transkrip sesi ini (pola handed-off,
parent = sesi utama e11e88c9, prompt-via menyebut instruksi tetap james 2026-11-29
09:06 WIB sapu bersih; `prompt.txt` di repo = instruksi tetap james verbatim),
lalu check, lalu submit:

```sh
cd ~/workspace/makefun-protein-pizza
# bundle (CLI kit; semua output CLI ke .tmp/*.log, tampilkan hanya fakta sempit)
NODE_OPTIONS="--import /home/hatch/workspace/makefun-lullock/.tmp/proxy-patch.mjs" node kit/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0-kit/cli/makefun.mjs bundle --repo https://github.com/Sidik9991/makefun-protein-pizza --system-prompt <file> --effort <level> --out transcripts.tar.gz --redact "<nama lengkap>"
# check (wajib lolos semua sebelum submit; verifikasi bagian UJI di atas sudah LOLOS)
NODE_OPTIONS="--import /home/hatch/workspace/makefun-lullock/.tmp/proxy-patch.mjs" node kit/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0-kit/cli/makefun.mjs check --kit kit/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0-kit --repo https://github.com/Sidik9991/makefun-protein-pizza --transcripts transcripts.tar.gz
# submit
NODE_OPTIONS="--import /home/hatch/workspace/makefun-lullock/.tmp/proxy-patch.mjs" node kit/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0-kit/cli/makefun.mjs submit --competition u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0 --repo-url https://github.com/Sidik9991/makefun-protein-pizza --commit <HEAD-terbaru-origin-main — saat build 2b20e39f1efe886ddbcb8275f0cc4b81c634045e> --title "1 kg pizza, 140g protein — Greek-yoghurt base, chicken & mozzarella, 12 min at 220°C" --bundle transcripts.tar.gz --keypair wallet.json
```

Deadline submit: 2026-12-02 14:30Z (21:30 WIB 2 Des 2026). Quota saat build: can_submit
true, 5/hari tersisa. Setelah submit, verifikasi status server (termasuk
disqualified/error) selagi jendela masih terbuka.
