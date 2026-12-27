import { runPython } from "./runPython";

self.onmessage = async ({ data }) => {
  try {
    const response = await fetch(
      new URL("/python/micropython-0.1a2.wasm", self.location.origin),
      {
        credentials: "omit",
        redirect: "error",
        mode: "same-origin",
        integrity: "sha256-NVr7lim/sfIROwXWMnqofNyhalREHbPAxs+rJJ8eMDs=",
      },
    );
    if (!response.ok) throw Error();
    const runtime = await WebAssembly.compile(await response.arrayBuffer());
    self.postMessage({ results: runPython(runtime, data.source, data.cases) });
  } catch {
    self.postMessage({
      error:
        "Python couldn’t start. Use an up-to-date browser and check your code is under 20,000 characters.",
    });
  }
};
