import type { Case } from "./challenges.ts";
export type TestOutput = {
  actual: string;
  passed: boolean;
  logs: string[];
  error?: string;
};

// Each test gets a fresh 16 MiB-capped WASM guest. Only the arguments and
// bounded stdout/stderr cross the boundary. No JS, device, network or file
// capability is provided. The owning page can terminate the whole worker.
function execute(module: WebAssembly.Module, source: string) {
  const encoder = new TextEncoder();
  const args = ["micropython", "-c", source].map((s) =>
    encoder.encode(s + "\0"),
  );
  const output = new Uint8Array(16384);
  let used = 0;
  const write = (p: number, n: number) =>
    new DataView(memory.buffer).setUint32(p, n, true);
  const denied = () => 8; // WASI EBADF (no such descriptor)
  const empty = (_: number, p: number) => {
    write(p, 0);
    return 0;
  };
  const exit = new Error("Exit");
  let status = 0;
  const guest: WebAssembly.Instance = new WebAssembly.Instance(module, {
    micropython_wasm: { host_call: () => -1, host_result_cap: () => 0 },
    wasi_snapshot_preview1: {
      args_sizes_get(argc: number, size: number) {
        write(argc, args.length);
        write(
          size,
          args.reduce((n, arg) => n + arg.length, 0),
        );
        return 0;
      },
      args_get(argv: number, p: number) {
        for (const a of args) {
          write(argv, p);
          new Uint8Array(memory.buffer, p, a.length).set(a);
          argv += 4;
          p += a.length;
        }
        return 0;
      },
      environ_sizes_get(n: number, p: number) {
        write(n, 0);
        write(p, 0);
        return 0;
      },
      environ_get: () => 0,
      clock_time_get: () => 52,
      fd_close: denied,
      fd_fdstat_get: denied,
      fd_prestat_get: denied,
      fd_prestat_dir_name: denied,
      fd_readdir: denied,
      fd_seek: denied,
      fd_sync: denied,
      fd_read: (fd: number, _: number, _count: number, p: number) =>
        fd === 0 ? empty(fd, p) : denied(),
      fd_write(fd: number, ptr: number, count: number, written: number) {
        if (fd !== 1 && fd !== 2) return denied();
        const view = new DataView(memory.buffer);
        const start = used;
        for (let j = 0; j < count; j++, ptr += 8) {
          const from = view.getUint32(ptr, true),
            len = view.getUint32(ptr + 4, true);
          if (len + used > output.length)
            throw Error("Too much output. Print fewer values.");
          output.set(new Uint8Array(memory.buffer, from, len), used);
          used += len;
        }
        write(written, used - start);
        return 0;
      },
      path_create_directory: denied,
      path_filestat_get: denied,
      path_open: denied,
      path_readlink: denied,
      path_remove_directory: denied,
      path_rename: denied,
      path_unlink_file: denied,
      poll_oneoff: () => 52,
      sched_yield: () => 0,
      proc_exit(code: number) {
        status = code;
        throw exit;
      },
    },
  });
  const memory = guest.exports.memory as WebAssembly.Memory;
  try {
    (guest.exports._start as () => void)();
  } catch (e) {
    if (e !== exit) throw e;
  }
  return { status, text: new TextDecoder().decode(output.subarray(0, used)) };
}

export function runPython(
  module: WebAssembly.Module,
  source: string,
  cases: Case[],
): TestOutput[] {
  if (source.length > 20000 || source.includes("\0") || cases.length > 10)
    throw Error("Check the size of the solution.");
  return cases.map(({ args, expected }) => {
    try {
      const input = JSON.stringify(JSON.stringify(args));
      const marker = "\n__internity_result__";
      const script =
        source +
        "\nimport json as _json\n_value=solve(*_json.loads(" +
        input +
        "))\nprint(" +
        JSON.stringify(marker) +
        " + _json.dumps(_value))\n";
      const { text, status } = execute(module, script);
      const cut = text.lastIndexOf(marker);
      if (status || cut < 0)
        throw Error(text.trim().slice(-600) || "Return a result from solve.");
      const actual = JSON.stringify(
        JSON.parse(text.slice(cut + marker.length)),
      );
      return {
        actual,
        passed: actual === JSON.stringify(expected),
        logs: text
          .slice(0, cut)
          .trimEnd()
          .split("\n")
          .filter(Boolean)
          .slice(0, 12)
          .map((line) => line.slice(0, 400)),
      };
    } catch (error) {
      return {
        actual: "",
        passed: false,
        logs: [],
        error:
          error instanceof Error
            ? error.message.slice(0, 600)
            : "Python could not run this solution.",
      };
    }
  });
}
