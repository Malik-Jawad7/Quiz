// const reactJs = [
//   {
//     id: 1,
//     question: "Why does React batch multiple setState calls?",
//     options: [
//       "To avoid memory leaks",
//       "To reduce unnecessary re-renders",
//       "To update state synchronously",
//       "To stop infinite loops"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 2,
//     question: "What happens if useEffect has no dependency array?",
//     options: [
//       "Runs only once",
//       "Runs only on unmount",
//       "Runs on every render",
//       "Never runs"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 3,
//     question: "Why should keys be unique in React lists?",
//     options: [
//       "For styling elements",
//       "For faster JavaScript execution",
//       "For correct reconciliation of components",
//       "To avoid runtime errors"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 4,
//     question: "What problem does useCallback primarily solve?",
//     options: [
//       "Memory leak",
//       "Unnecessary function re-creation",
//       "State mutation",
//       "DOM manipulation"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 5,
//     question: "Why does updating state with previous state require a function?",
//     options: [
//       "To avoid syntax errors",
//       "Because state updates are asynchronous",
//       "To force re-render",
//       "Because React forbids direct state access"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 6,
//     question: "What happens when state is mutated directly?",
//     options: [
//       "React updates UI faster",
//       "React throws an error",
//       "Component may not re-render",
//       "State becomes immutable"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 7,
//     question: "Which hook persists a mutable value without causing re-render?",
//     options: ["useState", "useEffect", "useRef", "useMemo"],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 8,
//     question: "Why is cleanup function important in useEffect?",
//     options: [
//       "To reset state",
//       "To prevent memory leaks",
//       "To re-render component",
//       "To update props"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 9,
//     question: "What causes infinite re-rendering in React?",
//     options: [
//       "Calling useEffect",
//       "Calling setState unconditionally",
//       "Using props",
//       "Using JSX"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 10,
//     question: "What is the main difference between useMemo and useCallback?",
//     options: [
//       "useMemo returns value, useCallback returns function",
//       "useCallback is faster",
//       "useMemo works only with objects",
//       "No difference"
//     ],
//     correctAnswer: 0,
//     category: "React JS",
//     difficulty: "Hard"
//   },

//   {
//     id: 11,
//     question: "Why does React require pure functions in render?",
//     options: [
//       "To optimize memory",
//       "To ensure predictable UI output",
//       "To reduce bundle size",
//       "To improve API calls"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 12,
//     question: "What happens when props change?",
//     options: [
//       "Component remounts",
//       "Component re-renders",
//       "State resets",
//       "DOM reloads"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 13,
//     question: "Why should side effects not be placed inside render?",
//     options: [
//       "They cause syntax errors",
//       "They break JSX",
//       "They can run multiple times unexpectedly",
//       "They slow compilation"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 14,
//     question: "What problem does React Fragment solve?",
//     options: [
//       "Multiple root elements",
//       "Component styling",
//       "State management",
//       "Event handling"
//     ],
//     correctAnswer: 0,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 15,
//     question: "Why is lifting state up important?",
//     options: [
//       "For better styling",
//       "To share state between components",
//       "To reduce code",
//       "To avoid hooks"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 16,
//     question: "What does React.memo do?",
//     options: [
//       "Prevents re-render if props unchanged",
//       "Stores data permanently",
//       "Improves hooks",
//       "Optimizes DOM"
//     ],
//     correctAnswer: 0,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 17,
//     question: "Why is index as key discouraged?",
//     options: [
//       "It breaks JSX",
//       "It causes slow rendering",
//       "It can cause incorrect UI updates",
//       "It is deprecated"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 18,
//     question: "Which hook helps avoid expensive calculations on every render?",
//     options: ["useState", "useEffect", "useMemo", "useRef"],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 19,
//     question: "What happens when dependency array is empty in useEffect?",
//     options: [
//       "Runs on every render",
//       "Runs once after mount",
//       "Runs on unmount",
//       "Never runs"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 20,
//     question: "Why should state be treated as immutable?",
//     options: [
//       "To improve security",
//       "To allow React to detect changes",
//       "To save memory",
//       "To avoid syntax errors"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },

//   {
//     id: 21,
//     question: "What is the purpose of reconciliation in React?",
//     options: [
//       "To compare old and new Virtual DOM",
//       "To clean memory",
//       "To update props",
//       "To compile JSX"
//     ],
//     correctAnswer: 0,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 22,
//     question: "Why is useEffect preferred over lifecycle methods?",
//     options: [
//       "Less code",
//       "Better performance",
//       "Handles all side effects in one place",
//       "Removes state"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 23,
//     question: "Which scenario requires useRef instead of useState?",
//     options: [
//       "UI updates",
//       "Tracking render count",
//       "Form validation",
//       "Conditional rendering"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 24,
//     question: "What does controlled component mean?",
//     options: [
//       "Uses Redux",
//       "Uses internal DOM state",
//       "Form data controlled by React state",
//       "Stateless component"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 25,
//     question: "Why should effects return a cleanup function?",
//     options: [
//       "To stop rendering",
//       "To reset state",
//       "To remove subscriptions or timers",
//       "To reload page"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 26,
//     question: "What happens if dependency array is incorrect?",
//     options: [
//       "No effect",
//       "Runtime error",
//       "Unexpected behavior or bugs",
//       "Compilation fails"
//     ],
//     correctAnswer: 2,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 27,
//     question: "Why does React encourage composition over inheritance?",
//     options: [
//       "Inheritance is slow",
//       "Composition is more flexible",
//       "Inheritance is deprecated",
//       "JSX requires it"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 28,
//     question: "Which hook helps avoid prop drilling?",
//     options: ["useEffect", "useContext", "useMemo", "useRef"],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 29,
//     question: "Why is strict mode useful in React?",
//     options: [
//       "Improves styling",
//       "Catches potential problems",
//       "Speeds up app",
//       "Reduces bundle size"
//     ],
//     correctAnswer: 1,
//     category: "React JS",
//     difficulty: "Hard"
//   },
//   {
//     id: 30,
//     question: "What is the biggest advantage of functional components?",
//     options: [
//       "Less boilerplate",
//       "Hooks support",
//       "Better readability",
//       "All of the above"
//     ],
//     correctAnswer: 3,
//     category: "React JS",
//     difficulty: "Hard"
//   }
// ];

// export default reactJs;
