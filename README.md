# Square Operator Register

![Original four-mark square operator illustration](site/art/register.svg)

**The order of things, drawn precisely.** A fictional editorial geometry studio and a fully interactive finite-group teaching instrument. Explore the eight symmetries of a square, actual composition under two different orders, inverse restoration, and the complete 64-cell Cayley register. All artwork and coordinates are original and synthetic.

## Contents

- [Intended live register](https://brajesh31-dev.github.io/square-operator-register/)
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

The Chromium workflow tests all four widths and both motion settings before static Pages deployment. CodeQL and workflow action revisions are pinned. No hosted pass or deployment is claimed until actual evidence is available.

## Boundaries

The project demonstrates one abstract finite group. It is not a physical engineering system, map, navigation or risk tool, real client portfolio, or proprietary Framer template. The official primary mathematical textbook is cited for the conventional group framework; all implementation and art are independently produced. No license grant or registry publication is implied.
