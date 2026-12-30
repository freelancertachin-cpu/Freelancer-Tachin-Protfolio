declare module "*.css";
// The project has no @types/react, so allow `key` on custom components.
declare namespace JSX { interface IntrinsicAttributes { key?: string | number } }
declare module "*.webp" { const src: string; export default src; }
