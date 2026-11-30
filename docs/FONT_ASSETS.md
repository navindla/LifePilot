# LifePilot local font assets

All bundled fonts are sourced from the official [Google Fonts repository](https://github.com/google/fonts), are licensed under SIL Open Font License 1.1, and have their original OFL text beside the runtime assets in `android/app/src/main/assets/fonts/`.

Commercial replacements: Financier Display is replaced by Newsreader; Metric 2 VF is replaced by Barlow. No commercial font is bundled.

| Runtime file | Family / weight | Preparation | Source | Axis settings | Bytes | SHA-256 |
|---|---|---|---|---|---:|---|
| Urbanist-Bold.ttf | Urbanist Bold / 700 | Generated static | `ofl/urbanist/Urbanist[wght].ttf` | wght=700 | 43240 | afe85db4b069c55ed6ee757817f75f831c90b758eaf8499be034942e1810b964 |
| Newsreader-Regular.ttf | Newsreader 16pt Regular / 400 | Generated static | `ofl/newsreader/Newsreader[opsz,wght].ttf` | wght=400, opsz=26 | 118572 | aec945bb4f6f5d54934d7aade5e82270dd9bf0f356fcceaba57a25644496674f |
| Barlow-Regular.ttf | Barlow Regular / 400 | Official static | `ofl/barlow/Barlow-Regular.ttf` | n/a | 104068 | 95aa02c7c43096e0dd44d787ba6216864a67157e402adab59b35572e0c1577ea |
| Manrope-SemiBold.ttf | Manrope SemiBold / 600 | Generated static | `ofl/manrope/Manrope[wght].ttf` | wght=600 | 97572 | 79dae042fe7c584642f9b0b9e53840328dbc05e0ce4515a11170c8f7b3401553 |
| Inter-Regular.ttf | Inter Regular / 400 | Generated static | `ofl/inter/Inter[opsz,wght].ttf` | wght=400, opsz=14 | 341420 | 9b8ed46fd63833049795bad77588cec4caa35da29beffff1b61ddf2e0894aba8 |
| Inter-Medium.ttf | Inter Medium / 500 | Generated static | `ofl/inter/Inter[opsz,wght].ttf` | wght=500, opsz=14 | 341992 | 38225b4ea2771f795e8a7fec99125f6e1bc32219e24326b28634c398bf5519af |
| Inter-SemiBold.ttf | Inter SemiBold / 600 | Generated static | `ofl/inter/Inter[opsz,wght].ttf` | wght=600, opsz=14 | 342672 | 9c5991c39c76f7b8fade51f0a3613bf42f199042f55d1d6dd5b17e663b11fcfc |

Each generated instance was fully instantiated with FontTools 4.69.1: no file contains an `fvar` table. Name records and OS/2 weights were verified after static instancing. Android `fontFamily` mappings are the listed family names and weights.

Coverage audit: Newsreader, Manrope, and all Inter instances include English letters, digits, U+20B9, U+2212, hyphen, comma, decimal point, percent, and space. Urbanist Bold and Barlow Regular lack U+20B9; they are heading-only and must not render financial values. All source license files are preserved as `OFL-*.txt`.

Google Fonts repository revision was not pinned during acquisition; current `main` contents were used. This is the only unresolved provenance detail.
