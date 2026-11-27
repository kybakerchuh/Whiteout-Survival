import { OstTopic } from '../ostTypes';

export const TOPICS_5_TO_8: OstTopic[] = [
  {
    id: 'quadratics',
    number: 5,
    title: 'Quadratics',
    shortTitle: 'Quadratics',
    subtitle: 'Factoring, zeros, vertex & projectile motion',
    enemyTheme: 'Tundra Grizzlies',
    playbookStrategy: [
      'Solve / Zeros / Roots / $x$-intercepts all mean where $y = 0$ (where the parabola crosses the $x$-axis).',
      'Projectile Motion: Maximum height = vertex $y$-value. Hits the ground = positive $x$-intercept. Starting height = $y$-intercept.',
      'Factoring: Pull out GCF first, then find two numbers that multiply to $a \\cdot c$ and add to $b$.'
    ],
    questions: [
      {
        id: 'quad-1',
        topicId: 'quadratics',
        prompt: 'What values of $x$ make the equation $x^{2} - 5x - 14 = 0$ true?',
        choices: [
          '$x = 7$ and $x = -2$',
          '$x = -7$ and $x = 2$',
          '$x = 14$ and $x = -1$',
          '$x = 5$ and $x = -14$'
        ],
        correctIndex: 0,
        hint: 'Find two numbers that multiply to $-14$ and add to $-5$: $(-7)$ and $(+2)$.',
        explanation: 'Factoring gives $(x - 7)(x + 2) = 0$, so $x = 7$ or $x = -2$.'
      },
      {
        id: 'quad-2',
        topicId: 'quadratics',
        prompt: 'What are the solutions to $(2x - 3)(x + 5) = 0$?',
        choices: [
          '$x = \\frac{2}{3}$ and $x = -5$',
          '$x = \\frac{3}{2}$ and $x = -5$',
          '$x = -\\frac{3}{2}$ and $x = 5$',
          '$x = 3$ and $x = -5$'
        ],
        correctIndex: 1,
        hint: 'Set each factor equal to $0$: $2x - 3 = 0$ and $x + 5 = 0$.',
        explanation: '$2x - 3 = 0 \\implies x = \\frac{3}{2}$, and $x + 5 = 0 \\implies x = -5$.'
      },
      {
        id: 'quad-3',
        topicId: 'quadratics',
        prompt: 'Which correctly factored form of $f(x) = 2x^{2} - 10x + 12$ can be used to identify the zeros?',
        choices: [
          '$f(x) = 2(x - 2)(x - 3)$',
          '$f(x) = 2(x + 2)(x + 3)$',
          '$f(x) = (2x - 6)(x + 2)$',
          '$f(x) = 2(x - 1)(x - 6)$'
        ],
        correctIndex: 0,
        hint: 'Factor out the GCF of $2$ first: $2(x^{2} - 5x + 6)$.',
        explanation: '$2(x^{2} - 5x + 6) = 2(x - 2)(x - 3)$, revealing zeros at $x = 2$ and $x = 3$.'
      },
      {
        id: 'quad-4',
        topicId: 'quadratics',
        prompt: 'The function $f(x) = x^{2} - 8x + 10$ is equivalent to $g(x) = (x - a)^{2} + b$. What are the values of $a$ and $b$?',
        choices: [
          '$a = 4,\\; b = -6$',
          '$a = -4,\\; b = -6$',
          '$a = 4,\\; b = 10$',
          '$a = 8,\\; b = -54$'
        ],
        correctIndex: 0,
        hint: 'Find the vertex $(a, b)$: $a = -\\frac{-8}{2(1)} = 4$, then evaluate $f(4)$ for $b$.',
        explanation: '$(x - 4)^{2} - 6 = x^{2} - 8x + 16 - 6 = x^{2} - 8x + 10$, so $a = 4$ and $b = -6$.'
      },
      {
        id: 'quad-5',
        topicId: 'quadratics',
        prompt: 'A grasshopper jumps off a tree stump. Its height in feet after $t$ seconds is modeled by $h(t) = -16t^{2} + 16t + 32$. After how many seconds will it land on the ground?',
        choices: ['$1$ second', '$2$ seconds', '$4$ seconds', '$32$ seconds'],
        correctIndex: 1,
        hint: 'Landing on the ground means $h(t) = 0$. Factor out $-16$ first: $-16(t^{2} - t - 2) = 0$.',
        explanation: '$-16(t - 2)(t + 1) = 0$ gives $t = 2$ or $t = -1$. Time must be positive, so $t = 2$ seconds.'
      },
      {
        id: 'quad-6',
        topicId: 'quadratics',
        prompt: 'A diver jumps from a springboard. The graph models the diver’s height $h(x)$ in feet above the water $x$ seconds after leaving the board. What is the maximum height above the water?',
        choices: ['$12$ feet', '$14$ feet', '$16$ feet', '$3$ feet'],
        correctIndex: 2,
        hint: 'Look at the highest point (the vertex) on the parabola graph.',
        explanation: 'The vertex is at $(1, 16)$, which means the diver reaches a maximum height of $16$ feet at $1$ second.',
        visual: {
          type: 'coord_graph',
          title: 'Diver Height vs. Time (sec)',
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: 20,
          parabola: { a: -4, b: 8, c: 12 },
          points: [
            { x: 0, y: 12, label: '(0,12)' },
            { x: 1, y: 16, label: '(1,16)' },
            { x: 3, y: 0, label: '(3,0)' }
          ]
        }
      },
      {
        id: 'quad-7',
        topicId: 'quadratics',
        prompt: 'What is the minimum value of the function $g(x) = \\frac{1}{2}(x + 3)^{2} - 7$?',
        choices: ['$-7$', '$-3$', '$3$', '$\\frac{1}{2}$'],
        correctIndex: 0,
        hint: 'In vertex form $a(x - h)^{2} + k$, the vertex is $(h, k)$ and the minimum value is the $y$-coordinate $k$.',
        explanation: 'The vertex is $(-3, -7)$, and since $\\frac{1}{2} > 0$ opens upward, the minimum value is $-7$.'
      },
      {
        id: 'quad-8',
        topicId: 'quadratics',
        prompt: 'What is the positive solution to the equation $x^{2} - 64 = 0$?',
        choices: ['$4$', '$8$', '$16$', '$32$'],
        correctIndex: 1,
        hint: 'Factor as a difference of squares $(x - 8)(x + 8) = 0$ or add $64$ and take the square root.',
        explanation: '$x^{2} = 64$ gives $x = 8$ or $x = -8$, so the positive solution is $8$.'
      },
      {
        id: 'quad-9',
        topicId: 'quadratics',
        prompt: 'What are the zeros of the function $f(x) = x^{2} + 9x + 20$?',
        choices: [
          '$x = 4$ and $x = 5$',
          '$x = -4$ and $x = -5$',
          '$x = -2$ and $x = -10$',
          '$x = 4$ and $x = -5$'
        ],
        correctIndex: 1,
        hint: 'Factor into $(x + p)(x + q)$ where $p \\cdot q = 20$ and $p + q = 9$.',
        explanation: '$(x + 4)(x + 5) = 0$ gives zeros at $x = -4$ and $x = -5$.'
      },
      {
        id: 'quad-10',
        topicId: 'quadratics',
        prompt: 'What is one solution to the equation $3x^{2} - 11x - 4 = 0$?',
        choices: [
          '$x = -\\frac{1}{3}$',
          '$x = \\frac{1}{3}$',
          '$x = -4$',
          '$x = \\frac{3}{4}$'
        ],
        correctIndex: 0,
        hint: 'Find factors of $a \\cdot c = -12$ that add to $-11$: $(-12)$ and $(+1)$, giving $(3x + 1)(x - 4) = 0$.',
        explanation: 'Setting $3x + 1 = 0$ gives $x = -\\frac{1}{3}$, and $x - 4 = 0$ gives $x = 4$.'
      },
      {
        id: 'quad-11',
        topicId: 'quadratics',
        prompt: 'Factor the quadratic expression $4x^{2} - 25$ completely.',
        choices: [
          '$(2x - 5)^{2}$',
          '$(4x - 5)(x + 5)$',
          '$(2x - 5)(2x + 5)$',
          '$(2x - 25)(2x + 1)$'
        ],
        correctIndex: 2,
        hint: 'Both $4x^{2} = (2x)^{2}$ and $25 = 5^{2}$ are perfect squares separated by subtraction.',
        explanation: 'Using difference of squares $a^{2} - b^{2} = (a - b)(a + b)$ yields $(2x - 5)(2x + 5)$.'
      },
      {
        id: 'quad-12',
        topicId: 'quadratics',
        prompt: 'What is the maximum value of the function $f(x) = -2(x - 5)^{2} + 18$?',
        choices: ['$-2$', '$5$', '$18$', '$23$'],
        correctIndex: 2,
        hint: 'Because $-2 < 0$, the parabola opens downward and its maximum value is the $y$-coordinate of the vertex.',
        explanation: 'The vertex is $(5, 18)$, so the maximum value of $f(x)$ is $18$.'
      },
      {
        id: 'quad-13',
        topicId: 'quadratics',
        prompt: 'A rocket is launched upward so that its height in feet after $t$ seconds is $h(t) = -16t^{2} + 64t + 80$. What is the rocket’s starting height before launch?',
        choices: ['$16$ feet', '$64$ feet', '$80$ feet', '$144$ feet'],
        correctIndex: 2,
        hint: 'The starting height occurs at $t = 0$ (the $y$-intercept).',
        explanation: '$h(0) = -16(0)^{2} + 64(0) + 80 = 80$ feet.'
      },
      {
        id: 'quad-14',
        topicId: 'quadratics',
        prompt: 'Using $h(t) = -16t^{2} + 64t + 80$, what is the maximum height the rocket reaches?',
        choices: ['$80$ feet', '$112$ feet', '$144$ feet', '$160$ feet'],
        correctIndex: 2,
        hint: 'Find the time of the vertex with $t = -\\frac{b}{2a} = -\\frac{64}{2(-16)} = 2$, then plug $t = 2$ into $h(t)$.',
        explanation: 'At $t = 2$, $h(2) = -16(4) + 64(2) + 80 = -64 + 128 + 80 = 144$ feet.'
      },
      {
        id: 'quad-15',
        topicId: 'quadratics',
        prompt: 'Which factored form of $g(x) = 3x^{2} + 15x + 18$ best shows the zeros of the function?',
        choices: [
          '$g(x) = 3(x + 2)(x + 3)$',
          '$g(x) = 3(x - 2)(x - 3)$',
          '$g(x) = 3(x + 1)(x + 6)$',
          '$g(x) = (3x + 6)(x + 3)$'
        ],
        correctIndex: 0,
        hint: 'First pull out the GCF of $3$: $3(x^{2} + 5x + 6)$, then factor the trinomial.',
        explanation: '$3(x^{2} + 5x + 6) = 3(x + 2)(x + 3)$, which directly shows zeros at $x = -2$ and $x = -3$.'
      },
      {
        id: 'quad-16',
        topicId: 'quadratics',
        prompt: 'The function $f(x) = x^{2} + 6x - 5$ is rewritten in vertex form as $f(x) = (x - a)^{2} + b$. What are $a$ and $b$?',
        choices: [
          '$a = 3,\\; b = -14$',
          '$a = -3,\\; b = -14$',
          '$a = -3,\\; b = 4$',
          '$a = 6,\\; b = -5$'
        ],
        correctIndex: 1,
        hint: 'The vertex $x$-value is $a = -\\frac{6}{2(1)} = -3$. Evaluate $f(-3)$ for $b$.',
        explanation: '$(x - (-3))^{2} - 14 = (x + 3)^{2} - 14 = x^{2} + 6x + 9 - 14 = x^{2} + 6x - 5$, so $a = -3$ and $b = -14$.'
      },
      {
        id: 'quad-17',
        topicId: 'quadratics',
        prompt: 'Look at the parabola shown. What are the $x$-intercepts (zeros) of the function?',
        choices: [
          '$(-1, 0)$ and $(3, 0)$',
          '$(0, -3)$ and $(1, -4)$',
          '$(1, 0)$ and $(-3, 0)$',
          '$(-4, 0)$ and $(3, 0)$'
        ],
        correctIndex: 0,
        hint: 'The $x$-intercepts are the points where the parabola crosses the horizontal $x$-axis ($y = 0$).',
        explanation: 'The graph crosses the $x$-axis at $(-1, 0)$ and $(3, 0)$.',
        visual: {
          type: 'coord_graph',
          title: 'Parabola Graph y = x^2 - 2x - 3',
          xMin: -3,
          xMax: 5,
          yMin: -5,
          yMax: 5,
          parabola: { a: 1, b: -2, c: -3 },
          points: [
            { x: -1, y: 0, label: '(-1,0)' },
            { x: 1, y: -4, label: '(1,-4)' },
            { x: 3, y: 0, label: '(3,0)' }
          ]
        }
      },
      {
        id: 'quad-18',
        topicId: 'quadratics',
        prompt: 'For the parabola $y = x^{2} - 2x - 3$ shown, what is the minimum value of the function?',
        choices: ['$-4$', '$-3$', '$-1$', '$1$'],
        correctIndex: 0,
        hint: 'The minimum value is the $y$-coordinate of the lowest point (the vertex).',
        explanation: 'The vertex is $(1, -4)$, so the minimum value of the function is $-4$.',
        visual: {
          type: 'coord_graph',
          title: 'Parabola Vertex Check',
          xMin: -3,
          xMax: 5,
          yMin: -5,
          yMax: 5,
          parabola: { a: 1, b: -2, c: -3 },
          points: [
            { x: 1, y: -4, label: '(1,-4)' },
            { x: 0, y: -3, label: '(0,-3)' }
          ]
        }
      },
      {
        id: 'quad-19',
        topicId: 'quadratics',
        prompt: 'What are the solutions to $x^{2} - 3x = 18$?',
        choices: [
          '$x = -6$ and $x = 3$',
          '$x = 6$ and $x = -3$',
          '$x = 9$ and $x = -2$',
          '$x = 18$ and $x = 3$'
        ],
        correctIndex: 1,
        hint: 'Move $18$ to the left side first so the equation equals $0$: $x^{2} - 3x - 18 = 0$.',
        explanation: 'Factoring $x^{2} - 3x - 18 = 0$ gives $(x - 6)(x + 3) = 0$, so $x = 6$ or $x = -3$.'
      },
      {
        id: 'quad-20',
        topicId: 'quadratics',
        prompt: 'What are the solutions to $5x^{2} - 20x = 0$?',
        choices: [
          '$x = 0$ and $x = 4$',
          '$x = 5$ and $x = 4$',
          '$x = 0$ and $x = -4$',
          '$x = 2$ and $x = -2$'
        ],
        correctIndex: 0,
        hint: 'Factor out the greatest common factor $5x$: $5x(x - 4) = 0$.',
        explanation: 'Setting each factor to $0$ gives $5x = 0 \\implies x = 0$ and $x - 4 = 0 \\implies x = 4$.'
      },
      {
        id: 'quad-21',
        topicId: 'quadratics',
        prompt: 'A ball is dropped from a $100$-foot tower. Its height after $t$ seconds is $h(t) = -16t^{2} + 100$. After how many seconds does it hit the ground?',
        choices: ['$2$ seconds', '$2.5$ seconds', '$4$ seconds', '$6.25$ seconds'],
        correctIndex: 1,
        hint: 'Set $-16t^{2} + 100 = 0$, so $16t^{2} = 100$, then divide by $16$ and take the positive square root.',
        explanation: '$t^{2} = \\frac{100}{16} = \\frac{25}{4}$, so $t = \\frac{5}{2} = 2.5$ seconds.'
      },
      {
        id: 'quad-22',
        topicId: 'quadratics',
        prompt: 'Factor completely: $2x^{2} + 7x + 3$.',
        choices: [
          '$(2x + 3)(x + 1)$',
          '$(2x + 1)(x + 3)$',
          '$2(x + 1)(x + 3)$',
          '$(2x - 1)(x - 3)$'
        ],
        correctIndex: 1,
        hint: 'Look for factors of $a \\cdot c = 6$ that add to $7$: $6$ and $1$. Check by multiplying out!',
        explanation: '$(2x + 1)(x + 3) = 2x^{2} + 6x + x + 3 = 2x^{2} + 7x + 3$.'
      },
      {
        id: 'quad-23',
        topicId: 'quadratics',
        prompt: 'What is the equation of the axis of symmetry for $f(x) = 2x^{2} - 12x + 7$?',
        choices: ['$x = -3$', '$x = 3$', '$x = 6$', '$x = -6$'],
        correctIndex: 1,
        hint: 'Use the vertex formula $x = -\\frac{b}{2a}$ with $a = 2$ and $b = -12$.',
        explanation: '$x = -\\frac{-12}{2(2)} = \\frac{12}{4} = 3$.'
      },
      {
        id: 'quad-24',
        topicId: 'quadratics',
        prompt: 'A rectangular garden has length $(x + 5)$ feet and width $(x + 1)$ feet. If its area is $45$ square feet, what is the value of $x$?',
        choices: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 9$'],
        correctIndex: 1,
        hint: 'Solve $(x + 5)(x + 1) = 45$ by expanding or back solving positive choices.',
        explanation: 'At $x = 4$, length $= 9$ and width $= 5$, giving area $9 \\times 5 = 45$ sq ft.'
      },
      {
        id: 'quad-25',
        topicId: 'quadratics',
        prompt: 'What are the solutions to $4x^{2} - 12x + 9 = 0$?',
        choices: [
          '$x = \\frac{3}{2}$ only',
          '$x = -\\frac{3}{2}$ only',
          '$x = \\frac{2}{3}$ and $x = -\\frac{2}{3}$',
          '$x = 3$ and $x = -3$'
        ],
        correctIndex: 0,
        hint: 'Notice $4x^{2} - 12x + 9$ is a perfect square trinomial: $(2x - 3)^{2} = 0$.',
        explanation: '$(2x - 3)^{2} = 0$ has one repeated solution: $2x - 3 = 0 \\implies x = \\frac{3}{2}$.'
      },
      {
        id: 'quad-26',
        topicId: 'quadratics',
        prompt: 'Which quadratic function has zeros at $x = -4$ and $x = 2$?',
        choices: [
          '$f(x) = x^{2} - 2x - 8$',
          '$f(x) = x^{2} + 2x - 8$',
          '$f(x) = x^{2} - 6x + 8$',
          '$f(x) = x^{2} + 6x + 8$'
        ],
        correctIndex: 1,
        hint: 'Write the factored form $(x + 4)(x - 2)$ and expand it.',
        explanation: '$(x + 4)(x - 2) = x^{2} - 2x + 4x - 8 = x^{2} + 2x - 8$.'
      },
      {
        id: 'quad-27',
        topicId: 'quadratics',
        prompt: 'A toy rocket’s height in meters after $t$ seconds is $h(t) = -5t^{2} + 20t$. How long is the rocket in the air before landing back on the ground?',
        choices: ['$2$ seconds', '$4$ seconds', '$5$ seconds', '$20$ seconds'],
        correctIndex: 1,
        hint: 'Factor $-5t(t - 4) = 0$ to find when $h(t) = 0$.',
        explanation: '$t = 0$ is launch and $t = 4$ is landing, so the rocket is in the air for $4$ seconds.'
      },
      {
        id: 'quad-28',
        topicId: 'quadratics',
        prompt: 'What is the $y$-intercept of the quadratic function $f(x) = 3(x - 2)^{2} - 5$?',
        choices: ['$(0, -5)$', '$(0, 7)$', '$(0, -17)$', '$(0, 12)$'],
        correctIndex: 1,
        hint: 'To find the $y$-intercept, plug in $x = 0$ and simplify carefully using order of operations.',
        explanation: '$f(0) = 3(0 - 2)^{2} - 5 = 3(4) - 5 = 12 - 5 = 7$, so the $y$-intercept is $(0, 7)$.'
      },
      {
        id: 'quad-29',
        topicId: 'quadratics',
        prompt: 'What are the solutions to $2x^{2} - 5x - 3 = 0$?',
        choices: [
          '$x = -\\frac{1}{2}$ and $x = 3$',
          '$x = \\frac{1}{2}$ and $x = -3$',
          '$x = \\frac{3}{2}$ and $x = -1$',
          '$x = -\\frac{3}{2}$ and $x = 1$'
        ],
        correctIndex: 0,
        hint: 'Factor into $(2x + 1)(x - 3) = 0$ and set each factor equal to $0$.',
        explanation: '$2x + 1 = 0 \\implies x = -\\frac{1}{2}$, and $x - 3 = 0 \\implies x = 3$.'
      },
      {
        id: 'quad-30',
        topicId: 'quadratics',
        prompt: 'If a quadratic function $f(x)$ has vertex $(2, 9)$ and opens downward, which statement is true?',
        choices: [
          'Its minimum value is $9$',
          'Its maximum value is $9$',
          'Its maximum value is $2$',
          'It has no $x$-intercepts'
        ],
        correctIndex: 1,
        hint: 'An upside-down parabola peaks at its vertex. The maximum value is the vertex $y$-coordinate.',
        explanation: 'Opening downward means the vertex $(2, 9)$ is the highest point, so the maximum value is $9$.'
      }
    ]
  },
  {
    id: 'exponential',
    number: 6,
    title: 'Exponential Functions',
    shortTitle: 'Exponentials',
    subtitle: 'Growth, decay, percent rates & exponential models',
    enemyTheme: 'Blizzard Beasts',
    playbookStrategy: [
      'General Form: $y = a \\cdot b^{x}$, where $a$ is the initial value (at $x=0$) and $b$ is the growth/decay factor.',
      'Growth ($b > 1$): $b = 1 + r$. Decay ($0 < b < 1$): $b = 1 - r$. Always convert percent to decimal first!',
      'Doubling means $b = 2$; tripling means $b = 3$; constant percent rate means exponential.'
    ],
    questions: [
      {
        id: 'exp-1',
        topicId: 'exponential',
        prompt: 'Isaac deposits money into a new bank account. The expression $200(1.04)^{n}$ shows the total amount in his account after $n$ years. What does $200$ represent?',
        choices: [
          'The percent interest earned annually',
          'The number of times interest is compounded',
          'The total amount in the account after $n$ years',
          'The original amount of money deposited into the account'
        ],
        correctIndex: 3,
        hint: 'In $a \\cdot b^{n}$, the value $a$ in front is the starting amount when $n = 0$.',
        explanation: 'When $n = 0$, $200(1.04)^{0} = 200$, which is Isaac’s initial deposit.'
      },
      {
        id: 'exp-2',
        topicId: 'exponential',
        prompt: 'Equipment worth $\\$15,000$ decreases in value by $12.5\\%$ per year. Alfred writes $15,000(0.125)^{t} < 8,000$, which is incorrect. Which change corrects his inequality?',
        choices: [
          'Replace $0.125$ with $12.5$',
          'Replace $0.125$ with $0.875$',
          'Replace $8,000$ with $7,000$',
          'Replace $15,000$ with $2,018$'
        ],
        correctIndex: 1,
        hint: 'For exponential decay, the base is $1 - r$, NOT $r$ itself! Compute $1 - 0.125$.',
        explanation: 'Decreasing by $12.5\\%$ leaves $100\\% - 12.5\\% = 87.5\\% = 0.875$ each year, so the factor must be $0.875$.'
      },
      {
        id: 'exp-3',
        topicId: 'exponential',
        prompt: 'A landscaper puts $5$ fish into a new pond. The number of fish doubles each month. Which function $f(x)$ models the fish population after $x$ months?',
        choices: [
          '$f(x) = 5(2)^{x}$',
          '$f(x) = 2(5)^{x}$',
          '$f(x) = 5 + 2x$',
          '$f(x) = 5(1.2)^{x}$'
        ],
        correctIndex: 0,
        hint: 'Initial value $a = 5$, and doubling each month means growth factor $b = 2$ with $x$ in the exponent.',
        explanation: 'Starting at $5$ and multiplying by $2$ each month is modeled by $f(x) = 5(2)^{x}$.'
      },
      {
        id: 'exp-4',
        topicId: 'exponential',
        prompt: 'A snail population in an aquarium tank triples every year. Mark counts $80$ snails initially. Which function $f(n)$ models the snails after $n$ years?',
        choices: [
          '$f(n) = 80 + 3n$',
          '$f(n) = 3(80)^{n}$',
          '$f(n) = 80(3)^{n}$',
          '$f(n) = 80\\left(\\frac{1}{3}\\right)^{n}$'
        ],
        correctIndex: 2,
        hint: 'Initial value is $80$, and tripling gives factor $b = 3$.',
        explanation: '$a = 80$ and $b = 3$, giving $f(n) = 80(3)^{n}$.'
      },
      {
        id: 'exp-5',
        topicId: 'exponential',
        prompt: 'A scientist models an insect colony using $P(t) = 10,000(1.065)^{t}$, where $t$ is years. By what percent does the colony grow each year?',
        choices: ['$0.065\\%$', '$6.5\\%$', '$65\\%$', '$106.5\\%$'],
        correctIndex: 1,
        hint: 'Set $1 + r = 1.065$, solve for $r$, and convert the decimal to a percentage.',
        explanation: '$r = 1.065 - 1 = 0.065$, which equals $6.5\\%$ annual growth.'
      },
      {
        id: 'exp-6',
        topicId: 'exponential',
        prompt: 'Which situation could be represented by an exponential function $f(t) = a \\cdot b^{t}$, where $t$ is time in years?',
        choices: [
          'A city’s population increases by $300$ people each year',
          'A checking account decreases by $\\$150$ in one year',
          'A house increases in value by $3\\%$ each year',
          'A car drives at a steady speed of $60$ miles per hour'
        ],
        correctIndex: 2,
        hint: 'Exponential change multiplies by a constant factor (or constant percent) every time period, rather than adding a fixed amount.',
        explanation: 'Increasing by a constant $3\\%$ each year multiplies the value by $1.03$ each year, which is exponential.'
      },
      {
        id: 'exp-7',
        topicId: 'exponential',
        prompt: 'A $64$-gram sample of a substance decays by $\\frac{1}{4}$ of its remaining mass each hour. Which equation gives the mass $f(t)$ after $t$ hours?',
        choices: [
          '$f(t) = 64\\left(\\frac{1}{4}\\right)^{t}$',
          '$f(t) = 64\\left(\\frac{3}{4}\\right)^{t}$',
          '$f(t) = 64 - \\frac{1}{4}t$',
          '$f(t) = 64\\left(\\frac{5}{4}\\right)^{t}$'
        ],
        correctIndex: 1,
        hint: 'If $\\frac{1}{4}$ decays, what fraction remains? Calculate $1 - \\frac{1}{4}$.',
        explanation: 'Keeping $1 - \\frac{1}{4} = \\frac{3}{4}$ each hour gives $f(t) = 64\\left(\\frac{3}{4}\\right)^{t}$.'
      },
      {
        id: 'exp-8',
        topicId: 'exponential',
        prompt: 'A town’s population is modeled by $P(t) = 2,500(0.92)^{t}$, where $t$ is years. By what percent does the population decrease each year?',
        choices: ['$92\\%$', '$8\\%$', '$0.08\\%$', '$9.2\\%$'],
        correctIndex: 1,
        hint: 'For decay, set $1 - r = 0.92$ and solve for $r$, then convert to a percent.',
        explanation: '$r = 1 - 0.92 = 0.08$, so the population decreases by $8\\%$ each year.'
      },
      {
        id: 'exp-9',
        topicId: 'exponential',
        prompt: 'An investment starts at $\\$1,000$ and grows by $5\\%$ each year. Which equation models its value $V(t)$ after $t$ years?',
        choices: [
          '$V(t) = 1,000(0.05)^{t}$',
          '$V(t) = 1,000(1.5)^{t}$',
          '$V(t) = 1,000(1.05)^{t}$',
          '$V(t) = 1,000 + 50t$'
        ],
        correctIndex: 2,
        hint: 'Convert $5\\%$ to $0.05$ and add to $1$: $b = 1 + 0.05$.',
        explanation: 'With $a = 1,000$ and $b = 1 + 0.05 = 1.05$, the model is $V(t) = 1,000(1.05)^{t}$.'
      },
      {
        id: 'exp-10',
        topicId: 'exponential',
        prompt: 'A medicine starts at $500$ milligrams in the bloodstream and decreases by $30\\%$ each hour. Which equation models the amount $A(t)$ after $t$ hours?',
        choices: [
          '$A(t) = 500(0.70)^{t}$',
          '$A(t) = 500(0.30)^{t}$',
          '$A(t) = 500(1.30)^{t}$',
          '$A(t) = 500 - 30t$'
        ],
        correctIndex: 0,
        hint: 'Convert $30\\%$ to $0.30$ and subtract from $1$: $b = 1 - 0.30$.',
        explanation: 'Losing $30\\%$ leaves $70\\% = 0.70$ each hour, giving $A(t) = 500(0.70)^{t}$.'
      },
      {
        id: 'exp-11',
        topicId: 'exponential',
        prompt: 'Evaluate $f(3)$ for the exponential function $f(x) = 40(2)^{x}$.',
        choices: ['$120$', '$240$', '$320$', '$640$'],
        correctIndex: 2,
        hint: 'Evaluate the exponent $2^{3}$ BEFORE multiplying by $40$!',
        explanation: '$f(3) = 40(2)^{3} = 40(8) = 320$.'
      },
      {
        id: 'exp-12',
        topicId: 'exponential',
        prompt: 'A bacteria culture starts with $150$ cells and doubles every hour. How many cells are there after $4$ hours?',
        choices: ['$600$', '$1,200$', '$2,400$', '$4,800$'],
        correctIndex: 2,
        hint: 'Use $f(t) = 150(2)^{t}$ and substitute $t = 4$.',
        explanation: '$f(4) = 150(2)^{4} = 150(16) = 2,400$ cells.'
      },
      {
        id: 'exp-13',
        topicId: 'exponential',
        prompt: 'A $400$-gram sample of a material has a half-life of $1$ day, modeled by $M(t) = 400\\left(\\frac{1}{2}\\right)^{t}$. How many grams remain after $3$ days?',
        choices: ['$25$ grams', '$50$ grams', '$100$ grams', '$133$ grams'],
        correctIndex: 1,
        hint: 'Compute $\\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$, then multiply by $400$.',
        explanation: '$M(3) = 400 \\cdot \\frac{1}{8} = 50$ grams.'
      },
      {
        id: 'exp-14',
        topicId: 'exponential',
        prompt: 'Which situation describes a quantity that grows or decays exponentially?',
        choices: [
          'A phone plan costs $\\$35$ per month plus a $\\$20$ setup fee',
          'A tree grows $1.5$ feet taller every year',
          'The number of magazine subscribers each year is $15\\%$ greater than the previous year',
          'A savings jar receives $\\$25$ every Friday'
        ],
        correctIndex: 2,
        hint: 'Look for a constant percentage change each period rather than a fixed dollar or foot amount.',
        explanation: 'Being $15\\%$ greater than the previous year multiplies by $1.15$ annually, which is exponential growth.'
      },
      {
        id: 'exp-15',
        topicId: 'exponential',
        prompt: 'The table shows values of an exponential function $f(x) = a \\cdot b^{x}$. What is the growth factor $b$?',
        choices: ['$2$', '$3$', '$4$', '$6$'],
        correctIndex: 1,
        hint: 'Divide consecutive $y$-values: $\\frac{12}{4}$ or $\\frac{36}{12}$.',
        explanation: '$\\frac{12}{4} = 3$ and $\\frac{36}{12} = 3$, so the growth factor is $b = 3$.',
        visual: {
          type: 'table',
          title: 'Exponential Growth Table',
          headers: ['x', 'f(x)'],
          rows: [
            [0, 4],
            [1, 12],
            [2, 36],
            [3, 108]
          ]
        }
      },
      {
        id: 'exp-16',
        topicId: 'exponential',
        prompt: 'Using the same exponential table, what is $f(4)$?',
        choices: ['$180$', '$216$', '$324$', '$432$'],
        correctIndex: 2,
        hint: 'Since $f(x)$ multiplies by $3$ each time $x$ increases by $1$, multiply $108$ by $3$.',
        explanation: '$f(4) = 108 \\times 3 = 324$.',
        visual: {
          type: 'table',
          title: 'Exponential Growth Table',
          headers: ['x', 'f(x)'],
          rows: [
            [0, 4],
            [1, 12],
            [2, 36],
            [3, 108]
          ]
        }
      },
      {
        id: 'exp-17',
        topicId: 'exponential',
        prompt: 'A car bought for $\\$20,000$ loses $20\\%$ of its value each year. What is its value after $2$ years?',
        choices: ['$\\$12,000$', '$\\$12,800$', '$\\$16,000$', '$\\$8,000$'],
        correctIndex: 1,
        hint: 'The decay factor is $1 - 0.20 = 0.80$. Evaluate $20,000(0.80)^{2}$.',
        explanation: '$20,000(0.80)^{2} = 20,000(0.64) = \\$12,800$.'
      },
      {
        id: 'exp-18',
        topicId: 'exponential',
        prompt: 'Which exponential function represents exponential DECAY?',
        choices: [
          '$y = 12(1.08)^{x}$',
          '$y = 0.5(3)^{x}$',
          '$y = 250(0.85)^{x}$',
          '$y = 100(1.005)^{x}$'
        ],
        correctIndex: 2,
        hint: 'Exponential decay happens when the base $b$ inside the parentheses is between $0$ and $1$.',
        explanation: 'Only $y = 250(0.85)^{x}$ has a base $b = 0.85$ with $0 < b < 1$.'
      },
      {
        id: 'exp-19',
        topicId: 'exponential',
        prompt: 'A video receives $300$ views on day $0$, and total views triple each day: $V(d) = 300(3)^{d}$. After how many days $d$ will $V(d) = 8,100$?',
        choices: ['$2$ days', '$3$ days', '$4$ days', '$9$ days'],
        correctIndex: 1,
        hint: 'Divide $8,100$ by $300$ to get $27$, then find what power of $3$ equals $27$.',
        explanation: '$300(3)^{d} = 8,100 \\implies 3^{d} = 27 = 3^{3}$, so $d = 3$ days.'
      },
      {
        id: 'exp-20',
        topicId: 'exponential',
        prompt: 'A savings bond starts at $\\$500$ and grows by $10\\%$ per year: $B(t) = 500(1.1)^{t}$. What is its value after $2$ years?',
        choices: ['$\\$550$', '$\\$600$', '$\\$605$', '$\\$610$'],
        correctIndex: 2,
        hint: 'Calculate $(1.1)^{2} = 1.21$, then multiply by $500$.',
        explanation: '$B(2) = 500(1.1)^{2} = 500(1.21) = \\$605$.'
      },
      {
        id: 'exp-21',
        topicId: 'exponential',
        prompt: 'A population of $12,000$ fish declines at a rate of $4.5\\%$ per year. Which expression models the fish population after $t$ years?',
        choices: [
          '$12,000(0.955)^{t}$',
          '$12,000(0.045)^{t}$',
          '$12,000(1.045)^{t}$',
          '$12,000(0.55)^{t}$'
        ],
        correctIndex: 0,
        hint: 'Convert $4.5\\%$ to $0.045$ and subtract from $1$: $1 - 0.045$.',
        explanation: '$1 - 0.045 = 0.955$, giving $12,000(0.955)^{t}$.'
      },
      {
        id: 'exp-22',
        topicId: 'exponential',
        prompt: 'The table shows an exponential decay pattern. What is the missing value for $x = 3$?',
        choices: ['$25$', '$50$', '$100$', '$125$'],
        correctIndex: 1,
        hint: 'Each step divides by $2$ (or multiplies by $\\frac{1}{2}$). Apply that once more from $x = 2$.',
        explanation: '$400 \\to 200 \\to 100 \\to 50$, so at $x = 3$ the value is $50$.',
        visual: {
          type: 'table',
          title: 'Exponential Decay Table',
          headers: ['x', 'y'],
          rows: [
            [0, 400],
            [1, 200],
            [2, 100],
            [3, '?']
          ]
        }
      },
      {
        id: 'exp-23',
        topicId: 'exponential',
        prompt: 'Which equation models the exponential decay table above ($400, 200, 100, \\dots$)?',
        choices: [
          '$y = 400(2)^{x}$',
          '$y = 400\\left(\\frac{1}{2}\\right)^{x}$',
          '$y = 400 - 200x$',
          '$y = \\frac{1}{2}(400)^{x}$'
        ],
        correctIndex: 1,
        hint: 'Start at $a = 400$ when $x = 0$, and multiply by $b = \\frac{1}{2}$ each step.',
        explanation: 'Initial value $400$ and decay factor $\\frac{1}{2}$ give $y = 400\\left(\\frac{1}{2}\\right)^{x}$.'
      },
      {
        id: 'exp-24',
        topicId: 'exponential',
        prompt: 'For the function $f(x) = 32\\left(\\frac{3}{2}\\right)^{x}$, what is $f(2)$?',
        choices: ['$48$', '$72$', '$96$', '$144$'],
        correctIndex: 1,
        hint: 'Square the fraction first: $\\left(\\frac{3}{2}\\right)^{2} = \\frac{9}{4}$, then multiply by $32$.',
        explanation: '$f(2) = 32 \\cdot \\frac{9}{4} = 8 \\cdot 9 = 72$.'
      },
      {
        id: 'exp-25',
        topicId: 'exponential',
        prompt: 'A town’s population is modeled by $P(t) = 8,400(1.02)^{t}$. What does $1.02$ tell you about the town?',
        choices: [
          'The population increases by $102\\%$ per year',
          'The population increases by $2\\%$ per year',
          'The population decreases by $2\\%$ per year',
          'The population increases by $1.02$ people per year'
        ],
        correctIndex: 1,
        hint: 'Compare $1.02$ to $1 + r$: $1.02 = 1 + 0.02$.',
        explanation: 'Since $r = 0.02 = 2\\%$ and $1.02 > 1$, the population grows by $2\\%$ each year.'
      },
      {
        id: 'exp-26',
        topicId: 'exponential',
        prompt: 'What is the $y$-intercept of the exponential function $y = 18(0.75)^{x}$?',
        choices: ['$(0, 0.75)$', '$(0, 18)$', '$(0, 13.5)$', '$(18, 0)$'],
        correctIndex: 1,
        hint: 'Set $x = 0$ and remember that any nonzero number raised to the $0$ power is $1$.',
        explanation: '$y = 18(0.75)^{0} = 18(1) = 18$, so the $y$-intercept is $(0, 18)$.'
      },
      {
        id: 'exp-27',
        topicId: 'exponential',
        prompt: 'A club starts with $20$ members and grows by $50\\%$ each year. How many members will it have after $2$ years?',
        choices: ['$40$', '$45$', '$50$', '$60$'],
        correctIndex: 1,
        hint: 'Growth factor is $1 + 0.50 = 1.5$. Compute $20(1.5)^{2}$.',
        explanation: '$20(1.5)^{2} = 20(2.25) = 45$ members.'
      },
      {
        id: 'exp-28',
        topicId: 'exponential',
        prompt: 'In $f(x) = 9\\left(\\frac{2}{3}\\right)^{x}$, what is $f(2)$?',
        choices: ['$4$', '$6$', '$12$', '$\\frac{18}{3}$'],
        correctIndex: 0,
        hint: 'Square $\\frac{2}{3}$ to get $\\frac{4}{9}$, then multiply by $9$.',
        explanation: '$f(2) = 9 \\cdot \\left(\\frac{2}{3}\\right)^{2} = 9 \\cdot \\frac{4}{9} = 4$.'
      },
      {
        id: 'exp-29',
        topicId: 'exponential',
        prompt: 'A lab starts with $16$ grams of an isotope. Its mass is multiplied by $\\frac{1}{2}$ every $4$ hours, modeled by $M(t) = 16\\left(\\frac{1}{2}\\right)^{\\frac{t}{4}}$. How many grams remain after $12$ hours?',
        choices: ['$1$ gram', '$2$ grams', '$4$ grams', '$8$ grams'],
        correctIndex: 1,
        hint: 'First simplify the exponent $\\frac{t}{4} = \\frac{12}{4} = 3$.',
        explanation: '$M(12) = 16\\left(\\frac{1}{2}\\right)^{3} = 16 \\cdot \\frac{1}{8} = 2$ grams.'
      },
      {
        id: 'exp-30',
        topicId: 'exponential',
        prompt: 'A city has $50,000$ residents and shrinks by $0.5\\%$ each year. Which base $b$ belongs in $P(t) = 50,000(b)^{t}$?',
        choices: ['$0.5$', '$0.95$', '$0.995$', '$1.005$'],
        correctIndex: 2,
        hint: 'Convert $0.5\\%$ carefully: $0.5\\% = 0.005$. Subtract $0.005$ from $1$.',
        explanation: '$1 - 0.005 = 0.995$, so $b = 0.995$.'
      }
    ]
  },
  {
    id: 'linear_part1',
    number: 7,
    title: 'Linear Functions (Part 1)',
    shortTitle: 'Linear Pt. 1',
    subtitle: 'Slope, intercepts, tables & points on a line',
    enemyTheme: 'Frostbite Raiders',
    playbookStrategy: [
      'Slope $m = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$ (rise over run).',
      '$x$-intercept: set $y = 0$ and solve for $x$. $y$-intercept: set $x = 0$ and read $y$.',
      'To test if a point $(x, y)$ is on a line, plug $x$ into the equation and check if it equals $y$.'
    ],
    questions: [
      {
        id: 'lin1-1',
        topicId: 'linear_part1',
        prompt: 'An equation is given: $y = -\\frac{2}{3}x + 5$. Which ordered pair represents a point on the graph of this equation?',
        choices: ['$(3, 3)$', '$(3, 7)$', '$(6, -1)$', '$(0, -5)$'],
        correctIndex: 0,
        hint: 'Plug in each $x$-value into $-\\frac{2}{3}x + 5$ and see which produces the matching $y$-value.',
        explanation: 'For $x = 3$: $y = -\\frac{2}{3}(3) + 5 = -2 + 5 = 3$, so $(3, 3)$ lies on the line.'
      },
      {
        id: 'lin1-2',
        topicId: 'linear_part1',
        prompt: 'A table of values for a linear function is shown. What is the missing value in the table?',
        choices: ['$7$', '$8$', '$9$', '$11$'],
        correctIndex: 2,
        hint: 'Find how much $y$ increases each time $x$ increases by $2$: from $-3$ to $1$ is $+4$. Keep the pattern going!',
        explanation: 'Every $+2$ in $x$ adds $+4$ to $y$ (slope $= \\frac{4}{2} = 2$). At $x = 6$, $y = 5 + 4 = 9$.',
        visual: {
          type: 'table',
          title: 'Linear Function Table',
          headers: ['x', 'y'],
          rows: [
            [0, -3],
            [2, 1],
            [4, 5],
            [6, '?']
          ]
        }
      },
      {
        id: 'lin1-3',
        topicId: 'linear_part1',
        prompt: 'What is the $x$-intercept of the graph of $f(x) = \\frac{3}{4}x - 6$?',
        choices: ['$(0, -6)$', '$(6, 0)$', '$(8, 0)$', '$\\left(\\frac{9}{2}, 0\\right)$'],
        correctIndex: 2,
        hint: 'The $x$-intercept happens when $y = 0$. Set $\\frac{3}{4}x - 6 = 0$ and solve for $x$.',
        explanation: '$\\frac{3}{4}x = 6 \\implies x = 6 \\cdot \\frac{4}{3} = 8$, so the $x$-intercept is $(8, 0)$.'
      },
      {
        id: 'lin1-4',
        topicId: 'linear_part1',
        prompt: 'Look at the linear graph shown. What is the equation of this line?',
        choices: [
          '$y = -3x + 4$',
          '$y = 3x + 4$',
          '$y = -\\frac{1}{3}x + 4$',
          '$y = -3x - 4$'
        ],
        correctIndex: 0,
        hint: 'Find the $y$-intercept $(0, 4)$ and count rise/run to $(2, -2)$: $\\frac{-2 - 4}{2 - 0}$.',
        explanation: 'The line crosses the $y$-axis at $4$ and drops $6$ units over $2$ units right ($m = \\frac{-6}{2} = -3$), giving $y = -3x + 4$.',
        visual: {
          type: 'coord_graph',
          title: 'Linear Function Graph',
          xMin: -2,
          xMax: 4,
          yMin: -4,
          yMax: 8,
          lines: [{ m: -3, b: 4 }],
          points: [
            { x: 0, y: 4, label: '(0,4)' },
            { x: 2, y: -2, label: '(2,-2)' }
          ]
        }
      },
      {
        id: 'lin1-5',
        topicId: 'linear_part1',
        prompt: 'A line passes through $(-4, 5)$ and $(2, 2)$. What is the slope of the line?',
        choices: ['$-2$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$\\frac{7}{6}$'],
        correctIndex: 1,
        hint: 'Use $m = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}} = \\frac{2 - 5}{2 - (-4)}$.',
        explanation: '$m = \\frac{2 - 5}{2 + 4} = \\frac{-3}{6} = -\\frac{1}{2}$.'
      },
      {
        id: 'lin1-6',
        topicId: 'linear_part1',
        prompt: 'Which equation represents a line with slope $\\frac{2}{5}$ and $y$-intercept $(0, -3)$?',
        choices: [
          '$y = -3x + \\frac{2}{5}$',
          '$y = \\frac{2}{5}x - 3$',
          '$y = \\frac{5}{2}x - 3$',
          '$2x + 5y = -3$'
        ],
        correctIndex: 1,
        hint: 'Put $m = \\frac{2}{5}$ and $b = -3$ into $y = mx + b$.',
        explanation: 'Substituting $m = \\frac{2}{5}$ and $b = -3$ directly gives $y = \\frac{2}{5}x - 3$.'
      },
      {
        id: 'lin1-7',
        topicId: 'linear_part1',
        prompt: 'What is the $y$-intercept of the line $3x - 2y = 12$?',
        choices: ['$(0, 4)$', '$(0, -6)$', '$(4, 0)$', '$(0, 6)$'],
        correctIndex: 1,
        hint: 'At the $y$-intercept, $x = 0$. Plug in $x = 0$ and solve $-2y = 12$.',
        explanation: '$3(0) - 2y = 12 \\implies y = -6$, so the $y$-intercept is $(0, -6)$.'
      },
      {
        id: 'lin1-8',
        topicId: 'linear_part1',
        prompt: 'What is the $x$-intercept of the line $4x + 5y = 20$?',
        choices: ['$(0, 4)$', '$(4, 0)$', '$(5, 0)$', '$(0, 5)$'],
        correctIndex: 2,
        hint: 'At the $x$-intercept, $y = 0$. Plug in $y = 0$ and solve $4x = 20$.',
        explanation: '$4x + 5(0) = 20 \\implies x = 5$, so the $x$-intercept is $(5, 0)$.'
      },
      {
        id: 'lin1-9',
        topicId: 'linear_part1',
        prompt: 'What is the slope of the line passing through $(1, -3)$ and $(5, 9)$?',
        choices: ['$\\frac{1}{3}$', '$3$', '$-3$', '$\\frac{3}{2}$'],
        correctIndex: 1,
        hint: 'Compute $m = \\frac{9 - (-3)}{5 - 1}$.',
        explanation: '$m = \\frac{9 + 3}{5 - 1} = \\frac{12}{4} = 3$.'
      },
      {
        id: 'lin1-10',
        topicId: 'linear_part1',
        prompt: 'Look at the table of values. Which equation represents this linear function?',
        choices: [
          '$y = 2x + 1$',
          '$y = 3x + 1$',
          '$y = 3x - 1$',
          '$y = \\frac{1}{3}x + 1$'
        ],
        correctIndex: 1,
        hint: 'Read $b$ at $x = 0$, and find $m = \\frac{4 - 1}{1 - 0}$.',
        explanation: 'The $y$-intercept is $1$ and $y$ rises by $3$ for each $+1$ in $x$, giving $y = 3x + 1$.',
        visual: {
          type: 'table',
          title: 'Linear Function Table',
          headers: ['x', 'y'],
          rows: [
            [0, 1],
            [1, 4],
            [2, 7],
            [3, 10]
          ]
        }
      },
      {
        id: 'lin1-11',
        topicId: 'linear_part1',
        prompt: 'Which table represents a LINEAR function?',
        choices: [
          '$(0, 1), (1, 2), (2, 4), (3, 8)$',
          '$(0, 5), (1, 3), (2, 1), (3, -1)$',
          '$(0, 0), (1, 1), (2, 4), (3, 9)$',
          '$(0, 2), (1, 5), (2, 10), (3, 17)$'
        ],
        correctIndex: 1,
        hint: 'A linear function has a constant rate of change (adds or subtracts the same amount for equal steps in $x$).',
        explanation: 'In $(0, 5), (1, 3), (2, 1), (3, -1)$, $y$ decreases by a constant $2$ for every $+1$ in $x$.'
      },
      {
        id: 'lin1-12',
        topicId: 'linear_part1',
        prompt: 'What is the equation of the line shown in the graph?',
        choices: [
          '$y = \\frac{1}{2}x - 2$',
          '$y = 2x - 2$',
          '$y = -\\frac{1}{2}x - 2$',
          '$y = \\frac{1}{2}x + 4$'
        ],
        correctIndex: 0,
        hint: 'Find the $y$-intercept $(0, -2)$ and compute rise over run to $(4, 0)$.',
        explanation: 'From $(0, -2)$ to $(4, 0)$, the rise is $2$ and the run is $4$, so $m = \\frac{2}{4} = \\frac{1}{2}$ and $y = \\frac{1}{2}x - 2$.',
        visual: {
          type: 'coord_graph',
          title: 'Line Through (0,-2) and (4,0)',
          xMin: -2,
          xMax: 6,
          yMin: -4,
          yMax: 4,
          lines: [{ m: 0.5, b: -2 }],
          points: [
            { x: 0, y: -2, label: '(0,-2)' },
            { x: 4, y: 0, label: '(4,0)' }
          ]
        }
      },
      {
        id: 'lin1-13',
        topicId: 'linear_part1',
        prompt: 'Which point lies on the line $2x + 3y = 12$?',
        choices: ['$(3, 2)$', '$(2, 3)$', '$(6, 2)$', '$(0, 6)$'],
        correctIndex: 0,
        hint: 'Plug $(x, y)$ from each option into $2x + 3y$ and see which equals $12$.',
        explanation: 'For $(3, 2)$: $2(3) + 3(2) = 6 + 6 = 12$.'
      },
      {
        id: 'lin1-14',
        topicId: 'linear_part1',
        prompt: 'What is the slope of the line $6x + 3y = 15$?',
        choices: ['$6$', '$2$', '$-2$', '$-\\frac{1}{2}$'],
        correctIndex: 2,
        hint: 'Rewrite in slope-intercept form $y = mx + b$ by subtracting $6x$ and dividing by $3$.',
        explanation: '$3y = -6x + 15 \\implies y = -2x + 5$, so the slope is $m = -2$.'
      },
      {
        id: 'lin1-15',
        topicId: 'linear_part1',
        prompt: 'A line passes through $(2, 7)$ and $(4, 13)$. What is its $y$-intercept?',
        choices: ['$(0, 1)$', '$(0, 3)$', '$(0, 5)$', '$(0, -1)$'],
        correctIndex: 0,
        hint: 'First find slope $m = \\frac{13 - 7}{4 - 2} = 3$. Then plug $(2, 7)$ into $y = 3x + b$ to find $b$.',
        explanation: '$7 = 3(2) + b \\implies b = 1$, so the $y$-intercept is $(0, 1)$.'
      },
      {
        id: 'lin1-16',
        topicId: 'linear_part1',
        prompt: 'What is the slope of the horizontal line $y = -4$?',
        choices: ['$-4$', '$0$', '$1$', 'Undefined'],
        correctIndex: 1,
        hint: 'Horizontal lines have zero vertical rise for any horizontal run.',
        explanation: 'Every point on $y = -4$ has the same $y$-value, so rise $= 0$ and slope $m = 0$.'
      },
      {
        id: 'lin1-17',
        topicId: 'linear_part1',
        prompt: 'A linear table has points $(-2, 11)$, $(0, 7)$, $(3, 1)$, and $(5, ?)$. What is the missing value?',
        choices: ['$-1$', '$-3$', '$-5$', '$3$'],
        correctIndex: 1,
        hint: 'Find the slope from $(0, 7)$ to $(3, 1)$: $m = \\frac{1 - 7}{3 - 0} = -2$. Use $y = -2x + 7$.',
        explanation: 'At $x = 5$, $y = -2(5) + 7 = -10 + 7 = -3$.',
        visual: {
          type: 'table',
          title: 'Complete the Linear Table',
          headers: ['x', 'y'],
          rows: [
            [-2, 11],
            [0, 7],
            [3, 1],
            [5, '?']
          ]
        }
      },
      {
        id: 'lin1-18',
        topicId: 'linear_part1',
        prompt: 'Which equation represents a line parallel to $y = \\frac{3}{4}x - 2$?',
        choices: [
          '$y = -\\frac{4}{3}x + 5$',
          '$y = \\frac{3}{4}x + 7$',
          '$y = -\\frac{3}{4}x - 2$',
          '$y = \\frac{4}{3}x - 2$'
        ],
        correctIndex: 1,
        hint: 'Parallel lines have the exact same slope $m$.',
        explanation: 'The slope of $y = \\frac{3}{4}x - 2$ is $\\frac{3}{4}$, and $y = \\frac{3}{4}x + 7$ has the same slope.'
      },
      {
        id: 'lin1-19',
        topicId: 'linear_part1',
        prompt: 'Which equation represents a line with slope $-\\frac{5}{2}$ passing through $(0, 4)$?',
        choices: [
          '$y = 4x - \\frac{5}{2}$',
          '$y = -\\frac{5}{2}x + 4$',
          '$y = \\frac{2}{5}x + 4$',
          '$y = -\\frac{5}{2}x - 4$'
        ],
        correctIndex: 1,
        hint: '$(0, 4)$ is the $y$-intercept, so $b = 4$ and $m = -\\frac{5}{2}$.',
        explanation: 'Substituting $m = -\\frac{5}{2}$ and $b = 4$ into $y = mx + b$ gives $y = -\\frac{5}{2}x + 4$.'
      },
      {
        id: 'lin1-20',
        topicId: 'linear_part1',
        prompt: 'If $(k, 11)$ is a point on the line $y = 4x - 5$, what is the value of $k$?',
        choices: ['$2$', '$3$', '$4$', '$39$'],
        correctIndex: 2,
        hint: 'Substitute $x = k$ and $y = 11$ into $y = 4x - 5$ and solve for $k$.',
        explanation: '$11 = 4k - 5 \\implies 16 = 4k \\implies k = 4$.'
      },
      {
        id: 'lin1-21',
        topicId: 'linear_part1',
        prompt: 'What is the $x$-intercept of $y = -2x + 9$?',
        choices: [
          '$(0, 9)$',
          '$\\left(\\frac{9}{2}, 0\\right)$',
          '$\\left(-\\frac{9}{2}, 0\\right)$',
          '$(9, 0)$'
        ],
        correctIndex: 1,
        hint: 'Set $y = 0$: $0 = -2x + 9$ and solve for $x$.',
        explanation: '$2x = 9 \\implies x = \\frac{9}{2}$, so the $x$-intercept is $\\left(\\frac{9}{2}, 0\\right)$.'
      },
      {
        id: 'lin1-22',
        topicId: 'linear_part1',
        prompt: 'A line passes through $(-3, -2)$ and $(3, 6)$. What is the slope of this line?',
        choices: ['$\\frac{4}{3}$', '$\\frac{3}{4}$', '$\\frac{2}{3}$', '$2$'],
        correctIndex: 0,
        hint: 'Use $m = \\frac{6 - (-2)}{3 - (-3)}$.',
        explanation: '$m = \\frac{6 + 2}{3 + 3} = \\frac{8}{6} = \\frac{4}{3}$.'
      },
      {
        id: 'lin1-23',
        topicId: 'linear_part1',
        prompt: 'Look at the graph shown. Which equation matches this line?',
        choices: [
          '$y = 2x + 1$',
          '$y = \\frac{1}{2}x + 1$',
          '$y = 2x - 1$',
          '$y = -2x + 1$'
        ],
        correctIndex: 0,
        hint: 'Read the $y$-intercept $(0, 1)$ and find the slope between $(0, 1)$ and $(2, 5)$.',
        explanation: 'Slope is $\\frac{5 - 1}{2 - 0} = 2$ and $y$-intercept is $1$, so $y = 2x + 1$.',
        visual: {
          type: 'coord_graph',
          title: 'Line Through (0,1) and (2,5)',
          xMin: -2,
          xMax: 4,
          yMin: -2,
          yMax: 7,
          lines: [{ m: 2, b: 1 }],
          points: [
            { x: 0, y: 1, label: '(0,1)' },
            { x: 2, y: 5, label: '(2,5)' }
          ]
        }
      },
      {
        id: 'lin1-24',
        topicId: 'linear_part1',
        prompt: 'What is the missing $y$-value in the linear table below?',
        choices: ['$5$', '$6$', '$7$', '$8$'],
        correctIndex: 2,
        hint: 'Notice $x$ goes from $2$ to $5$ ($+3$) while $y$ goes from $1$ to $3$ ($+2$). Repeat $+3$ in $x$, $+2$ in $y$!',
        explanation: 'Every $+3$ in $x$ adds $+2$ to $y$: at $x = 11$, $y = 5 + 2 = 7$.',
        visual: {
          type: 'table',
          title: 'Linear Pattern Table',
          headers: ['x', 'y'],
          rows: [
            [2, 1],
            [5, 3],
            [8, 5],
            [11, '?']
          ]
        }
      },
      {
        id: 'lin1-25',
        topicId: 'linear_part1',
        prompt: 'Which point does NOT lie on the line $y = 3x - 4$?',
        choices: ['$(0, -4)$', '$(2, 2)$', '$(3, 5)$', '$(4, 10)$'],
        correctIndex: 3,
        hint: 'Plug each $x$-value into $3x - 4$ and find the one whose $y$-value does not match.',
        explanation: 'At $x = 4$, $y = 3(4) - 4 = 8$, not $10$, so $(4, 10)$ is not on the line.'
      },
      {
        id: 'lin1-26',
        topicId: 'linear_part1',
        prompt: 'What is the equation of a line with slope $4$ that passes through $(2, 5)$?',
        choices: [
          '$y = 4x + 5$',
          '$y = 4x - 3$',
          '$y = 4x + 3$',
          '$y = 4x - 18$'
        ],
        correctIndex: 1,
        hint: 'Plug $m = 4$ and $(x, y) = (2, 5)$ into $y = mx + b$ to solve for $b$.',
        explanation: '$5 = 4(2) + b \\implies 5 = 8 + b \\implies b = -3$, giving $y = 4x - 3$.'
      },
      {
        id: 'lin1-27',
        topicId: 'linear_part1',
        prompt: 'A line crosses the $x$-axis at $(6, 0)$ and the $y$-axis at $(0, 3)$. What is its slope?',
        choices: ['$-2$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$2$'],
        correctIndex: 1,
        hint: 'Compute $m = \\frac{0 - 3}{6 - 0}$.',
        explanation: '$m = \\frac{-3}{6} = -\\frac{1}{2}$.'
      },
      {
        id: 'lin1-28',
        topicId: 'linear_part1',
        prompt: 'Rewrite $5x - 2y = 10$ in slope-intercept form ($y = mx + b$).',
        choices: [
          '$y = \\frac{5}{2}x - 5$',
          '$y = -\\frac{5}{2}x + 5$',
          '$y = \\frac{5}{2}x + 10$',
          '$y = \\frac{2}{5}x - 5$'
        ],
        correctIndex: 0,
        hint: 'Subtract $5x$ to get $-2y = -5x + 10$, then divide every term by $-2$.',
        explanation: 'Dividing by $-2$ gives $y = \\frac{-5}{-2}x + \\frac{10}{-2} = \\frac{5}{2}x - 5$.'
      },
      {
        id: 'lin1-29',
        topicId: 'linear_part1',
        prompt: 'Which equation represents a line perpendicular to $y = 2x + 3$?',
        choices: [
          '$y = 2x - 5$',
          '$y = -2x + 3$',
          '$y = -\\frac{1}{2}x + 4$',
          '$y = \\frac{1}{2}x - 1$'
        ],
        correctIndex: 2,
        hint: 'Perpendicular slopes are opposite reciprocals: flip $\\frac{2}{1}$ and change the sign.',
        explanation: 'The opposite reciprocal of $2$ is $-\\frac{1}{2}$, so $y = -\\frac{1}{2}x + 4$ is perpendicular.'
      },
      {
        id: 'lin1-30',
        topicId: 'linear_part1',
        prompt: 'If $f(x) = -\\frac{3}{5}x + 7$, what is $f(10)$?',
        choices: ['$-6$', '$1$', '$13$', '$17$'],
        correctIndex: 1,
        hint: 'Substitute $x = 10$: $-\\frac{3}{5}(10) = -6$, then add $7$.',
        explanation: '$f(10) = -\\frac{3}{5}(10) + 7 = -6 + 7 = 1$.'
      }
    ]
  },
  {
    id: 'linear_part2',
    number: 8,
    title: 'Linear Functions (Part 2)',
    shortTitle: 'Linear Pt. 2',
    subtitle: 'Slope-intercept & standard form word problems',
    enemyTheme: 'Icehorn Kodiaks',
    playbookStrategy: [
      'Slope-Intercept $y = mx + b$: $m$ = rate of change (per, each, every); $b$ = starting value / fixed fee.',
      'Standard Form $Ax + By = C$: $A, B$ = prices/rates of two items $x, y$; $C$ = total amount.'
    ],
    questions: [
      {
        id: 'lin2-1',
        topicId: 'linear_part2',
        prompt: 'Jamal distributes items for a charity. The expression $800 - 60w$ models the items remaining after $w$ weeks. What does the $-60$ represent?',
        choices: [
          'The number of weeks it takes to distribute $800$ items',
          'The number of weeks it takes to distribute $60$ items',
          'The change in items per week (he distributes $60$ items each week)',
          'The total number of items Jamal started with'
        ],
        correctIndex: 2,
        hint: 'In $b + mw$, the coefficient of $w$ is the rate per week.',
        explanation: 'Each week ($w$), $60$ items are subtracted from the starting $800$, so $60$ items are distributed every week.'
      },
      {
        id: 'lin2-2',
        topicId: 'linear_part2',
        prompt: 'Samantha sells rope and beaded wristbands, charging MORE for beaded than rope. Total sales in dollars are modeled by $5x + 8y$. What does $y$ represent?',
        choices: [
          'The number of rope wristbands sold',
          'The number of beaded wristbands sold',
          'The selling price of one rope wristband',
          'The selling price of one beaded wristband'
        ],
        correctIndex: 1,
        hint: 'Notice $8 > 5$, so $\\$8$ is the price of the more expensive beaded wristband!',
        explanation: 'Since $8$ is the higher price (beaded wristband price), $y$ multiplied by $8$ is the number of beaded wristbands sold.'
      },
      {
        id: 'lin2-3',
        topicId: 'linear_part2',
        prompt: 'A hot air balloon descends steadily. Its altitude in feet $x$ minutes after starting descent is modeled by $1,500 - 375x$. What does $-375$ represent?',
        choices: [
          'The rate of descent of the balloon in feet per minute',
          'The altitude of the balloon after $x$ minutes',
          'The starting altitude before descending',
          'The number of minutes to reach the ground'
        ],
        correctIndex: 0,
        hint: 'The coefficient of $x$ (time in minutes) is the rate of change.',
        explanation: '$-375$ means the balloon descends at $375$ feet per minute.'
      },
      {
        id: 'lin2-4',
        topicId: 'linear_part2',
        prompt: 'A shipping company charges a cost per pound plus a fixed fee. Total cost is $f(x) = 4.99x + 5.75$ for $x$ pounds. Which part represents the fixed fee?',
        choices: ['$x$', '$4.99$', '$5.75$', '$4.99x$'],
        correctIndex: 2,
        hint: 'The fixed fee is the constant value $b$ that does not multiply by $x$.',
        explanation: 'At $x = 0$ pounds, $f(0) = 5.75$, so $\\$5.75$ is the fixed fee.'
      },
      {
        id: 'lin2-5',
        topicId: 'linear_part2',
        prompt: 'Trent plants a sunflower that is $6$ inches tall. It grows $1.5$ inches per day. How many days $x$ will it take to reach $45$ inches tall?',
        choices: ['$24$ days', '$26$ days', '$30$ days', '$34$ days'],
        correctIndex: 1,
        hint: 'Write the equation $1.5x + 6 = 45$ and solve for $x$.',
        explanation: '$1.5x + 6 = 45 \\implies 1.5x = 39 \\implies x = \\frac{39}{1.5} = 26$ days.'
      },
      {
        id: 'lin2-6',
        topicId: 'linear_part2',
        prompt: 'Madison bought $b$ pounds of bananas at $\\$0.60$/lb and $p$ pounds of pears at $\\$1.74$/lb, spending $\\$10.38$ total. Which equation models her purchase?',
        choices: [
          '$0.60b + 1.74p = 10.38$',
          '$1.74b + 0.60p = 10.38$',
          '$10.38b + 0.60p = 1.74$',
          '$b + p = 10.38$'
        ],
        correctIndex: 0,
        hint: 'Use Standard Form $Ax + By = C$: match each fruit’s price per pound with its variable.',
        explanation: 'Bananas cost $0.60b$ and pears cost $1.74p$, summing to total spending $10.38$.'
      },
      {
        id: 'lin2-7',
        topicId: 'linear_part2',
        prompt: 'A landscape company charges a $\\$45$ consultation fee plus $\\$30$ per hour for $t$ hours of labor. Which expression models the total charge in dollars?',
        choices: ['$45t + 30$', '$30t + 45$', '$75t$', '$30t - 45$'],
        correctIndex: 1,
        hint: 'The hourly rate ($30$) multiplies by $t$ hours, and the one-time consultation fee ($45$) is added.',
        explanation: 'Slope $m = 30$ and fixed fee $b = 45$ give $30t + 45$.'
      },
      {
        id: 'lin2-8',
        topicId: 'linear_part2',
        prompt: 'A streaming plan costs $\\$12$ per month plus a one-time $\\$25$ activation fee. Which equation models total cost $y$ after $x$ months?',
        choices: [
          '$y = 25x + 12$',
          '$y = 12x + 25$',
          '$y = 37x$',
          '$12x + 25y = 1$'
        ],
        correctIndex: 1,
        hint: 'Look for the "per month" rate ($m$) and the "one-time" starting fee ($b$).',
        explanation: '$\\$12$ per month is the slope $12$, and $\\$25$ activation is the $y$-intercept, giving $y = 12x + 25$.'
      },
      {
        id: 'lin2-9',
        topicId: 'linear_part2',
        prompt: 'Using $1,500 - 375x$ for the altitude of the descending hot air balloon after $x$ minutes, after how many minutes does it reach the ground?',
        choices: ['$3$ minutes', '$4$ minutes', '$5$ minutes', '$6$ minutes'],
        correctIndex: 1,
        hint: 'At the ground, altitude equals $0$: solve $1,500 - 375x = 0$.',
        explanation: '$375x = 1,500 \\implies x = \\frac{1,500}{375} = 4$ minutes.'
      },
      {
        id: 'lin2-10',
        topicId: 'linear_part2',
        prompt: 'A café sells coffees ($x$) for $\\$3$ each and muffins ($y$) for $\\$2$ each. Total sales were $\\$60$. Which equation models this situation?',
        choices: [
          '$2x + 3y = 60$',
          '$3x + 2y = 60$',
          '$x + y = 60$',
          '$y = 3x + 2$'
        ],
        correctIndex: 1,
        hint: 'Match coffee ($x$) with its $\\$3$ price and muffin ($y$) with its $\\$2$ price in Standard Form $Ax + By = C$.',
        explanation: 'Coffee revenue is $3x$ and muffin revenue is $2y$, so $3x + 2y = 60$.'
      },
      {
        id: 'lin2-11',
        topicId: 'linear_part2',
        prompt: 'In $2x + 3y = 50$, a store sells $x$ pencils and $y$ notebooks for $\\$50$ total. What does $3$ represent?',
        choices: [
          'The number of notebooks sold',
          'The price of one pencil in dollars',
          'The price of one notebook in dollars',
          'The total number of items sold'
        ],
        correctIndex: 2,
        hint: 'In $Ax + By = C$, $B$ is the unit price of item $y$.',
        explanation: 'Because $y$ is the number of notebooks, its coefficient $3$ is the price of one notebook ($\\$3$).'
      },
      {
        id: 'lin2-12',
        topicId: 'linear_part2',
        prompt: 'A water tank holds $240$ gallons and drains at $15$ gallons per minute. Which equation gives the gallons $g$ left after $m$ minutes?',
        choices: [
          '$g = 240 + 15m$',
          '$g = 240 - 15m$',
          '$g = 15m - 240$',
          '$15g + 240m = 1$'
        ],
        correctIndex: 1,
        hint: 'Start at $240$ gallons and subtract $15$ each minute because the tank is draining.',
        explanation: 'Starting amount $240$ minus rate $15m$ gives $g = 240 - 15m$.'
      },
      {
        id: 'lin2-13',
        topicId: 'linear_part2',
        prompt: 'A fitness club charges a $\\$50$ sign-up fee and $\\$35$ per month. If Maya has spent $\\$330$ so far, how many months has she been a member?',
        choices: ['$6$ months', '$7$ months', '$8$ months', '$9$ months'],
        correctIndex: 2,
        hint: 'Solve $35m + 50 = 330$ for $m$.',
        explanation: '$35m = 280 \\implies m = \\frac{280}{35} = 8$ months.'
      },
      {
        id: 'lin2-14',
        topicId: 'linear_part2',
        prompt: 'A bakery sells $c$ cupcakes at $\\$2.50$ each and $b$ brownies at $\\$1.50$ each for a total of $\\$45$. If $12$ cupcakes were sold, how many brownies were sold?',
        choices: ['$8$', '$10$', '$12$', '$15$'],
        correctIndex: 1,
        hint: 'Plug $c = 12$ into $2.50c + 1.50b = 45$ and solve for $b$.',
        explanation: '$2.50(12) + 1.50b = 45 \\implies 30 + 1.50b = 45 \\implies 1.50b = 15 \\implies b = 10$ brownies.'
      },
      {
        id: 'lin2-15',
        topicId: 'linear_part2',
        prompt: 'A plumber’s bill is modeled by $C(h) = 75 + 65h$, where $h$ is hours worked. What does $75$ represent?',
        choices: [
          'The hourly labor rate',
          'The fixed service call fee before any hours are worked',
          'The cost for $75$ hours of work',
          'The total bill after $1$ hour'
        ],
        correctIndex: 1,
        hint: 'Evaluate $C(0)$: the constant term without $h$ is the starting fee.',
        explanation: 'At $h = 0$ hours, $C(0) = 75$, which is the fixed service call fee.'
      },
      {
        id: 'lin2-16',
        topicId: 'linear_part2',
        prompt: 'A candle is $12$ inches tall when lit and burns down $0.75$ inches per hour. After how many hours will the candle be $6$ inches tall?',
        choices: ['$4$ hours', '$6$ hours', '$8$ hours', '$16$ hours'],
        correctIndex: 2,
        hint: 'Set $12 - 0.75h = 6$ and solve for $h$.',
        explanation: '$-0.75h = -6 \\implies h = \\frac{6}{0.75} = 8$ hours.'
      },
      {
        id: 'lin2-17',
        topicId: 'linear_part2',
        prompt: 'Tickets to a school play cost $\\$6$ for students ($s$) and $\\$10$ for adults ($a$). Total ticket sales were $\\$420$. If $25$ student tickets were sold, how many adult tickets were sold?',
        choices: ['$15$', '$24$', '$27$', '$30$'],
        correctIndex: 2,
        hint: 'Substitute $s = 25$ into $6s + 10a = 420$.',
        explanation: '$6(25) + 10a = 420 \\implies 150 + 10a = 420 \\implies 10a = 270 \\implies a = 27$.'
      },
      {
        id: 'lin2-18',
        topicId: 'linear_part2',
        prompt: 'A car rental costs $\\$40$ per day plus $\\$0.25$ per mile. If Nora rents a car for $1$ day and drives $120$ miles, what is her total cost?',
        choices: ['$\\$60$', '$\\$70$', '$\\$80$', '$\\$160$'],
        correctIndex: 1,
        hint: 'Use $C = 40 + 0.25m$ with $m = 120$.',
        explanation: '$40 + 0.25(120) = 40 + 30 = \\$70$.'
      },
      {
        id: 'lin2-19',
        topicId: 'linear_part2',
        prompt: 'An elevator starts at floor $20$ (height $240$ feet) and descends at $12$ feet per second. Which function gives its height $h(t)$ after $t$ seconds?',
        choices: [
          '$h(t) = 20 - 12t$',
          '$h(t) = 240 - 12t$',
          '$h(t) = 240 + 12t$',
          '$h(t) = 12t - 240$'
        ],
        correctIndex: 1,
        hint: 'Match units in feet: starting height is $240$ feet and descending subtracts $12$ feet per second.',
        explanation: '$h(t) = 240 - 12t$ models starting at $240$ ft and descending $12$ ft/sec.'
      },
      {
        id: 'lin2-20',
        topicId: 'linear_part2',
        prompt: 'Marcus has $\\$180$ on a gift card and spends $\\$15$ each week on lunch. After $7$ weeks, how much money remains on the card?',
        choices: ['$\\$65$', '$\\$75$', '$\\$90$', '$\\$105$'],
        correctIndex: 1,
        hint: 'Use $B(w) = 180 - 15w$ and plug in $w = 7$.',
        explanation: '$B(7) = 180 - 15(7) = 180 - 105 = \\$75$.'
      },
      {
        id: 'lin2-21',
        topicId: 'linear_part2',
        prompt: 'A school buys $p$ packs of pens at $\\$4$ per pack and $n$ packs of notebooks at $\\$7$ per pack, spending $\\$140$ total. What does the $x$-intercept $(35, 0)$ of $4p + 7n = 140$ mean?',
        choices: [
          'If they buy $0$ packs of notebooks, they can buy $35$ packs of pens',
          'If they buy $0$ packs of pens, they can buy $35$ packs of notebooks',
          'Each pack of pens costs $\\$35$',
          'They bought $35$ total packs of supplies'
        ],
        correctIndex: 0,
        hint: 'At $(p, n) = (35, 0)$, the value of $n$ (notebooks) is $0$ and $p$ (pens) is $35$.',
        explanation: 'Setting $n = 0$ gives $4p = 140 \\implies p = 35$, meaning $35$ packs of pens and $0$ packs of notebooks.'
      },
      {
        id: 'lin2-22',
        topicId: 'linear_part2',
        prompt: 'A hiker climbs at $400$ vertical feet per hour, starting from an elevation of $1,200$ feet. How many hours will it take to reach $3,400$ feet?',
        choices: ['$4.5$ hours', '$5$ hours', '$5.5$ hours', '$6$ hours'],
        correctIndex: 2,
        hint: 'Solve $1,200 + 400h = 3,400$.',
        explanation: '$400h = 2,200 \\implies h = \\frac{2,200}{400} = 5.5$ hours.'
      },
      {
        id: 'lin2-23',
        topicId: 'linear_part2',
        prompt: 'A catering company charges $P(n) = 18n + 150$ in dollars for $n$ guests. What does the $18$ represent?',
        choices: [
          'The fixed room rental fee',
          'The cost per guest in dollars',
          'The minimum number of guests',
          'The total cost for $18$ guests'
        ],
        correctIndex: 1,
        hint: '$18$ is the slope multiplying $n$ (number of guests).',
        explanation: 'Each additional guest increases the bill by $\\$18$, so $18$ is the cost per guest.'
      },
      {
        id: 'lin2-24',
        topicId: 'linear_part2',
        prompt: 'A gardener fills a $30$-gallon rain barrel that already has $6$ gallons in it, at a rate of $3$ gallons per minute. Which equation models the water $W$ after $t$ minutes?',
        choices: [
          '$W = 30 - 3t$',
          '$W = 6 + 3t$',
          '$W = 3 + 6t$',
          '$W = 36 - 3t$'
        ],
        correctIndex: 1,
        hint: 'The starting amount is $6$ gallons, and adding $3$ gallons per minute means $+3t$.',
        explanation: 'Initial amount $b = 6$ and rate $m = 3$ give $W = 6 + 3t$.'
      },
      {
        id: 'lin2-25',
        topicId: 'linear_part2',
        prompt: 'In $W = 6 + 3t$ for the $30$-gallon rain barrel, how many minutes does it take for the barrel to become completely full ($30$ gallons)?',
        choices: ['$6$ minutes', '$8$ minutes', '$10$ minutes', '$12$ minutes'],
        correctIndex: 1,
        hint: 'Set $6 + 3t = 30$ and solve for $t$.',
        explanation: '$3t = 24 \\implies t = 8$ minutes.'
      },
      {
        id: 'lin2-26',
        topicId: 'linear_part2',
        prompt: 'A farmer sells $a$ pounds of apples at $\\$1.25$/lb and $g$ pounds of grapes at $\\$2.50$/lb for $\\$25$ total. Which equation models this?',
        choices: [
          '$1.25a + 2.50g = 25$',
          '$2.50a + 1.25g = 25$',
          '$3.75(a + g) = 25$',
          '$a = 2.50g + 25$'
        ],
        correctIndex: 0,
        hint: 'Multiply each fruit’s price per pound by its weight variable and set equal to $\\$25$.',
        explanation: '$1.25a + 2.50g = 25$ matches apples at $\\$1.25$/lb and grapes at $\\$2.50$/lb.'
      },
      {
        id: 'lin2-27',
        topicId: 'linear_part2',
        prompt: 'A snowplow clears $4$ miles of road per hour. It already cleared $7$ miles earlier today. Which function gives total miles $M(h)$ after $h$ more hours?',
        choices: [
          '$M(h) = 7h + 4$',
          '$M(h) = 4h + 7$',
          '$M(h) = 11h$',
          '$M(h) = 4h - 7$'
        ],
        correctIndex: 1,
        hint: 'Rate is $4$ miles per hour ($m = 4$), and starting distance is $7$ miles ($b = 7$).',
        explanation: '$M(h) = 4h + 7$.'
      },
      {
        id: 'lin2-28',
        topicId: 'linear_part2',
        prompt: 'A bank account balance is $B(m) = 450 - 25m$ after $m$ months. Which statement is true?',
        choices: [
          'The account starts with $\\$25$ and adds $\\$450$ per month',
          'The account starts with $\\$450$ and loses $\\$25$ per month',
          'The account starts with $\\$450$ and gains $\\$25$ per month',
          'The account reaches $\\$0$ after $25$ months'
        ],
        correctIndex: 1,
        hint: 'The constant $450$ is the starting balance at $m = 0$, and $-25$ is the monthly change.',
        explanation: 'Starting at $\\$450$ and subtracting $25m$ means losing $\\$25$ each month.'
      },
      {
        id: 'lin2-29',
        topicId: 'linear_part2',
        prompt: 'Using $B(m) = 450 - 25m$, after how many months will the balance be $\\$175$?',
        choices: ['$9$ months', '$10$ months', '$11$ months', '$12$ months'],
        correctIndex: 2,
        hint: 'Solve $450 - 25m = 175$.',
        explanation: '$450 - 175 = 25m \\implies 275 = 25m \\implies m = 11$ months.'
      },
      {
        id: 'lin2-30',
        topicId: 'linear_part2',
        prompt: 'A ride-share trip costs $C(d) = 2.75d + 3.50$ dollars for $d$ miles. What is the cost of a $6$-mile trip?',
        choices: ['$\\$16.50$', '$\\$19.00$', '$\\$20.00$', '$\\$23.75$'],
        correctIndex: 2,
        hint: 'Substitute $d = 6$ into $2.75d + 3.50$.',
        explanation: '$C(6) = 2.75(6) + 3.50 = 16.50 + 3.50 = \\$20.00$.'
      }
    ]
  }
];
