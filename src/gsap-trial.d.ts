declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(target: any, vars: any);
    chars: any[];
    words: any[];
    lines: any[];
    revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(vars: any): ScrollSmoother;
    static get(): ScrollSmoother;
    static refresh(soft?: boolean): void;
    paused(value?: boolean): boolean | void;
    scrollTop(value?: number): number | void;
    scrollTo(target: any, smooth?: boolean, position?: string): void;
  }
}
