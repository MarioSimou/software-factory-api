declare module "bun" {
  interface Env {
    readonly PORT?: string;
    readonly HOSTNAME?: string;
  }
}
