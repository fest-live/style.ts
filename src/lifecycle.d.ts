import type { AnimationOptions } from "./types";
export declare const dispatchLifecycleEvent: (el: any, type: string) => boolean;
export declare const waitElementAnimations: (el: any) => Promise<void>;
export declare const appear: (el: any, options?: AnimationOptions | null) => Promise<boolean>;
export declare const disappear: (el: any, options?: AnimationOptions | null) => Promise<boolean>;
export declare const decorShow: AnimationOptions;
export declare const decorHide: AnimationOptions;
export declare const initVisibility: (ROOT?: any, animations?: {
    appear?: AnimationOptions | null;
    disappear?: AnimationOptions | null;
}) => Promise<void>;
//# sourceMappingURL=lifecycle.d.ts.map