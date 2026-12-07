import "@angular/compiler";
import {
    type AfterViewInit,
    Component,
    Directive,
    provideZonelessChangeDetection,
    signal,
} from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
    BrowserTestingModule,
    platformBrowserTesting,
} from "@angular/platform-browser/testing";
import {
    injectHost,
    writeRenderedId,
} from "@fragiola/primitives-angular/internal";
import { afterEach, describe, expect, it } from "vitest";

TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
afterEach(() => TestBed.resetTestingModule());

/** A part with a generated id, as a picker's Trigger (`writeRenderedId`). */
@Directive({ selector: "[testPart]" })
class TestPart implements AfterViewInit {
    readonly rendered = signal<string | undefined>(undefined);
    private readonly readId = writeRenderedId(
        injectHost(),
        "generated",
        this.rendered,
    );

    ngAfterViewInit(): void {
        this.readId();
    }
}

@Component({
    selector: "test-parts",
    imports: [TestPart],
    template: `
        <button testPart id="own"></button>
        <button testPart [attr.id]="boundId"></button>
        <button testPart [id]="boundId"></button>
        <button testPart></button>
    `,
})
class TestParts {
    readonly boundId = "bound";
}

// #156: a part's rendered id is the consumer's (static or bound), else the generated one, and
// its relations read it (React's "the trigger's rendered id: the consumer's, else the generated
// one")
describe("writeRenderedId", () => {
    it("keeps the consumer's static or bound id, else writes the generated one", async () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()],
        });
        const fixture = TestBed.createComponent(TestParts);
        await fixture.whenStable();
        const buttons = [
            ...(fixture.nativeElement as HTMLElement).querySelectorAll(
                "button",
            ),
        ];
        expect(buttons.map((button) => button.id)).toEqual([
            "own",
            "bound",
            "bound",
            "generated",
        ]);
        const parts = fixture.debugElement
            .queryAll((element) => element.name === "button")
            .map((element) => element.injector.get(TestPart));
        expect(parts.map((part) => part.rendered())).toEqual([
            "own",
            "bound",
            "bound",
            "generated",
        ]);
    });
});
