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
},
{
  slug: "class-12-maths-formula-sheet",
  title: "Class 12 Maths Formula Sheet",
  sub: "Key formulas and results for Class 12 mathematics, all boards",
  check: false,
  sections: [
    { h: "Relations and functions", items: [
      ["Equivalence relation", "Reflexive, symmetric and transitive"],
      ["Inverse of a function", "$f$ has an inverse if and only if $f$ is one-one and onto (bijective)"],
      ["Composition", "$(g\\circ f)(x) = g(f(x))$"]
    ]},
    { h: "Inverse trigonometric functions", table: {
      head: ["Function", "Domain", "Principal value range"],
      rows: [
        ["$\\sin^{-1}x$", "$[-1,1]$", "$\\left[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\right]$"],
        ["$\\cos^{-1}x$", "$[-1,1]$", "$[0,\\pi]$"],
        ["$\\tan^{-1}x$", "$\\mathbb{R}$", "$\\left(-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\right)$"],
        ["$\\cot^{-1}x$", "$\\mathbb{R}$", "$(0,\\pi)$"],
        ["$\\sec^{-1}x$", "$\\mathbb{R}-(-1,1)$", "$[0,\\pi]-\\left\\{\\tfrac{\\pi}{2}\\right\\}$"],
        ["$\\csc^{-1}x$", "$\\mathbb{R}-(-1,1)$", "$\\left[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}\\right]-\\{0\\}$"]
      ]}},
    { h: "", items: [
      ["Sum identities", "$\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\ \\ (|x|\\le1)$\n$\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}$\n$\\sec^{-1}x + \\csc^{-1}x = \\dfrac{\\pi}{2}\\ \\ (|x|\\ge1)$"],
      ["Negative arguments", "$\\sin^{-1}(-x) = -\\sin^{-1}x,\\quad \\tan^{-1}(-x) = -\\tan^{-1}x$\n$\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$"],
      ["Sum of two arctangents", "$\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x+y}{1-xy}$, for $xy<1$"]
    ]},
    { h: "Matrices and determinants", items: [
      ["Transpose and inverse of a product", "$(AB)^T = B^TA^T,\\qquad (AB)^{-1} = B^{-1}A^{-1}$"],
      ["Inverse", "$A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$, if $|A| \\ne 0$"],
      ["Adjoint", "$A(\\text{adj}\\,A) = (\\text{adj}\\,A)A = |A|\\,I,\\qquad |\\text{adj}\\,A| = |A|^{n-1}$ for an $n\\times n$ matrix"],
      ["Determinant rules ($n\\times n$)", "$|AB| = |A||B|,\\quad |A^T| = |A|,\\quad |kA| = k^n|A|$"],
      ["System $AX = B$", "If $|A|\\ne0$: unique solution $X = A^{-1}B$"],
      ["Area of a triangle", "$\\dfrac{1}{2}|\\Delta|$, where $\\Delta = \\begin{vmatrix} x_1 & y_1 & 1\\\\ x_2 & y_2 & 1\\\\ x_3 & y_3 & 1\\end{vmatrix}$"]
    ]},
    { h: "Derivatives", table: {
      head: ["$f(x)$", "$f'(x)$", "$f(x)$", "$f'(x)$"],
      rows: [
        ["$x^n$", "$nx^{n-1}$", "$e^x$", "$e^x$"],
        ["$\\sin x$", "$\\cos x$", "$a^x$", "$a^x\\ln a$"],
        ["$\\cos x$", "$-\\sin x$", "$\\ln x$", "$\\dfrac{1}{x}$"],
        ["$\\tan x$", "$\\sec^2x$", "$\\sin^{-1}x$", "$\\dfrac{1}{\\sqrt{1-x^2}}$"],
        ["$\\cot x$", "$-\\csc^2x$", "$\\cos^{-1}x$", "$-\\dfrac{1}{\\sqrt{1-x^2}}$"],
        ["$\\sec x$", "$\\sec x\\tan x$", "$\\tan^{-1}x$", "$\\dfrac{1}{1+x^2}$"],
        ["$\\csc x$", "$-\\csc x\\cot x$", "$\\sec^{-1}x$", "$\\dfrac{1}{|x|\\sqrt{x^2-1}}$"]
      ]}},
    { h: "", items: [
      ["Product and quotient rules", "$(uv)' = u'v + uv',\\qquad \\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$"],
      ["Chain rule", "$\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$"],
      ["Parametric form", "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$"],
      ["Logarithmic differentiation", "For $y = u^v$: $\\ln y = v\\ln u$, then differentiate both sides"]
    ]},
    { h: "Applications of derivatives", items: [
      ["Increasing / decreasing", "$f'(x) > 0$ on an interval: increasing; $f'(x) < 0$: decreasing"],
      ["Tangent at $(x_0,y_0)$", "$y - y_0 = f'(x_0)(x - x_0)$"],
      ["Normal at $(x_0,y_0)$", "$y - y_0 = -\\dfrac{1}{f'(x_0)}(x - x_0)$, if $f'(x_0)\\ne0$"],
      ["Second derivative test", "If $f'(c) = 0$: $f''(c) < 0$ gives a local maximum, $f''(c) > 0$ a local minimum"]
    ]},
    { h: "Integrals", table: {
      head: ["$\\int f(x)\\,dx$", "Result $(+C)$", "$\\int f(x)\\,dx$", "Result $(+C)$"],
      rows: [
        ["$\\int x^n\\,dx,\\ n\\ne-1$", "$\\dfrac{x^{n+1}}{n+1}$", "$\\int \\dfrac{dx}{x}$", "$\\ln|x|$"],
        ["$\\int e^x\\,dx$", "$e^x$", "$\\int a^x\\,dx$", "$\\dfrac{a^x}{\\ln a}$"],
        ["$\\int \\sin x\\,dx$", "$-\\cos x$", "$\\int \\cos x\\,dx$", "$\\sin x$"],
        ["$\\int \\sec^2x\\,dx$", "$\\tan x$", "$\\int \\csc^2x\\,dx$", "$-\\cot x$"],
        ["$\\int \\sec x\\tan x\\,dx$", "$\\sec x$", "$\\int \\csc x\\cot x\\,dx$", "$-\\csc x$"],
        ["$\\int \\tan x\\,dx$", "$\\ln|\\sec x|$", "$\\int \\cot x\\,dx$", "$\\ln|\\sin x|$"],
        ["$\\int \\sec x\\,dx$", "$\\ln|\\sec x + \\tan x|$", "$\\int \\csc x\\,dx$", "$\\ln|\\csc x - \\cot x|$"]
      ]}},
    { h: "", items: [
      ["$\\displaystyle\\int\\frac{dx}{x^2+a^2}$", "$\\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C$"],
      ["$\\displaystyle\\int\\frac{dx}{x^2-a^2}$", "$\\dfrac{1}{2a}\\ln\\left|\\dfrac{x-a}{x+a}\\right| + C$"],
      ["$\\displaystyle\\int\\frac{dx}{a^2-x^2}$", "$\\dfrac{1}{2a}\\ln\\left|\\dfrac{a+x}{a-x}\\right| + C$"],
      ["$\\displaystyle\\int\\frac{dx}{\\sqrt{a^2-x^2}}$", "$\\sin^{-1}\\dfrac{x}{a} + C$"],
      ["$\\displaystyle\\int\\frac{dx}{\\sqrt{x^2\\pm a^2}}$", "$\\ln\\left|x + \\sqrt{x^2\\pm a^2}\\right| + C$"],
      ["$\\displaystyle\\int\\sqrt{a^2-x^2}\\,dx$", "$\\dfrac{x}{2}\\sqrt{a^2-x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$"],
      ["$\\displaystyle\\int\\sqrt{x^2\\pm a^2}\\,dx$", "$\\dfrac{x}{2}\\sqrt{x^2\\pm a^2} \\pm \\dfrac{a^2}{2}\\ln\\left|x + \\sqrt{x^2\\pm a^2}\\right| + C$"],
      ["Integration by parts", "$\\displaystyle\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(\\frac{du}{dx}\\int v\\,dx\\right)dx$"],
      ["A useful pattern", "$\\displaystyle\\int e^x\\left[f(x) + f'(x)\\right]dx = e^x f(x) + C$"]
    ]},
    { h: "Definite integrals", items: [
      ["Reversing limits", "$\\displaystyle\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$"],
      ["King's property", "$\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$\n$\\displaystyle\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$"],
      ["Even and odd functions", "$\\displaystyle\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f$ is even; $0$ if $f$ is odd"],
      ["Doubling", "$\\displaystyle\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f(2a-x) = f(x)$\n$\\displaystyle\\int_0^{2a} f(x)\\,dx = 0$ if $f(2a-x) = -f(x)$"],
      ["Area under a curve", "Area between $y = f(x)\\ge0$, the $x$-axis, $x=a$ and $x=b$: $\\displaystyle\\int_a^b f(x)\\,dx$"]
    ]},
    { h: "Differential equations", items: [
      ["Variables separable", "$\\dfrac{dy}{dx} = g(x)h(y) \\Rightarrow \\displaystyle\\int\\frac{dy}{h(y)} = \\int g(x)\\,dx$"],
      ["Homogeneous", "$\\dfrac{dy}{dx} = F\\!\\left(\\dfrac{y}{x}\\right)$: substitute $y = vx$"],
      ["Linear: $\\dfrac{dy}{dx} + Py = Q$", "Integrating factor $\\text{IF} = e^{\\int P\\,dx}$; solution $y\\cdot\\text{IF} = \\displaystyle\\int Q\\cdot\\text{IF}\\,dx + C$"]
    ]},
    { h: "Vectors", items: [
      ["Magnitude", "$|\\vec a| = \\sqrt{a_1^2+a_2^2+a_3^2}$ for $\\vec a = a_1\\hat i + a_2\\hat j + a_3\\hat k$"],
      ["Dot product", "$\\vec a\\cdot\\vec b = |\\vec a||\\vec b|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3$"],
      ["Projection of $\\vec a$ on $\\vec b$", "$\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}$"],
      ["Cross product", "$\\vec a\\times\\vec b = |\\vec a||\\vec b|\\sin\\theta\\,\\hat n = \\begin{vmatrix}\\hat i & \\hat j & \\hat k\\\\ a_1 & a_2 & a_3\\\\ b_1 & b_2 & b_3\\end{vmatrix}$"],
      ["Areas", "Parallelogram with sides $\\vec a,\\vec b$: $|\\vec a\\times\\vec b|$; triangle: $\\dfrac{1}{2}|\\vec a\\times\\vec b|$"],
      ["Direction cosines", "$l^2 + m^2 + n^2 = 1$"]
    ]},
    { h: "Three-dimensional geometry", items: [
      ["Line through $\\vec a$, parallel to $\\vec b$", "$\\vec r = \\vec a + \\lambda\\vec b$; Cartesian: $\\dfrac{x-x_1}{a} = \\dfrac{y-y_1}{b} = \\dfrac{z-z_1}{c}$"],
      ["Angle between two lines", "$\\cos\\theta = \\dfrac{|\\vec b_1\\cdot\\vec b_2|}{|\\vec b_1||\\vec b_2|}$"],
      ["Shortest distance, skew lines", "$d = \\dfrac{\\left|(\\vec b_1\\times\\vec b_2)\\cdot(\\vec a_2-\\vec a_1)\\right|}{|\\vec b_1\\times\\vec b_2|}$"],
      ["Distance, parallel lines", "$d = \\dfrac{\\left|\\vec b\\times(\\vec a_2-\\vec a_1)\\right|}{|\\vec b|}$"]
    ]},
    { h: "Linear programming", items: [
      ["Corner point method", "If the feasible region is bounded, the maximum and minimum of the objective function occur at corner points of the region"]
    ]},
    { h: "Probability", items: [
      ["Conditional probability", "$P(A\\mid B) = \\dfrac{P(A\\cap B)}{P(B)}$, $P(B)\\ne0$"],
      ["Independent events", "$P(A\\cap B) = P(A)\\,P(B)$"],
      ["Total probability", "$P(A) = \\sum_i P(E_i)\\,P(A\\mid E_i)$ for a partition $E_1,\\dots,E_n$"],
      ["Bayes' theorem", "$P(E_i\\mid A) = \\dfrac{P(E_i)\\,P(A\\mid E_i)}{\\sum_j P(E_j)\\,P(A\\mid E_j)}$"],
      ["Random variable", "Mean $E(X) = \\sum x_ip_i$; variance $= E(X^2) - [E(X)]^2$"],
      ["Binomial distribution (if in your syllabus)", "$P(X=r) = \\binom{n}{r}p^rq^{n-r}$, $q = 1-p$; mean $np$, variance $npq$"]
    ]}
  ]
},
{
  slug: "jee-maths-starter-list",
  title: "JEE Maths Starter List",
  sub: "A topic checklist with the key formulas to know for JEE Main and Advanced maths",
  check: true,
  note: "Tick each topic once you can use its formulas without looking. Always check the latest official syllabus from NTA (JEE Main) and the JEE Advanced organising institute.",
  sections: [
    { h: "Algebra", items: [
      ["Quadratic equations", "Roots $\\alpha,\\beta$ of $ax^2+bx+c=0$: $\\alpha+\\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$; real roots iff $b^2-4ac\\ge0$"],
      ["Complex numbers", "$|z_1z_2| = |z_1||z_2|$, $|z_1+z_2|\\le|z_1|+|z_2|$, $z\\bar z = |z|^2$; De Moivre: $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$"],
      ["Cube roots of unity", "$\\omega = \\frac{-1+i\\sqrt3}{2}$: $\\omega^3 = 1$, $1 + \\omega + \\omega^2 = 0$"],
      ["Arithmetic and geometric progressions", "AP: $a_n = a+(n-1)d$, $S_n = \\frac{n}{2}[2a+(n-1)d]$. GP: $a_n = ar^{n-1}$, $S_n = \\frac{a(r^n-1)}{r-1}\\ (r\\ne1)$, $S_\\infty = \\frac{a}{1-r}\\ (|r|<1)$"],
      ["Means", "For positive reals: $\\text{AM}\\ge\\text{GM}\\ge\\text{HM}$"],
      ["Standard sums", "$\\sum k = \\frac{n(n+1)}{2}$, $\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$, $\\sum k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$"],
      ["Permutations and combinations", "${}^nP_r = \\frac{n!}{(n-r)!}$, ${}^nC_r = \\frac{n!}{r!(n-r)!}$, ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$"],
      ["Binomial theorem", "$(x+y)^n = \\sum_{r=0}^{n}{}^nC_r\\,x^{n-r}y^r$; general term $T_{r+1} = {}^nC_r\\,x^{n-r}y^r$"],
      ["Matrices and determinants", "$A^{-1} = \\frac{\\text{adj}A}{|A|}$, $|AB| = |A||B|$, $|kA| = k^n|A|$, $|\\text{adj}A| = |A|^{n-1}$"],
      ["Sets and relations", "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$; equivalence relation: reflexive, symmetric, transitive"]
    ]},
    { h: "Trigonometry", items: [
      ["Compound angles", "$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$, $\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$, $\\tan(A+B) = \\frac{\\tan A+\\tan B}{1-\\tan A\\tan B}$"],
      ["Multiple angles", "$\\sin2A = 2\\sin A\\cos A$, $\\cos2A = 1-2\\sin^2A = 2\\cos^2A-1$, $\\tan2A = \\frac{2\\tan A}{1-\\tan^2A}$"],
      ["Triple angles", "$\\sin3A = 3\\sin A - 4\\sin^3A$, $\\cos3A = 4\\cos^3A - 3\\cos A$"],
      ["Sum to product", "$\\sin C+\\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C+\\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C-\\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$"],
      ["General solutions", "$\\sin\\theta = \\sin\\alpha \\Rightarrow \\theta = n\\pi + (-1)^n\\alpha$; $\\cos\\theta = \\cos\\alpha \\Rightarrow \\theta = 2n\\pi\\pm\\alpha$; $\\tan\\theta = \\tan\\alpha \\Rightarrow \\theta = n\\pi+\\alpha$, $n\\in\\mathbb{Z}$"],
      ["Inverse trigonometric functions", "Principal value ranges; $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$, $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$"]
    ]},
    { h: "Coordinate geometry", items: [
      ["Straight lines", "Slope $m = \\frac{y_2-y_1}{x_2-x_1}$; angle between lines $\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1m_2}\\right|$; distance of $(x_1,y_1)$ from $ax+by+c=0$: $\\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$"],
      ["Circle", "$x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, radius $\\sqrt{g^2+f^2-c}$"],
      ["Parabola $y^2 = 4ax$", "Focus $(a,0)$, directrix $x = -a$, latus rectum $4a$"],
      ["Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$, $a>b$", "$b^2 = a^2(1-e^2)$, foci $(\\pm ae, 0)$, latus rectum $\\frac{2b^2}{a}$"],
      ["Hyperbola $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$", "$b^2 = a^2(e^2-1)$, foci $(\\pm ae, 0)$, asymptotes $y = \\pm\\frac{b}{a}x$"]
    ]},
    { h: "Calculus", items: [
      ["Standard limits", "$\\lim_{x\\to0}\\frac{\\sin x}{x} = 1$, $\\lim_{x\\to0}\\frac{e^x-1}{x} = 1$, $\\lim_{x\\to0}(1+x)^{1/x} = e$, $\\lim_{x\\to a}\\frac{x^n-a^n}{x-a} = na^{n-1}$"],
      ["Continuity and differentiability", "$f$ is continuous at $a$ if $\\lim_{x\\to a}f(x) = f(a)$; differentiable implies continuous (not conversely)"],
      ["Differentiation", "Product, quotient and chain rules; parametric $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$; standard derivatives (see the Class 12 sheet)"],
      ["Applications of derivatives", "Tangent: $y-y_0 = f'(x_0)(x-x_0)$; $f''(c)<0$ local max, $f''(c)>0$ local min when $f'(c)=0$"],
      ["Indefinite integrals", "Substitution, partial fractions, by parts: $\\int uv\\,dx = u\\int v\\,dx - \\int\\left(u'\\int v\\,dx\\right)dx$"],
      ["Definite integrals", "$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$; $\\int_{-a}^{a}f = 2\\int_0^a f$ (even), $0$ (odd)"],
      ["Area under curves", "Area between curves $y=f(x)$ and $y=g(x)$ with $f\\ge g$ on $[a,b]$: $\\int_a^b [f(x)-g(x)]\\,dx$"],
      ["Differential equations", "Linear $\\frac{dy}{dx}+Py = Q$: $y\\,e^{\\int P\\,dx} = \\int Q\\,e^{\\int P\\,dx}dx + C$"]
    ]},
    { h: "Vectors and 3D geometry", items: [
      ["Dot and cross products", "$\\vec a\\cdot\\vec b = |\\vec a||\\vec b|\\cos\\theta$; $|\\vec a\\times\\vec b| = |\\vec a||\\vec b|\\sin\\theta$ (area of parallelogram)"],
      ["Scalar triple product", "$[\\vec a\\ \\vec b\\ \\vec c] = \\vec a\\cdot(\\vec b\\times\\vec c)$ = volume of parallelepiped; zero iff coplanar"],
      ["Lines", "$\\vec r = \\vec a + \\lambda\\vec b$; skew-line distance $\\frac{|(\\vec b_1\\times\\vec b_2)\\cdot(\\vec a_2-\\vec a_1)|}{|\\vec b_1\\times\\vec b_2|}$"],
      ["Planes", "$\\vec r\\cdot\\hat n = d$; distance of $(x_1,y_1,z_1)$ from $ax+by+cz+d=0$: $\\frac{|ax_1+by_1+cz_1+d|}{\\sqrt{a^2+b^2+c^2}}$"]
    ]},
    { h: "Statistics and probability", items: [
      ["Mean and variance", "$\\bar x = \\frac{\\sum x_i}{n}$, $\\sigma^2 = \\frac{\\sum(x_i-\\bar x)^2}{n} = \\frac{\\sum x_i^2}{n} - \\bar x^2$"],
      ["Probability rules", "$P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$; $P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)}$"],
      ["Bayes' theorem", "$P(E_i\\mid A) = \\frac{P(E_i)P(A\\mid E_i)}{\\sum_j P(E_j)P(A\\mid E_j)}$"],
      ["Binomial distribution", "$P(X=r) = {}^nC_r\\,p^rq^{n-r}$; mean $np$, variance $npq$"]
    ]}
  ]
},
{
  slug: "ioqm-starter-list",
  title: "IOQM Starter List",
  sub: "Topics and standard results to know for IOQM, the first stage of the Indian maths Olympiad",
  check: true,
  note: "Olympiad problems test ideas, not syllabus. Learn each result, then practise past IOQM and PRMO papers. Check HBCSE's official page for the current year's eligibility, format and dates.",
  sections: [
    { h: "Number theory", items: [
      ["Divisibility, primes, GCD and LCM", "$\\gcd(a,b)\\cdot\\text{lcm}(a,b) = ab$; Euclidean algorithm"],
      ["Bezout's identity", "There are integers $x, y$ with $ax + by = \\gcd(a,b)$"],
      ["Modular arithmetic", "If $a\\equiv b$ and $c\\equiv d \\pmod m$, then $a+c\\equiv b+d$ and $ac\\equiv bd \\pmod m$"],
      ["Fermat's little theorem", "For a prime $p$ and $p\\nmid a$: $a^{p-1}\\equiv1\\pmod p$"],
      ["Euler's theorem", "If $\\gcd(a,n)=1$: $a^{\\varphi(n)}\\equiv1\\pmod n$, where $\\varphi(n) = n\\prod_{p\\mid n}\\left(1-\\frac{1}{p}\\right)$"],
      ["Wilson's theorem", "For a prime $p$: $(p-1)!\\equiv-1\\pmod p$"],
      ["Divisor functions, $n = p_1^{e_1}\\cdots p_k^{e_k}$", "Number of divisors $\\tau(n) = \\prod(e_i+1)$; sum of divisors $\\sigma(n) = \\prod\\frac{p_i^{e_i+1}-1}{p_i-1}$"],
      ["Legendre's formula", "Power of prime $p$ in $n!$: $\\sum_{k\\ge1}\\left\\lfloor\\frac{n}{p^k}\\right\\rfloor$"],
      ["Chinese remainder theorem", "If $m, n$ are coprime, $x\\equiv a \\pmod m$ and $x\\equiv b \\pmod n$ has a unique solution mod $mn$"],
      ["Last digits and remainders", "Cycles of powers mod $10$ and mod $100$; parity and divisibility tests"]
    ]},
    { h: "Algebra", items: [
      ["Identities", "$a^3+b^3+c^3-3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)$; $a^4+4b^4 = (a^2+2ab+2b^2)(a^2-2ab+2b^2)$"],
      ["Vieta's formulas", "For $x^3+px^2+qx+r$ with roots $\\alpha,\\beta,\\gamma$: $\\sum\\alpha = -p$, $\\sum\\alpha\\beta = q$, $\\alpha\\beta\\gamma = -r$"],
      ["AM-GM inequality", "For non-negative reals: $\\frac{a_1+\\cdots+a_n}{n}\\ge\\sqrt[n]{a_1\\cdots a_n}$, equality iff all equal"],
      ["Cauchy-Schwarz inequality", "$\\left(\\sum a_ib_i\\right)^2\\le\\left(\\sum a_i^2\\right)\\left(\\sum b_i^2\\right)$; Engel form $\\sum\\frac{a_i^2}{b_i}\\ge\\frac{(\\sum a_i)^2}{\\sum b_i}$ for $b_i>0$"],
      ["Telescoping sums", "e.g. $\\sum_{k=1}^{n}\\frac{1}{k(k+1)} = 1-\\frac{1}{n+1}$"],
      ["Floor function", "$x-1 < \\lfloor x\\rfloor\\le x$; $\\lfloor x+n\\rfloor = \\lfloor x\\rfloor + n$ for integer $n$"],
      ["Sequences and functional equations", "AP, GP and recurrences; try small values and substitutions"]
    ]},
    { h: "Combinatorics", items: [
      ["Counting principles", "Addition and multiplication principles; ${}^nC_r = \\frac{n!}{r!(n-r)!}$; circular arrangements $(n-1)!$"],
      ["Stars and bars", "Non-negative integer solutions of $x_1+\\cdots+x_k = n$: $\\binom{n+k-1}{k-1}$"],
      ["Inclusion-exclusion", "$|A\\cup B\\cup C| = \\sum|A| - \\sum|A\\cap B| + |A\\cap B\\cap C|$"],
      ["Pigeonhole principle", "If $n+1$ objects go into $n$ boxes, some box holds at least two"],
      ["Derangements", "$D_n = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!}$; $D_1=0, D_2=1, D_3=2, D_4=9$"],
      ["Catalan numbers", "$C_n = \\frac{1}{n+1}\\binom{2n}{n}$: $1, 1, 2, 5, 14, 42, \\dots$"],
      ["Recursion and bijections", "Set up a recurrence or match the count to an easier one"]
    ]},
    { h: "Geometry", items: [
      ["Angles in circles", "Inscribed angle is half the central angle; opposite angles of a cyclic quadrilateral sum to $180^\\circ$"],
      ["Triangle areas", "Heron: $\\sqrt{s(s-a)(s-b)(s-c)}$; also $\\frac{1}{2}ab\\sin C = rs = \\frac{abc}{4R}$"],
      ["Sine and cosine rules", "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$; $a^2 = b^2+c^2-2bc\\cos A$"],
      ["Angle bisector theorem", "If $AD$ bisects $\\angle A$: $\\frac{BD}{DC} = \\frac{AB}{AC}$"],
      ["Stewart's theorem", "Cevian $AD = d$, $BD = m$, $DC = n$, $BC = a$: $b^2m + c^2n = a(d^2+mn)$"],
      ["Median length", "$m_a^2 = \\frac{2b^2+2c^2-a^2}{4}$"],
      ["Power of a point", "Chords $AB$, $CD$ through $P$: $PA\\cdot PB = PC\\cdot PD$; tangent $PT^2 = PA\\cdot PB$"],
      ["Ptolemy's theorem", "Cyclic $ABCD$: $AC\\cdot BD = AB\\cdot CD + AD\\cdot BC$"],
      ["Ceva and Menelaus", "Cevians $AD, BE, CF$ concurrent iff $\\frac{BD}{DC}\\cdot\\frac{CE}{EA}\\cdot\\frac{AF}{FB} = 1$; Menelaus: the same product $=1$ (unsigned) for collinear points"],
      ["Euler's distance", "$OI^2 = R^2 - 2Rr$ ($O$ circumcentre, $I$ incentre, $R$ circumradius, $r$ inradius)"],
      ["Pick's theorem", "Lattice polygon: area $= I + \\frac{B}{2} - 1$ ($I$ interior, $B$ boundary points)"],
      ["Coordinates and trigonometry", "Use them when synthetic methods stall"]
    ]}
  ]
}
].concat(require("./content-primary.js"), require("./content-middle.js"), require("./content-rmo.js"));
