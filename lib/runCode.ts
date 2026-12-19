import variant from "@jitl/quickjs-wasmfile-release-sync";
import {
  newQuickJSWASMModuleFromVariant,
  newVariant,
  shouldInterruptAfterDeadline,
} from "quickjs-emscripten-core";
import type { Case } from "./challenges.ts";
export type TestOutput = {
  actual: string;
  passed: boolean;
  logs: string[];
  error?: string;
};
export async function runCode(
  source: string,
  cases: Case[],
  wasmLocation?: string,
): Promise<TestOutput[]> {
  if (source.length > 20000 || cases.length > 10)
    throw Error("Use a shorter solution.");
  const engine = await newQuickJSWASMModuleFromVariant(
    wasmLocation ? newVariant(variant, { wasmLocation }) : variant,
  );
  const deadline = Date.now() + 1200;
  return cases.map(({ args, expected }) => {
    try {
      // A new isolated QuickJS context for each case. No host callbacks or imports.
      const script = `(function(){
const logs=[];
const console={log:(...a)=>{if(logs.length<12) logs.push(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ').slice(0,400))}};
const result=(function(){
"use strict";
${source}
return solve(...${JSON.stringify(args)});
})();
return JSON.stringify([JSON.stringify(result) ?? "undefined", logs]).slice(0,12000)
})()`;
      const result = engine.evalCode(script, {
        memoryLimitBytes: 16 * 1024 * 1024,
        maxStackSizeBytes: 512 * 1024,
        shouldInterrupt: shouldInterruptAfterDeadline(deadline),
      });
      if (typeof result !== "string" || result.length >= 12000)
        throw Error("Result too large");
      const [actual, logs] = JSON.parse(result);
      return { actual, logs, passed: actual === JSON.stringify(expected) };
    } catch (e) {
      const msg =
        e && typeof e === "object" && "message" in e
          ? String(e.message)
          : String(e);
      return {
        actual: "",
        logs: [],
        passed: false,
        error: msg.includes("interrupted")
          ? "Time limit reached. Check your loop condition."
          : msg.slice(0, 300),
      };
    }
  });
}
