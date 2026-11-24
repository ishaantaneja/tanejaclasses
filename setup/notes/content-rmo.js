/* Taneja Classes free notes: RMO / INMO starter list. Same format as content.js. */
module.exports = [
{
  slug: "rmo-inmo-starter-list",
  title: "RMO & INMO Starter List",
  sub: "Proof techniques, topics and standard results beyond IOQM, for the later stages of the Indian maths Olympiad",
  check: true,
  note: "RMO and INMO answers are full written proofs. Learn each result with its proof, practise past RMO and INMO papers, and check HBCSE's official page for the current year's rules and dates. Start with the IOQM Starter List if you have not covered it.",
  sections: [
    { h: "Proof techniques", items: [
      ["Mathematical induction", "Prove $P(1)$, then $P(k) \\Rightarrow P(k+1)$; strong induction assumes $P(1), \\dots, P(k)$"],
      ["Contradiction and contrapositive", "Assume the opposite and reach an impossibility; or prove 'not $Q$ implies not $P$'"],
      ["Extremal principle", "Look at the largest, smallest, first or last object"],
      ["Invariants and monovariants", "Find a quantity that never changes, or always moves one way, under the allowed moves"],
      ["Pigeonhole principle", "$n$ objects in $k$ boxes: some box holds at least $\\lceil n/k \\rceil$"],
      ["Infinite descent", "A smallest positive solution would give a smaller one, so no solution exists"],
      ["Writing proofs", "State each claim, justify every step, and check the equality and edge cases"]
    ]},
    { h: "Number theory", items: [
      ["Order", "If $\\gcd(a, n) = 1$, the order of $a$ mod $n$ (least $d > 0$ with $a^d \\equiv 1$) divides $\\varphi(n)$, and $a^m \\equiv 1 \\pmod n$ iff the order divides $m$"],
      ["Lifting the exponent (odd prime $p$)", "If $p \\mid a - b$, $p \\nmid a$, $p \\nmid b$: $v_p(a^n - b^n) = v_p(a - b) + v_p(n)$"],
      ["Quadratic residues", "For an odd prime $p \\nmid a$: $a^{(p-1)/2} \\equiv \\left(\\frac{a}{p}\\right) \\pmod p$ (Euler's criterion); $-1$ is a square mod $p$ iff $p \\equiv 1 \\pmod 4$"],
      ["Sums of two squares", "A prime $p \\equiv 1 \\pmod 4$ is a sum of two squares; a prime $p \\equiv 3 \\pmod 4$ is not"],
      ["Useful residues", "Squares mod 4: 0, 1. Odd squares $\\equiv 1 \\pmod 8$. Cubes mod 9: 0, 1, 8. Fourth powers mod 16: 0, 1"],
      ["Pell's equation", "For a positive non-square integer $d$, $x^2 - dy^2 = 1$ has infinitely many positive integer solutions"],
      ["Diophantine strategies", "Factorise, bound sizes, work mod a well-chosen number, use parity or descent"]
    ]},
    { h: "Algebra", items: [
      ["Mean inequalities", "For positive reals: $\\text{QM} \\ge \\text{AM} \\ge \\text{GM} \\ge \\text{HM}$"],
      ["Rearrangement and Chebyshev", "Similarly ordered sequences maximise $\\sum a_ib_i$; for similarly ordered $a_i, b_i$: $n\\sum a_ib_i \\ge \\left(\\sum a_i\\right)\\left(\\sum b_i\\right)$"],
      ["Jensen's inequality", "For convex $f$: $f\\!\\left(\\frac{x_1 + \\cdots + x_n}{n}\\right) \\le \\frac{f(x_1) + \\cdots + f(x_n)}{n}$ (reversed for concave $f$)"],
      ["Schur's inequality", "For $a, b, c \\ge 0$, $t > 0$: $a^t(a-b)(a-c) + b^t(b-a)(b-c) + c^t(c-a)(c-b) \\ge 0$"],
      ["Integer polynomials", "If $P$ has integer coefficients, $a - b \\mid P(a) - P(b)$ for integers $a \\ne b$"],
      ["Rational root theorem", "A rational root $\\frac{p}{q}$ (lowest terms) of $a_nx^n + \\cdots + a_0$ has $p \\mid a_0$ and $q \\mid a_n$"],
      ["Functional equations", "Substitute $0$, $1$, $x = y$, $y = -x$; prove injectivity or surjectivity; Cauchy's equation $f(x + y) = f(x) + f(y)$ with $f$ monotonic or continuous gives $f(x) = cx$"],
      ["Linear recurrences", "$a_{n+2} = pa_{n+1} + qa_n$: if $x^2 = px + q$ has distinct roots $\\alpha, \\beta$, then $a_n = A\\alpha^n + B\\beta^n$"]
    ]},
    { h: "Combinatorics", items: [
      ["Double counting", "Count the same set in two ways and equate"],
      ["Graph basics", "Handshake lemma: $\\sum \\deg v = 2E$, so the number of odd-degree vertices is even. A tree on $n$ vertices has $n - 1$ edges"],
      ["Ramsey number", "$R(3, 3) = 6$: among any 6 people, 3 know each other or 3 are mutual strangers"],
      ["Colouring arguments", "Chessboard and other colourings show a tiling or path is impossible"],
      ["Games", "Find winning and losing positions; symmetry strategies; invariants"],
      ["Generating functions", "Encode a sequence as $\\sum a_nx^n$ to count combinations"]
    ]},
    { h: "Geometry", items: [
      ["Angle chasing", "Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment"],
      ["Triangle centres", "Euler line: circumcentre $O$, centroid $G$, orthocentre $H$ are collinear with $OG : GH = 1 : 2$. The nine-point circle has radius $\\frac{R}{2}$ and centre at the mid-point of $OH$"],
      ["Tangent lengths", "Incircle tangent lengths from $A, B, C$ are $s - a$, $s - b$, $s - c$; inradius $r = \\frac{\\Delta}{s}$; exradius $r_a = \\frac{\\Delta}{s - a}$"],
      ["Trig Ceva", "Cevians $AD, BE, CF$ concur iff $\\dfrac{\\sin\\angle BAD}{\\sin\\angle DAC}\\cdot\\dfrac{\\sin\\angle CBE}{\\sin\\angle EBA}\\cdot\\dfrac{\\sin\\angle ACF}{\\sin\\angle FCB} = 1$"],
      ["Simson line", "The feet of the perpendiculars from a point on the circumcircle to the sides (extended) are collinear"],
      ["Radical axis", "Points with equal power to two circles lie on a line; the three radical axes of three circles (centres not collinear) meet at the radical centre"],
      ["Brahmagupta's formula", "Cyclic quadrilateral: area $= \\sqrt{(s-a)(s-b)(s-c)(s-d)}$"],
      ["Transformations", "Homothety, spiral similarity, reflection; inversion as a later tool"],
      ["Computation", "Coordinates, complex numbers, vectors or trigonometry when synthetic ideas run out"]
    ]}
  ]
}
];
