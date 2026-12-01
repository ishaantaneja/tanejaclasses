/* Taneja Classes free notes: source content. Text uses $...$ for inline maths and $$...$$ for display maths (KaTeX).
   Each item is [label, body]. Build: see setup/notes/README.md. */
module.exports = [
{
  slug: "class-10-maths-formula-sheet",
  title: "Class 10 Maths Formula Sheet",
  sub: "Key formulas and results for Class 10 mathematics, all boards",
  check: false,
  sections: [
    { h: "Real numbers", items: [
      ["Division algorithm", "For integers $a$ and $b>0$: $a = bq + r$, where $0 \\le r < b$"],
      ["HCF and LCM", "For two positive integers: $\\text{HCF}(a,b)\\times\\text{LCM}(a,b) = a\\times b$"],
      ["Fundamental theorem of arithmetic", "Every integer $>1$ is a product of primes in exactly one way (apart from order)"],
      ["Irrational numbers", "$\\sqrt{2},\\ \\sqrt{3},\\ \\sqrt{5}$ and $\\sqrt{p}$ for any prime $p$ are irrational"]
    ]},
    { h: "Polynomials", items: [
      ["Quadratic $ax^2+bx+c$, zeros $\\alpha,\\beta$", "$\\alpha+\\beta = -\\dfrac{b}{a}, \\qquad \\alpha\\beta = \\dfrac{c}{a}$"],
      ["Quadratic from its zeros", "$x^2 - (\\alpha+\\beta)x + \\alpha\\beta$"],
      ["Cubic $ax^3+bx^2+cx+d$, zeros $\\alpha,\\beta,\\gamma$", "$\\alpha+\\beta+\\gamma = -\\dfrac{b}{a},\\ \\ \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha = \\dfrac{c}{a},\\ \\ \\alpha\\beta\\gamma = -\\dfrac{d}{a}$"]
    ]},
    { h: "Pair of linear equations", items: [
      ["$a_1x+b_1y+c_1=0,\\ a_2x+b_2y+c_2=0$", "Unique solution if $\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}$ (lines intersect)"],
      ["", "No solution if $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}$ (parallel lines)"],
      ["", "Infinitely many solutions if $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$ (same line)"]
    ]},
    { h: "Quadratic equations", items: [
      ["Roots of $ax^2+bx+c=0$, $a\\ne0$", "$x = \\dfrac{-b \\pm \\sqrt{b^2-4ac}}{2a}$"],
      ["Discriminant $D = b^2-4ac$", "$D>0$: two distinct real roots; $D=0$: two equal real roots; $D<0$: no real roots"]
    ]},
    { h: "Arithmetic progressions", items: [
      ["$n$th term", "$a_n = a + (n-1)d$"],
      ["Sum of first $n$ terms", "$S_n = \\dfrac{n}{2}\\left[2a + (n-1)d\\right] = \\dfrac{n}{2}(a + l)$, where $l$ is the last term"],
      ["Useful link", "$a_n = S_n - S_{n-1}$"]
    ]},
    { h: "Triangles", items: [
      ["Basic proportionality theorem", "If $DE \\parallel BC$ in $\\triangle ABC$, then $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$"],
      ["Similarity criteria", "AAA (or AA), SSS, SAS"],
      ["Areas of similar triangles", "$\\dfrac{\\text{ar}(\\triangle ABC)}{\\text{ar}(\\triangle PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2$"],
      ["Pythagoras theorem", "In a right triangle: $(\\text{hypotenuse})^2 = (\\text{base})^2 + (\\text{perpendicular})^2$"]
    ]},
    { h: "Coordinate geometry", items: [
      ["Distance formula", "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$"],
      ["Section formula (ratio $m:n$, internal)", "$\\left(\\dfrac{mx_2+nx_1}{m+n},\\ \\dfrac{my_2+ny_1}{m+n}\\right)$"],
      ["Mid-point", "$\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)$"],
      ["Centroid of a triangle", "$\\left(\\dfrac{x_1+x_2+x_3}{3},\\ \\dfrac{y_1+y_2+y_3}{3}\\right)$"],
      ["Area of a triangle", "$\\dfrac{1}{2}\\left|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)\\right|$"]
    ]},
    { h: "Trigonometry", items: [
      ["Ratios (right triangle)", "$\\sin\\theta = \\dfrac{P}{H},\\ \\cos\\theta = \\dfrac{B}{H},\\ \\tan\\theta = \\dfrac{P}{B} = \\dfrac{\\sin\\theta}{\\cos\\theta}$"],
      ["Reciprocals", "$\\csc\\theta = \\dfrac{1}{\\sin\\theta},\\ \\sec\\theta = \\dfrac{1}{\\cos\\theta},\\ \\cot\\theta = \\dfrac{1}{\\tan\\theta}$"],
      ["Identities", "$\\sin^2\\theta + \\cos^2\\theta = 1$\n$1 + \\tan^2\\theta = \\sec^2\\theta$\n$1 + \\cot^2\\theta = \\csc^2\\theta$"],
      ["Complementary angles", "$\\sin(90^\\circ-\\theta) = \\cos\\theta,\\quad \\cos(90^\\circ-\\theta) = \\sin\\theta$\n$\\tan(90^\\circ-\\theta) = \\cot\\theta,\\quad \\sec(90^\\circ-\\theta) = \\csc\\theta$"],
      ["Heights and distances", "$\\tan\\theta = \\dfrac{\\text{height}}{\\text{horizontal distance}}$, where $\\theta$ is the angle of elevation or depression"]
    ]},
    { h: "Standard values", table: {
      head: ["$\\theta$", "$0^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
      rows: [
        ["$\\sin\\theta$", "$0$", "$\\tfrac{1}{2}$", "$\\tfrac{1}{\\sqrt2}$", "$\\tfrac{\\sqrt3}{2}$", "$1$"],
        ["$\\cos\\theta$", "$1$", "$\\tfrac{\\sqrt3}{2}$", "$\\tfrac{1}{\\sqrt2}$", "$\\tfrac{1}{2}$", "$0$"],
        ["$\\tan\\theta$", "$0$", "$\\tfrac{1}{\\sqrt3}$", "$1$", "$\\sqrt3$", "not defined"]
      ]}},
    { h: "Circles", items: [
      ["Tangent and radius", "The tangent at any point of a circle is perpendicular to the radius through that point"],
      ["Tangents from an external point", "The two tangents drawn from an external point are equal in length"]
    ]},
    { h: "Areas related to circles", items: [
      ["Circumference and area", "$C = 2\\pi r,\\qquad A = \\pi r^2$"],
      ["Arc of angle $\\theta$ (degrees)", "Length $= \\dfrac{\\theta}{360^\\circ}\\times 2\\pi r$"],
      ["Sector of angle $\\theta$", "Area $= \\dfrac{\\theta}{360^\\circ}\\times \\pi r^2$"],
      ["Minor segment", "Area $= \\dfrac{\\theta}{360^\\circ}\\pi r^2 - \\dfrac{1}{2}r^2\\sin\\theta$"]
    ]},
    { h: "Surface areas and volumes", table: {
      head: ["Solid", "Curved / lateral area", "Total surface area", "Volume"],
      rows: [
        ["Cuboid $l\\times b\\times h$", "$2h(l+b)$", "$2(lb+bh+hl)$", "$lbh$"],
        ["Cube of side $a$", "$4a^2$", "$6a^2$", "$a^3$"],
        ["Cylinder", "$2\\pi rh$", "$2\\pi r(r+h)$", "$\\pi r^2h$"],
        ["Cone, $l=\\sqrt{r^2+h^2}$", "$\\pi rl$", "$\\pi r(l+r)$", "$\\tfrac{1}{3}\\pi r^2h$"],
        ["Sphere", "$4\\pi r^2$", "$4\\pi r^2$", "$\\tfrac{4}{3}\\pi r^3$"],
        ["Hemisphere", "$2\\pi r^2$", "$3\\pi r^2$", "$\\tfrac{2}{3}\\pi r^3$"],
        ["Frustum, $l=\\sqrt{h^2+(r_1-r_2)^2}$", "$\\pi(r_1+r_2)l$", "$\\pi(r_1+r_2)l + \\pi r_1^2 + \\pi r_2^2$", "$\\tfrac{1}{3}\\pi h(r_1^2+r_2^2+r_1r_2)$"]
      ]}},
    { h: "Statistics (grouped data)", items: [
      ["Mean (direct)", "$\\bar{x} = \\dfrac{\\sum f_ix_i}{\\sum f_i}$"],
      ["Mean (assumed mean $a$, $d_i = x_i - a$)", "$\\bar{x} = a + \\dfrac{\\sum f_id_i}{\\sum f_i}$"],
      ["Mean (step deviation, $u_i = \\frac{x_i-a}{h}$)", "$\\bar{x} = a + \\left(\\dfrac{\\sum f_iu_i}{\\sum f_i}\\right)h$"],
      ["Median", "$l + \\left(\\dfrac{\\frac{n}{2} - cf}{f}\\right)h$  ($l$: lower limit of median class, $cf$: cumulative frequency before it, $f$: its frequency, $h$: class width)"],
      ["Mode", "$l + \\left(\\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h$  ($f_1$: modal class frequency, $f_0$, $f_2$: classes before and after)"],
      ["Empirical relation", "$3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}$"]
    ]},
    { h: "Probability", items: [
      ["Classical probability", "$P(E) = \\dfrac{\\text{number of favourable outcomes}}{\\text{total number of equally likely outcomes}}$"],
      ["Range and complement", "$0 \\le P(E) \\le 1,\\qquad P(E) + P(\\text{not } E) = 1$"]
    ]}
  ]
}
].concat(require("./content-primary.js"), require("./content-middle.js"));
