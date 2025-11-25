import { useState } from "hono/jsx";
import { env } from "cloudflare:workers";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Environment: {env.ENVIRONMENT}</p>
      <button onClick={() => setCount((c) => c + 1)} type="button">
        Increase count
      </button>
      <span>Count: {count}</span>
    </div>
  );
}