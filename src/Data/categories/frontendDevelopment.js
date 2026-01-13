// // src/Data/categories/frontendDevelopment.js
// const frontendDevelopmentQuestions = [
//   /* ================= HTML ================= */
//   {
//     id: 'fe-1',
//     question: 'What is the default display value of a <div>?',
//     options: ["inline", "block", "inline-block", "flex"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-2',
//     question: 'Which HTML attribute is used to improve accessibility?',
//     options: ["alt", "role", "aria-label", "All of these"],
//     correctAnswer: 3,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-3',
//     question: 'What happens if multiple elements have the same id?',
//     options: ["Valid HTML", "Browser ignores duplicates", "Undefined behavior", "Error thrown"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-4',
//     question: 'Which tag is NOT semantic?',
//     options: ["<article>", "<section>", "<div>", "<nav>"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-5',
//     question: 'What does defer do in script tag?',
//     options: ["Executes immediately", "Executes after HTML parsing", "Blocks DOM", "Runs before CSS"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },

//   /* ================= CSS ================= */
//   {
//     id: 'fe-6',
//     question: 'Which has highest specificity?',
//     options: ["div p", ".class p", "#id p", "p"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-7',
//     question: 'What does position: sticky depend on?',
//     options: ["viewport", "parent scroll", "z-index", "display"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-8',
//     question: 'What does z-index work on?',
//     options: ["All elements", "Positioned elements", "Block elements only", "Flex items only"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-9',
//     question: 'Which unit is relative to root element?',
//     options: ["em", "rem", "%", "vh"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-10',
//     question: 'Why transform is preferred for animations?',
//     options: ["Triggers reflow", "Triggers repaint", "Uses GPU", "Blocks JS"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },

//   /* ================= JAVASCRIPT ================= */
//   {
//     id: 'fe-11',
//     question: 'What is the output? console.log([] == ![]);',
//     options: ["true", "false", "Error", "undefined"],
//     correctAnswer: 0,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-12',
//     question: 'What causes memory leaks in JS?',
//     options: ["Unused variables", "Closures", "Unremoved event listeners", "Promises"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-13',
//     question: 'What is event delegation?',
//     options: ["Multiple listeners", "Parent handling child events", "Async handling", "Prevent bubbling"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-14',
//     question: 'What will be logged? console.log(typeof NaN);',
//     options: ["NaN", "number", "undefined", "object"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-15',
//     question: 'Why is JS single-threaded?',
//     options: ["Performance", "One call stack", "One memory heap", "No async support"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },

//   /* ================= REACT ================= */
//   {
//     id: 'fe-16',
//     question: 'Why keys are important in React lists?',
//     options: ["For styling", "For better reconciliation", "For events", "For state update"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-17',
//     question: 'What causes re-render in React?',
//     options: ["Props change", "State change", "Context change", "All of these"],
//     correctAnswer: 3,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-18',
//     question: 'What does useRef NOT do?',
//     options: ["Persist value", "Cause re-render", "Access DOM", "Store mutable value"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-19',
//     question: 'What is React.memo?',
//     options: ["State hook", "Performance optimization", "Side-effect handler", "DOM API"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-20',
//     question: 'Why use useCallback?',
//     options: ["Avoid re-renders", "Cache function reference", "Async calls", "DOM access"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },

//   /* ================= NEXT JS ================= */
//   {
//     id: 'fe-21',
//     question: 'What is the purpose of getStaticProps?',
//     options: ["Client side fetch", "Server side rendering", "Static generation", "Middleware"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-22',
//     question: 'What is hydration in Next.js?',
//     options: ["Data fetching", "CSS loading", "Attaching JS to HTML", "Caching"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-23',
//     question: 'Which rendering runs on every request?',
//     options: ["SSG", "ISR", "SSR", "CSR"],
//     correctAnswer: 2,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-24',
//     question: 'What is middleware used for?',
//     options: ["Styling", "Routing logic", "Data fetching", "Component rendering"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   },
//   {
//     id: 'fe-25',
//     question: 'Which folder enables routing in Next.js?',
//     options: ["/src", "/pages", "/components", "/public"],
//     correctAnswer: 1,
//     category: "Frontend Development",
//     difficulty: "Hard",
//     points: 15
//   }
// ];

// export default frontendDevelopmentQuestions;