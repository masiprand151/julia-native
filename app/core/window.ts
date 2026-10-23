import { NativeCore } from "./native";

export interface WindowOptions {
  title: string;
  width: number;
  height: number;
}

export class Window {
  constructor(
    private native: NativeCore,
    public options: WindowOptions,
  ) {}

  async resize(width: number, height: number): Promise<string> {
    if (width <= 0 || height <= 0) {
      throw new Error("Ukuran window harus positif.");
    }

    const response = await this.native.send(`window.resize ${width} ${height}`);

    this.options.width = width;
    this.options.height = height;

    return response;
  }
}
