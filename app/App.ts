import { NativeCore } from "./core/native";
import { Window } from "./core/window";

async function main(): Promise<void> {
  const native = new NativeCore();

  try {
    const window = new Window(native, {
      title: "Aplikasi Julia",
      width: 800,
      height: 600,
    });

    console.log("Judul:", window.options.title);

    const response = await window.resize(1024, 768);

    console.log(response);
    console.log(
      "Ukuran baru:",
      window.options.width,
      "x",
      window.options.height,
    );
  } finally {
    native.close();
  }
}

main().catch(console.error);
