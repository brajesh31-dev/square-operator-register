# Square Operator Register

![Original four-mark square operator illustration](site/art/register.svg)

**The order of things, drawn precisely.** A fictional editorial geometry studio and a fully interactive finite-group teaching instrument. Explore the eight symmetries of a square, actual composition under two different orders, inverse restoration, and the complete 64-cell Cayley register. All artwork and coordinates are original and synthetic.

## Contents

- [Live register](https://brajesh31-dev.github.io/square-operator-register/)
- [Operator bench](site/lab.html)
- [Mathematical method](site/method.html)
- [Model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Explore

The synthetic mark consists of four uniquely colored points whose original centered coordinates are (−2,−1), (1,−2), (2,1), and (0,2). A polygon joins them in that fixed order. Its colored labels move with their points, making every transformation distinguishable. Select first and second operators independently. Swap draft order exchanges them without changing the applied result; Apply evaluates both actual orders and their transformed marks. Undo restores the prior choices. Reset restores the initial comparison.

The table's rows designate the first operator and columns the second; its cell contains the operation that performs both. Every one of the 64 buttons selects its pair as a draft. The filled table cell marks the applied order and the outlined cell shows reversed order when the pair is distinct. A reversed-order cell may exist even when the two operations commute, because the table addresses different ordered input positions.

| First | Second | Forward | Reverse | Inverse of forward | Same? |
|---|---|---|---|---|---|
| R | S | R3S | RS | R3S | No |
| S | R | RS | R3S | RS | No |
| R | R | R2 | R2 | R2 | Yes |
| R3 | R | I | I | I | Yes |

The opening R then S yields R3S, with the first marker located at (−1,−2); S then R yields RS and the first marker at (1,2). Those are distinct outcomes, not a difference in cosmetic animation. Applying the inverse R3S to the forward outcome returns all four points exactly to their originals.

## Convention

Coordinates use the screen direction (positive y points down). R means clockwise quarter-turn (x,y)→(−y,x). S is a left/right reflection about the vertical axis (x,y)→(−x,y). R2 and R3 are two and three R applications. RS, R2S and R3S mean S followed by the indicated R power within that single named operator. I is identity.

For first A=R^a S^f and second B=R^b S^g, the composition B∘A is R^(b+(−1)^g a) S^(f XOR g), with rotation reduced modulo four. This explicit naming convention avoids silently reversing row and column interpretation. The inverse is obtained by checking the eight possible members for two-sided identity.

```mermaid
flowchart LR
 A[First / second draft] --> B[Apply and history]
 T[64-cell register] --> A
 B --> C[Forward B after A]
 B --> D[Reverse A after B]
 C --> E[Inverse lookup]
 C --> F[Geometric point transform]
 D --> G[Reversed mark]
 E --> H[Forward then inverse]
 H --> J[Restored original mark]
```

## Development

No runtime dependencies, accounts, storage, remote fonts, or external requests are required. Serve the site directory over local HTTP. The independent Node 24 model suite compares literal corner permutations against all 64 operator pairs and all 512 triples; checks both-sided inverses and colored coordinates; and verifies history and invalid operations.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

The Chromium workflow tests all four widths and both motion settings before static Pages deployment. CodeQL and workflow action revisions are pinned. Hosted verification is documented below.

## Boundaries

The project demonstrates one abstract finite group. It is not a physical engineering system, map, navigation or risk tool, real client portfolio, or proprietary Framer template. The official primary mathematical textbook is cited for the conventional group framework; all implementation and art are independently produced. No license grant or registry publication is implied.

## Verified live checkpoint — 2026-12-29

Initial source commit [c18c8e5](https://github.com/brajesh31-dev/square-operator-register/commit/c18c8e5a14b0cb7fab20fa1127e76d59f584d254) matched all 32 frozen files. The [initial hosted gate](https://github.com/brajesh31-dev/square-operator-register/actions/runs/52583731321) found an actual signed-zero coordinate discrepancy (−0 rather than canonical 0) and correctly blocked deployment. The runtime now normalizes zero coordinates; the unchanged earlier tests plus a new strict axis, inverse and composition regression test all passed. In-memory execution of the seven tests covered 3,696 strict assertions. A separate matrix oracle independently verified 64 pairs, 512 associativity triples, 3,136 coordinate checks, all eight inverses and bounded history with 4,779 assertions.

The exact repaired commit [06fe449](https://github.com/brajesh31-dev/square-operator-register/commit/06fe449312ed3dece44ee7de901e16a44aed16b4) contained only the two authorized runtime/test modifications (32 files, 48,347 bytes). [Pages verify and deploy](https://github.com/brajesh31-dev/square-operator-register/actions/runs/52584095931) and [CodeQL](https://github.com/brajesh31-dev/square-operator-register/actions/runs/52584095859) succeeded. Hosted Node passed all seven model tests; Chromium passed all eight width/motion configurations (1280, 768, 390, 320 px, standard/reduced). CodeQL logged 4/4 JavaScript files and 2/2 Actions files scanned, with both result uploads successful.

On the deployed site all 64 table buttons rendered. Opening R→S gave forward R3S, reverse RS and inverse R3S with restored identity. SVG first-marker coordinates were (32,14), (68,86), (14,32) in the respective forward, reverse and restored views. Swapping the draft alone left the applied result unchanged; Apply exchanged the actual proofs. R→R gave R2 in both directions; R3→R gave identity and all three marks aligned with the original. Undo and Reset restored previous and opening states. Five canonical pages and the custom 404 rendered; original cover loaded at intrinsic width 640. Checked flow had no page-origin console error or horizontal overflow. About/homepage, 16 topics, Discussions, and main-only were verified. Code, dependency, malware and secret alert lists showed zero open entries; no open PRs or issues at this checkpoint. This is an observed test result, not a general security or real-world fitness guarantee.
