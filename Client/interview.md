# Top 50 React.js Interview Questions — Product-Based Companies
## Real-World Scenarios & Development Questions

---

## SECTION 1: Core Concepts & Fundamentals (Q1–Q10)

---

### Q1. What is the difference between `controlled` and `uncontrolled` components? When would you use each?
    
**Scenario:** You are building a large form with 20+ fields in a product dashboard.

**Answer:**
- **Controlled:** React state drives the input value. Every keystroke triggers `setState`. You have full control — validation on every change, conditional rendering based on input.
- **Uncontrolled:** DOM manages the value. You use `useRef` to read it only when needed (e.g., on submit).

**When to use uncontrolled:** File inputs, integrating with non-React libraries, or when you don't need real-time validation.

```jsx
// Controlled
const [name, setName] = useState('');
<input value={name} onChange={e => setName(e.target.value)} />

// Uncontrolled
const nameRef = useRef();
<input ref={nameRef} />
// Read: nameRef.current.value on submit
```

**Product context:** At scale, controlled components with `useReducer` or React Hook Form are preferred to avoid prop drilling and re-render storms.

---

### Q2. Explain the React reconciliation algorithm. How does the `key` prop affect it?

**Scenario:** Your list re-renders slowly when items are reordered.

**Answer:**
React uses a **diffing algorithm** (O(n)) to compare the previous and new virtual DOM trees:
1. Elements of different types → destroy old, mount new
2. Same type → update attributes only
3. Lists → uses `key` to match old and new items

**Without key:** React re-renders every item on reorder.
**With stable key (e.g., item ID):** React reuses existing DOM nodes, only moves them.

```jsx
// Bad — index as key causes bugs on reorder/delete
{items.map((item, i) => <Item key={i} data={item} />)}

// Good — stable unique ID
{items.map(item => <Item key={item.id} data={item} />)}
```

**Real issue:** Using index as key causes input state to stick to the wrong item after deletion.

---

### Q3. What is `useCallback` and when does it actually help performance?

**Scenario:** A parent component passes a callback to a memoized child. The child re-renders on every parent render despite `React.memo`.

**Answer:**
`useCallback` returns a memoized function reference. Without it, a new function is created on every render, breaking `React.memo`'s reference equality check.

```jsx
// Without useCallback — child re-renders every time
const handleClick = () => doSomething(id);

// With useCallback — stable reference
const handleClick = useCallback(() => doSomething(id), [id]);
```

**When it does NOT help:**
- The child is not wrapped in `React.memo`
- The dependency array changes on every render anyway

**Rule of thumb:** Only use `useCallback` when passing callbacks to memoized children or as dependencies in `useEffect`.

---

### Q4. What is `useMemo` and how is it different from `useCallback`?

**Scenario:** A component computes a filtered + sorted list from 10,000 items on every render.

**Answer:**
- `useMemo` memoizes a **computed value**
- `useCallback` memoizes a **function reference**

```jsx
// Expensive computation — only recalculates when data or filter changes
const filteredList = useMemo(() => {
  return data.filter(item => item.status === filter).sort((a, b) => b.date - a.date);
}, [data, filter]);
```

**Pitfall:** Don't wrap everything in `useMemo`. The memoization itself has a cost. Use it only when the computation is genuinely expensive (measured with profiler).

---

### Q5. Explain `useEffect` cleanup. What happens if you don't clean up?

**Scenario:** A user navigates away from a page while an API call is in progress. You get a "setState on unmounted component" warning.

**Answer:**
Cleanup runs before the next effect execution and on unmount.

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch('/api/data', { signal: controller.signal })
    .then(res => res.json())
    .then(data => setData(data))
    .catch(err => {
      if (err.name !== 'AbortError') console.error(err);
    });

  return () => controller.abort(); // cleanup
}, []);
```

**Without cleanup:**
- Memory leaks (subscriptions, timers, event listeners)
- State updates on unmounted components
- Duplicate API calls in StrictMode (React 18 mounts twice in dev)

---

### Q6. What is the `useRef` hook used for beyond DOM access?

**Scenario:** You need to track the previous value of a prop, or store a mutable value that shouldn't trigger re-renders.

**Answer:**
`useRef` returns a mutable object `{ current: value }` that persists across renders without causing re-renders.

```jsx
// 1. DOM access
const inputRef = useRef(null);
inputRef.current.focus();

// 2. Previous value tracking
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; });
  return ref.current;
}

// 3. Storing interval/timeout IDs
const timerRef = useRef(null);
timerRef.current = setInterval(tick, 1000);
// cleanup: clearInterval(timerRef.current)

// 4. Avoiding stale closures in event handlers
const countRef = useRef(count);
countRef.current = count;
```

---

### Q7. What is the difference between `useState` and `useReducer`? When do you choose `useReducer`?

**Scenario:** A shopping cart with add, remove, update quantity, apply coupon, and clear operations.

**Answer:**
Use `useReducer` when:
- Multiple sub-values in state
- Next state depends on previous state in complex ways
- State transitions follow clear action patterns

```jsx
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'APPLY_COUPON':
      return { ...state, discount: action.payload };
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
};

const [cart, dispatch] = useReducer(cartReducer, initialState);
dispatch({ type: 'ADD_ITEM', payload: product });
```

---

### Q8. How does React Context work and what are its performance pitfalls?

**Scenario:** You put your entire app state in a single Context. Every component that consumes it re-renders on any state change.

**Answer:**
Context re-renders **all consumers** when the context value changes — even if the specific data they use didn't change.

**Solutions:**
1. Split contexts by concern (AuthContext, ThemeContext, CartContext)
2. Memoize the context value
3. Use `useMemo` to stabilize the value object

```jsx
// Bad — new object on every render
<UserContext.Provider value={{ user, setUser }}>

// Good — memoized
const value = useMemo(() => ({ user, setUser }), [user]);
<UserContext.Provider value={value}>
```

**When NOT to use Context:** Frequently updating state (e.g., mouse position, scroll). Use Zustand or Redux for that.

---

### Q9. What is React.memo and when does it fail to prevent re-renders?

**Scenario:** You wrapped a component in `React.memo` but it still re-renders on every parent render.

**Answer:**
`React.memo` does a **shallow comparison** of props. It fails when:

```jsx
// 1. Object prop — new reference every render
<Child config={{ theme: 'dark' }} />  // always re-renders

// 2. Array prop
<Child items={[1, 2, 3]} />  // always re-renders

// 3. Inline function
<Child onClick={() => handleClick()} />  // always re-renders

// Fix: memoize the values
const config = useMemo(() => ({ theme: 'dark' }), []);
const handleClick = useCallback(() => doSomething(), []);
```

**Custom comparison:**
```jsx
React.memo(Component, (prevProps, nextProps) => {
  return prevProps.id === nextProps.id; // true = skip re-render
});
```

---

### Q10. Explain the React 18 `useTransition` hook with a real use case.

**Scenario:** A search input filters a list of 50,000 items. Typing feels laggy because filtering blocks the UI.

**Answer:**
`useTransition` marks state updates as non-urgent, letting React prioritize urgent updates (like typing) over expensive ones (like filtering).

```jsx
const [query, setQuery] = useState('');
const [results, setResults] = useState(data);
const [isPending, startTransition] = useTransition();

const handleSearch = (e) => {
  setQuery(e.target.value); // urgent — updates input immediately

  startTransition(() => {
    setResults(data.filter(item =>  // non-urgent — can be interrupted
      item.name.toLowerCase().includes(e.target.value.toLowerCase())
    ));
  });
};

return (
  <>
    <input value={query} onChange={handleSearch} />
    {isPending && <Spinner />}
    <List items={results} />
  </>
);
```

---

## SECTION 2: Performance Optimization (Q11–Q20)

---

### Q11. How do you implement code splitting in React?

**Scenario:** Your bundle is 2MB. Initial load takes 6 seconds on mobile.

**Answer:**
Use `React.lazy` + `Suspense` for route-level and component-level splitting.

```jsx
// Route-level splitting
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Analytics = React.lazy(() => import('./pages/Analytics'));

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Suspense>
  );
}
```

**Result:** Each route loads its own chunk only when visited. Initial bundle drops significantly.

**Also split:** Heavy libraries (charts, editors, PDF viewers) that aren't needed on first load.

---

### Q12. What is virtualization and when do you need it?

**Scenario:** Rendering a table with 10,000 rows causes the browser to freeze.

**Answer:**
Virtualization renders only the rows visible in the viewport, not all 10,000.

```jsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={10000}
  itemSize={50}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>Row {index}: {data[index].name}</div>
  )}
</FixedSizeList>
```

**Libraries:** `react-window` (lightweight), `react-virtual` (TanStack), `react-virtuoso` (variable height).

**Rule:** If you're rendering more than 100–200 items in a list/table, consider virtualization.

---

### Q13. How do you prevent unnecessary re-renders in a large form?

**Scenario:** A form with 30 fields re-renders all fields on every keystroke.

**Answer:**
1. Use `React Hook Form` — only the changed field re-renders
2. Split form into smaller components with `React.memo`
3. Use `useRef` for values you don't need to display live

```jsx
// React Hook Form — zero re-renders on typing
import { useForm } from 'react-hook-form';

const { register, handleSubmit } = useForm();

<input {...register('email', { required: true })} />
```

**vs useState approach:** With `useState`, every keystroke re-renders the entire form component.

---

### Q14. What is the Profiler API and how do you use it to find performance issues?

**Answer:**
```jsx
import { Profiler } from 'react';

<Profiler id="ProductList" onRender={(id, phase, actualDuration) => {
  console.log(`${id} ${phase} took ${actualDuration}ms`);
}}>
  <ProductList />
</Profiler>
```

**In DevTools:** React DevTools Profiler tab → Record → interact → see which components rendered and why (what prop/state changed).

**What to look for:**
- Components rendering more than expected
- Long `actualDuration` (>16ms causes frame drops)
- "Why did this render?" — shows changed props

---

### Q15. How do you optimize images in a React app?

**Answer:**
1. **Lazy load images** — only load when in viewport
```jsx
<img src={url} loading="lazy" alt="product" />
```

2. **Use WebP format** — 30% smaller than JPEG
3. **Responsive images** with `srcSet`
```jsx
<img
  src="image-800.webp"
  srcSet="image-400.webp 400w, image-800.webp 800w"
  sizes="(max-width: 600px) 400px, 800px"
/>
```
4. **Intersection Observer** for custom lazy loading
5. **CDN** with automatic format conversion (Cloudinary, imgix)

---

### Q16. What is debouncing and throttling? Implement a debounced search.

**Scenario:** Search API is called on every keystroke — 500ms typing triggers 20 API calls.

**Answer:**
- **Debounce:** Wait until user stops typing for X ms, then fire
- **Throttle:** Fire at most once every X ms regardless of how often triggered

```jsx
function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// Usage
const [query, setQuery] = useState('');
const debouncedQuery = useDebounce(query, 400);

useEffect(() => {
  if (debouncedQuery) fetchResults(debouncedQuery);
}, [debouncedQuery]);
```

---

### Q17. How do you handle memory leaks in React?

**Common causes and fixes:**

```jsx
// 1. Async state update after unmount
useEffect(() => {
  let mounted = true;
  fetchData().then(data => {
    if (mounted) setData(data); // guard
  });
  return () => { mounted = false; };
}, []);

// 2. Event listener not removed
useEffect(() => {
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);

// 3. setInterval not cleared
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);

// 4. WebSocket not closed
useEffect(() => {
  const ws = new WebSocket(url);
  return () => ws.close();
}, []);
```

---

### Q18. What is `Suspense` for data fetching and how does it work?

**Scenario:** You want loading states to be handled declaratively, not with `isLoading` flags.

**Answer:**
Suspense catches components that "suspend" (throw a Promise) and shows a fallback until the Promise resolves.

```jsx
// With React Query (supports Suspense)
const { data } = useSuspenseQuery({ queryKey: ['user'], queryFn: fetchUser });

// In component tree
<Suspense fallback={<UserSkeleton />}>
  <UserProfile />  {/* suspends until data is ready */}
</Suspense>
```

**Benefit:** No `if (isLoading) return <Spinner />` scattered everywhere. Loading UI is co-located with the component boundary.

---

### Q19. How do you implement infinite scroll in React?

**Answer:**
```jsx
function useInfiniteScroll(callback) {
  const observerRef = useRef(null);

  const lastItemRef = useCallback(node => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) callback();
    });
    if (node) observerRef.current.observe(node);
  }, [callback]);

  return lastItemRef;
}

// Usage
const { data, fetchNextPage, hasNextPage } = useInfiniteQuery(...);
const lastItemRef = useInfiniteScroll(() => {
  if (hasNextPage) fetchNextPage();
});

return (
  <ul>
    {data.pages.flat().map((item, i, arr) => (
      <li key={item.id} ref={i === arr.length - 1 ? lastItemRef : null}>
        {item.name}
      </li>
    ))}
  </ul>
);
```

---

### Q20. What is `startTransition` vs `useDeferredValue`?

**Answer:**
Both defer non-urgent updates but used differently:

```jsx
// startTransition — wraps the state update
startTransition(() => setSearchResults(filter(data, query)));

// useDeferredValue — defers a value you receive (e.g., from props)
const deferredQuery = useDeferredValue(query);
const results = useMemo(() => filter(data, deferredQuery), [deferredQuery]);
```

**Use `startTransition`** when you control the state update.
**Use `useDeferredValue`** when you receive a value from outside (props, context) and want to defer expensive work based on it.

---

## SECTION 3: State Management (Q21–Q28)

---

### Q21. When do you use Redux vs Context API vs Zustand?

**Answer:**

| Criteria | Context API | Redux | Zustand |
|---|---|---|---|
| Bundle size | 0kb (built-in) | ~10kb | ~1kb |
| DevTools | No | Yes (excellent) | Yes |
| Async actions | Manual | Redux Thunk/Saga | Built-in |
| Re-render control | Poor | Good | Excellent |
| Boilerplate | Low | High | Very low |

**Use Context:** Theme, auth state, locale — low-frequency updates
**Use Redux:** Large apps, complex async flows, time-travel debugging needed
**Use Zustand:** Medium apps, simple API, minimal boilerplate

```jsx
// Zustand — entire store in 10 lines
const useStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));
```

---

### Q22. What is Redux Thunk and how does it handle async operations?

**Answer:**
Thunk is middleware that lets action creators return functions instead of plain objects.

```jsx
// Action creator with thunk
export const fetchProducts = (categoryId) => async (dispatch, getState) => {
  dispatch({ type: 'PRODUCTS_LOADING' });
  try {
    const res = await api.get(`/products?category=${categoryId}`);
    dispatch({ type: 'PRODUCTS_SUCCESS', payload: res.data });
  } catch (err) {
    dispatch({ type: 'PRODUCTS_ERROR', payload: err.message });
  }
};

// In component
dispatch(fetchProducts(categoryId));
```

**Modern alternative:** Redux Toolkit's `createAsyncThunk` handles loading/success/error states automatically.

---

### Q23. How do you handle optimistic updates in React?

**Scenario:** User clicks "Like" on a post. You want the UI to update instantly without waiting for the API.

**Answer:**
```jsx
const likePost = async (postId) => {
  // 1. Optimistically update UI
  setPosts(prev => prev.map(p =>
    p.id === postId ? { ...p, likes: p.likes + 1, liked: true } : p
  ));

  try {
    await api.post(`/posts/${postId}/like`);
  } catch (err) {
    // 2. Rollback on failure
    setPosts(prev => prev.map(p =>
      p.id === postId ? { ...p, likes: p.likes - 1, liked: false } : p
    ));
    toast.error('Failed to like post');
  }
};
```

**With React Query:**
```jsx
const mutation = useMutation({
  mutationFn: likePost,
  onMutate: async (postId) => {
    await queryClient.cancelQueries(['posts']);
    const previous = queryClient.getQueryData(['posts']);
    queryClient.setQueryData(['posts'], old => /* optimistic update */);
    return { previous }; // context for rollback
  },
  onError: (err, postId, context) => {
    queryClient.setQueryData(['posts'], context.previous); // rollback
  },
});
```

---

### Q24. What is React Query and why is it better than manual fetch + useState?

**Answer:**
React Query handles: caching, background refetching, deduplication, loading/error states, pagination, optimistic updates.

```jsx
// Manual approach — 30+ lines
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
useEffect(() => {
  setLoading(true);
  fetch('/api/users').then(r => r.json()).then(setData).catch(setError).finally(() => setLoading(false));
}, []);

// React Query — 5 lines, plus caching + auto-refetch
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: () => fetch('/api/users').then(r => r.json()),
  staleTime: 5 * 60 * 1000, // cache for 5 minutes
});
```

---

### Q25. How do you share state between sibling components without prop drilling?

**Scenario:** Component A and Component B are siblings. A updates a value that B needs to display.

**Answer (lift state up):**
```jsx
function Parent() {
  const [selectedId, setSelectedId] = useState(null);
  return (
    <>
      <ComponentA onSelect={setSelectedId} />
      <ComponentB selectedId={selectedId} />
    </>
  );
}
```

**When lifting becomes painful (deep nesting):**
- Context API for read-heavy, low-frequency state
- Zustand/Redux for write-heavy, high-frequency state
- URL state (`useSearchParams`) for shareable/bookmarkable state

---

### Q26. What is the `useImperativeHandle` hook?

**Scenario:** A parent needs to call `focus()` or `reset()` on a custom child component.

**Answer:**
```jsx
// Child — exposes specific methods to parent
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => { inputRef.current.value = ''; },
    getValue: () => inputRef.current.value,
  }));

  return <input ref={inputRef} {...props} />;
});

// Parent
const inputRef = useRef();
<CustomInput ref={inputRef} />
<button onClick={() => inputRef.current.focus()}>Focus</button>
<button onClick={() => inputRef.current.clear()}>Clear</button>
```

---

### Q27. How do you implement undo/redo functionality in React?

**Answer:**
```jsx
function useHistory(initialState) {
  const [history, setHistory] = useState([initialState]);
  const [index, setIndex] = useState(0);

  const state = history[index];

  const setState = useCallback((newState) => {
    const newHistory = history.slice(0, index + 1);
    setHistory([...newHistory, newState]);
    setIndex(newHistory.length);
  }, [history, index]);

  const undo = useCallback(() => {
    if (index > 0) setIndex(i => i - 1);
  }, [index]);

  const redo = useCallback(() => {
    if (index < history.length - 1) setIndex(i => i + 1);
  }, [index, history.length]);

  return [state, setState, { undo, redo, canUndo: index > 0, canRedo: index < history.length - 1 }];
}
```

---

### Q28. What is Zustand and how does it solve Context re-render issues?

**Answer:**
Zustand uses subscriptions — components only re-render when the specific slice of state they subscribe to changes.

```jsx
const useStore = create(set => ({
  user: null,
  cart: [],
  theme: 'dark',
  setUser: (user) => set({ user }),
  addToCart: (item) => set(state => ({ cart: [...state.cart, item] })),
}));

// This component ONLY re-renders when cart changes, not when user or theme changes
function CartIcon() {
  const cart = useStore(state => state.cart); // selector
  return <span>{cart.length}</span>;
}
```

---

## SECTION 4: Patterns & Architecture (Q29–Q38)

---

### Q29. What are Higher-Order Components (HOC)? Give a real use case.

**Scenario:** You need to add authentication checks to 10 different pages.

**Answer:**
An HOC is a function that takes a component and returns an enhanced component.

```jsx
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth();

    if (loading) return <Spinner />;
    if (!user) return <Navigate to="/login" />;

    return <WrappedComponent {...props} user={user} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(Dashboard);
const ProtectedSettings  = withAuth(Settings);
```

**Modern alternative:** Custom hooks + conditional rendering (preferred in hooks era).

---

### Q30. What is the Render Props pattern?

**Answer:**
A component accepts a function as a prop and calls it to render UI, sharing its internal state.

```jsx
// Mouse tracker using render props
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}

// Usage
<MouseTracker render={({ x, y }) => <p>Mouse: {x}, {y}</p>} />
```

**Modern equivalent:** Custom hook `useMouse()` — cleaner and more composable.

---

### Q31. What is the Compound Component pattern?

**Scenario:** Building a flexible `<Select>` or `<Tabs>` component where consumers control the structure.

**Answer:**
```jsx
// Compound component — consumer controls layout
<Tabs defaultValue="profile">
  <Tabs.List>
    <Tabs.Tab value="profile">Profile</Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="profile"><ProfileForm /></Tabs.Panel>
  <Tabs.Panel value="settings"><SettingsForm /></Tabs.Panel>
</Tabs>

// Implementation uses Context to share active tab state
const TabsContext = createContext();
function Tabs({ children, defaultValue }) {
  const [active, setActive] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      {children}
    </TabsContext.Provider>
  );
}
Tabs.Tab = function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext);
  return <button onClick={() => setActive(value)} className={active === value ? 'active' : ''}>{children}</button>;
};
```

---

### Q32. How do you build a custom hook for API calls with loading/error/data states?

**Answer:**
```jsx
function useFetch(url, options = {}) {
  const [state, dispatch] = useReducer(
    (s, a) => ({ ...s, ...a }),
    { data: null, loading: true, error: null }
  );

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    dispatch({ loading: true, error: null });

    fetch(url, options)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => { if (!cancelled) dispatch({ data, loading: false }); })
      .catch(error => { if (!cancelled) dispatch({ error, loading: false }); });

    return () => { cancelled = true; };
  }, [url]);

  return state;
}

// Usage
const { data, loading, error } = useFetch('/api/products');
```

---

### Q33. What is the difference between `useLayoutEffect` and `useEffect`?

**Answer:**
- `useEffect` — runs **after** the browser paints (async, non-blocking)
- `useLayoutEffect` — runs **before** the browser paints (sync, blocking)

```jsx
// useLayoutEffect — use when you need to measure DOM before paint
useLayoutEffect(() => {
  const rect = ref.current.getBoundingClientRect();
  setTooltipPosition({ top: rect.bottom, left: rect.left });
}, []);
```

**When to use `useLayoutEffect`:**
- Reading DOM measurements (width, height, position)
- Preventing visual flicker (tooltip positioning, scroll restoration)

**Warning:** Avoid heavy work in `useLayoutEffect` — it blocks painting.

---

### Q34. How do you implement a Portal in React and when do you need it?

**Scenario:** A modal or tooltip needs to render outside the parent's overflow:hidden container.

**Answer:**
```jsx
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root') // renders outside app root
  );
}
```

**Use cases:** Modals, tooltips, dropdowns, toasts — anything that needs to escape CSS stacking context or overflow constraints.

---

### Q35. How do you handle error boundaries in React?

**Scenario:** A third-party chart component crashes. You don't want the entire app to go blank.

**Answer:**
Error boundaries are class components (no hook equivalent yet):

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    logErrorToService(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <p>Something went wrong.</p>;
    }
    return this.props.children;
  }
}

// Usage
<ErrorBoundary fallback={<ChartError />}>
  <ExpensiveChart data={data} />
</ErrorBoundary>
```

**Library:** `react-error-boundary` provides a hook-friendly wrapper.

---

### Q36. What is the difference between server-side rendering (SSR) and client-side rendering (CSR)?

**Answer:**

| | CSR (React default) | SSR (Next.js) |
|---|---|---|
| Initial HTML | Empty shell | Full HTML |
| SEO | Poor | Excellent |
| Time to first byte | Fast | Slightly slower |
| Time to interactive | Slower | Faster |
| Hosting | Static CDN | Node server |

**When to use SSR:**
- SEO-critical pages (landing, blog, product pages)
- Slow devices/networks
- Social media previews (Open Graph)

**When CSR is fine:**
- Dashboards behind auth (no SEO needed)
- Highly interactive apps

---

### Q37. How do you implement lazy loading for components with a loading skeleton?

**Answer:**
```jsx
const HeavyChart = React.lazy(() =>
  import('./HeavyChart').then(module => ({
    default: module.HeavyChart
  }))
);

function ChartSkeleton() {
  return (
    <div className="skeleton">
      <div className="skeleton-bar" style={{ height: 200 }} />
    </div>
  );
}

function Dashboard() {
  return (
    <Suspense fallback={<ChartSkeleton />}>
      <HeavyChart />
    </Suspense>
  );
}
```

**CSS skeleton animation:**
```css
.skeleton { background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
```

---

### Q38. How do you test React components? What is the difference between unit and integration tests?

**Answer:**
```jsx
// Unit test — tests component in isolation
import { render, screen, fireEvent } from '@testing-library/react';

test('counter increments on click', () => {
  render(<Counter />);
  const btn = screen.getByRole('button', { name: /increment/i });
  fireEvent.click(btn);
  expect(screen.getByText('1')).toBeInTheDocument();
});

// Integration test — tests multiple components together
test('adds item to cart', async () => {
  render(<App />);
  fireEvent.click(screen.getByText('Add to Cart'));
  expect(await screen.findByText('1 item in cart')).toBeInTheDocument();
});
```

**Testing pyramid:**
- Unit tests: fast, isolated, many
- Integration tests: medium, realistic, some
- E2E tests (Cypress/Playwright): slow, full browser, few

---

## SECTION 5: Real-World Scenarios (Q39–50)

---

### Q39. How do you handle authentication and protected routes in React?

**Answer:**
```jsx
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}

// Routes
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={
    <ProtectedRoute><Dashboard /></ProtectedRoute>
  } />
</Routes>

// Auth context with token refresh
const AuthContext = createContext();
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check token on mount
    const token = localStorage.getItem('token');
    if (token) validateToken(token).then(setUser).catch(() => setUser(null));
  }, []);

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
}
```

---

### Q40. How do you implement real-time features with WebSockets in React?

**Answer:**
```jsx
function useWebSocket(url) {
  const [messages, setMessages] = useState([]);
  const [status, setStatus]     = useState('connecting');
  const wsRef                   = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen    = () => setStatus('connected');
    ws.onclose   = () => setStatus('disconnected');
    ws.onerror   = () => setStatus('error');
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setMessages(prev => [...prev, data]);
    };

    return () => ws.close();
  }, [url]);

  const send = useCallback((data) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
    }
  }, []);

  return { messages, status, send };
}
```

---

### Q41. How do you implement drag and drop in React without a library?

**Answer:**
```jsx
function DraggableList({ items, onReorder }) {
  const dragItem    = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (index) => { dragItem.current = index; };
  const handleDragEnter = (index) => { dragOverItem.current = index; };

  const handleDrop = () => {
    const newItems = [...items];
    const dragged  = newItems.splice(dragItem.current, 1)[0];
    newItems.splice(dragOverItem.current, 0, dragged);
    onReorder(newItems);
    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={item.id}
          draggable
          onDragStart={() => handleDragStart(i)}
          onDragEnter={() => handleDragEnter(i)}
          onDragEnd={handleDrop}
          onDragOver={e => e.preventDefault()}
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}
```

---

### Q42. How do you implement a multi-step form with validation in React?

**Answer:**
```jsx
const STEPS = ['Personal Info', 'Address', 'Payment', 'Review'];

function MultiStepForm() {
  const [step, setStep]     = useState(0);
  const [data, setData]     = useState({});
  const [errors, setErrors] = useState({});

  const validate = (stepData) => {
    const errs = {};
    if (step === 0 && !stepData.name) errs.name = 'Name is required';
    if (step === 0 && !stepData.email?.includes('@')) errs.email = 'Valid email required';
    return errs;
  };

  const next = (stepData) => {
    const errs = validate(stepData);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setData(prev => ({ ...prev, ...stepData }));
    setErrors({});
    setStep(s => s + 1);
  };

  return (
    <div>
      <StepIndicator steps={STEPS} current={step} />
      {step === 0 && <PersonalInfoStep errors={errors} onNext={next} />}
      {step === 1 && <AddressStep errors={errors} onNext={next} onBack={() => setStep(0)} />}
      {step === 2 && <PaymentStep errors={errors} onNext={next} onBack={() => setStep(1)} />}
      {step === 3 && <ReviewStep data={data} onSubmit={submitForm} />}
    </div>
  );
}
```

---

### Q43. How do you handle file uploads with progress in React?

**Answer:**
```jsx
function FileUpload() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus]     = useState('idle');

  const upload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    setStatus('uploading');

    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload  = () => setStatus('done');
    xhr.onerror = () => setStatus('error');
    xhr.open('POST', '/api/upload');
    xhr.send(formData);
  };

  return (
    <div>
      <input type="file" onChange={e => upload(e.target.files[0])} />
      {status === 'uploading' && (
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }} />
          <span>{progress}%</span>
        </div>
      )}
    </div>
  );
}
```

---

### Q44. How do you implement a notification/toast system in React?

**Answer:**
```jsx
// Toast context
const ToastContext = createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast--${t.type}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

// Usage anywhere in app
const toast = useToast();
toast('Saved successfully!', 'success');
```

---

### Q45. How do you implement pagination in React?

**Answer:**
```jsx
function usePagination({ totalItems, itemsPerPage = 10 }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return {
    page,
    totalPages,
    offset: (page - 1) * itemsPerPage,
    limit: itemsPerPage,
    goTo: (p) => setPage(Math.max(1, Math.min(p, totalPages))),
    next: () => setPage(p => Math.min(p + 1, totalPages)),
    prev: () => setPage(p => Math.max(p - 1, 1)),
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

// Usage
const { page, totalPages, offset, limit, next, prev, hasNext, hasPrev } = usePagination({ totalItems: 500 });
const { data } = useQuery(['products', page], () => fetchProducts({ offset, limit }));
```

---

### Q46. How do you implement theme switching (dark/light mode) in React?

**Answer:**
```jsx
function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme')
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Listen for OS theme changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return [theme, () => setTheme(t => t === 'dark' ? 'light' : 'dark')];
}
```

---

### Q47. How do you handle form state with complex nested objects?

**Answer:**
```jsx
// Using immer for immutable nested updates
import produce from 'immer';

const [form, setForm] = useState({
  user: { name: '', address: { city: '', zip: '' } },
  preferences: { notifications: true, theme: 'dark' }
});

// Update nested field without mutation
const updateField = (path, value) => {
  setForm(produce(draft => {
    const keys = path.split('.');
    let obj = draft;
    keys.slice(0, -1).forEach(k => { obj = obj[k]; });
    obj[keys[keys.length - 1]] = value;
  }));
};

<input
  value={form.user.address.city}
  onChange={e => updateField('user.address.city', e.target.value)}
/>
```

---

### Q48. How do you implement a search with filters and URL state sync?

**Scenario:** Users should be able to share a filtered search URL.

**Answer:**
```jsx
function useSearchFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    query:    searchParams.get('q') || '',
    category: searchParams.get('category') || 'all',
    sort:     searchParams.get('sort') || 'newest',
    page:     Number(searchParams.get('page')) || 1,
  };

  const setFilter = (key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      if (key !== 'page') next.set('page', '1'); // reset page on filter change
      return next;
    });
  };

  return { filters, setFilter };
}

// URL: /products?q=shoes&category=sports&sort=price&page=2
```

---

### Q49. How do you handle race conditions in React data fetching?

**Scenario:** User types fast in a search box. Older requests resolve after newer ones, showing stale results.

**Answer:**
```jsx
useEffect(() => {
  let isLatest = true; // flag for this specific effect run

  const search = async () => {
    const results = await fetchSearch(query);
    if (isLatest) setResults(results); // only update if still the latest request
  };

  search();

  return () => { isLatest = false; }; // cancel previous effect's update
}, [query]);

// Better: AbortController
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/search?q=${query}`, { signal: controller.signal })
    .then(r => r.json())
    .then(setResults)
    .catch(err => { if (err.name !== 'AbortError') setError(err); });

  return () => controller.abort();
}, [query]);
```

---

### Q50. How do you architect a large-scale React application?

**Answer:**
**Folder structure (feature-based):**
```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── store/
│   │   └── api/
│   ├── products/
│   └── cart/
├── shared/
│   ├── components/   (Button, Modal, Input)
│   ├── hooks/        (useDebounce, useFetch)
│   └── utils/
├── pages/            (route-level components)
└── app/              (providers, router, store setup)
```

**Key principles:**
1. **Feature isolation** — each feature owns its components, hooks, state, and API calls
2. **Shared components** — generic, reusable, no business logic
3. **Absolute imports** — `import Button from '@/shared/components/Button'`
4. **Barrel exports** — `index.js` per folder for clean imports
5. **Colocation** — tests next to the files they test
6. **Strict TypeScript** — catch errors at compile time
7. **API layer** — all fetch calls in `/api` files, never in components
8. **Error boundaries** per feature — one crash doesn't kill the app

---

## Summary Table

| Category | Questions |
|---|---|
| Core Concepts | Q1–Q10 |
| Performance | Q11–Q20 |
| State Management | Q21–Q28 |
| Patterns & Architecture | Q29–Q38 |
| Real-World Scenarios | Q39–Q50 |

> **Tip for interviews:** Always explain the *why* behind your choice, mention trade-offs, and relate answers to real projects you've built.
