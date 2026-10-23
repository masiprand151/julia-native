export interface JuliaRuntimeInfo {
  name: string;
  version: string;
  language: string;
  engine: string;
}

export function getRuntimeInfo(): JuliaRuntimeInfo {
  return {
    name: "Julia",
    version: "0.1.0",
    language: "TypeScript",
    engine: "Node.js",
  };
}

export function printRuntimeInfo(): void {
  const info = getRuntimeInfo();

  console.log("================================");
  console.log(`       ${info.name} Framework`);
  console.log("================================");
  console.log(`Version  : ${info.version}`);
  console.log(`Language : ${info.language}`);
  console.log(`Engine   : ${info.engine}`);
  console.log("================================");
}
