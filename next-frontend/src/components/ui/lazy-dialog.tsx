"use client";

/**
 * Drop-in replacement for "@/components/ui/dialog" that keeps the Radix dialog
 * code (focus scope, scroll lock, portal, …) out of the initial JS bundle.
 *
 * A closed dialog renders only its trigger (as a plain button / Slot). The real
 * dialog module is downloaded the first time any lazy dialog opens (or when the
 * pointer/focus reaches a trigger), then the real Radix components take over.
 * Use it for dialogs that are closed on page load.
 */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import type * as RealDialog from "./dialog";

type Mod = typeof RealDialog;

let cached: Mod | null = null;
let pending: Promise<Mod> | null = null;
function loadDialog(): Promise<Mod> {
  if (cached) return Promise.resolve(cached);
  if (!pending) pending = import("./dialog").then((m) => (cached = m));
  return pending;
}

const LazyDialogContext = React.createContext<{ mod: Mod | null; requestOpen: () => void }>({
  mod: null,
  requestOpen: () => {},
});

type RootProps = React.ComponentPropsWithoutRef<Mod["Dialog"]>;

function Dialog({ open, defaultOpen, onOpenChange, children, ...rest }: RootProps) {
  const [innerOpen, setInnerOpen] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? !!open : innerOpen;
  // Always start unloaded so server and client render the same markup.
  const [mod, setMod] = React.useState<Mod | null>(null);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  React.useEffect(() => {
    if (!isOpen || mod) return;
    let live = true;
    loadDialog().then((m) => live && setMod(m));
    return () => {
      live = false;
    };
  }, [isOpen, mod]);

  const ctx = React.useMemo(() => ({ mod, requestOpen: () => setOpen(true) }), [mod, setOpen]);

  if (!mod) {
    return <LazyDialogContext.Provider value={ctx}>{children}</LazyDialogContext.Provider>;
  }
  const Root = mod.Dialog;
  return (
    <LazyDialogContext.Provider value={ctx}>
      <Root open={isOpen} onOpenChange={setOpen} {...rest}>
        {children}
      </Root>
    </LazyDialogContext.Provider>
  );
}

type TriggerProps = React.ComponentPropsWithoutRef<Mod["DialogTrigger"]>;

const DialogTrigger = React.forwardRef<HTMLButtonElement, TriggerProps>(
  ({ asChild, onClick, onPointerEnter, onFocus, ...props }, ref) => {
    const { mod, requestOpen } = React.useContext(LazyDialogContext);
    if (mod) {
      const RealTrigger = mod.DialogTrigger;
      return (
        <RealTrigger
          ref={ref}
          asChild={asChild}
          onClick={onClick}
          onPointerEnter={onPointerEnter}
          onFocus={onFocus}
          {...props}
        />
      );
    }
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        {...(asChild ? {} : { type: "button" as const })}
        aria-haspopup="dialog"
        onPointerEnter={(e: React.PointerEvent<HTMLButtonElement>) => {
          onPointerEnter?.(e);
          loadDialog(); // warm up the chunk before the click lands
        }}
        onFocus={(e: React.FocusEvent<HTMLButtonElement>) => {
          onFocus?.(e);
          loadDialog();
        }}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          onClick?.(e);
          if (!e.defaultPrevented) requestOpen();
        }}
        {...props}
      />
    );
  }
);
DialogTrigger.displayName = "LazyDialogTrigger";

/** A part that only exists inside an open, loaded dialog. */
function lazyPart<K extends Exclude<keyof Mod, "Dialog" | "DialogTrigger">>(key: K): Mod[K] {
  const Part = React.forwardRef<unknown, Record<string, unknown>>((props, ref) => {
    const { mod } = React.useContext(LazyDialogContext);
    if (!mod) return null;
    const Real = mod[key] as unknown as React.ComponentType<
      Record<string, unknown> & { ref?: React.Ref<unknown> }
    >;
    return <Real {...props} ref={ref} />;
  });
  Part.displayName = `Lazy${String(key)}`;
  return Part as unknown as Mod[K];
}

const DialogPortal = lazyPart("DialogPortal");
const DialogOverlay = lazyPart("DialogOverlay");
const DialogClose = lazyPart("DialogClose");
const DialogContent = lazyPart("DialogContent");
const DialogHeader = lazyPart("DialogHeader");
const DialogFooter = lazyPart("DialogFooter");
const DialogTitle = lazyPart("DialogTitle");
const DialogDescription = lazyPart("DialogDescription");

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
