import type { ToastManager } from "@fragiola/primitives/toast";
import { describe, expectTypeOf, it } from "vitest";
import { h } from "vue";
import { createToastManager } from "../src/components/toast/create-toast-manager.ts";
import {
    ToastProvider,
    type ToastProviderProps,
} from "../src/components/toast/toast-provider.ts";

// #156: the Provider takes a queue of the app's own data (`pnpm typecheck` compiles this file;
// `ToastManager<Order>` failed with TS2322 before, as `update`'s function form made `Data`
// invariant).
interface Order {
    total: number;
}

describe("Vue Toast Provider types", () => {
    it("takes a manager typed with the app's data", () => {
        const orders = createToastManager<Order>();
        const props: ToastProviderProps = { toastManager: orders };
        const provider = h(ToastProvider, { toastManager: orders });
        expectTypeOf(orders).toExtend<ToastManager<unknown>>();
        expectTypeOf(props).not.toBeAny();
        expectTypeOf(provider).not.toBeAny();
    });
});
