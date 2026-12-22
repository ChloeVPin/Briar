import { useEffect, useState } from 'react';

/** Copies, and says for a while whether it worked: for two seconds, or for five when it did not. */
export function useCopy() {
  const [result, setResult] = useState<{ copied: boolean }>();

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), result.copied ? 2000 : 5000);
    return () => clearTimeout(timer);
  }, [result]);

  /** `write` is called in the tick of the press. A browser may refuse the clipboard to anything later. */
  async function copy(write: () => Promise<void>) {
    try {
      await write();
      setResult({ copied: true });
    } catch {
      setResult({ copied: false });
    }
  }

  return { copied: result?.copied, copy };
}
