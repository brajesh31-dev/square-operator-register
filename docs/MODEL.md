# The D4 square action

An element is represented as an R exponent 0…3 and an S exponent 0 or 1. The eight operator labels are I, R, R2, R3, S, RS, R2S, R3S. Each action applies reflection first if present and then a clockwise screen-coordinate rotation. Transform applies integer coordinate operations and never needs floating-point trigonometry.

## Composition

For first (a,f) then second (b,g), the resulting algebraic name has rotation b + (−1)^g a modulo four and reflection bit f XOR g. The exponent sign follows the fact that reflecting and then rotating about the square's center conjugates the rotation to its inverse. Closure follows from modular reduction and the binary reflection bit. The implementation expects only the eight authored identifiers and rejects other inputs.

The conventional printed product B∘A is expressed for the user as A then B. Changing order is separately evaluated rather than reconstructed by rearranging labels. All 64 register cells are computed dynamically. The table records first as row and second as column. The operator code includes an inverse search for the first element that yields identity when composed in both directions. This bounded search over eight elements is deterministic.

## Geometry

The mark uses four colored points and a connecting polygon. Positive screen y points down. For a centered point (x,y), the SVG maps to (50+18x,50+18y), within a 100×100 viewBox. The point color and index are preserved across every transformation. The restored mark applies the selected forward product and then its inverse to every original coordinate. The row of textual P1…P4 coordinates gives exact transformed integers independent of the SVG.

## State

A draft pair changes via native select, swap or table button. Applied outputs remain unchanged until Apply. Applied pairs are frozen and distinct no-op submissions do not add to history; at most 32 earlier pairs are kept. Undo restores both applied selectors, comparison figures and active table labels. Reset restores R then S. The table's outline marks the reversed pair position whenever the two inputs differ, even when that reversed result equals the forward result. No user data persists.
