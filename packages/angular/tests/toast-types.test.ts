import "@angular/compiler";
import { Component } from "@angular/core";
import {
    createToastManager,
    type ToastManager,
    ToastProvider,
} from "@fragiola/primitives-angular/toast";
import { describe, expect, expectTypeOf, it } from "vitest";

// #156: `[toastManager]` takes a queue of the app's own data (`pnpm typecheck` compiles this
// file's template under strict templates; `ToastManager<Order>` failed with TS2322 before, as
// `update`'s function form made `Data` invariant).
interface Order {
    total: number;
}

@Component({
    selector: "test-orders",
    imports: [ToastProvider],
    template: `<ng-container toastProvider [toastManager]="orders"></ng-container>`,
})
class Orders {
    readonly orders = createToastManager<Order>();
}

describe("Angular Toast Provider types", () => {
    it("takes a manager typed with the app's data, which keeps its own type", () => {
        const orders = new Orders().orders;
        expectTypeOf(orders).toEqualTypeOf<ToastManager<Order>>();
        expectTypeOf(orders).toExtend<ToastManager<unknown>>();
        const id = orders.add({ data: { total: 3 } });
        orders.update(id, (toast) => ({
            data: { total: (toast.data?.total ?? 0) + 1 },
        }));
        expect(orders.toasts()[0]?.data).toEqual({ total: 4 });
        orders.close();
    });
});
