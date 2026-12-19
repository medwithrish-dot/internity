import { runCode } from "./runCode";
self.onmessage = async ({ data }) => {
  try {
    // Turbopack starts the worker at a blob URL. Resolve the runtime against the app origin.
    const asset = new URL(
      "@jitl/quickjs-wasmfile-release-sync/wasm",
      import.meta.url,
    );
    const url = new URL(asset.href, self.location.origin).href;
    self.postMessage({ results: await runCode(data.source, data.cases, url) });
  } catch {
    self.postMessage({
      error: "Couldn’t run this code. Check the size and try again.",
    });
  }
};
