import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import type { ChildProcessWithoutNullStreams } from "node:child_process";
import path from "node:path";

export class NativeCore {
  private process: ChildProcessWithoutNullStreams;
  private pending: Array<(response: string) => void> = [];
  private closed = false;

  constructor() {
    const executable = path.resolve(
      process.cwd(),
      "native",
      "julia_native.exe",
    );

    this.process = spawn(executable, [], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    const reader = createInterface({
      input: this.process.stdout,
    });

    const errorReader = createInterface({
      input: this.process.stderr,
    });

    reader.on("line", (line: string) => {
      const resolve = this.pending.shift();

      if (resolve) {
        resolve(line);
      }
    });

    errorReader.on("line", (line: string) => {
      console.error("[Native Core]", line);
    });

    this.process.on("error", (error) => {
      console.error("Native Core error:", error.message);
      this.closed = true;
      this.pending = [];
    });

    this.process.on("close", () => {
      this.closed = true;
      this.pending = [];
    });
  }

  send(command: string): Promise<string> {
    if (this.closed) {
      return Promise.reject(new Error("Native Core sudah berhenti."));
    }

    return new Promise((resolve, reject) => {
      this.pending.push(resolve);

      this.process.stdin.write(command + "\n", (error) => {
        if (error) {
          const index = this.pending.indexOf(resolve);

          if (index !== -1) {
            this.pending.splice(index, 1);
          }

          reject(error);
        }
      });
    });
  }

  close(): void {
    if (this.closed) return;

    this.process.stdin.write("exit\n");
    this.process.stdin.end();
  }
}
