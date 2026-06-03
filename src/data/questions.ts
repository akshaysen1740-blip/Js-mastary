export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Category = 'Arrays' | 'Strings' | 'Objects' | 'Functions' | 'Async' | 'Closures' | 'Prototypes' | 'DOM' | 'Algorithms' | 'Design Patterns';

export interface TestCase {
  input: string;
  expected: string;
  description: string;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Question {
  id: number;
  slug: string;
  title: string;
  difficulty: Difficulty;
  category: Category;
  tags: string[];
  description: string;
  constraints: string[];
  examples: Example[];
  testCases: TestCase[];
  starterCode: string;
  solutionHint?: string;
  acceptance: number;
}

export const questions: Question[] = [
  {
    id: 1,
    slug: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Hash Map'],
    acceptance: 92,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      '2 ≤ nums.length ≤ 10⁴',
      '-10⁹ ≤ nums[i] ≤ 10⁹',
      '-10⁹ ≤ target ≤ 10⁹',
      'Only one valid answer exists.'
    ],
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]' },
    ],
    testCases: [
      { input: 'twoSum([2,7,11,15], 9)', expected: '[0,1]', description: 'Basic case' },
      { input: 'twoSum([3,2,4], 6)', expected: '[1,2]', description: 'Non-sequential solution' },
      { input: 'twoSum([3,3], 6)', expected: '[0,1]', description: 'Duplicate values' },
    ],
    starterCode: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Your solution here
}`,
    solutionHint: 'Use a hash map to store complements. For each number, check if its complement exists in the map.'
  },
  {
    id: 2,
    slug: 'flatten-array',
    title: 'Flatten Nested Array',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Recursion', 'Reduce'],
    acceptance: 78,
    description: `Write a function \`flatten\` that takes a deeply nested array and returns a flat array containing all the values.

The function should handle **arbitrary depth** of nesting. Do not use the built-in \`Array.prototype.flat()\` method.`,
    constraints: [
      '0 ≤ array.length ≤ 10⁴',
      'Elements can be numbers, strings, or nested arrays',
      'Nesting depth can be arbitrary (up to 100 levels)',
      'Do NOT use Array.flat() or Array.flatMap()'
    ],
    examples: [
      { input: '[1, [2, 3], [4, [5, 6]]]', output: '[1, 2, 3, 4, 5, 6]' },
      { input: '[[1, [2]], [3, [4, [5]]]]', output: '[1, 2, 3, 4, 5]' },
      { input: '[]', output: '[]', explanation: 'Empty array returns empty array' },
    ],
    testCases: [
      { input: 'flatten([1, [2, 3], [4, [5, 6]]])', expected: '[1,2,3,4,5,6]', description: 'Two-level nesting' },
      { input: 'flatten([[1, [2]], [3, [4, [5]]]])', expected: '[1,2,3,4,5]', description: 'Deep nesting' },
      { input: 'flatten([])', expected: '[]', description: 'Empty array' },
      { input: 'flatten([1, 2, 3])', expected: '[1,2,3]', description: 'Already flat' },
    ],
    starterCode: `/**
 * @param {any[]} arr
 * @return {any[]}
 */
function flatten(arr) {
  // Your solution here
}`,
  },
  {
    id: 3,
    slug: 'debounce',
    title: 'Implement Debounce',
    difficulty: 'Medium',
    category: 'Functions',
    tags: ['Closure', 'Higher-Order Functions', 'setTimeout'],
    acceptance: 71,
    description: `Implement a \`debounce\` function that delays invoking the provided function until after \`wait\` milliseconds have elapsed since the last time the debounced function was invoked.

This is a fundamental utility function used in real-world applications to limit the rate at which a function can fire — for example, handling search input or window resize events.`,
    constraints: [
      'func is a function',
      '0 ≤ wait ≤ 10000 (milliseconds)',
      'The debounced function should return a cancel method',
      'Preserve the correct `this` context and arguments'
    ],
    examples: [
      {
        input: 'const debounced = debounce(log, 300)\ndebounced() // called at t=0\ndebounced() // called at t=100\ndebounced() // called at t=200',
        output: '// log is called once at t=500',
        explanation: 'Only the last call matters; fires 300ms after final invocation'
      }
    ],
    testCases: [
      { input: 'debounce(() => "called", 100)', expected: '[Function]', description: 'Returns a function' },
      { input: 'typeof debounce(()=>{}, 100)', expected: '"function"', description: 'Return type check' },
    ],
    starterCode: `/**
 * @param {Function} func
 * @param {number} wait
 * @return {Function}
 */
function debounce(func, wait) {
  // Your solution here
}`,
    solutionHint: 'Use a closure to hold a timer reference. Clear the timer on each call and set a new one.'
  },
  {
    id: 4,
    slug: 'throttle',
    title: 'Implement Throttle',
    difficulty: 'Medium',
    category: 'Functions',
    tags: ['Closure', 'Higher-Order Functions', 'Performance'],
    acceptance: 68,
    description: `Implement a \`throttle\` function that ensures a given function is called **at most once** per specified time interval.

Unlike debounce (which delays until activity stops), throttle guarantees regular execution. It's ideal for scroll events, mousemove, and API rate limiting.`,
    constraints: [
      'func is a callable function',
      '1 ≤ limit ≤ 10000 (milliseconds)',
      'First call should execute immediately',
      'Subsequent calls within limit should be ignored'
    ],
    examples: [
      {
        input: 'const throttled = throttle(log, 1000)\nthrottled() // t=0: fires\nthrottled() // t=200: skipped\nthrottled() // t=1200: fires',
        output: '// fires at t=0 and t=1200',
      }
    ],
    testCases: [
      { input: 'typeof throttle(()=>{}, 100)', expected: '"function"', description: 'Returns a function' },
    ],
    starterCode: `/**
 * @param {Function} func
 * @param {number} limit
 * @return {Function}
 */
function throttle(func, limit) {
  // Your solution here
}`,
  },
  {
    id: 5,
    slug: 'promise-all',
    title: 'Implement Promise.all',
    difficulty: 'Hard',
    category: 'Async',
    tags: ['Promise', 'Async', 'Error Handling'],
    acceptance: 55,
    description: `Implement your own version of \`Promise.all\` called \`myPromiseAll\`.

It takes an array of promises and returns a new promise that:
- Resolves when **all** promises resolve, with an array of results in the same order
- Rejects immediately when **any** promise rejects, with that rejection reason

This tests your deep understanding of the Promise specification and async control flow.`,
    constraints: [
      'Input is an array of Promises (or values)',
      'Results must maintain input order, not resolution order',
      'If input array is empty, resolve with []',
      'Non-promise values should be treated as resolved promises'
    ],
    examples: [
      {
        input: 'myPromiseAll([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)])',
        output: 'Promise resolves to [1, 2, 3]'
      },
      {
        input: 'myPromiseAll([Promise.resolve(1), Promise.reject("err"), Promise.resolve(3)])',
        output: 'Promise rejects with "err"'
      },
    ],
    testCases: [
      { input: 'myPromiseAll([])', expected: 'Promise<[]>', description: 'Empty array' },
      { input: 'myPromiseAll([1, 2, 3])', expected: 'Promise<[1,2,3]>', description: 'Non-promise values' },
    ],
    starterCode: `/**
 * @param {Promise[]} promises
 * @return {Promise}
 */
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    // Your solution here
  });
}`,
    solutionHint: 'Track resolved count with a counter. Store results by index to preserve order.'
  },
  {
    id: 6,
    slug: 'deep-clone',
    title: 'Deep Clone Object',
    difficulty: 'Medium',
    category: 'Objects',
    tags: ['Object', 'Recursion', 'JSON'],
    acceptance: 74,
    description: `Implement a \`deepClone\` function that creates a true deep copy of an object, including nested objects and arrays.

The clone must be completely independent — modifying the clone should not affect the original, and vice versa. Handle edge cases like circular references, Date objects, null values, and arrays.`,
    constraints: [
      'Handle nested objects and arrays',
      'Handle null, undefined, primitives',
      'Handle Date objects (clone as new Date)',
      'Do NOT use JSON.parse(JSON.stringify()) — handle edge cases it misses',
      'Do not handle functions or class instances'
    ],
    examples: [
      {
        input: 'deepClone({ a: 1, b: { c: [1,2,3] } })',
        output: '{ a: 1, b: { c: [1,2,3] } }',
        explanation: 'Returns an independent deep copy'
      },
    ],
    testCases: [
      { input: 'deepClone(null)', expected: 'null', description: 'Null input' },
      { input: 'deepClone({ a: 1 }) === { a: 1 }', expected: 'false', description: 'Returns new reference' },
      { input: 'JSON.stringify(deepClone({ a: { b: 2 } }))', expected: '{"a":{"b":2}}', description: 'Deep equality' },
    ],
    starterCode: `/**
 * @param {any} obj
 * @return {any}
 */
function deepClone(obj) {
  // Your solution here
}`,
  },
  {
    id: 7,
    slug: 'curry',
    title: 'Implement Curry',
    difficulty: 'Hard',
    category: 'Functions',
    tags: ['Closure', 'Functional Programming', 'Higher-Order Functions'],
    acceptance: 49,
    description: `Implement a \`curry\` function that transforms a function of multiple arguments into a sequence of functions, each taking a single argument.

The curried function should be able to accept arguments one at a time OR all at once. This is a core concept in functional programming.`,
    constraints: [
      'Support functions with any number of arguments',
      'Support partial application (multiple args at once)',
      'Use fn.length to determine arity',
      'Return the result when all arguments are provided'
    ],
    examples: [
      {
        input: 'const add = curry((a, b, c) => a + b + c)\nadd(1)(2)(3)',
        output: '6',
      },
      {
        input: 'add(1, 2)(3)',
        output: '6',
        explanation: 'Supports multiple args at once'
      },
    ],
    testCases: [
      { input: 'curry((a,b) => a+b)(1)(2)', expected: '3', description: 'Two arg curry' },
      { input: 'curry((a,b,c) => a+b+c)(1,2)(3)', expected: '6', description: 'Partial application' },
      { input: 'curry((a,b,c) => a*b*c)(2)(3)(4)', expected: '24', description: 'Multiplication' },
    ],
    starterCode: `/**
 * @param {Function} fn
 * @return {Function}
 */
function curry(fn) {
  // Your solution here
}`,
    solutionHint: 'Return a function that collects args until fn.length is met, then call fn with all args.'
  },
  {
    id: 8,
    slug: 'memoize',
    title: 'Implement Memoize',
    difficulty: 'Medium',
    category: 'Functions',
    tags: ['Cache', 'Closure', 'Performance', 'Higher-Order Functions'],
    acceptance: 76,
    description: `Implement a \`memoize\` function that caches the result of expensive function calls and returns the cached result when the same inputs occur again.

Memoization is a key optimization technique in JavaScript. Your implementation should handle functions with multiple arguments.`,
    constraints: [
      'Cache results based on all arguments',
      'Arguments are JSON-serializable primitives',
      'Original function context should be preserved',
      'Cache should persist across calls'
    ],
    examples: [
      {
        input: 'const memoAdd = memoize((a, b) => a + b)\nmemoAdd(1, 2) // computed\nmemoAdd(1, 2) // from cache',
        output: '3 (both times)',
        explanation: 'Second call returns cached result without recomputing'
      },
    ],
    testCases: [
      { input: 'memoize((a,b) => a+b)(2,3)', expected: '5', description: 'Basic memoization' },
      { input: 'memoize((x) => x*x)(4)', expected: '16', description: 'Single argument' },
    ],
    starterCode: `/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
  // Your solution here
}`,
  },
  {
    id: 9,
    slug: 'event-emitter',
    title: 'Implement EventEmitter',
    difficulty: 'Medium',
    category: 'Design Patterns',
    tags: ['Observer Pattern', 'OOP', 'Events'],
    acceptance: 66,
    description: `Implement an \`EventEmitter\` class with the following methods:

- \`on(event, listener)\` — Register a listener for an event
- \`off(event, listener)\` — Remove a listener for an event
- \`emit(event, ...args)\` — Trigger all listeners for an event with arguments
- \`once(event, listener)\` — Register a listener that fires only once

This is the foundation of Node.js's event system and the Observer pattern.`,
    constraints: [
      'Support multiple listeners per event',
      'once() listeners auto-remove after first call',
      'off() should correctly identify and remove the listener',
      'emit() passes all arguments to each listener',
      'Return `this` from on/off/once for chaining'
    ],
    examples: [
      {
        input: `const emitter = new EventEmitter()
emitter.on('click', (x) => console.log(x))
emitter.emit('click', 42)`,
        output: '42',
      },
    ],
    testCases: [
      { input: 'new EventEmitter() instanceof EventEmitter', expected: 'true', description: 'Creates instance' },
      { input: 'typeof new EventEmitter().on', expected: '"function"', description: 'Has on method' },
      { input: 'typeof new EventEmitter().emit', expected: '"function"', description: 'Has emit method' },
    ],
    starterCode: `class EventEmitter {
  constructor() {
    // Your solution here
  }

  on(event, listener) {
    // Your solution here
    return this;
  }

  off(event, listener) {
    // Your solution here
    return this;
  }

  emit(event, ...args) {
    // Your solution here
    return this;
  }

  once(event, listener) {
    // Your solution here
    return this;
  }
}`,
  },
  {
    id: 10,
    slug: 'lru-cache',
    title: 'LRU Cache',
    difficulty: 'Hard',
    category: 'Design Patterns',
    tags: ['Map', 'Linked List', 'Cache', 'OOP'],
    acceptance: 42,
    description: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the \`LRUCache\` class:
- \`LRUCache(capacity)\` — Initialize with positive size capacity
- \`get(key)\` — Return the value if key exists, else -1. Mark as recently used.
- \`put(key, value)\` — Insert or update the key. Evict LRU item if at capacity.

Both \`get\` and \`put\` must run in **O(1)** average time.`,
    constraints: [
      '1 ≤ capacity ≤ 3000',
      '0 ≤ key ≤ 10⁴',
      '0 ≤ value ≤ 10⁵',
      'Both get and put must be O(1)',
      'At most 2×10⁵ calls will be made'
    ],
    examples: [
      {
        input: `const lru = new LRUCache(2)
lru.put(1, 1)
lru.put(2, 2)
lru.get(1)   // returns 1
lru.put(3, 3) // evicts key 2
lru.get(2)   // returns -1 (evicted)`,
        output: '[null, null, 1, null, -1]',
      },
    ],
    testCases: [
      { input: 'new LRUCache(1).get(1)', expected: '-1', description: 'Get from empty cache' },
    ],
    starterCode: `/**
 * @param {number} capacity
 */
class LRUCache {
  constructor(capacity) {
    // Your solution here
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    // Your solution here
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    // Your solution here
  }
}`,
    solutionHint: 'Use a Map (ordered by insertion) + move keys to end on access. O(1) with Map.'
  },
  {
    id: 11,
    slug: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    category: 'Algorithms',
    tags: ['Binary Search', 'Array', 'Divide & Conquer'],
    acceptance: 88,
    description: `Implement binary search on a **sorted** array of integers.

Given a sorted (ascending) array of distinct integers \`nums\` and a \`target\` value, return the index if the target is found. If not, return \`-1\`.

You must write an algorithm with **O(log n)** runtime complexity.`,
    constraints: [
      '1 ≤ nums.length ≤ 10⁴',
      '-10⁴ < nums[i], target < 10⁴',
      'All integers in nums are unique',
      'nums is sorted in ascending order'
    ],
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists at index 4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist' },
    ],
    testCases: [
      { input: 'binarySearch([-1,0,3,5,9,12], 9)', expected: '4', description: 'Target found' },
      { input: 'binarySearch([-1,0,3,5,9,12], 2)', expected: '-1', description: 'Target not found' },
      { input: 'binarySearch([5], 5)', expected: '0', description: 'Single element' },
    ],
    starterCode: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function binarySearch(nums, target) {
  // Your solution here
}`,
  },
  {
    id: 12,
    slug: 'group-by',
    title: 'Implement Array.groupBy',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Object', 'Prototype'],
    acceptance: 85,
    description: `Implement a \`groupBy\` function (similar to lodash's _.groupBy) that groups array elements by the result of a callback function.

The function should return an object where keys are the callback results and values are arrays of elements that produced that key.`,
    constraints: [
      '0 ≤ arr.length ≤ 10⁵',
      'fn is a pure function returning a string or number',
      'Maintain original element order within each group',
      'Do not modify the original array'
    ],
    examples: [
      {
        input: "groupBy([6.1, 4.2, 6.3], Math.floor)",
        output: "{ 4: [4.2], 6: [6.1, 6.3] }",
      },
      {
        input: "groupBy(['one', 'two', 'three'], x => x.length)",
        output: "{ 3: ['one', 'two'], 5: ['three'] }",
      },
    ],
    testCases: [
      { input: "JSON.stringify(groupBy([1,2,3,4], x => x % 2 === 0 ? 'even' : 'odd'))", expected: '{"odd":[1,3],"even":[2,4]}', description: 'Group by even/odd' },
      { input: "groupBy([], x => x)", expected: '{}', description: 'Empty array' },
    ],
    starterCode: `/**
 * @param {any[]} arr
 * @param {Function} fn
 * @return {Object}
 */
function groupBy(arr, fn) {
  // Your solution here
}`,
  },
  {
    id: 13,
    slug: 'compose',
    title: 'Function Composition',
    difficulty: 'Medium',
    category: 'Functions',
    tags: ['Functional Programming', 'Higher-Order Functions', 'Reduce'],
    acceptance: 72,
    description: `Implement a \`compose\` function that takes multiple functions as arguments and returns a new function that applies them from **right to left**.

Also implement a \`pipe\` function that applies functions from **left to right**.

This is a core concept in functional programming — composing small, pure functions into larger ones.`,
    constraints: [
      'compose(f, g, h)(x) should equal f(g(h(x)))',
      'pipe(f, g, h)(x) should equal h(g(f(x)))',
      'Each function takes exactly one argument',
      'Handle case of zero or one function'
    ],
    examples: [
      {
        input: 'const double = x => x * 2\nconst addOne = x => x + 1\ncompose(double, addOne)(5)',
        output: '12',
        explanation: 'addOne(5) = 6, double(6) = 12'
      },
      {
        input: 'pipe(double, addOne)(5)',
        output: '11',
        explanation: 'double(5) = 10, addOne(10) = 11'
      },
    ],
    testCases: [
      { input: 'compose(x => x*2, x => x+1)(5)', expected: '12', description: 'Two function compose' },
      { input: 'pipe(x => x*2, x => x+1)(5)', expected: '11', description: 'Two function pipe' },
      { input: 'compose(x => x)(42)', expected: '42', description: 'Identity' },
    ],
    starterCode: `/**
 * @param {...Function} fns
 * @return {Function}
 */
function compose(...fns) {
  // Your solution here
}

function pipe(...fns) {
  // Your solution here
}`,
  },
  {
    id: 14,
    slug: 'promise-race',
    title: 'Implement Promise.race',
    difficulty: 'Medium',
    category: 'Async',
    tags: ['Promise', 'Async', 'Concurrency'],
    acceptance: 63,
    description: `Implement your own version of \`Promise.race\` called \`myPromiseRace\`.

It takes an iterable of promises and returns a new promise that settles (resolves or rejects) as soon as **the first** promise in the iterable settles, with that value or reason.

If the input is empty, the returned promise remains forever pending.`,
    constraints: [
      'Input is an array/iterable of Promises',
      'Non-promise values settle immediately',
      'First settled promise wins (resolve or reject)',
      'Empty array = forever pending promise'
    ],
    examples: [
      {
        input: `myPromiseRace([
  new Promise(res => setTimeout(() => res('slow'), 500)),
  new Promise(res => setTimeout(() => res('fast'), 100)),
])`,
        output: "Resolves with 'fast'",
      },
    ],
    testCases: [
      { input: 'myPromiseRace([Promise.resolve(1), Promise.resolve(2)])', expected: 'Promise<1>', description: 'First resolve wins' },
    ],
    starterCode: `/**
 * @param {Promise[]} promises
 * @return {Promise}
 */
function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    // Your solution here
  });
}`,
  },
  {
    id: 15,
    slug: 'linked-list',
    title: 'Implement Linked List',
    difficulty: 'Medium',
    category: 'Algorithms',
    tags: ['Linked List', 'OOP', 'Data Structures'],
    acceptance: 61,
    description: `Implement a singly **Linked List** class with the following operations:

- \`push(val)\` — Append to the end
- \`pop()\` — Remove and return the last element  
- \`shift()\` — Remove and return the first element
- \`unshift(val)\` — Prepend to the front
- \`get(index)\` — Return node at index
- \`set(index, val)\` — Update value at index
- \`toArray()\` — Convert to array

All operations except \`get\` should be **O(1)** where possible.`,
    constraints: [
      '0 ≤ val ≤ 10⁵',
      '0 ≤ index < length',
      'get() returns null if index is out of bounds',
      'pop() and shift() return undefined if list is empty'
    ],
    examples: [
      {
        input: `const list = new LinkedList()
list.push(1).push(2).push(3)
list.toArray()`,
        output: '[1, 2, 3]',
      },
    ],
    testCases: [
      { input: 'new LinkedList().toArray()', expected: '[]', description: 'Empty list' },
      { input: 'new LinkedList().push(1).push(2).toArray()', expected: '[1,2]', description: 'Push elements' },
    ],
    starterCode: `class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(val) {
    // Your solution here
    return this;
  }

  pop() {
    // Your solution here
  }

  shift() {
    // Your solution here
  }

  unshift(val) {
    // Your solution here
    return this;
  }

  get(index) {
    // Your solution here
  }

  set(index, val) {
    // Your solution here
  }

  toArray() {
    // Your solution here
  }
}`,
  },
  {
    id: 16,
    slug: 'prototype-inheritance',
    title: 'Prototype Chain & Inheritance',
    difficulty: 'Medium',
    category: 'Prototypes',
    tags: ['Prototype', 'Inheritance', 'OOP', 'Class'],
    acceptance: 69,
    description: `Implement classical inheritance in JavaScript using **both** the prototype-based approach and the ES6 class syntax.

Create an \`Animal\` base class with a \`name\` property and a \`speak()\` method. Then create a \`Dog\` class that extends \`Animal\`, overrides \`speak()\`, and adds a \`fetch()\` method.

Demonstrate your understanding of the prototype chain by implementing the same behavior both ways.`,
    constraints: [
      'Dog must inherit from Animal using both approaches',
      'speak() in Dog should call super.speak() as part of response',
      'fetch() should return a string',
      'instanceof checks must work correctly'
    ],
    examples: [
      {
        input: `const dog = new Dog('Rex')
dog.speak()`,
        output: "'Rex says: Woof!'",
      },
      {
        input: 'dog instanceof Animal',
        output: 'true',
      },
    ],
    testCases: [
      { input: 'new Dog("Rex") instanceof Dog', expected: 'true', description: 'instanceof Dog' },
      { input: 'new Dog("Rex") instanceof Animal', expected: 'true', description: 'instanceof Animal (inheritance)' },
      { input: 'new Dog("Rex").speak()', expected: '"Rex says: Woof!"', description: 'speak() override' },
    ],
    starterCode: `// ES6 Class approach
class Animal {
  constructor(name) {
    // Your solution here
  }

  speak() {
    // Your solution here
  }
}

class Dog extends Animal {
  constructor(name) {
    // Your solution here
  }

  speak() {
    // Your solution here
  }

  fetch() {
    // Your solution here
  }
}`,
  },
  {
    id: 17,
    slug: 'async-queue',
    title: 'Async Task Queue',
    difficulty: 'Hard',
    category: 'Async',
    tags: ['Queue', 'Async/Await', 'Concurrency Control'],
    acceptance: 38,
    description: `Implement an \`AsyncQueue\` class that processes async tasks with a **concurrency limit**.

The queue accepts tasks (functions returning Promises) and processes them, ensuring at most \`concurrency\` tasks run simultaneously. When a task finishes, the next queued task starts automatically.

This is the core of libraries like p-limit and is used in real production systems.`,
    constraints: [
      '1 ≤ concurrency ≤ 10',
      'Tasks are async functions returning Promises',
      'Process tasks in FIFO order',
      'Emit "drain" event when all tasks complete',
      'add() should return a Promise for the task result'
    ],
    examples: [
      {
        input: `const queue = new AsyncQueue({ concurrency: 2 })
queue.add(() => fetch('/api/1'))
queue.add(() => fetch('/api/2'))
queue.add(() => fetch('/api/3')) // waits for slot`,
        output: '// At most 2 requests run simultaneously',
      },
    ],
    testCases: [
      { input: 'new AsyncQueue({ concurrency: 2 }) instanceof AsyncQueue', expected: 'true', description: 'Creates instance' },
    ],
    starterCode: `class AsyncQueue {
  /**
   * @param {{ concurrency: number }} options
   */
  constructor({ concurrency = 1 } = {}) {
    // Your solution here
  }

  /**
   * @param {() => Promise<any>} task
   * @return {Promise<any>}
   */
  add(task) {
    // Your solution here
  }
}`,
  },
  {
    id: 18,
    slug: 'object-assign-deep',
    title: 'Deep Merge Objects',
    difficulty: 'Medium',
    category: 'Objects',
    tags: ['Object', 'Recursion', 'Spread'],
    acceptance: 70,
    description: `Implement a \`deepMerge\` function that recursively merges two or more objects.

Unlike \`Object.assign\` (which is shallow), deep merge should recursively combine nested object properties. Arrays should be concatenated (not replaced).`,
    constraints: [
      'Handle arbitrary nesting depth',
      'Array values should be concatenated',
      'Later object properties overwrite earlier ones for primitives',
      'Nested objects are recursively merged (not replaced)',
      'Handle null and undefined gracefully'
    ],
    examples: [
      {
        input: `deepMerge(
  { a: 1, b: { x: 1, y: 2 } },
  { b: { y: 10, z: 3 }, c: 3 }
)`,
        output: '{ a: 1, b: { x: 1, y: 10, z: 3 }, c: 3 }',
      },
    ],
    testCases: [
      { input: 'deepMerge({ a: 1 }, { b: 2 })', expected: '{"a":1,"b":2}', description: 'Basic merge' },
      { input: 'deepMerge({ a: { x: 1 } }, { a: { y: 2 } })', expected: '{"a":{"x":1,"y":2}}', description: 'Deep merge' },
    ],
    starterCode: `/**
 * @param {...Object} objects
 * @return {Object}
 */
function deepMerge(...objects) {
  // Your solution here
}`,
  },
  {
    id: 19,
    slug: 'virtual-dom',
    title: 'Mini Virtual DOM',
    difficulty: 'Hard',
    category: 'DOM',
    tags: ['DOM', 'Recursion', 'Algorithms', 'React Internals'],
    acceptance: 31,
    description: `Implement a minimal Virtual DOM system with two functions:

1. \`createElement(tag, props, ...children)\` — Creates a virtual DOM node (plain object)
2. \`render(vnode)\` — Converts a virtual DOM node into a real DOM element
3. \`diff(oldVNode, newVNode)\` — Returns a patch describing what changed

This is a simplified version of what React, Vue, and Preact do internally. Understanding this will deepen your knowledge of modern frontend frameworks.`,
    constraints: [
      'vnode is a plain object { tag, props, children }',
      'props can include event handlers (onClick, etc.)',
      'children can be strings or vnodes',
      'diff() should return operations: ADD, REMOVE, REPLACE, UPDATE_PROPS'
    ],
    examples: [
      {
        input: `const vnode = createElement('div', { class: 'box' },
  createElement('h1', null, 'Hello'),
  'World'
)`,
        output: '{ tag: "div", props: { class: "box" }, children: [...] }',
      },
    ],
    testCases: [
      { input: 'createElement("div", null).tag', expected: '"div"', description: 'Creates vnode with tag' },
      { input: 'createElement("div", { id: "x" }).props.id', expected: '"x"', description: 'Props assigned' },
    ],
    starterCode: `/**
 * @param {string} tag
 * @param {Object|null} props
 * @param {...any} children
 * @return {Object}
 */
function createElement(tag, props, ...children) {
  // Your solution here
}

/**
 * @param {Object} vnode
 * @return {HTMLElement}
 */
function render(vnode) {
  // Your solution here
}`,
  },
  {
    id: 20,
    slug: 'observable',
    title: 'Implement Observable (RxJS)',
    difficulty: 'Hard',
    category: 'Design Patterns',
    tags: ['Observer Pattern', 'Functional', 'Async', 'RxJS'],
    acceptance: 28,
    description: `Implement a minimal \`Observable\` class (inspired by RxJS) that supports the Observer pattern for handling async data streams.

Your Observable should support:
- \`subscribe(observer)\` — Start the stream, returns a subscription with \`unsubscribe()\`
- \`map(fn)\` — Transform values
- \`filter(fn)\` — Filter values
- \`take(n)\` — Take only first n values

This teaches the fundamentals of reactive programming.`,
    constraints: [
      'Observer has next(), error(), and complete() methods',
      'Errors should call error() and stop the stream',
      'complete() signals end of stream',
      'unsubscribe() should stop future emissions',
      'Operators (map, filter) return new Observables'
    ],
    examples: [
      {
        input: `new Observable(observer => {
  observer.next(1)
  observer.next(2)
  observer.complete()
}).subscribe({ next: v => console.log(v) })`,
        output: '1\n2',
      },
    ],
    testCases: [
      { input: 'new Observable(() => {}) instanceof Observable', expected: 'true', description: 'Creates instance' },
    ],
    starterCode: `class Observable {
  constructor(subscribeFn) {
    this._subscribeFn = subscribeFn;
  }

  subscribe(observer) {
    // Your solution here
  }

  map(fn) {
    // Your solution here
  }

  filter(fn) {
    // Your solution here
  }

  take(n) {
    // Your solution here
  }
}`,
  },
];

export const getDifficultyColor = (difficulty: Difficulty): string => {
  switch (difficulty) {
    case 'Easy': return 'text-emerald-400';
    case 'Medium': return 'text-amber-400';
    case 'Hard': return 'text-rose-400';
  }
};

export const getDifficultyBg = (difficulty: Difficulty): string => {
  switch (difficulty) {
    case 'Easy': return 'bg-emerald-400/10 border-emerald-400/20 text-emerald-400';
    case 'Medium': return 'bg-amber-400/10 border-amber-400/20 text-amber-400';
    case 'Hard': return 'bg-rose-400/10 border-rose-400/20 text-rose-400';
  }
};

export const categories: Category[] = ['Arrays', 'Strings', 'Objects', 'Functions', 'Async', 'Closures', 'Prototypes', 'DOM', 'Algorithms', 'Design Patterns'];
