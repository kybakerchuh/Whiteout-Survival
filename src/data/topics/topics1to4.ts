import { OstTopic } from '../ostTypes';

export const TOPICS_1_TO_4: OstTopic[] = [
  {
    id: 'lazy_strategies',
    number: 1,
    title: 'The Lazy Way Strategies',
    shortTitle: 'Lazy Way',
    subtitle: 'Problem types, back solving & Desmos shortcuts',
    enemyTheme: 'Frost Wolves & Snow Cubs',
    playbookStrategy: [
      'Linear ($y = mx + b$): constant change. Quadratic ($y = ax^{2} + bx + c$): U-shape, max height. Exponential ($y = a \\cdot b^{x}$): $x$ in exponent, doubles/triples.',
      'Back Solving: Plug the 4 answer choices back into the equation to see which makes both sides equal.',
      'Desmos Equivalent Check: Graph the given expression and each answer choice — matching graphs are equivalent.'
    ],
    questions: [
      {
        id: 'lazy-1',
        topicId: 'lazy_strategies',
        prompt: 'A ball is thrown into the air and its height in feet after $t$ seconds is modeled by $h(t) = -16t^{2} + 48t + 6$. Which problem type and graph shape describe this model?',
        choices: [
          'Linear — straight line with constant slope',
          'Quadratic — upside-down U-shaped parabola with a maximum height',
          'Exponential — curve that triples every second',
          'System of equations — two intersecting lines'
        ],
        correctIndex: 1,
        hint: 'Look at the highest power on the variable $t$. Since $t$ is squared ($t^{2}$) and the question involves projectile height, check the Quadratic clue!',
        explanation: 'Because $t$ is squared with a negative leading coefficient ($-16t^{2}$), the equation is quadratic and graphs as an upside-down parabola.'
      },
      {
        id: 'lazy-2',
        topicId: 'lazy_strategies',
        prompt: 'Use back solving to find the value of $x$ that satisfies $\\frac{2x - 3}{5} = 3$.',
        choices: ['$x = 6$', '$x = 7$', '$x = 9$', '$x = 12$'],
        correctIndex: 2,
        hint: 'Plug each choice into $\\frac{2x - 3}{5}$ and check which one equals $3$.',
        explanation: 'Plugging in $x = 9$ gives $\\frac{2(9) - 3}{5} = \\frac{18 - 3}{5} = \\frac{15}{5} = 3$.'
      },
      {
        id: 'lazy-3',
        topicId: 'lazy_strategies',
        prompt: 'If $f(x) = 2x^{2} + 3x$, find a positive value of $x$ such that $f(x) = 27$.',
        choices: ['$x = 2$', '$x = 3$', '$x = 4$', '$x = 5$'],
        correctIndex: 1,
        hint: 'Back solve by substituting each choice into $2x^{2} + 3x$ until the output equals $27$.',
        explanation: 'At $x = 3$: $2(3)^{2} + 3(3) = 2(9) + 9 = 18 + 9 = 27$.'
      },
      {
        id: 'lazy-4',
        topicId: 'lazy_strategies',
        prompt: 'A taxi charges $\\$4.50$ for the first mile and $\\$2.25$ for each additional mile. If a passenger paid $\\$13.50$, how many total miles did they travel?',
        choices: ['$3$ miles', '$4$ miles', '$5$ miles', '$6$ miles'],
        correctIndex: 2,
        hint: 'Test the choices: total cost $= 4.50 + 2.25(m - 1)$, because the first mile is already $\\$4.50$.',
        explanation: 'For $5$ miles, there is $1$ first mile ($\\$4.50$) plus $4$ additional miles ($4 \\times \\$2.25 = \\$9.00$), totaling $\\$13.50$.'
      },
      {
        id: 'lazy-5',
        topicId: 'lazy_strategies',
        prompt: 'What are the coordinates of the vertex of the parabola $y = x^{2} - 6x + 5$?',
        choices: ['$(3, -4)$', '$(-3, 32)$', '$(6, 5)$', '$(1, 0)$'],
        correctIndex: 0,
        hint: 'Find the turning point (minimum) using $x = -\\frac{b}{2a} = -\\frac{-6}{2(1)} = 3$, then plug $3$ back in.',
        explanation: 'The axis of symmetry is $x = 3$. Evaluating $y = (3)^{2} - 6(3) + 5 = 9 - 18 + 5 = -4$, giving vertex $(3, -4)$.'
      },
      {
        id: 'lazy-6',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $(2x + 3)^{2}$?',
        choices: ['$4x^{2} + 9$', '$4x^{2} + 6x + 9$', '$4x^{2} + 12x + 9$', '$2x^{2} + 12x + 6$'],
        correctIndex: 2,
        hint: 'Test $x = 1$: $(2(1) + 3)^{2} = 5^{2} = 25$. Which choice also equals $25$ when $x = 1$?',
        explanation: 'Expanding $(2x + 3)(2x + 3)$ gives $4x^{2} + 6x + 6x + 9 = 4x^{2} + 12x + 9$. At $x = 1$, $4 + 12 + 9 = 25$.'
      },
      {
        id: 'lazy-7',
        topicId: 'lazy_strategies',
        prompt: 'A small town has $500$ residents, and its population doubles every $3$ years, modeled by $P(t) = 500(2)^{\\frac{t}{3}}$. What will the population be after $6$ years?',
        choices: ['$1,000$', '$1,500$', '$2,000$', '$4,000$'],
        correctIndex: 2,
        hint: 'Substitute $t = 6$ into the exponent $\\frac{t}{3}$ first: $\\frac{6}{3} = 2$.',
        explanation: '$P(6) = 500(2)^{\\frac{6}{3}} = 500(2)^{2} = 500(4) = 2,000$ residents.'
      },
      {
        id: 'lazy-8',
        topicId: 'lazy_strategies',
        prompt: 'Using the same town model $P(t) = 500(2)^{\\frac{t}{3}}$, after how many years will the population reach $4,000$?',
        choices: ['$3$ years', '$6$ years', '$9$ years', '$12$ years'],
        correctIndex: 2,
        hint: 'Back solve! Plug each choice for $t$ into $500(2)^{\\frac{t}{3}}$ and look for $4,000$.',
        explanation: 'Testing $t = 9$: $500(2)^{\\frac{9}{3}} = 500(2)^{3} = 500(8) = 4,000$.'
      },
      {
        id: 'lazy-9',
        topicId: 'lazy_strategies',
        prompt: 'In a table of values, as $x$ increases by $1$, $y$ triples every step: $(0, 4), (1, 12), (2, 36), (3, 108)$. Which function family models this table?',
        choices: ['Linear', 'Quadratic', 'Exponential', 'Absolute value'],
        correctIndex: 2,
        hint: 'Check whether the $y$-values add a constant number or multiply by a constant factor each step.',
        explanation: 'Multiplying by $3$ at every $+1$ step ($4 \\times 3 = 12$, $12 \\times 3 = 36$) is the signature of an exponential function.'
      },
      {
        id: 'lazy-10',
        topicId: 'lazy_strategies',
        prompt: 'Back solve to find the value of $x$ that satisfies $4(x - 2) + 5 = 25$.',
        choices: ['$x = 5$', '$x = 6$', '$x = 7$', '$x = 8$'],
        correctIndex: 2,
        hint: 'Test each answer choice inside $4(x - 2) + 5$ to see which gives $25$.',
        explanation: 'Plugging in $x = 7$: $4(7 - 2) + 5 = 4(5) + 5 = 20 + 5 = 25$.'
      },
      {
        id: 'lazy-11',
        topicId: 'lazy_strategies',
        prompt: 'Use back solving to find which value of $x$ solves $\\frac{3x + 1}{4} = 7$.',
        choices: ['$x = 7$', '$x = 8$', '$x = 9$', '$x = 10$'],
        correctIndex: 2,
        hint: 'Plug each choice into $\\frac{3x + 1}{4}$ until the fraction equals $7$.',
        explanation: 'Testing $x = 9$: $\\frac{3(9) + 1}{4} = \\frac{28}{4} = 7$.'
      },
      {
        id: 'lazy-12',
        topicId: 'lazy_strategies',
        prompt: 'If $g(x) = x^{2} - 4x$, which positive value of $x$ makes $g(x) = 12$?',
        choices: ['$x = 4$', '$x = 5$', '$x = 6$', '$x = 8$'],
        correctIndex: 2,
        hint: 'Substitute each option into $x^{2} - 4x$ and check which gives $12$.',
        explanation: 'When $x = 6$, $g(6) = 6^{2} - 4(6) = 36 - 24 = 12$.'
      },
      {
        id: 'lazy-13',
        topicId: 'lazy_strategies',
        prompt: 'A movie streaming plan charges $\\$12$ per month plus a $\\$15$ one-time setup fee. Which problem type describes the total cost after $m$ months?',
        choices: [
          'Linear — constant rate of $\\$12$ added each month',
          'Quadratic — parabolic cost curve',
          'Exponential — cost doubles every month',
          'No relationship — random scatter'
        ],
        correctIndex: 0,
        hint: 'Look for the clue phrase "per month" with a fixed starting fee.',
        explanation: 'Adding a steady $\\$12$ each month starting from $\\$15$ gives $C(m) = 12m + 15$, which is linear.'
      },
      {
        id: 'lazy-14',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $3(x - 4) + 2(x + 5)$?',
        choices: ['$5x - 2$', '$5x + 1$', '$5x - 22$', '$x - 2$'],
        correctIndex: 0,
        hint: 'Plug in $x = 2$ to the original expression: $3(-2) + 2(7) = -6 + 14 = 8$. Test which choice also gives $8$ at $x = 2$!',
        explanation: '$3x - 12 + 2x + 10 = 5x - 2$. At $x = 2$, $5(2) - 2 = 8$.'
      },
      {
        id: 'lazy-15',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $(x + 5)(x - 2)$?',
        choices: ['$x^{2} - 3x - 10$', '$x^{2} + 3x - 10$', '$x^{2} + 7x - 10$', '$x^{2} + 3x + 10$'],
        correctIndex: 1,
        hint: 'Test $x = 3$: $(3 + 5)(3 - 2) = 8(1) = 8$. Check which polynomial equals $8$ at $x = 3$!',
        explanation: '$(x + 5)(x - 2) = x^{2} - 2x + 5x - 10 = x^{2} + 3x - 10$. At $x = 3$, $9 + 9 - 10 = 8$.'
      },
      {
        id: 'lazy-16',
        topicId: 'lazy_strategies',
        prompt: 'A student wants to solve $2x + 7 = 5x - 8$ by graphing both sides in Desmos ($y = 2x + 7$ and $y = 5x - 8$). Which coordinate of the intersection point gives the solution for $x$?',
        choices: ['The $y$-coordinate', 'The $x$-coordinate', 'The $y$-intercept', 'The slope of both lines'],
        correctIndex: 1,
        hint: 'When solving for $x$ by intersecting $y = \\text{left side}$ and $y = \\text{right side}$, you want the $x$-value where they meet.',
        explanation: 'The intersection is $(5, 17)$, so the $x$-coordinate $x = 5$ is the solution.'
      },
      {
        id: 'lazy-17',
        topicId: 'lazy_strategies',
        prompt: 'Back solve to find the value of $x$ that makes $\\frac{x}{2} + \\frac{x}{3} = 10$ true.',
        choices: ['$x = 6$', '$x = 10$', '$x = 12$', '$x = 15$'],
        correctIndex: 2,
        hint: 'Test multiples of $6$ so both fractions divide cleanly!',
        explanation: 'For $x = 12$: $\\frac{12}{2} + \\frac{12}{3} = 6 + 4 = 10$.'
      },
      {
        id: 'lazy-18',
        topicId: 'lazy_strategies',
        prompt: 'What is the vertex of the parabola $y = 2x^{2} - 8x + 11$?',
        choices: ['$(2, 3)$', '$(-2, 35)$', '$(4, 11)$', '$(2, 11)$'],
        correctIndex: 0,
        hint: 'Find $x = -\\frac{b}{2a} = -\\frac{-8}{2(2)} = 2$, then compute $y$ at $x = 2$.',
        explanation: 'At $x = 2$, $y = 2(2)^{2} - 8(2) + 11 = 8 - 16 + 11 = 3$, so the vertex is $(2, 3)$.'
      },
      {
        id: 'lazy-19',
        topicId: 'lazy_strategies',
        prompt: 'A rectangle has length $(x + 4)$ and width $x$. If its area is $45$ square units, back solve to find the positive value of $x$.',
        choices: ['$x = 3$', '$x = 5$', '$x = 6$', '$x = 9$'],
        correctIndex: 1,
        hint: 'Plug each choice into $x(x + 4)$ and check which product equals $45$.',
        explanation: 'When $x = 5$, $5(5 + 4) = 5(9) = 45$.'
      },
      {
        id: 'lazy-20',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $2(x - 3)^{2} - 4$?',
        choices: ['$2x^{2} - 12x + 14$', '$2x^{2} - 6x + 14$', '$2x^{2} + 14$', '$4x^{2} - 12x + 14$'],
        correctIndex: 0,
        hint: 'Test $x = 3$: $2(3 - 3)^{2} - 4 = -4$. Check which choice equals $-4$ when $x = 3$!',
        explanation: '$2(x^{2} - 6x + 9) - 4 = 2x^{2} - 12x + 18 - 4 = 2x^{2} - 12x + 14$. At $x = 3$: $18 - 36 + 14 = -4$.'
      },
      {
        id: 'lazy-21',
        topicId: 'lazy_strategies',
        prompt: 'A parking garage charges $\\$5.00$ for the first hour and $\\$1.50$ for each additional hour. If Maya paid $\\$11.00$, how many total hours was her car parked?',
        choices: ['$4$ hours', '$5$ hours', '$6$ hours', '$7$ hours'],
        correctIndex: 1,
        hint: 'Back solve with $5.00 + 1.50(h - 1) = 11.00$.',
        explanation: 'For $5$ hours: $\\$5.00 + 4(\\$1.50) = \\$5.00 + \\$6.00 = \\$11.00$.'
      },
      {
        id: 'lazy-22',
        topicId: 'lazy_strategies',
        prompt: 'Which equation has a graph that is a straight line with constant slope?',
        choices: ['$y = 3x^{2} - 2$', '$y = 4(2)^{x}$', '$y = -\\frac{1}{2}x + 7$', '$y = x^{2} + x$'],
        correctIndex: 2,
        hint: 'Linear equations have $x$ to the first power ($y = mx + b$), never $x^{2}$ or $b^{x}$.',
        explanation: '$y = -\\frac{1}{2}x + 7$ is in $y = mx + b$ form, so it graphs as a straight line.'
      },
      {
        id: 'lazy-23',
        topicId: 'lazy_strategies',
        prompt: 'Back solve to find the solution to $5 - 2(x - 1) = -3$.',
        choices: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 6$'],
        correctIndex: 2,
        hint: 'Plug each choice into $5 - 2(x - 1)$ and see which gives $-3$.',
        explanation: 'At $x = 5$: $5 - 2(5 - 1) = 5 - 8 = -3$.'
      },
      {
        id: 'lazy-24',
        topicId: 'lazy_strategies',
        prompt: 'A science experiment measures mold area modeled by $A(d) = 12(1.5)^{d}$, where $d$ is days. What is the mold area after $2$ days?',
        choices: ['$18$', '$24$', '$27$', '$36$'],
        correctIndex: 2,
        hint: 'Compute $12 \\cdot (1.5)^{2} = 12 \\cdot 2.25$.',
        explanation: '$(1.5)^{2} = \\frac{9}{4}$, and $12 \\cdot \\frac{9}{4} = 3 \\cdot 9 = 27$.'
      },
      {
        id: 'lazy-25',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $(3x - 1)(x + 4)$?',
        choices: ['$3x^{2} + 11x - 4$', '$3x^{2} - 11x - 4$', '$3x^{2} + 13x - 4$', '$4x^{2} + 11x - 4$'],
        correctIndex: 0,
        hint: 'Test $x = 1$: $(3 - 1)(1 + 4) = 2(5) = 10$. Which choice also gives $10$ when $x = 1$?',
        explanation: '$3x^{2} + 12x - x - 4 = 3x^{2} + 11x - 4$. At $x = 1$: $3 + 11 - 4 = 10$.'
      },
      {
        id: 'lazy-26',
        topicId: 'lazy_strategies',
        prompt: 'If a system of two linear equations graphs as two lines that never cross, how many solutions does the system have?',
        choices: ['Zero solutions (no solution)', 'Exactly one solution', 'Two solutions', 'Infinitely many solutions'],
        correctIndex: 0,
        hint: 'A solution to a system is a point where both lines intersect.',
        explanation: 'Parallel lines never intersect, so there is no point on both lines (no solution).'
      },
      {
        id: 'lazy-27',
        topicId: 'lazy_strategies',
        prompt: 'Back solve to find which value of $x$ satisfies $\\frac{4x - 2}{6} = \\frac{5}{3}$.',
        choices: ['$x = 2$', '$x = 3$', '$x = 4$', '$x = 5$'],
        correctIndex: 1,
        hint: 'Notice $\\frac{5}{3} = \\frac{10}{6}$, so you want $4x - 2 = 10$.',
        explanation: 'Plugging in $x = 3$ gives $\\frac{4(3) - 2}{6} = \\frac{10}{6} = \\frac{5}{3}$.'
      },
      {
        id: 'lazy-28',
        topicId: 'lazy_strategies',
        prompt: 'A ball is launched upward and reaches its peak before falling back down. Which feature on its graph tells you the maximum height?',
        choices: ['The $x$-intercept', 'The $y$-value of the vertex', 'The slope of the line', 'The $x$-value at $y = 0$'],
        correctIndex: 1,
        hint: 'In projectile motion, the turning point (vertex) represents the highest point.',
        explanation: 'The vertex $(t, h)$ gives the time $t$ and maximum height $h$ (the $y$-value of the vertex).'
      },
      {
        id: 'lazy-29',
        topicId: 'lazy_strategies',
        prompt: 'Use back solving to find $x$ such that $3(x + 2) = 5x - 4$.',
        choices: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 6$'],
        correctIndex: 2,
        hint: 'Plug each choice into BOTH sides and check when left side equals right side.',
        explanation: 'At $x = 5$: left side $= 3(5 + 2) = 21$, and right side $= 5(5) - 4 = 21$.'
      },
      {
        id: 'lazy-30',
        topicId: 'lazy_strategies',
        prompt: 'Which expression is equivalent to $\\frac{12x^{2} + 8x}{4x}$ (for $x \\ne 0$)?',
        choices: ['$3x + 8$', '$3x + 2$', '$12x + 2$', '$3x^{2} + 2$'],
        correctIndex: 1,
        hint: 'Test $x = 1$: $\\frac{12(1) + 8(1)}{4(1)} = \\frac{20}{4} = 5$. Check which choice gives $5$ at $x = 1$!',
        explanation: 'Dividing each term by $4x$ gives $\\frac{12x^{2}}{4x} + \\frac{8x}{4x} = 3x + 2$. At $x = 1$, $3(1) + 2 = 5$.'
      }
    ]
  },
  {
    id: 'data_analysis',
    number: 2,
    title: 'Data Analysis',
    shortTitle: 'Data Analysis',
    subtitle: 'Box plots, dot plots, two-way tables & line of best fit',
    enemyTheme: 'Timberland Pack & Polar Cubs',
    playbookStrategy: [
      'Box Plot 5-Number Summary: Min, $Q_{1}$ ($25\\%$), Median ($50\\%$), $Q_{3}$ ($75\\%$), Max. Range $= \\text{Max} - \\text{Min}$, IQR $= Q_{3} - Q_{1}$.',
      'Skewed Left (tail on left) pulls the mean lower than the median. Lower standard deviation means less variation.',
      'Line of Best Fit: Pick 2 points on the trend line to find slope $m = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$ and y-intercept $b$.'
    ],
    questions: [
      {
        id: 'data-1',
        topicId: 'data_analysis',
        prompt: 'Jurrell tracks the daily customers at his bakery for 1 month, displayed in the box plot below. What is the interquartile range (IQR) of the data?',
        choices: ['$16$', '$24$', '$35$', '$52$'],
        correctIndex: 1,
        hint: 'The IQR is the length of the box: $\\text{IQR} = Q_{3} - Q_{1}$.',
        explanation: 'From the box plot, $Q_{1} = 24$ and $Q_{3} = 48$, so $\\text{IQR} = 48 - 24 = 24$.',
        visual: {
          type: 'box_plot',
          title: 'Daily Bakery Customers',
          min: 10,
          max: 70,
          step: 10,
          series: [{ label: 'Bakery', min: 12, q1: 24, median: 35, q3: 48, max: 64 }]
        }
      },
      {
        id: 'data-2',
        topicId: 'data_analysis',
        prompt: 'Molly wants to live in a city with the least variation in temperature over these six months. Which conclusion is correct?',
        choices: [
          'Honolulu, Hawaii because it has a lower standard deviation',
          'Honolulu, Hawaii because it has a higher mean',
          'Chicago, Illinois because it has a lower median',
          'Chicago, Illinois because it has a higher standard deviation'
        ],
        correctIndex: 0,
        hint: 'Least variation means temperatures stay close together (smallest spread / smallest standard deviation).',
        explanation: 'Honolulu stays between $73^{\\circ}\\text{F}$ and $81^{\\circ}\\text{F}$, showing much less variation and therefore a lower standard deviation than Chicago.',
        visual: {
          type: 'table',
          title: 'Average Monthly Temperatures (°F)',
          headers: ['City', 'Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
          rows: [
            ['Chicago, IL', 24, 38, 59, 74, 65, 40],
            ['Honolulu, HI', 73, 75, 78, 81, 81, 77]
          ]
        }
      },
      {
        id: 'data-3',
        topicId: 'data_analysis',
        prompt: 'Mr. Cooper creates box plots for pages read in his classes. Which class has an interquartile range (IQR) equal to Class 5’s IQR?',
        choices: ['Class 1', 'Class 2', 'Class 3', 'Class 4'],
        correctIndex: 1,
        hint: 'Calculate $Q_{3} - Q_{1}$ for Class 5 first ($45 - 20 = 25$), then match the box length.',
        explanation: 'Class 5 has $\\text{IQR} = 45 - 20 = 25$. Class 2 has $Q_{1} = 15$ and $Q_{3} = 40$, which also gives $40 - 15 = 25$.',
        visual: {
          type: 'box_plot',
          title: 'Pages Read Last Week',
          min: 0,
          max: 70,
          step: 10,
          series: [
            { label: 'Class 5', min: 10, q1: 20, median: 32, q3: 45, max: 62 },
            { label: 'Class 1', min: 5, q1: 15, median: 25, q3: 30, max: 55 },
            { label: 'Class 2', min: 8, q1: 15, median: 28, q3: 40, max: 58 },
            { label: 'Class 3', min: 12, q1: 25, median: 42, q3: 60, max: 68 },
            { label: 'Class 4', min: 18, q1: 30, median: 38, q3: 45, max: 52 }
          ]
        }
      },
      {
        id: 'data-4',
        topicId: 'data_analysis',
        prompt: 'Customers rated Product A and Product B on a scale of $1$ to $10$ in the dot plots shown. What is the difference between the ranges of the two dot plots?',
        choices: ['$2$', '$3$', '$4$', '$6$'],
        correctIndex: 1,
        hint: 'Find $\\text{Range} = \\text{Max} - \\text{Min}$ for Product A and Product B, then subtract.',
        explanation: 'Product A spans from $3$ to $9$ (range $= 9 - 3 = 6$). Product B spans from $1$ to $10$ (range $= 10 - 1 = 9$). Difference $= 9 - 6 = 3$.',
        visual: {
          type: 'dot_plot',
          title: 'Product Customer Ratings (1–10)',
          min: 1,
          max: 10,
          series: [
            { label: 'Product A', counts: { 3: 1, 5: 2, 6: 3, 7: 4, 8: 2, 9: 1 } },
            { label: 'Product B', counts: { 1: 1, 2: 2, 4: 2, 6: 3, 8: 2, 9: 2, 10: 1 } }
          ]
        }
      },
      {
        id: 'data-5',
        topicId: 'data_analysis',
        prompt: 'A restaurant surveyed 200 customers on a $1$–$10$ scale. Most ratings were $8$, $9$, or $10$, with a long tail of a few low ratings at $1$ and $2$. Which statement justifies why the median is greater than the mean?',
        choices: [
          'The data are skewed left',
          'The distribution is roughly symmetrical',
          'The standard deviation is zero',
          'Every rating occurred the same number of times'
        ],
        correctIndex: 0,
        hint: 'A few extreme low values on the left tail pull the mean downward more than the median.',
        explanation: 'When data are skewed left (a long tail toward low numbers), the mean is pulled below the median.'
      },
      {
        id: 'data-6',
        topicId: 'data_analysis',
        prompt: 'Ava has $48$ fiction books and $22$ nonfiction books. She has $18$ total books signed by the author, and $40$ fiction books are unsigned. How many nonfiction books are unsigned?',
        choices: ['$8$', '$10$', '$12$', '$14$'],
        correctIndex: 2,
        hint: 'First find signed fiction ($48 - 40 = 8$). Then subtract from $18$ total signed books to find signed nonfiction!',
        explanation: 'Signed fiction $= 48 - 40 = 8$. Signed nonfiction $= 18 - 8 = 10$. So unsigned nonfiction $= 22 - 10 = 12$.',
        visual: {
          type: 'table',
          title: "Ava's Book Collection",
          headers: ['Type', 'Signed', 'Unsigned', 'Total'],
          rows: [
            ['Fiction', '?', 40, 48],
            ['Nonfiction', '?', '?', 22],
            ['Total', 18, '?', 70]
          ]
        }
      },
      {
        id: 'data-7',
        topicId: 'data_analysis',
        prompt: 'A scatterplot of Ms. Musto’s coffee shop customers is shown. Which equation best describes the line of best fit?',
        choices: [
          '$y = \\frac{3}{2}x + 2$',
          '$y = -\\frac{3}{2}x + 12$',
          '$y = \\frac{2}{3}x + 1$',
          '$y = 3x + 2$'
        ],
        correctIndex: 0,
        hint: 'Check two clear trend points near $(0, 2)$ and $(4, 8)$: slope $m = \\frac{8 - 2}{4 - 0} = \\frac{6}{4} = \\frac{3}{2}$.',
        explanation: 'The points trend upward starting near $y = 2$ with a slope of $\\frac{3}{2}$, matching $y = \\frac{3}{2}x + 2$.',
        visual: {
          type: 'coord_graph',
          title: 'Scatterplot: Days vs. Customers',
          xMin: 0,
          xMax: 8,
          yMin: 0,
          yMax: 14,
          points: [
            { x: 1, y: 3.5 },
            { x: 2, y: 5 },
            { x: 3, y: 6 },
            { x: 4, y: 8.5 },
            { x: 5, y: 9 },
            { x: 6, y: 11 },
            { x: 7, y: 12.5 }
          ]
        }
      },
      {
        id: 'data-8',
        topicId: 'data_analysis',
        prompt: 'Rasheed and Valentina each read $10$ books. Their page counts are shown in the box plots below. What is the difference between their medians?',
        choices: ['$15$ pages', '$25$ pages', '$35$ pages', '$45$ pages'],
        correctIndex: 1,
        hint: 'Find the middle vertical line inside each box: Rasheed’s median is $195$ and Valentina’s is $170$.',
        explanation: 'Rasheed’s median is $195$ and Valentina’s median is $170$, so the difference is $195 - 170 = 25$ pages.',
        visual: {
          type: 'box_plot',
          title: 'Pages Per Book Read',
          min: 120,
          max: 240,
          step: 20,
          series: [
            { label: 'Rasheed', min: 140, q1: 170, median: 195, q3: 215, max: 235 },
            { label: 'Valentina', min: 130, q1: 150, median: 170, q3: 190, max: 220 }
          ]
        }
      },
      {
        id: 'data-9',
        topicId: 'data_analysis',
        prompt: 'The frequency table shows information about vehicles at a dealership. How many trucks have leather seats?',
        choices: ['$14$', '$18$', '$24$', '$32$'],
        correctIndex: 1,
        hint: 'Find total trucks ($90 - 52 = 38$), then subtract cloth trucks ($38 - 20$), OR subtract leather cars ($32$) from total leather ($50$).',
        explanation: 'Total leather vehicles $= 50$, and $32$ cars have leather, so $50 - 32 = 18$ trucks have leather seats.',
        visual: {
          type: 'table',
          title: 'Dealership Vehicle Interiors',
          headers: ['Vehicle', 'Cloth', 'Leather', 'Total'],
          rows: [
            ['Cars', 20, 32, 52],
            ['Trucks', 20, '?', '?'],
            ['Total', 40, 50, 90]
          ]
        }
      },
      {
        id: 'data-10',
        topicId: 'data_analysis',
        prompt: 'A survey of $680$ households found that $540$ have streaming services and $80\\%$ of all households have cable TV. How many households do NOT have cable TV?',
        choices: ['$136$', '$140$', '$204$', '$544$'],
        correctIndex: 0,
        hint: 'If $80\\%$ have cable TV, then $20\\%$ do NOT have cable TV. Compute $0.20 \\times 680$.',
        explanation: '$20\\%$ of $680 = 0.20 \\times 680 = 136$ households without cable TV.'
      },
      {
        id: 'data-11',
        topicId: 'data_analysis',
        prompt: 'In the bakery box plot ($\\text{Min}=12, Q_{1}=24, \\text{Med}=35, Q_{3}=48, \\text{Max}=64$), what percentage of days had between $24$ and $48$ customers?',
        choices: ['$25\\%$', '$50\\%$', '$75\\%$', '$100\\%$'],
        correctIndex: 1,
        hint: 'Remember: the box goes from $Q_{1}$ ($25\\%$) to $Q_{3}$ ($75\\%$).',
        explanation: 'Every quartile section holds $25\\%$ of the data, so the middle box from $Q_{1}$ to $Q_{3}$ contains $25\\% + 25\\% = 50\\%$ of the days.'
      },
      {
        id: 'data-12',
        topicId: 'data_analysis',
        prompt: 'A box plot has $\\text{Min} = 8$, $Q_{1} = 14$, $\\text{Median} = 21$, $Q_{3} = 29$, and $\\text{Max} = 43$. What is the range of the data?',
        choices: ['$15$', '$21$', '$29$', '$35$'],
        correctIndex: 3,
        hint: 'Range $= \\text{Maximum} - \\text{Minimum}$.',
        explanation: '$\\text{Range} = 43 - 8 = 35$.'
      },
      {
        id: 'data-13',
        topicId: 'data_analysis',
        prompt: 'A dot plot records quiz scores: three $7$s, four $8$s, two $9$s, and one $10$. What is the mean score?',
        choices: ['$8$', '$8.1$', '$8.5$', '$9$'],
        correctIndex: 1,
        hint: 'Add all $10$ scores: $3(7) + 4(8) + 2(9) + 1(10)$, then divide by $10$.',
        explanation: 'Total $= 21 + 32 + 18 + 10 = 81$. Dividing by $10$ scores gives $\\frac{81}{10} = 8.1$.'
      },
      {
        id: 'data-14',
        topicId: 'data_analysis',
        prompt: 'A dot plot of commute times in minutes is shown below. What is the median commute time?',
        choices: ['$15$ minutes', '$20$ minutes', '$25$ minutes', '$30$ minutes'],
        correctIndex: 1,
        hint: 'Count the total number of dots ($11$ dots) and find the $6$th value in order.',
        explanation: 'Listing the $11$ values in order: $10, 10, 15, 15, 15, 20, 20, 25, 25, 30, 35$. The $6$th value (middle) is $20$ minutes.',
        visual: {
          type: 'dot_plot',
          title: 'Daily Commute Times (Minutes)',
          min: 10,
          max: 35,
          series: [{ label: 'Workers', counts: { 10: 2, 15: 3, 20: 2, 25: 2, 30: 1, 35: 1 } }]
        }
      },
      {
        id: 'data-15',
        topicId: 'data_analysis',
        prompt: 'Which correlation statement best describes a scatterplot where points fall tightly along a line going downward from left to right?',
        choices: [
          'Strong positive linear correlation',
          'Strong negative linear correlation',
          'No correlation',
          'Quadratic correlation'
        ],
        correctIndex: 1,
        hint: 'Going downward from left to right means negative slope; points tightly clustered along the line means strong.',
        explanation: 'A downward trend from left to right is negative, and tight clustering shows a strong linear correlation.'
      },
      {
        id: 'data-16',
        topicId: 'data_analysis',
        prompt: 'A line of best fit passes through $(2, 10)$ and $(6, 22)$. Which equation models this line of best fit?',
        choices: ['$y = 3x + 4$', '$y = 3x + 10$', '$y = 4x + 2$', '$y = \\frac{1}{3}x + 20$'],
        correctIndex: 0,
        hint: 'Compute $m = \\frac{22 - 10}{6 - 2} = \\frac{12}{4} = 3$, then plug $(2, 10)$ into $y = 3x + b$.',
        explanation: '$m = 3$. Using $(2, 10)$: $10 = 3(2) + b \\implies b = 4$, giving $y = 3x + 4$.'
      },
      {
        id: 'data-17',
        topicId: 'data_analysis',
        prompt: 'Using the line of best fit $y = 2.5x + 15$, where $x$ is hours studied and $y$ is test score, what score is predicted for a student who studies $8$ hours?',
        choices: ['$25$', '$30$', '$35$', '$40$'],
        correctIndex: 2,
        hint: 'Substitute $x = 8$ into $2.5x + 15$.',
        explanation: '$y = 2.5(8) + 15 = 20 + 15 = 35$.'
      },
      {
        id: 'data-18',
        topicId: 'data_analysis',
        prompt: 'A dataset has values $10, 12, 13, 14, 15, 16$. If an extreme outlier of $80$ is added, which measure changes the MOST?',
        choices: ['Median', 'Mean', 'Mode', 'Interquartile range (IQR)'],
        correctIndex: 1,
        hint: 'Outliers pull averages dramatically, while middle-position measures stay resistant.',
        explanation: 'The mean uses every data value in its sum, so adding $80$ pulls the mean sharply upward while the median barely shifts.'
      },
      {
        id: 'data-19',
        topicId: 'data_analysis',
        prompt: 'A two-way table surveys $100$ students on sports and music. Of $55$ athletes, $20$ play music. Out of $45$ non-athletes, $25$ play music. What fraction of ALL surveyed students do NOT play music?',
        choices: ['$\\frac{9}{20}$', '$\\frac{11}{20}$', '$\\frac{7}{11}$', '$\\frac{4}{9}$'],
        correctIndex: 1,
        hint: 'Total who play music $= 20 + 25 = 45$. Subtract from $100$ total students.',
        explanation: '$100 - 45 = 55$ students do not play music, which simplifies to $\\frac{55}{100} = \\frac{11}{20}$.'
      },
      {
        id: 'data-20',
        topicId: 'data_analysis',
        prompt: 'A box plot shows $\\text{Min} = 15$, $Q_{1} = 22$, $\\text{Median} = 30$, $Q_{3} = 38$, and $\\text{Max} = 49$. What percentage of data values are greater than or equal to $22$?',
        choices: ['$25\\%$', '$50\\%$', '$75\\%$', '$85\\%$'],
        correctIndex: 2,
        hint: '$Q_{1} = 22$ marks the end of the bottom $25\\%$ of the data.',
        explanation: 'Since $25\\%$ of values lie below $Q_{1}$, $100\\% - 25\\% = 75\\%$ lie at or above $Q_{1} = 22$.'
      },
      {
        id: 'data-21',
        topicId: 'data_analysis',
        prompt: 'Two basketball players averaged $18$ points per game over $10$ games. Player A’s standard deviation is $1.4$ points, and Player B’s standard deviation is $6.8$ points. Which statement is true?',
        choices: [
          'Player A’s game scores are much more consistent',
          'Player B’s game scores are much more consistent',
          'Player B has a higher average score',
          'Player A scored fewer total points'
        ],
        correctIndex: 0,
        hint: 'Smaller standard deviation means values stay closer to the mean (less spread).',
        explanation: 'A standard deviation of $1.4$ is much smaller than $6.8$, meaning Player A’s points varied very little from game to game.'
      },
      {
        id: 'data-22',
        topicId: 'data_analysis',
        prompt: 'A scatterplot of outdoor temperature vs. hot cocoa sales shows a line of best fit passing through $(20, 80)$ and $(60, 20)$. What is the slope of this line?',
        choices: ['$-\\frac{3}{2}$', '$-\\frac{2}{3}$', '$\\frac{3}{2}$', '$-3$'],
        correctIndex: 0,
        hint: 'Use $m = \\frac{20 - 80}{60 - 20}$.',
        explanation: '$m = \\frac{-60}{40} = -\\frac{3}{2}$ cups per degree.'
      },
      {
        id: 'data-23',
        topicId: 'data_analysis',
        prompt: 'In a skewed-right distribution (most values clustered on the left, with a long tail of a few high values on the right), how does the mean compare to the median?',
        choices: [
          'The mean is greater than the median',
          'The mean is less than the median',
          'The mean equals the median',
          'The mean must equal zero'
        ],
        correctIndex: 0,
        hint: 'The long tail on the right pulls the mean toward the higher numbers.',
        explanation: 'High tail values pull the mean upward, making the mean greater than the median.'
      },
      {
        id: 'data-24',
        topicId: 'data_analysis',
        prompt: 'The table shows students who prefer dogs or cats by grade level. What percent of 9th graders prefer dogs?',
        choices: ['$40\\%$', '$50\\%$', '$60\\%$', '$75\\%$'],
        correctIndex: 2,
        hint: 'Divide 9th graders who prefer dogs ($24$) by the total number of 9th graders ($40$).',
        explanation: '$\\frac{24}{40} = \\frac{3}{5} = 60\\%$.',
        visual: {
          type: 'table',
          title: 'Pet Preference Survey',
          headers: ['Grade', 'Dogs', 'Cats', 'Total'],
          rows: [
            ['9th Grade', 24, 16, 40],
            ['10th Grade', 26, 34, 60],
            ['Total', 50, 50, 100]
          ]
        }
      },
      {
        id: 'data-25',
        topicId: 'data_analysis',
        prompt: 'A distribution of test scores is symmetrical with no outliers. Its median is $84$. What is the best estimate for its mean?',
        choices: ['$70$', '$84$', '$96$', '$100$'],
        correctIndex: 1,
        hint: 'In a symmetrical distribution with no outliers, the center measures align.',
        explanation: 'For a symmetric distribution, the mean and median are approximately equal, around $84$.'
      },
      {
        id: 'data-26',
        topicId: 'data_analysis',
        prompt: 'Compare the two classes in the box plot: Class A ($Q_{1}=40, Q_{3}=58$) and Class B ($Q_{1}=35, Q_{3}=65$). Which class has the larger interquartile range (IQR), and by how much?',
        choices: [
          'Class A by $12$',
          'Class B by $12$',
          'Class B by $18$',
          'They have the same IQR'
        ],
        correctIndex: 1,
        hint: 'Compute $\\text{IQR}_{A} = 58 - 40$ and $\\text{IQR}_{B} = 65 - 35$.',
        explanation: 'Class A has $\\text{IQR} = 18$, and Class B has $\\text{IQR} = 30$. Class B’s IQR is larger by $30 - 18 = 12$.'
      },
      {
        id: 'data-27',
        topicId: 'data_analysis',
        prompt: 'A line of best fit for plant height is $h = \\frac{4}{3}w + 5$, where $w$ is weeks. How many inches tall is the plant after $9$ weeks?',
        choices: ['$12$ inches', '$14$ inches', '$17$ inches', '$21$ inches'],
        correctIndex: 2,
        hint: 'Plug $w = 9$ into $\\frac{4}{3}(9) + 5$.',
        explanation: '$h = \\frac{4}{3}(9) + 5 = 12 + 5 = 17$ inches.'
      },
      {
        id: 'data-28',
        topicId: 'data_analysis',
        prompt: 'A dot plot shows siblings per student: $0$ ($4$ dots), $1$ ($6$ dots), $2$ ($5$ dots), $3$ ($3$ dots), $4$ ($2$ dots). What is the mode of this dot plot?',
        choices: ['$1$', '$2$', '$4$', '$6$'],
        correctIndex: 0,
        hint: 'The mode is the value on the number line with the tallest stack of dots.',
        explanation: 'The value $1$ has $6$ dots, more than any other value, so the mode is $1$.'
      },
      {
        id: 'data-29',
        topicId: 'data_analysis',
        prompt: 'In a two-way table of $80$ shoppers, $48$ bought coffee, $32$ bought pastries, and $16$ bought both coffee and a pastry. How many shoppers bought NEITHER coffee nor a pastry?',
        choices: ['$12$', '$16$', '$24$', '$32$'],
        correctIndex: 1,
        hint: 'Use inclusion-exclusion: bought coffee or pastry $= 48 + 32 - 16 = 64$. Subtract from $80$!',
        explanation: 'Coffee only $= 48 - 16 = 32$; pastry only $= 32 - 16 = 16$; both $= 16$. Total buying at least one $= 64$, leaving $80 - 64 = 16$.'
      },
      {
        id: 'data-30',
        topicId: 'data_analysis',
        prompt: 'If every value in a dataset is increased by $10$, what happens to the interquartile range (IQR)?',
        choices: [
          'It increases by $10$',
          'It multiplies by $10$',
          'It stays the same',
          'It decreases by $10$'
        ],
        correctIndex: 2,
        hint: 'Both $Q_{1}$ and $Q_{3}$ shift up by $10$. Compute $(Q_{3} + 10) - (Q_{1} + 10)$.',
        explanation: 'Shifting every number by $+10$ moves both $Q_{3}$ and $Q_{1}$ up by $10$, so $Q_{3} - Q_{1}$ (the IQR) stays unchanged.'
      }
    ]
  },
  {
    id: 'polynomials',
    number: 3,
    title: 'All Things Polynomials',
    shortTitle: 'Polynomials',
    subtitle: 'Adding, subtracting & multiplying polynomials',
    enemyTheme: 'Armored Polar Bears',
    playbookStrategy: [
      'Adding Polynomials: Drop the parentheses and combine like terms (same variable, same exponent).',
      'Subtracting Polynomials: Flip ALL signs in the second polynomial first, then combine like terms.',
      'Multiplying Polynomials: Use the Box Method (multiply every term pair, add exponents when multiplying variables, then combine like terms).'
    ],
    questions: [
      {
        id: 'poly-1',
        topicId: 'polynomials',
        prompt: 'Create an equivalent expression in fewest terms: $(4x^{2} - 3x + 7) + (2x^{2} + 5x - 9)$',
        choices: ['$6x^{2} + 2x - 2$', '$6x^{4} + 2x^{2} - 2$', '$2x^{2} - 8x + 16$', '$6x^{2} - 8x - 2$'],
        correctIndex: 0,
        hint: 'Drop parentheses and combine matching powers: $(4x^{2} + 2x^{2})$, $(-3x + 5x)$, and $(7 - 9)$.',
        explanation: '$4x^{2} + 2x^{2} = 6x^{2}$, $-3x + 5x = 2x$, and $7 - 9 = -2$, giving $6x^{2} + 2x - 2$.'
      },
      {
        id: 'poly-2',
        topicId: 'polynomials',
        prompt: 'Which expression is equivalent to $(5x^{2} + 2x - 4) - (3x^{2} - 6x + 5)$?',
        choices: ['$2x^{2} - 4x + 1$', '$2x^{2} + 8x - 9$', '$2x^{2} - 4x - 9$', '$8x^{2} - 4x + 1$'],
        correctIndex: 1,
        hint: 'Flip EVERY sign in the second polynomial: $-3x^{2} + 6x - 5$. Then combine like terms!',
        explanation: '$(5x^{2} - 3x^{2}) + (2x + 6x) + (-4 - 5) = 2x^{2} + 8x - 9$.'
      },
      {
        id: 'poly-3',
        topicId: 'polynomials',
        prompt: 'Multiply using the box method: $(3x - 4)(2x + 5)$',
        choices: ['$6x^{2} - 20$', '$6x^{2} + 23x - 20$', '$6x^{2} + 7x - 20$', '$5x^{2} + 7x + 1$'],
        correctIndex: 2,
        hint: 'Multiply all 4 boxes: $(3x)(2x) = 6x^{2}$, $(3x)(5) = 15x$, $(-4)(2x) = -8x$, $(-4)(5) = -20$.',
        explanation: 'Combining the diagonal terms $15x - 8x = 7x$ gives $6x^{2} + 7x - 20$.'
      },
      {
        id: 'poly-4',
        topicId: 'polynomials',
        prompt: 'An equation is given: $(x + 4)(x - 7) = x^{2} + Hx - 28$. What is the value of $H$?',
        choices: ['$H = -11$', '$H = -3$', '$H = 3$', '$H = 11$'],
        correctIndex: 1,
        hint: 'Multiply $(x + 4)(x - 7)$ and look at the coefficient of the $x$ term.',
        explanation: '$(x + 4)(x - 7) = x^{2} - 7x + 4x - 28 = x^{2} - 3x - 28$, so $H = -3$.'
      },
      {
        id: 'poly-5',
        topicId: 'polynomials',
        prompt: 'Simplify the expression using the fewest terms possible: $\\frac{1}{2}(6x^{2} - 4x + 8) - (x^{2} - 3x)$',
        choices: ['$2x^{2} + x + 4$', '$2x^{2} - 5x + 4$', '$4x^{2} + x + 4$', '$2x^{2} - x + 8$'],
        correctIndex: 0,
        hint: 'Distribute $\\frac{1}{2}$ to the first group ($3x^{2} - 2x + 4$) and distribute $-1$ to the second group ($-x^{2} + 3x$).',
        explanation: '$3x^{2} - 2x + 4 - x^{2} + 3x = 2x^{2} + x + 4$.'
      },
      {
        id: 'poly-6',
        topicId: 'polynomials',
        prompt: 'Which expression is equivalent to $(2x - 5)^{2}$?',
        choices: ['$4x^{2} - 25$', '$4x^{2} + 25$', '$4x^{2} - 10x + 25$', '$4x^{2} - 20x + 25$'],
        correctIndex: 3,
        hint: 'Rewrite $(2x - 5)^{2}$ as $(2x - 5)(2x - 5)$ before multiplying!',
        explanation: '$(2x - 5)(2x - 5) = 4x^{2} - 10x - 10x + 25 = 4x^{2} - 20x + 25$.'
      },
      {
        id: 'poly-7',
        topicId: 'polynomials',
        prompt: 'Simplify: $(7x^{2} + 4x - 5) + (-3x^{2} + 6x + 2)$',
        choices: ['$4x^{2} + 10x - 3$', '$4x^{2} - 2x - 3$', '$10x^{2} + 10x - 3$', '$4x^{2} + 10x - 7$'],
        correctIndex: 0,
        hint: 'Drop parentheses and combine $x^{2}$, $x$, and constant terms.',
        explanation: '$(7 - 3)x^{2} + (4 + 6)x + (-5 + 2) = 4x^{2} + 10x - 3$.'
      },
      {
        id: 'poly-8',
        topicId: 'polynomials',
        prompt: 'Subtract: $(8x^{2} - 5x + 3) - (2x^{2} + 3x - 7)$',
        choices: ['$6x^{2} - 2x - 4$', '$6x^{2} - 8x + 10$', '$6x^{2} - 8x - 4$', '$10x^{2} - 8x + 10$'],
        correctIndex: 1,
        hint: 'Distribute the negative sign to the second group: $-2x^{2} - 3x + 7$.',
        explanation: '$(8x^{2} - 2x^{2}) + (-5x - 3x) + (3 + 7) = 6x^{2} - 8x + 10$.'
      },
      {
        id: 'poly-9',
        topicId: 'polynomials',
        prompt: 'Multiply: $3x(2x^{2} - 5x + 4)$',
        choices: ['$6x^{3} - 15x^{2} + 12x$', '$6x^{2} - 15x + 12$', '$5x^{3} - 2x^{2} + 7x$', '$6x^{3} - 5x + 4$'],
        correctIndex: 0,
        hint: 'Multiply $3x$ by every term and add exponents on $x$.',
        explanation: '$3x(2x^{2}) = 6x^{3}$, $3x(-5x) = -15x^{2}$, and $3x(4) = 12x$.'
      },
      {
        id: 'poly-10',
        topicId: 'polynomials',
        prompt: 'Multiply: $(x - 6)(x + 6)$',
        choices: ['$x^{2} - 12x - 36$', '$x^{2} + 36$', '$x^{2} - 36$', '$x^{2} + 12x - 36$'],
        correctIndex: 2,
        hint: 'Use the box method: $+6x$ and $-6x$ cancel out!',
        explanation: '$x^{2} + 6x - 6x - 36 = x^{2} - 36$.'
      },
      {
        id: 'poly-11',
        topicId: 'polynomials',
        prompt: 'An equation is given: $(2x - 3)(3x + 5) = 6x^{2} + Kx - 15$. What is the value of $K$?',
        choices: ['$K = -1$', '$K = 1$', '$K = 19$', '$K = -19$'],
        correctIndex: 1,
        hint: 'Multiply outer and inner terms: $(2x)(5) + (-3)(3x)$.',
        explanation: '$10x - 9x = +1x$, so $K = 1$.'
      },
      {
        id: 'poly-12',
        topicId: 'polynomials',
        prompt: 'Simplify: $(3x + 4)^{2}$',
        choices: ['$9x^{2} + 16$', '$9x^{2} + 12x + 16$', '$9x^{2} + 24x + 16$', '$6x^{2} + 24x + 8$'],
        correctIndex: 2,
        hint: 'Write it as $(3x + 4)(3x + 4)$ so you do not miss the middle $x$ terms!',
        explanation: '$(3x + 4)(3x + 4) = 9x^{2} + 12x + 12x + 16 = 9x^{2} + 24x + 16$.'
      },
      {
        id: 'poly-13',
        topicId: 'polynomials',
        prompt: 'Which expression represents the perimeter of a rectangle with length $(3x + 5)$ and width $(2x - 1)$?',
        choices: ['$5x + 4$', '$10x + 8$', '$6x^{2} + 7x - 5$', '$10x + 4$'],
        correctIndex: 1,
        hint: 'Perimeter $= 2(\\text{length}) + 2(\\text{width})$, or add all $4$ sides.',
        explanation: '$2(3x + 5) + 2(2x - 1) = 6x + 10 + 4x - 2 = 10x + 8$.'
      },
      {
        id: 'poly-14',
        topicId: 'polynomials',
        prompt: 'Which expression represents the area of a rectangle with length $(4x + 1)$ and width $(x - 3)$?',
        choices: ['$4x^{2} - 3$', '$4x^{2} - 11x - 3$', '$4x^{2} + 11x - 3$', '$5x - 2$'],
        correctIndex: 1,
        hint: 'Area $= \\text{length} \\times \\text{width} = (4x + 1)(x - 3)$.',
        explanation: '$4x^{2} - 12x + x - 3 = 4x^{2} - 11x - 3$.'
      },
      {
        id: 'poly-15',
        topicId: 'polynomials',
        prompt: 'Subtract $(4x^{2} - 7x)$ from $(9x^{2} + 2x - 6)$.',
        choices: ['$5x^{2} - 5x - 6$', '$5x^{2} + 9x - 6$', '$-5x^{2} - 9x + 6$', '$13x^{2} - 5x - 6$'],
        correctIndex: 1,
        hint: '"Subtract A from B" means $B - A$: $(9x^{2} + 2x - 6) - (4x^{2} - 7x)$.',
        explanation: '$9x^{2} + 2x - 6 - 4x^{2} + 7x = 5x^{2} + 9x - 6$.'
      },
      {
        id: 'poly-16',
        topicId: 'polynomials',
        prompt: 'Multiply: $(x + 2)(x^{2} - 3x + 4)$',
        choices: [
          '$x^{3} - x^{2} - 2x + 8$',
          '$x^{3} + 5x^{2} - 2x + 8$',
          '$x^{3} - x^{2} + 10x + 8$',
          '$x^{3} - 6x + 8$'
        ],
        correctIndex: 0,
        hint: 'Use a $2 \\times 3$ box: multiply $x$ by each term, then $2$ by each term.',
        explanation: '$x^{3} - 3x^{2} + 4x + 2x^{2} - 6x + 8 = x^{3} - x^{2} - 2x + 8$.'
      },
      {
        id: 'poly-17',
        topicId: 'polynomials',
        prompt: 'Simplify: $(x^{3} + 4x^{2} - 2) + (2x^{3} - 4x^{2} + 7x + 5)$',
        choices: ['$3x^{3} + 7x + 3$', '$3x^{3} + 8x^{2} + 7x + 3$', '$3x^{6} + 7x + 3$', '$2x^{3} + 7x + 3$'],
        correctIndex: 0,
        hint: 'Notice $+4x^{2}$ and $-4x^{2}$ cancel to $0$!',
        explanation: '$(1 + 2)x^{3} + (4 - 4)x^{2} + 7x + (-2 + 5) = 3x^{3} + 7x + 3$.'
      },
      {
        id: 'poly-18',
        topicId: 'polynomials',
        prompt: 'What is the degree of the polynomial $5x^{4} - 3x^{2} + 9x - 1$?',
        choices: ['$1$', '$3$', '$4$', '$5$'],
        correctIndex: 2,
        hint: 'The degree of a polynomial in one variable is the highest exponent on $x$.',
        explanation: 'The highest power of $x$ is $4$ (from $5x^{4}$), so the degree is $4$.'
      },
      {
        id: 'poly-19',
        topicId: 'polynomials',
        prompt: 'Simplify: $2(x + 3)^{2} - (x^{2} - 5)$',
        choices: ['$x^{2} + 12x + 23$', '$x^{2} + 12x + 13$', '$x^{2} + 6x + 23$', '$3x^{2} + 12x + 13$'],
        correctIndex: 0,
        hint: 'Expand $(x + 3)^{2} = x^{2} + 6x + 9$ first, multiply by $2$, then subtract $(x^{2} - 5)$ (flipping signs to $-x^{2} + 5$).',
        explanation: '$2x^{2} + 12x + 18 - x^{2} + 5 = x^{2} + 12x + 23$.'
      },
      {
        id: 'poly-20',
        topicId: 'polynomials',
        prompt: 'Which expression is equivalent to $(4x - 3)(4x + 3)$?',
        choices: ['$16x^{2} - 9$', '$16x^{2} + 9$', '$16x^{2} - 24x - 9$', '$8x^{2} - 9$'],
        correctIndex: 0,
        hint: 'Difference of squares: $(4x)(4x) = 16x^{2}$ and $+12x - 12x = 0$.',
        explanation: '$(4x - 3)(4x + 3) = 16x^{2} + 12x - 12x - 9 = 16x^{2} - 9$.'
      },
      {
        id: 'poly-21',
        topicId: 'polynomials',
        prompt: 'Simplify: $\\frac{2}{3}(3x^{2} - 9x + 6) + \\frac{1}{2}(4x^{2} + 2x - 8)$',
        choices: ['$4x^{2} - 5x$', '$4x^{2} - 5x + 4$', '$4x^{2} - 7x$', '$4x^{2} - 5x - 8$'],
        correctIndex: 0,
        hint: 'Distribute $\\frac{2}{3}$ to get $2x^{2} - 6x + 4$, and $\\frac{1}{2}$ to get $2x^{2} + x - 4$.',
        explanation: '$(2x^{2} + 2x^{2}) + (-6x + x) + (4 - 4) = 4x^{2} - 5x$.'
      },
      {
        id: 'poly-22',
        topicId: 'polynomials',
        prompt: 'Multiply: $-2x^{2}(3x^{2} - 4x + 1)$',
        choices: ['$-6x^{4} + 8x^{3} - 2x^{2}$', '$-6x^{4} - 8x^{3} - 2x^{2}$', '$-6x^{4} + 8x^{2} - 2$', '$-5x^{4} + 6x^{3} - 2x^{2}$'],
        correctIndex: 0,
        hint: 'Watch the negative signs: $(-2x^{2})(-4x) = +8x^{3}$.',
        explanation: '$-6x^{4} + 8x^{3} - 2x^{2}$.'
      },
      {
        id: 'poly-23',
        topicId: 'polynomials',
        prompt: 'An equation is given: $(x - 5)(x + B) = x^{2} + 2x - 35$. What is the value of $B$?',
        choices: ['$B = -7$', '$B = 2$', '$B = 7$', '$B = 10$'],
        correctIndex: 2,
        hint: 'Look at the constant term: $(-5)(B) = -35$.',
        explanation: '$-5B = -35 \\implies B = 7$. Check middle term: $7x - 5x = +2x$.'
      },
      {
        id: 'poly-24',
        topicId: 'polynomials',
        prompt: 'Simplify: $(6x^{2} - 3x + 8) - (6x^{2} - 5x + 2)$',
        choices: ['$2x + 6$', '$-8x + 6$', '$2x + 10$', '$12x^{2} - 8x + 10$'],
        correctIndex: 0,
        hint: 'Flip signs in the second group: $-6x^{2} + 5x - 2$.',
        explanation: '$(6x^{2} - 6x^{2}) + (-3x + 5x) + (8 - 2) = 2x + 6$.'
      },
      {
        id: 'poly-25',
        topicId: 'polynomials',
        prompt: 'Multiply: $(5x - 2)(x - 4)$',
        choices: ['$5x^{2} - 22x + 8$', '$5x^{2} - 18x + 8$', '$5x^{2} - 22x - 8$', '$5x^{2} + 8$'],
        correctIndex: 0,
        hint: 'Diagonal terms are $-20x$ and $-2x$; $(-2)(-4) = +8$.',
        explanation: '$5x^{2} - 20x - 2x + 8 = 5x^{2} - 22x + 8$.'
      },
      {
        id: 'poly-26',
        topicId: 'polynomials',
        prompt: 'A square has side length $(3x - 2)$. Which polynomial represents its area?',
        choices: ['$9x^{2} - 4$', '$9x^{2} - 12x + 4$', '$9x^{2} - 6x + 4$', '$12x - 8$'],
        correctIndex: 1,
        hint: 'Area $= (3x - 2)^{2} = (3x - 2)(3x - 2)$.',
        explanation: '$9x^{2} - 6x - 6x + 4 = 9x^{2} - 12x + 4$.'
      },
      {
        id: 'poly-27',
        topicId: 'polynomials',
        prompt: 'Simplify in standard form: $(4 - 2x + 5x^{2}) + (3x - 7 - x^{2})$',
        choices: ['$4x^{2} + x - 3$', '$4x^{2} - 5x - 3$', '$6x^{2} + x - 3$', '$4x^{2} + x + 11$'],
        correctIndex: 0,
        hint: 'Group $x^{2}$ terms first ($5x^{2} - x^{2}$), then $x$ terms ($-2x + 3x$), then constants ($4 - 7$).',
        explanation: '$4x^{2} + x - 3$.'
      },
      {
        id: 'poly-28',
        topicId: 'polynomials',
        prompt: 'Multiply: $(x - 3)(2x^{2} + x - 5)$',
        choices: [
          '$2x^{3} - 5x^{2} - 8x + 15$',
          '$2x^{3} - 7x^{2} - 8x + 15$',
          '$2x^{3} - 5x^{2} + 2x + 15$',
          '$2x^{3} - 5x^{2} - 8x - 15$'
        ],
        correctIndex: 0,
        hint: '$x(2x^{2} + x - 5) = 2x^{3} + x^{2} - 5x$, and $-3(2x^{2} + x - 5) = -6x^{2} - 3x + 15$.',
        explanation: '$2x^{3} + (1 - 6)x^{2} + (-5 - 3)x + 15 = 2x^{3} - 5x^{2} - 8x + 15$.'
      },
      {
        id: 'poly-29',
        topicId: 'polynomials',
        prompt: 'Simplify: $4(x^{2} - 2x + 1) - 3(2x^{2} - 3x + 2)$',
        choices: ['$-2x^{2} + x - 2$', '$-2x^{2} - 17x - 2$', '$-2x^{2} + x + 10$', '$10x^{2} - 17x + 10$'],
        correctIndex: 0,
        hint: 'Distribute $4$ ($4x^{2} - 8x + 4$) and $-3$ ($-6x^{2} + 9x - 6$).',
        explanation: '$(4 - 6)x^{2} + (-8 + 9)x + (4 - 6) = -2x^{2} + x - 2$.'
      },
      {
        id: 'poly-30',
        topicId: 'polynomials',
        prompt: 'What is the leading coefficient of $7x - 4x^{3} + 9x^{2} + 12$ when written in standard form?',
        choices: ['$7$', '$-4$', '$9$', '$12$'],
        correctIndex: 1,
        hint: 'Standard form puts the highest exponent first: $-4x^{3} + 9x^{2} + 7x + 12$.',
        explanation: 'The term with the highest degree is $-4x^{3}$, so the leading coefficient is $-4$.'
      }
    ]
  },
  {
    id: 'functions',
    number: 4,
    title: 'Functions & Function Notation',
    shortTitle: 'Functions',
    subtitle: 'Function rules, tables, vertical line test & evaluating f(x)',
    enemyTheme: 'Glacier Stalkers',
    playbookStrategy: [
      'A relation is a function if NO $x$-value repeats with a different $y$-value (Vertical Line Test on graphs: hits at most once).',
      'To evaluate $f(a)$, substitute $a$ in for every $x$ in the expression.',
      'To find $x$ when given $f(x) = k$, set the function equal to $k$ and solve (or intersect $y = f(x)$ and $y = k$).'
    ],
    questions: [
      {
        id: 'func-1',
        topicId: 'functions',
        prompt: 'The set of ordered pairs $\\{(1, 3), (2, 4), (5, 6)\\}$ represents a function. Which ordered pair could be added so that it REMAINS a function?',
        choices: ['$(2, 2)$', '$(3, 4)$', '$(5, 7)$', '$(1, 8)$'],
        correctIndex: 1,
        hint: 'Check the $x$-values! Existing $x$-values are $1$, $2$, and $5$. A new pair cannot repeat an $x$-value with a new $y$-value.',
        explanation: '$(3, 4)$ introduces a new $x$-value ($3$). Repeating $y = 4$ is allowed as long as each $x$ has only one $y$.'
      },
      {
        id: 'func-2',
        topicId: 'functions',
        prompt: 'Examine the two tables below. Why is $f(x)$ a function while $g(x)$ is NOT a function?',
        choices: [
          'In $g(x)$, the $x$-value $3$ maps to two different $y$-values ($4$ and $9$)',
          'In $g(x)$, the $y$-value $5$ repeats',
          'In $f(x)$, the $y$-value $7$ appears twice',
          '$f(x)$ has negative numbers'
        ],
        correctIndex: 0,
        hint: 'Check the $x$-column of both tables for any repeated $x$-value paired with different outputs.',
        explanation: 'In $g(x)$, $x = 3$ produces both $4$ and $9$, failing the function rule. In $f(x)$, each $x$ is unique.',
        visual: {
          type: 'table',
          title: 'Comparing Relations f(x) and g(x)',
          headers: ['x', 'f(x)', 'x (for g)', 'g(x)'],
          rows: [
            [-2, 7, 1, 5],
            [0, 3, 3, 4],
            [2, 7, 5, 5],
            [4, 11, 3, 9]
          ]
        }
      },
      {
        id: 'func-3',
        topicId: 'functions',
        prompt: 'A function is given: $f(x) = \\frac{1}{2}x^{2} - 3x + 4$. What is the value of $f(4)$?',
        choices: ['$0$', '$4$', '$8$', '$-4$'],
        correctIndex: 0,
        hint: 'Substitute $4$ for $x$: $\\frac{1}{2}(4)^{2} - 3(4) + 4$. Remember exponents come before multiplying!',
        explanation: '$f(4) = \\frac{1}{2}(16) - 12 + 4 = 8 - 12 + 4 = 0$.'
      },
      {
        id: 'func-4',
        topicId: 'functions',
        prompt: 'For the function $f(x) = \\frac{3}{4}x - 5$, what value of $x$ makes $f(x) = 7$?',
        choices: ['$x = \\frac{1}{4}$', '$x = 9$', '$x = 12$', '$x = 16$'],
        correctIndex: 3,
        hint: 'Set $\\frac{3}{4}x - 5 = 7$. Add $5$ to both sides first, then multiply by $\\frac{4}{3}$.',
        explanation: '$\\frac{3}{4}x = 12 \\implies x = 12 \\cdot \\frac{4}{3} = 16$.'
      },
      {
        id: 'func-5',
        topicId: 'functions',
        prompt: 'Ryan works for a delivery service. The function $P(n) = 12.50n + 45$ calculates his daily pay in dollars when he makes $n$ deliveries. What is $P(8)$?',
        choices: ['$\\$100$', '$\\$135$', '$\\$145$', '$\\$155$'],
        correctIndex: 2,
        hint: 'Plug $n = 8$ into $12.50n + 45$.',
        explanation: '$P(8) = 12.50(8) + 45 = 100 + 45 = \\$145$.'
      },
      {
        id: 'func-6',
        topicId: 'functions',
        prompt: 'Which equation represents $y$ as a function of $x$ (passes the Vertical Line Test)?',
        choices: ['$x = y^{2} + 1$', '$x^{2} + y^{2} = 16$', '$y = 2x^{2} - 5$', '$x = 4$'],
        correctIndex: 2,
        hint: 'A vertical line $x = 4$ or circle $x^{2} + y^{2} = 16$ hits more than one $y$ for a single $x$.',
        explanation: 'Every $x$ in $y = 2x^{2} - 5$ produces exactly one $y$-value, so its graph passes the Vertical Line Test.'
      },
      {
        id: 'func-7',
        topicId: 'functions',
        prompt: 'Which set of ordered pairs does NOT represent a function?',
        choices: [
          '$\\{(0, 5), (1, 5), (2, 5), (3, 5)\\}$',
          '$\\{(-2, 4), (-1, 1), (0, 0), (1, 1)\\}$',
          '$\\{(3, 1), (4, 2), (3, 7), (6, 4)\\}$',
          '$\\{(-4, 8), (0, 2), (4, -4), (8, -10)\\}$'
        ],
        correctIndex: 2,
        hint: 'Look for an $x$-value that appears twice with two different $y$-values.',
        explanation: 'In $\\{(3, 1), (4, 2), (3, 7), (6, 4)\\}$, the $x$-value $3$ repeats with both $1$ and $7$.'
      },
      {
        id: 'func-8',
        topicId: 'functions',
        prompt: 'If $f(x) = -3x + 11$, what is $f(-4)$?',
        choices: ['$-1$', '$1$', '$23$', '$-23$'],
        correctIndex: 2,
        hint: 'Multiply $(-3)(-4)$ carefully before adding $11$.',
        explanation: '$f(-4) = -3(-4) + 11 = 12 + 11 = 23$.'
      },
      {
        id: 'func-9',
        topicId: 'functions',
        prompt: 'Given $g(x) = 2x^{2} - 5x + 1$, evaluate $g(-2)$.',
        choices: ['$-1$', '$3$', '$19$', '$-17$'],
        correctIndex: 2,
        hint: 'Remember $(-2)^{2} = +4$ and $-5(-2) = +10$.',
        explanation: '$g(-2) = 2(4) - 5(-2) + 1 = 8 + 10 + 1 = 19$.'
      },
      {
        id: 'func-10',
        topicId: 'functions',
        prompt: 'For $h(x) = 4x - 9$, what value of $x$ satisfies $h(x) = 19$?',
        choices: ['$x = 2.5$', '$x = 7$', '$x = 10$', '$x = 67$'],
        correctIndex: 1,
        hint: 'Set $4x - 9 = 19$ and solve for $x$.',
        explanation: '$4x = 28 \\implies x = 7$.'
      },
      {
        id: 'func-11',
        topicId: 'functions',
        prompt: 'In the relation $\\{(-3, 4), (0, 2), (5, 4), (k, 9)\\}$, which value of $k$ would prevent it from being a function?',
        choices: ['$k = -2$', '$k = 0$', '$k = 3$', '$k = 7$'],
        correctIndex: 1,
        hint: 'Existing $x$-values are $-3, 0, 5$. Repeating one of these with $y = 9$ breaks the function rule.',
        explanation: 'If $k = 0$, then $(0, 2)$ and $(0, 9)$ give two outputs for $x = 0$, so it is no longer a function.'
      },
      {
        id: 'func-12',
        topicId: 'functions',
        prompt: 'If $f(x) = \\frac{2}{3}x + 8$, what is the value of $f(-6)$?',
        choices: ['$4$', '$6$', '$12$', '$-4$'],
        correctIndex: 0,
        hint: 'Compute $\\frac{2}{3}(-6) = -4$, then add $8$.',
        explanation: '$f(-6) = -4 + 8 = 4$.'
      },
      {
        id: 'func-13',
        topicId: 'functions',
        prompt: 'A tutor charges $C(h) = 35h + 20$ dollars for $h$ hours. How many hours did the tutor work if the bill was $C(h) = \\$160$?',
        choices: ['$3$ hours', '$4$ hours', '$5$ hours', '$6$ hours'],
        correctIndex: 1,
        hint: 'Solve $35h + 20 = 160$.',
        explanation: '$35h = 140 \\implies h = 4$ hours.'
      },
      {
        id: 'func-14',
        topicId: 'functions',
        prompt: 'Which table represents $y$ as a function of $x$?',
        choices: [
          'Table A: $(1,2), (1,4), (2,6)$',
          'Table B: $(2,5), (4,5), (6,5)$',
          'Table C: $(3,1), (5,2), (5,8)$',
          'Table D: $(0,0), (0,3), (2,4)$'
        ],
        correctIndex: 1,
        hint: 'Look for the table with NO repeated $x$-values.',
        explanation: 'In Table B, $x$-values $2, 4, 6$ are all distinct; repeating $y = 5$ is completely valid for a function.'
      },
      {
        id: 'func-15',
        topicId: 'functions',
        prompt: 'Given $f(x) = 3(2)^{x}$, what is the value of $f(4)$?',
        choices: ['$24$', '$36$', '$48$', '$96$'],
        correctIndex: 2,
        hint: 'Calculate $2^{4} = 16$ first, then multiply by $3$.',
        explanation: '$f(4) = 3(2)^{4} = 3(16) = 48$.'
      },
      {
        id: 'func-16',
        topicId: 'functions',
        prompt: 'Let $f(x) = 5x - 3$ and $g(x) = x^{2} + 1$. What is the value of $f(2) + g(3)$?',
        choices: ['$15$', '$17$', '$19$', '$21$'],
        correctIndex: 1,
        hint: 'Evaluate $f(2)$ and $g(3)$ separately, then add the two results.',
        explanation: '$f(2) = 5(2) - 3 = 7$ and $g(3) = 3^{2} + 1 = 10$, so $7 + 10 = 17$.'
      },
      {
        id: 'func-17',
        topicId: 'functions',
        prompt: 'If a vertical line drawn at $x = 2$ intersects a graph at $(2, 3)$ and $(2, -3)$, what can you conclude?',
        choices: [
          'The graph is a linear function',
          'The graph is NOT a function',
          'The graph has slope $2$',
          'The graph passes the Vertical Line Test'
        ],
        correctIndex: 1,
        hint: 'Check the Vertical Line Test rule: more than one hit means...',
        explanation: 'Touching a vertical line twice means $x = 2$ has two different $y$-values, so it fails the Vertical Line Test.'
      },
      {
        id: 'func-18',
        topicId: 'functions',
        prompt: 'For $f(x) = \\frac{5x + 3}{2}$, what is the value of $f(3)$?',
        choices: ['$6$', '$9$', '$12$', '$18$'],
        correctIndex: 1,
        hint: 'Plug in $x = 3$ in the numerator first: $5(3) + 3 = 18$, then divide by $2$.',
        explanation: '$f(3) = \\frac{15 + 3}{2} = \\frac{18}{2} = 9$.'
      },
      {
        id: 'func-19',
        topicId: 'functions',
        prompt: 'In the function table below, what is the missing value for $f(6)$ if $f(x) = \\frac{1}{2}x + 4$?',
        choices: ['$6$', '$7$', '$8$', '$10$'],
        correctIndex: 1,
        hint: 'Evaluate $\\frac{1}{2}(6) + 4$.',
        explanation: '$f(6) = 3 + 4 = 7$.',
        visual: {
          type: 'table',
          title: 'Function Values for f(x) = (1/2)x + 4',
          headers: ['x', 'f(x)'],
          rows: [
            [-2, 3],
            [0, 4],
            [2, 5],
            [6, '?']
          ]
        }
      },
      {
        id: 'func-20',
        topicId: 'functions',
        prompt: 'For the function $f(x) = -2x + 7$, what input $x$ produces $f(x) = -5$?',
        choices: ['$x = -1$', '$x = 1$', '$x = 6$', '$x = 17$'],
        correctIndex: 2,
        hint: 'Solve $-2x + 7 = -5$.',
        explanation: '$-2x = -12 \\implies x = 6$.'
      },
      {
        id: 'func-21',
        topicId: 'functions',
        prompt: 'What is the domain of the discrete function $\\{( -3, 5 ), ( 0, 2 ), ( 4, 5 ), ( 7, -1 )\\}$?',
        choices: [
          '$\\{-1, 2, 5\\}$',
          '$\\{-3, 0, 4, 7\\}$',
          '$\\{-3, -1, 0, 2, 4, 5, 7\\}$',
          'All real numbers'
        ],
        correctIndex: 1,
        hint: 'Domain is the set of all input ($x$) values.',
        explanation: 'Collecting the first coordinates gives the domain $\\{-3, 0, 4, 7\\}$.'
      },
      {
        id: 'func-22',
        topicId: 'functions',
        prompt: 'What is the range of the discrete function $\\{(-2, 4), (1, 7), (3, 4), (6, 10)\\}$?',
        choices: ['$\\{-2, 1, 3, 6\\}$', '$\\{4, 7, 10\\}$', '$\\{4, 10\\}$', '$\\{1, 4, 7, 10\\}$'],
        correctIndex: 1,
        hint: 'Range is the set of all unique output ($y$) values.',
        explanation: 'The $y$-values are $4, 7, 4, 10$, so the range is $\\{4, 7, 10\\}$.'
      },
      {
        id: 'func-23',
        topicId: 'functions',
        prompt: 'Given $f(x) = |2x - 9|$, what is the value of $f(1)$?',
        choices: ['$-7$', '$7$', '$11$', '$-11$'],
        correctIndex: 1,
        hint: 'Compute $2(1) - 9 = -7$, then take the absolute value.',
        explanation: '$f(1) = |-7| = 7$.'
      },
      {
        id: 'func-24',
        topicId: 'functions',
        prompt: 'If $f(x) = \\frac{3}{5}x - 2$, find $x$ when $f(x) = 4$.',
        choices: ['$x = \\frac{2}{5}$', '$x = 6$', '$x = 10$', '$x = 12$'],
        correctIndex: 2,
        hint: 'Solve $\\frac{3}{5}x - 2 = 4$: add $2$, then multiply by $\\frac{5}{3}$.',
        explanation: '$\\frac{3}{5}x = 6 \\implies x = 6 \\cdot \\frac{5}{3} = 10$.'
      },
      {
        id: 'func-25',
        topicId: 'functions',
        prompt: 'A bakery profit function is $P(c) = 3.50c - 42$, where $c$ is cupcakes sold. How many cupcakes must be sold to break even ($P(c) = 0$)?',
        choices: ['$10$', '$12$', '$14$', '$16$'],
        correctIndex: 1,
        hint: 'Set $3.50c - 42 = 0$ and divide $42$ by $3.50$.',
        explanation: '$3.50c = 42 \\implies c = \\frac{42}{3.5} = 12$ cupcakes.'
      },
      {
        id: 'func-26',
        topicId: 'functions',
        prompt: 'Which equation does NOT represent $y$ as a function of $x$?',
        choices: ['$y = 5$', '$y = -3x + 2$', '$y = x^{2} + 4$', '$x = y^{2}$'],
        correctIndex: 3,
        hint: 'In $x = y^{2}$, when $x = 9$, $y$ can be BOTH $3$ and $-3$.',
        explanation: '$x = y^{2}$ is a sideways parabola that fails the Vertical Line Test for $x > 0$.'
      },
      {
        id: 'func-27',
        topicId: 'functions',
        prompt: 'Given $f(x) = x^{2} - \\frac{1}{2}x$, what is $f(3)$ as a fraction?',
        choices: ['$\\frac{15}{2}$', '$\\frac{21}{2}$', '$\\frac{9}{2}$', '$\\frac{17}{2}$'],
        correctIndex: 0,
        hint: 'Compute $3^{2} - \\frac{1}{2}(3) = 9 - \\frac{3}{2}$. Rewrite $9$ as $\\frac{18}{2}$.',
        explanation: '$\\frac{18}{2} - \\frac{3}{2} = \\frac{15}{2}$.'
      },
      {
        id: 'func-28',
        topicId: 'functions',
        prompt: 'If $f(x) = 6 - 4x$, what is the value of $f\\left(\\frac{1}{2}\\right)$?',
        choices: ['$2$', '$4$', '$8$', '$-2$'],
        correctIndex: 1,
        hint: 'Substitute $\\frac{1}{2}$ for $x$: $6 - 4\\left(\\frac{1}{2}\\right)$.',
        explanation: '$f\\left(\\frac{1}{2}\\right) = 6 - 2 = 4$.'
      },
      {
        id: 'func-29',
        topicId: 'functions',
        prompt: 'Using the graph of $f(x)$ shown, what is $f(2)$?',
        choices: ['$-2$', '$0$', '$2$', '$4$'],
        correctIndex: 0,
        hint: 'Find $x = 2$ on the horizontal axis and read the $y$-value of the point on the line.',
        explanation: 'The point $(2, -2)$ lies on the line, so $f(2) = -2$.',
        visual: {
          type: 'coord_graph',
          title: 'Graph of y = f(x)',
          xMin: -2,
          xMax: 4,
          yMin: -4,
          yMax: 6,
          lines: [{ m: -2, b: 2 }],
          points: [
            { x: 0, y: 2, label: '(0,2)' },
            { x: 2, y: -2, label: '(2,-2)' }
          ]
        }
      },
      {
        id: 'func-30',
        topicId: 'functions',
        prompt: 'Ryan’s delivery pay is $P(n) = 12.50n + 45$. If Ryan earned $\\$195$ in one day, how many deliveries $n$ did he make?',
        choices: ['$10$', '$12$', '$14$', '$15$'],
        correctIndex: 1,
        hint: 'Set $12.50n + 45 = 195$, subtract $45$, then divide by $12.50$.',
        explanation: '$12.50n = 150 \\implies n = \\frac{150}{12.5} = 12$ deliveries.'
      }
    ]
  }
];
