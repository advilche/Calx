export const chapters = [
  [
    "Limits",
    [
      "The concept of a limit",
      "Formal definition",
      "Computing limits",
      "One-sided limits",
      "Continuity",
      "Limits involving infinity",
      "L’Hôpital’s rule",
    ],
  ],
  [
    "Derivatives",
    [
      "Definition of the derivative",
      "Interpretations",
      "Derivative formulas",
      "Power rule",
      "Product rule",
      "Quotient rule",
      "Chain rule",
      "Higher-order derivatives",
      "Implicit differentiation",
      "Logarithmic differentiation",
      "Trigonometric functions",
      "Exponential functions",
      "Logarithmic functions",
      "Inverse trigonometric functions",
      "Hyperbolic functions",
    ],
  ],
  [
    "Applications of derivatives",
    [
      "Related rates",
      "Critical points",
      "Minimum and maximum values",
      "Increasing and decreasing functions",
      "Inflection points",
      "Concavity",
      "Optimization",
    ],
  ],
  [
    "Integration",
    [
      "Definition of integration",
      "Indefinite integrals",
      "Definite integrals",
      "Substitution rule",
      "Evaluating definite integrals",
      "Fundamental theorem of calculus",
    ],
  ],
];

const tex = String.raw;
export const lessons = {
  "The concept of a limit": {
    id: "limits",
    intro:
      "Cover one point on a graph with your thumb. Can you still tell where the curve is heading from either side? That’s the question a limit asks.",
    question: "What happens as x approaches 2?",
    formula: tex`\lim_{x\to 2}\frac{x^2-4}{x-2}`,
    steps:
      "Plugging in 2 gives 0/0. That tells us substitution didn’t settle the question. Factor the numerator. At every nearby point except 2, we can cancel the common factor.",
    work: tex`\frac{(x-2)(x+2)}{x-2}=x+2\quad(x\ne2)`,
    takeaway:
      "From the left, 1.99 gives 3.99. From the right, 2.01 gives 4.01. The simplified line approaches 4 from both sides, even though the original fraction has a hole at 2.",
    practice: [
      tex`\lim_{x\to3}\frac{x^2-9}{x-3}`,
      tex`\lim_{x\to1}\frac{x^3-1}{x-1}`,
    ],
    solution:
      "For x different from 3, factor the numerator as (x − 3)(x + 3) and cancel x − 3. As x approaches 3, x + 3 approaches 6.",
  },
  "Formal definition": {
    id: "formal-definition",
    intro:
      "Starting with the formal definition has typically helped me gain good intuition. Still, this approach may not be helpful for everyone, so if you struggle with formality, I would recommend skipping this section and the coming back to it towards of the end of the section.",
    question: "Definition of the limit",
    formula: tex`\lim_{x\to p} f(x) = L \newline \text{or} \newline f(x) \rightarrow L  \text{ as } x \rightarrow p`,
    steps:
      "The limit of f(x), as x approaches p, exists and equals L. Or that, f(x) tends to L as x approaches p. Note that this definition only works if also:",
    work: tex`\forall \epsilon > 0, \space \exists \delta  \space \text{ such that } 
          \newline
          |f(x) - L | < \epsilon
          \text{ \space \space \space whenever \space \space \space } 
          0 < | x - a | < \delta
          ` ,
    takeaway:
    "This really just means we can get infinitely close to the limit L as x approaches a. More formally though, for all choices of some positive number, epsilon, there exists a positive number, delta, that allows us to define a range of x values around a such that every value of x (except a) produces a value in the function that is also at most epsilon away from L. <h1>s<\h1>",
    practice: [
      tex`\lim_{x\to0} x^2 = 0`,
    ],
    instruction: "Use the definition of the limit to prove the following limit.",
    solution: [
    { type: "text", content: "The limit is:" },
    { type: "equation", value: tex`\lim_{x\to0} x^2 = 0` },
    { type: "text", content: "The limit is:" },
    { type: "equation", value: tex`\lim_{x\to0} x^2 = 0` },
]
  },
  "Definition of the derivative": {
    id: "derivative",
    intro:
      "A slope usually needs two points. So how can we talk about the slope at just one? Start with a second point and let it slide closer.",
    question: "Find the slope of y = x² at x = 2.",
    formula: tex`f'(2)=\lim_{h\to0}\frac{(2+h)^2-4}{h}`,
    steps:
      "The two x-values are 2 and 2 + h. Expand the square before trying to take the limit.",
    work: tex`\lim_{h\to0}\frac{4h+h^2}{h}=\lim_{h\to0}(4+h)=4`,
    takeaway:
      "The slope is 4. The point on the curve also has height 4, but that’s a coincidence. Try the same calculation at 3.",
    practice: [tex`f(x)=x^2,\quad f'(3)=\;?`, tex`g(x)=x^2+x,\quad g'(1)=\;?`],
    solution:
      "Expand (3 + h)² − 9 to get 6h + h². Divide by h for nonzero h. The limit of 6 + h is 6.",
  },
  "Critical points": {
    id: "critical",
    intro:
      "If you’re hunting for a peak or valley, a horizontal tangent is a good clue. A sharp corner can matter just as much.",
    question: "Where are the critical numbers of this function?",
    formula: tex`f(x)=x^3-3x`,
    steps:
      "Look for inputs in the domain where the derivative vanishes or doesn’t exist. Our polynomial is differentiable everywhere, so only the first case matters.",
    work: tex`f'(x)=3x^2-3=3(x-1)(x+1)`,
    takeaway:
      "The critical numbers are −1 and 1. Substitution gives the points (−1, 2) and (1, −2). Classifying them takes another step, such as checking the sign of the derivative on either side.",
    practice: [tex`f(x)=x^2-8x`, tex`g(x)=|x+2|`],
    instruction: "Find all critical numbers.",
    solution:
      "The derivative 2x − 8 exists everywhere and vanishes only at x = 4.",
  },
  "Indefinite integrals": {
    id: "integrals",
    intro:
      "If I tell you the derivative of a function, can you recover the original? Almost. Differentiation erases constant terms.",
    question: "Which functions have this derivative?",
    formula: tex`\int (6x^2+4)\,dx`,
    steps:
      "To undo the power rule, raise the exponent by one and divide by the new exponent. The constant 4 is the derivative of 4x.",
    work: tex`6\frac{x^3}{3}+4x+C=2x^3+4x+C`,
    takeaway:
      "Differentiate your result to check it. Any constant C disappears, so the integral represents a whole family of curves.",
    practice: [tex`\int (8x^3-2)\,dx`, tex`\int (3x^2+2x+1)\,dx`],
    solution:
      "Raise the exponent 3 to 4 and divide 8 by 4. The constant −2 integrates to −2x. Together these give 2x⁴ − 2x + C.",
  },
};
