/* Taneja Classes free notes: Classes 6, 7, 8, 9 and 11. Same format as content.js. */
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const SUB = "Board-neutral: for students of all boards";
const packs = [
{
  slug: "class-6-maths-notes",
  title: "Class 6 Maths Notes",
  sub: "Key concepts, rules and worked examples for Class 6 mathematics. " + SUB,
  check: false,
  sections: [
    { h: "Numbers", items: [
      ["Indian and international place value", "Indian: 5,32,46,180 (5 crore 32 lakh ...). International: 53,246,180 (53 million ...). 1 million = 10 lakh; 1 crore = 10 million"],
      ["Estimation", "Round to the nearest 10, 100 or 1000 before calculating: $389 + 512 \\approx 400 + 500 = 900$"],
      ["Properties of whole numbers", "Commutative: $a + b = b + a$, $ab = ba$\nAssociative: $(a + b) + c = a + (b + c)$\nDistributive: $a(b + c) = ab + ac$\nIdentity: $a + 0 = a$, $a \\times 1 = a$"],
      ["Using the distributive law", "$98 \\times 15 = (100 - 2) \\times 15 = 1500 - 30 = 1470$"]
    ]},
    { h: "Playing with numbers", items: [
      ["Prime and composite", "Prime: exactly two factors (2, 3, 5, 7, 11, ...). Composite: more than two. 1 is neither."],
      ["Divisibility rules", "4: last two digits divisible by 4. 6: divisible by 2 and 3. 8: last three digits divisible by 8. 11: difference between sums of alternate digits is 0 or a multiple of 11."],
      ["Example (11)", "$918{,}082$: $(9 + 8 + 8) - (1 + 0 + 2) = 22$, a multiple of 11, so 918,082 is divisible by 11."],
      ["HCF and LCM", "$24 = 2^3 \\times 3$, $36 = 2^2 \\times 3^2$: HCF $= 2^2 \\times 3 = 12$, LCM $= 2^3 \\times 3^2 = 72$\nFor two numbers: HCF $\\times$ LCM $=$ product ($12 \\times 72 = 24 \\times 36 = 864$)"]
    ]},
    { h: "Integers", items: [
      ["Number line", "Numbers to the right are greater: $-2 > -5$"],
      ["Adding", "Same signs: add and keep the sign, $(-4) + (-3) = -7$. Different signs: subtract and take the sign of the larger, $(-9) + 4 = -5$"],
      ["Subtracting", "Add the opposite: $5 - (-3) = 5 + 3 = 8$; $-2 - 6 = -8$"]
    ]},
    { h: "Fractions and decimals", items: [
      ["Types", "Proper ($\\frac{3}{5}$), improper ($\\frac{7}{5}$), mixed ($1\\frac{2}{5}$)"],
      ["Unlike fractions", "Use the LCM of the denominators: $\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$"],
      ["Decimals", "$0.25 = \\frac{25}{100} = \\frac{1}{4}$; $3.07 < 3.7$ (compare tenths: 0 < 7)"],
      ["Units", "₹1 = 100 paise, so 75 paise = ₹0.75; 1 cm = 10 mm, so 35 mm = 3.5 cm"]
    ]},
    { h: "Algebra", items: [
      ["Variables", "A letter stands for an unknown number. '5 more than $x$' is $x + 5$; 'three times $y$' is $3y$"],
      ["Simple equations", "$x + 4 = 10 \\Rightarrow x = 6$; $3x = 21 \\Rightarrow x = 7$"]
    ]},
    { h: "Ratio and proportion", items: [
      ["Ratio", "Compare quantities of the same kind, in simplest form: $12 : 18 = 2 : 3$"],
      ["Proportion", "$a : b = c : d$ when $a \\times d = b \\times c$. Example: $2 : 3 = 8 : 12$ since $2 \\times 12 = 3 \\times 8$"],
      ["Unitary method", "6 notebooks cost ₹90, so 1 costs ₹15 and 10 cost ₹150"]
    ]},
    { h: "Geometry", items: [
      ["Basic ideas", "Point, line (no ends), line segment (two end points), ray (one end point)"],
      ["Angles", "Acute $< 90^\\circ$, right $= 90^\\circ$, obtuse between $90^\\circ$ and $180^\\circ$, straight $= 180^\\circ$, reflex between $180^\\circ$ and $360^\\circ$, complete $= 360^\\circ$"],
      ["Triangles", "By sides: equilateral, isosceles, scalene. By angles: acute, right, obtuse."],
      ["Circle", "Radius, diameter $= 2 \\times$ radius, chord, arc"],
      ["Symmetry", "A rectangle has 2 lines of symmetry; a square has 4; an equilateral triangle has 3."]
    ]},
    { h: "Mensuration and data", items: [
      ["Perimeter", "Rectangle $2(l + b)$; square $4a$; regular polygon: number of sides $\\times$ side"],
      ["Area", "Rectangle $l \\times b$; square $a^2$. Example: $12\\text{ m} \\times 8\\text{ m}$ field: area $96\\text{ m}^2$, perimeter $40$ m"],
      ["Data", "Organise data in a table with tally marks, then show it as a pictograph or bar graph."]
    ]}
  ]
},
{
  slug: "class-7-maths-notes",
  title: "Class 7 Maths Notes",
  sub: "Key concepts, rules and worked examples for Class 7 mathematics. " + SUB,
  check: false,
  sections: [
    { h: "Integers", items: [
      ["Sign rules", "$(+)\\times(+) = +$, $(-)\\times(-) = +$, $(+)\\times(-) = -$. Division follows the same rules."],
      ["Examples", "$(-6) \\times 4 = -24$; $(-8) \\times (-5) = 40$; $(-36) \\div 9 = -4$"],
      ["Zero", "$a \\times 0 = 0$; $0 \\div a = 0$ for $a \\ne 0$; division by zero is not defined"]
    ]},
    { h: "Fractions, decimals and rational numbers", items: [
      ["Multiplying fractions", "$\\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20} = \\frac{3}{10}$"],
      ["Dividing fractions", "Multiply by the reciprocal: $\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1} = \\frac{3}{2}$"],
      ["Decimals", "$1.2 \\times 0.3 = 0.36$; $4.8 \\div 0.4 = 48 \\div 4 = 12$"],
      ["Rational numbers", "Numbers of the form $\\frac{p}{q}$, with $p, q$ integers and $q \\ne 0$. Standard form: $q > 0$ and no common factor, e.g. $\\frac{-18}{24} = \\frac{-3}{4}$"]
    ]},
    { h: "Simple equations", items: [
      ["Solving", "Do the same to both sides. $3x - 5 = 16 \\Rightarrow 3x = 21 \\Rightarrow x = 7$"],
      ["Word problem", "A number doubled plus 7 is 31: $2x + 7 = 31 \\Rightarrow x = 12$"]
    ]},
    { h: "Lines and angles", items: [
      ["Angle pairs", "Complementary: sum $90^\\circ$. Supplementary: sum $180^\\circ$. Linear pair: sum $180^\\circ$. Vertically opposite angles are equal."],
      ["Parallel lines and a transversal", "Corresponding angles are equal; alternate interior angles are equal; interior angles on the same side add up to $180^\\circ$"]
    ]},
    { h: "Triangles", items: [
      ["Angle sum", "$\\angle A + \\angle B + \\angle C = 180^\\circ$"],
      ["Exterior angle", "An exterior angle equals the sum of the two interior opposite angles"],
      ["Triangle inequality", "The sum of any two sides is greater than the third side. 3, 4, 8 cannot form a triangle since $3 + 4 < 8$"],
      ["Pythagoras", "Right triangle: $c^2 = a^2 + b^2$. Example: legs 6 and 8 give hypotenuse $\\sqrt{36 + 64} = 10$"],
      ["Congruence criteria", "SSS, SAS, ASA, RHS"]
    ]},
    { h: "Comparing quantities", items: [
      ["Percentage", "$x\\%$ of $N = \\frac{x}{100} \\times N$. 15% of 240 $= 36$"],
      ["Profit and loss", "Profit $=$ SP $-$ CP; Profit% $= \\frac{\\text{Profit}}{\\text{CP}} \\times 100$. CP ₹400, SP ₹460: profit ₹60, profit% $= 15\\%$"],
      ["Simple interest", "$\\text{SI} = \\frac{P \\times R \\times T}{100}$. $P = $ ₹5,000, $R = 8\\%$, $T = 3$ years: SI $=$ ₹1,200, amount $=$ ₹6,200"]
    ]},
    { h: "Data handling", items: [
      ["Mean, median, mode, range", "Data 3, 7, 7, 9, 14: mean $= \\frac{40}{5} = 8$, median $= 7$ (middle value), mode $= 7$ (most frequent), range $= 14 - 3 = 11$"],
      ["Chance", "Tossing a coin: head and tail are equally likely; each has probability $\\frac{1}{2}$"]
    ]},
    { h: "Perimeter and area", items: [
      ["Parallelogram and triangle", "Parallelogram: base $\\times$ height. Triangle: $\\frac{1}{2} \\times$ base $\\times$ height"],
      ["Circle", "Circumference $2\\pi r$, area $\\pi r^2$. With $\\pi \\approx \\frac{22}{7}$ and $r = 7$ cm: circumference $= 44$ cm, area $= 154\\text{ cm}^2$"]
    ]},
    { h: "Algebraic expressions", items: [
      ["Like terms", "Add or subtract only like terms: $(3x + 2y) + (5x - y) = 8x + y$"],
      ["Value of an expression", "$2x^2 - 3x + 1$ at $x = 2$: $8 - 6 + 1 = 3$"]
    ]},
    { h: "Exponents and powers", items: [
      ["Laws (for $a \\ne 0$)", "$a^m \\times a^n = a^{m+n}$, $a^m \\div a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $(ab)^m = a^mb^m$"],
      ["Standard form", "$5{,}900{,}000 = 5.9 \\times 10^6$"]
    ]},
    { h: "Solid shapes", items: [
      ["Faces, edges, vertices", "Cube or cuboid: 6 faces, 12 edges, 8 vertices. Square pyramid: 5 faces, 8 edges, 5 vertices."]
    ]}
  ]
},
{
  slug: "class-8-maths-notes",
  title: "Class 8 Maths Notes",
  sub: "Key concepts, formulas and worked examples for Class 8 mathematics. " + SUB,
  check: false,
  sections: [
    { h: "Rational numbers and equations", items: [
      ["Rational numbers", "Closed under $+$, $-$, $\\times$; division too, except by 0. There are infinitely many rational numbers between any two rational numbers."],
      ["Linear equations", "$2(x - 3) = x + 4 \\Rightarrow 2x - 6 = x + 4 \\Rightarrow x = 10$"],
      ["Equations with fractions", "$\\frac{x}{3} + \\frac{x}{2} = 10 \\Rightarrow \\frac{5x}{6} = 10 \\Rightarrow x = 12$"]
    ]},
    { h: "Quadrilaterals and polygons", items: [
      ["Interior angles", "Sum of interior angles of an $n$-sided polygon $= (n - 2) \\times 180^\\circ$"],
      ["Exterior angles", "The exterior angles of any polygon add up to $360^\\circ$. Regular hexagon: each exterior angle $60^\\circ$, each interior angle $120^\\circ$"],
      ["Parallelogram", "Opposite sides equal, opposite angles equal, diagonals bisect each other. Rhombus: diagonals are perpendicular. Rectangle: diagonals are equal."]
    ]},
    { h: "Squares and cubes", items: [
      ["Square roots by prime factors", "$144 = 2^4 \\times 3^2 \\Rightarrow \\sqrt{144} = 2^2 \\times 3 = 12$"],
      ["Cube roots", "$1728 = 2^6 \\times 3^3 \\Rightarrow \\sqrt[3]{1728} = 2^2 \\times 3 = 12$"],
      ["Pythagorean triplets", "$2m,\\ m^2 - 1,\\ m^2 + 1$. For $m = 4$: 8, 15, 17 ($64 + 225 = 289$)"]
    ]},
    { h: "Squares and cubes, 1 to 10", table: {
      head: ["$n$"].concat(range(1, 10).map((n) => "$" + n + "$")),
      rows: [["$n^2$"].concat(range(1, 10).map((n) => String(n * n))), ["$n^3$"].concat(range(1, 10).map((n) => String(n ** 3)))]
    }},
    { h: "Comparing quantities", items: [
      ["Discount", "Discount $=$ Marked price $-$ Selling price. 20% off ₹1,500: discount ₹300, SP ₹1,200"],
      ["Tax", "Price with 18% GST on ₹500 $= 500 + 90 =$ ₹590"],
      ["Compound interest", "$A = P\\left(1 + \\frac{R}{100}\\right)^n$, CI $= A - P$. $P = $ ₹10,000, $R = 10\\%$, $n = 2$: $A = $ ₹12,100, CI $=$ ₹2,100"]
    ]},
    { h: "Algebra", items: [
      ["Identities", "$(a + b)^2 = a^2 + 2ab + b^2$\n$(a - b)^2 = a^2 - 2ab + b^2$\n$(a + b)(a - b) = a^2 - b^2$\n$(x + a)(x + b) = x^2 + (a + b)x + ab$"],
      ["Using identities", "$103^2 = (100 + 3)^2 = 10000 + 600 + 9 = 10609$; $49 \\times 51 = 50^2 - 1^2 = 2499$"],
      ["Factorisation", "$x^2 + 5x + 6 = (x + 2)(x + 3)$; $4y^2 - 9 = (2y + 3)(2y - 3)$; $6ab + 9a = 3a(2b + 3)$"]
    ]},
    { h: "Mensuration", items: [
      ["Areas", "Trapezium $\\frac{1}{2}(a + b)h$; rhombus $\\frac{1}{2}d_1d_2$"],
      ["Cuboid and cube", "Cuboid: surface area $2(lb + bh + hl)$, volume $lbh$. Cube: $6a^2$, $a^3$"],
      ["Cylinder", "Curved surface $2\\pi rh$, total surface $2\\pi r(r + h)$, volume $\\pi r^2h$. $r = 7$, $h = 10$ ($\\pi \\approx \\frac{22}{7}$): volume $= 1540$ cubic units"],
      ["Units", "$1\\text{ m}^3 = 1000$ litres; $1\\text{ cm}^3 = 1$ mL"]
    ]},
    { h: "Exponents", items: [
      ["Negative exponents", "$a^{-m} = \\frac{1}{a^m}$ ($a \\ne 0$). $2^{-3} = \\frac{1}{8}$"],
      ["Small numbers in standard form", "$0.000034 = 3.4 \\times 10^{-5}$"]
    ]},
    { h: "Proportion", items: [
      ["Direct proportion", "$\\frac{x}{y} = k$: 5 kg costs ₹200, so 8 kg costs ₹320"],
      ["Inverse proportion", "$xy = k$: 6 workers take 10 days, so 4 workers take $\\frac{6 \\times 10}{4} = 15$ days"]
    ]},
    { h: "Data, graphs and solids", items: [
      ["Probability", "$P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$. Rolling a die: $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$"],
      ["Graphs", "A point $(x, y)$: $x$ is the distance along the horizontal axis, $y$ along the vertical axis."],
      ["Euler's formula", "For polyhedra: $F + V - E = 2$. Cube: $6 + 8 - 12 = 2$"]
    ]}
  ]
},
{
  slug: "class-9-maths-notes",
  title: "Class 9 Maths Notes",
  sub: "Key results, formulas and worked examples for Class 9 mathematics. " + SUB,
  check: false,
  sections: [
    { h: "Number systems", items: [
      ["Real numbers", "Rational numbers have terminating or recurring decimals; irrational numbers (e.g. $\\sqrt{2}$, $\\pi$) have non-terminating, non-recurring decimals."],
      ["Recurring decimal to fraction", "$x = 0.\\overline{3} \\Rightarrow 10x - x = 3 \\Rightarrow x = \\frac{1}{3}$"],
      ["Rationalising", "$\\dfrac{1}{\\sqrt{3} + \\sqrt{2}} = \\dfrac{\\sqrt{3} - \\sqrt{2}}{(\\sqrt{3})^2 - (\\sqrt{2})^2} = \\sqrt{3} - \\sqrt{2}$"],
      ["Exponent laws", "$a^p a^q = a^{p+q}$, $(a^p)^q = a^{pq}$, $a^{1/n} = \\sqrt[n]{a}$; e.g. $8^{2/3} = (\\sqrt[3]{8})^2 = 4$"]
    ]},
    { h: "Polynomials", items: [
      ["Remainder theorem", "The remainder when $p(x)$ is divided by $x - a$ is $p(a)$.\n$p(x) = x^3 - 2x^2 + 4$, divisor $x - 2$: remainder $p(2) = 8 - 8 + 4 = 4$"],
      ["Factor theorem", "$x - a$ is a factor of $p(x)$ if and only if $p(a) = 0$"],
      ["Identities", "$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$\n$(a \\pm b)^3 = a^3 \\pm b^3 \\pm 3ab(a \\pm b)$\n$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$\n$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$"],
      ["Three cubes", "$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$; if $a + b + c = 0$ then $a^3 + b^3 + c^3 = 3abc$"]
    ]},
    { h: "Coordinate geometry and linear equations", items: [
      ["Quadrants", "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$"],
      ["Linear equation in two variables", "$ax + by + c = 0$ has infinitely many solutions; its graph is a straight line. $x + y = 5$ passes through $(0, 5)$ and $(5, 0)$"]
    ]},
    { h: "Lines, angles and triangles", items: [
      ["Angles", "Linear pair $180^\\circ$; vertically opposite angles equal; with parallel lines, alternate angles equal and co-interior angles sum to $180^\\circ$"],
      ["Congruence", "SAS, ASA, AAS, SSS, RHS"],
      ["Isosceles triangle", "Angles opposite equal sides are equal, and conversely"],
      ["Inequalities in a triangle", "The larger side has the larger angle opposite it"]
    ]},
    { h: "Quadrilaterals", items: [
      ["Parallelogram", "Opposite sides equal, opposite angles equal, diagonals bisect each other"],
      ["Mid-point theorem", "The segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it"]
    ]},
    { h: "Circles", items: [
      ["Chords", "The perpendicular from the centre to a chord bisects it. Equal chords are equidistant from the centre."],
      ["Angles", "Angle at the centre $= 2 \\times$ angle at the circumference on the same arc. Angles in the same segment are equal. Angle in a semicircle $= 90^\\circ$"],
      ["Cyclic quadrilateral", "Opposite angles add up to $180^\\circ$"]
    ]},
    { h: "Heron's formula", items: [
      ["Area of a triangle", "$s = \\frac{a + b + c}{2}$, area $= \\sqrt{s(s - a)(s - b)(s - c)}$"],
      ["Example", "Sides 13, 14, 15: $s = 21$, area $= \\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84$"]
    ]},
    { h: "Surface areas and volumes", table: {
      head: ["Solid", "Curved surface area", "Total surface area", "Volume"],
      rows: [
        ["Cuboid $l \\times b \\times h$", "$2h(l + b)$", "$2(lb + bh + hl)$", "$lbh$"],
        ["Cylinder", "$2\\pi rh$", "$2\\pi r(r + h)$", "$\\pi r^2h$"],
        ["Cone, $l = \\sqrt{r^2 + h^2}$", "$\\pi rl$", "$\\pi r(l + r)$", "$\\tfrac{1}{3}\\pi r^2h$"],
        ["Sphere", "$4\\pi r^2$", "$4\\pi r^2$", "$\\tfrac{4}{3}\\pi r^3$"],
        ["Hemisphere", "$2\\pi r^2$", "$3\\pi r^2$", "$\\tfrac{2}{3}\\pi r^3$"]
      ]}},
    { h: "Statistics and probability", items: [
      ["Mean", "$\\bar{x} = \\frac{\\sum x_i}{n}$, or $\\frac{\\sum f_ix_i}{\\sum f_i}$ for a frequency table"],
      ["Median", "Arrange in order. $n$ odd: the $\\left(\\frac{n+1}{2}\\right)$th value. $n$ even: mean of the $\\left(\\frac{n}{2}\\right)$th and $\\left(\\frac{n}{2} + 1\\right)$th values.\n4, 9, 2, 7, 5, 8 sorted is 2, 4, 5, 7, 8, 9: median $= \\frac{5 + 7}{2} = 6$"],
      ["Mode", "The most frequent value"],
      ["Probability", "$P(E) = \\frac{\\text{number of favourable outcomes}}{\\text{total number of equally likely outcomes}}$; $P(E) + P(\\text{not }E) = 1$"]
    ]}
  ]
},
{
  slug: "class-11-maths-notes",
  title: "Class 11 Maths Notes",
  sub: "Key formulas, results and worked examples for Class 11 mathematics. " + SUB,
  check: false,
  sections: [
    { h: "Sets, relations and functions", items: [
      ["Union", "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$"],
      ["De Morgan's laws", "$(A \\cup B)' = A' \\cap B'$, $(A \\cap B)' = A' \\cup B'$"],
      ["Power set and products", "A set with $n$ elements has $2^n$ subsets; $n(A \\times B) = n(A)\\,n(B)$"],
      ["Function", "A relation where every element of the domain has exactly one image"]
    ]},
    { h: "Trigonometry", items: [
      ["Radians", "$\\pi \\text{ rad} = 180^\\circ$; arc length $l = r\\theta$ ($\\theta$ in radians)"],
      ["Signs", "Quadrant I: all positive; II: $\\sin$; III: $\\tan$; IV: $\\cos$"],
      ["Compound angles", "$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$\n$\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$\n$\\tan(A \\pm B) = \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$"],
      ["Example", "$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}}$"],
      ["Double angles", "$\\sin 2A = 2\\sin A\\cos A$\n$\\cos 2A = \\cos^2A - \\sin^2A = 1 - 2\\sin^2A = 2\\cos^2A - 1$\n$\\tan 2A = \\dfrac{2\\tan A}{1 - \\tan^2A}$"],
      ["Triple angles", "$\\sin 3A = 3\\sin A - 4\\sin^3A$, $\\cos 3A = 4\\cos^3A - 3\\cos A$"]
    ]},
    { h: "Complex numbers", items: [
      ["Basics", "$i^2 = -1$; $z = a + ib$, $\\bar{z} = a - ib$, $|z| = \\sqrt{a^2 + b^2}$, $z\\bar{z} = |z|^2$"],
      ["Example", "$(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$"],
      ["Polar form", "$z = r(\\cos\\theta + i\\sin\\theta)$, $r = |z|$, $\\theta = \\arg z$"],
      ["Quadratics", "If $b^2 - 4ac < 0$, the roots of $ax^2 + bx + c = 0$ are $\\dfrac{-b \\pm i\\sqrt{4ac - b^2}}{2a}$"]
    ]},
    { h: "Linear inequalities", items: [
      ["Rule", "Multiplying or dividing both sides by a negative number reverses the inequality: $-2x > 6 \\Rightarrow x < -3$"]
    ]},
    { h: "Permutations and combinations", items: [
      ["Formulas", "${}^nP_r = \\dfrac{n!}{(n-r)!}$, ${}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$, ${}^nC_r = {}^nC_{n-r}$"],
      ["Examples", "${}^5P_2 = 20$, ${}^5C_2 = 10$"],
      ["Repeated objects", "Arrangements of LEVEL (L and E each twice): $\\dfrac{5!}{2!\\,2!} = 30$"]
    ]},
    { h: "Binomial theorem", items: [
      ["Expansion", "$(a + b)^n = \\sum_{r=0}^{n} {}^nC_r\\,a^{n-r}b^r$; general term $T_{r+1} = {}^nC_r\\,a^{n-r}b^r$"],
      ["Example", "$(x + 1)^4 = x^4 + 4x^3 + 6x^2 + 4x + 1$"]
    ]},
    { h: "Sequences and series", items: [
      ["AP", "$a_n = a + (n-1)d$, $S_n = \\frac{n}{2}[2a + (n-1)d]$; arithmetic mean of $a, b$ is $\\frac{a+b}{2}$"],
      ["GP", "$a_n = ar^{n-1}$, $S_n = \\dfrac{a(r^n - 1)}{r - 1}$ ($r \\ne 1$), $S_\\infty = \\dfrac{a}{1 - r}$ ($|r| < 1$); geometric mean of $a, b > 0$ is $\\sqrt{ab}$"],
      ["Example", "$1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots = \\dfrac{1}{1 - \\frac{1}{2}} = 2$"]
    ]},
    { h: "Straight lines", items: [
      ["Forms", "Point-slope: $y - y_1 = m(x - x_1)$. Slope-intercept: $y = mx + c$. Intercept: $\\frac{x}{a} + \\frac{y}{b} = 1$"],
      ["Parallel and perpendicular", "Parallel: $m_1 = m_2$. Perpendicular: $m_1m_2 = -1$"],
      ["Distances", "Point to line: $\\dfrac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$. Between parallel lines $ax + by + c_1 = 0$, $ax + by + c_2 = 0$: $\\dfrac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$"]
    ]},
    { h: "Conic sections", items: [
      ["Circle", "$(x - h)^2 + (y - k)^2 = r^2$"],
      ["Parabola $y^2 = 4ax$", "Focus $(a, 0)$, directrix $x = -a$, latus rectum $4a$"],
      ["Ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $a > b$", "$c^2 = a^2 - b^2$, $e = \\frac{c}{a} < 1$, foci $(\\pm c, 0)$"],
      ["Hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$", "$c^2 = a^2 + b^2$, $e = \\frac{c}{a} > 1$, foci $(\\pm c, 0)$"]
    ]},
    { h: "Three-dimensional geometry", items: [
      ["Distance", "$\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$"]
    ]},
    { h: "Limits and derivatives", items: [
      ["Standard limits", "$\\lim_{x \\to 0}\\dfrac{\\sin x}{x} = 1$, $\\lim_{x \\to a}\\dfrac{x^n - a^n}{x - a} = na^{n-1}$"],
      ["First principles", "$f'(x) = \\lim_{h \\to 0}\\dfrac{f(x + h) - f(x)}{h}$"],
      ["Rules", "$\\frac{d}{dx}x^n = nx^{n-1}$, $\\frac{d}{dx}\\sin x = \\cos x$, $\\frac{d}{dx}\\cos x = -\\sin x$; $(uv)' = u'v + uv'$, $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$"]
    ]},
    { h: "Statistics and probability", items: [
      ["Mean deviation about the mean", "$\\dfrac{\\sum|x_i - \\bar{x}|}{n}$"],
      ["Variance and standard deviation", "$\\sigma^2 = \\dfrac{\\sum(x_i - \\bar{x})^2}{n}$, $\\sigma = \\sqrt{\\sigma^2}$"],
      ["Example", "2, 4, 4, 4, 5, 5, 7, 9: mean $5$, $\\sigma^2 = \\frac{32}{8} = 4$, $\\sigma = 2$"],
      ["Probability", "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; $P(\\text{not }A) = 1 - P(A)$"]
    ]}
  ]
}
];
// wide tables (more than 3 columns) go last so the two-column text flows without gaps
const wide = (sec) => !!(sec.table && sec.table.head.length > 3);
module.exports = packs.map((p) => Object.assign({}, p, { sections: p.sections.filter((x) => !wide(x)).concat(p.sections.filter(wide)) }));
