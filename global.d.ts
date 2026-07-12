declare module "*.png" {
  const content: number;
  export default content;
}

declare global {
  namespace Deno {
    namespace env {
      function get(key: string): string | undefined;
    }

    function serve(handler: (req: Request) => Response | Promise<Response>): void;
  }
}

export {};
