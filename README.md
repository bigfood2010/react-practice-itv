# React Interview Practice Platform

A comprehensive coding challenge platform for React/JavaScript interview preparation. Each challenge includes pre-written tests - your job is to implement the solutions!

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests for specific challenge
npm test -- --testPathPattern=arrayChunk
```

## 📚 Challenge Categories

### Easy (8 challenges)
| Challenge | Description | Path |
|-----------|-------------|------|
| Array Chunk | Split arrays into smaller chunks | `src/challenges/easy/arrayChunk` |
| useToggle | Boolean toggle hook | `src/challenges/easy/useToggle` |
| Group By Key | Group objects by property | `src/challenges/easy/groupByKey` |
| Array Unique | Remove duplicates | `src/challenges/easy/arrayUnique` |
| Capitalize Words | Capitalize first letters | `src/challenges/easy/capitalizeWords` |
| useCounter | Counter hook | `src/challenges/easy/useCounter` |
| Find Max/Min | Find array extremes | `src/challenges/easy/findMaxMin` |
| Palindrome Check | Check if palindrome | `src/challenges/easy/palindromeCheck` |

### Medium (8 challenges)
| Challenge | Description | Path |
|-----------|-------------|------|
| Debounce | Delay function execution | `src/challenges/medium/debounce` |
| Flatten Array | Flatten nested arrays | `src/challenges/medium/flattenArray` |
| useFetch | Data fetching hook | `src/challenges/medium/useFetch` |
| Memoize | Cache function results | `src/challenges/medium/memoize` |
| useLocalStorage | Persist to localStorage | `src/challenges/medium/useLocalStorage` |
| Event Emitter | Pub/sub pattern | `src/challenges/medium/eventEmitter` |
| Promise.all | Recreate Promise.all | `src/challenges/medium/promiseAll` |
| useDebounce | Debounced value hook | `src/challenges/medium/useDebounce` |

### Hard (8 challenges)
| Challenge | Description | Path |
|-----------|-------------|------|
| Deep Clone | Clone with circular refs | `src/challenges/hard/deepClone` |
| Throttle | Limit execution rate | `src/challenges/hard/throttle` |
| Deep Equal | Deep comparison | `src/challenges/hard/deepEqual` |
| usePrevious | Track previous value | `src/challenges/hard/usePrevious` |
| Curry | Function currying | `src/challenges/hard/curry` |
| Compose | Function composition | `src/challenges/hard/compose` |
| Promise Queue | Concurrency control | `src/challenges/hard/promiseQueue` |
| useVirtualScroll | Virtual list rendering | `src/challenges/hard/useVirtualScroll` |

### UI Components (3 challenges)
| Component | Description | Path |
|-----------|-------------|------|
| Star Rating | Interactive rating | `src/components/StarRating` |
| Accordion | Expandable sections | `src/components/Accordion` |
| Modal | Dialog with overlay | `src/components/Modal` |

## 📖 How to Practice

1. **Choose a challenge** from any difficulty level
2. **Read the README** in the challenge folder
3. **Implement the solution** in the main file (e.g., `arrayChunk.ts`)
4. **Run tests** to verify: `npm test -- --testPathPattern=arrayChunk`
5. **Iterate** until all tests pass

## 🧪 Test Commands

```bash
# All tests
npm test

# Watch mode
npm run test:watch

# Specific challenge
npm test -- --testPathPattern=<challenge-name>

# With coverage
npm test -- --coverage
```

## 🏗️ Project Structure

```
src/
├── challenges/
│   ├── easy/           # Beginner challenges
│   ├── medium/         # Intermediate challenges
│   └── hard/           # Advanced challenges
├── components/         # UI component challenges
└── setupTests.ts       # Test configuration
```

## 💡 Tips

- Start with **Easy** challenges to warm up
- Read the **hints** in each README
- Study the **test cases** to understand expected behavior
- Don't peek at solutions - practice makes perfect!

## 🔧 Tech Stack

- **React 19** + **TypeScript**
- **Vite** - Build tool
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

Happy coding! 🎉
