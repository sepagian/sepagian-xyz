declare module "*.css";

interface ImportMeta {
  glob: <T = unknown>(
    pattern: string,
    options?: {
      eager?: boolean;
      query?: string;
      import?: string;
      [option: string]: unknown;
    }
  ) => Record<string, T>;
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<object, object, unknown>;
  export default component;
}
