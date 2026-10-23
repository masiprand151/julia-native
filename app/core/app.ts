export interface AppConfig {
  name: string;
  version?: string;
  onStart?: () => void | Promise<void>;
  onExit?: () => void | Promise<void>;
}

export async function App(config: AppConfig): Promise<void> {
  console.log("================================");
  console.log(`  ${config.name}`);
  console.log("================================");
  console.log(`Version: ${config.version ?? "0.1.0"}`);

  console.log("\nMemulai aplikasi Jupiter...");

  try {
    await config.onStart?.();

    console.log("\nAplikasi berhasil berjalan.");
  } catch (error: unknown) {
    console.error("Gagal menjalankan aplikasi:", error);
    process.exitCode = 1;
  }
}
