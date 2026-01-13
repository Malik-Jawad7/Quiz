// // src/Data/categories/backendDevelopment.js
// const backendDevelopmentQuestions = [
//   {
//     id: 'be-1',
//     question: 'You have a Node.js server handling 10,000 concurrent WebSocket connections. Memory usage keeps increasing despite connection closures. What\'s the most likely memory leak source and how to fix it?',
//     options: [
//       "Event listeners not removed - Use weak references",
//       "Circular references in closures - Implement cleanup functions",
//       "Unclosed database connections - Use connection pooling with timeout",
//       "All of the above with proper profiling"
//     ],
//     correctAnswer: 3,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-2',
//     question: 'Your Node.js microservice processes 1M requests/minute. CPU spikes to 95% during peak. Which optimization provides the biggest performance gain?',
//     options: [
//       "Implement Worker Threads for CPU-intensive tasks",
//       "Add Redis caching layer for frequent queries",
//       "Use cluster module with load balancing",
//       "Optimize V8 engine flags and garbage collection"
//     ],
//     correctAnswer: 2,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-3',
//     question: 'You\'re building a real-time trading platform. Orders must be processed in exact sequence with zero data loss. What architecture ensures transactional integrity?',
//     options: [
//       "Kafka with exactly-once semantics and partitioning",
//       "RabbitMQ with transactional queues and dead-letter exchanges",
//       "Redis Streams with consumer groups and acknowledgment",
//       "PostgreSQL LISTEN/NOTIFY with two-phase commit"
//     ],
//     correctAnswer: 0,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-4',
//     question: 'Your Node.js app uses 50+ npm packages. Security scan reveals critical vulnerabilities in deep dependencies. What\'s the safest update strategy?',
//     options: [
//       "Delete package-lock.json and npm install",
//       "Use npm audit fix --force with staging",
//       "Implement dependency locking with Snyk/WhiteSource",
//       "Manual patching with patch-package and verification"
//     ],
//     correctAnswer: 2,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-5',
//     question: 'Node.js server crashes with "JavaScript heap out of memory" at 1.4GB. The app handles large file uploads. What\'s the optimal memory management strategy?',
//     options: [
//       "Increase --max-old-space-size to 4GB",
//       "Stream files directly to cloud storage",
//       "Implement chunked processing with buffers",
//       "Use external memory store with LRU eviction"
//     ],
//     correctAnswer: 1,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-6',
//     question: 'You need to implement rate limiting that works across 10 load-balanced servers. Limit: 100 requests/minute per IP. What\'s the distributed solution?',
//     options: [
//       "Redis with sliding window algorithm",
//       "NGINX upstream with limit_req module",
//       "Database counter with transaction locking",
//       "API Gateway with built-in rate limiting"
//     ],
//     correctAnswer: 0,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-7',
//     question: 'Your Node.js service calls 5 external APIs. One API has 99% SLA but occasionally times out. How do you ensure overall system reliability?',
//     options: [
//       "Circuit breaker with fallback responses",
//       "Exponential backoff retry with jitter",
//       "Bulkhead pattern with separate thread pools",
//       "All of the above with monitoring"
//     ],
//     correctAnswer: 3,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-8',
//     question: 'You\'re migrating from JavaScript to TypeScript in a 50K LOC Node.js project. What migration strategy minimizes disruption?',
//     options: [
//       "Gradual migration with allowJs and incremental checking",
//       "Complete rewrite with new architecture",
//       "Dual build system during transition",
//       "Type declaration files only for public APIs"
//     ],
//     correctAnswer: 0,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-9',
//     question: 'Node.js app uses async/await extensively. Under heavy load, unhandled promise rejections crash the server. What\'s the comprehensive error handling strategy?',
//     options: [
//       "Global unhandledRejection listener with logging",
//       "Async wrapper with try-catch for all routes",
//       "Process manager with automatic restart",
//       "Structured error boundaries with monitoring"
//     ],
//     correctAnswer: 3,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   },
//   {
//     id: 'be-10',
//     question: 'You need to process 100GB CSV files in Node.js. Memory is limited to 2GB. What\'s the streaming solution?',
//     options: [
//       "csv-parser with fs.createReadStream",
//       "Worker Threads with shared buffers",
//       "External sorting with temporary files",
//       "Database bulk import with streaming"
//     ],
//     correctAnswer: 0,
//     category: "Backend Development",
//     difficulty: "Hard",
//     points: 25
//   }
// ];

// export default backendDevelopmentQuestions;