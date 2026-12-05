import { useEffect, type RefObject } from "react";

type TextField = HTMLInputElement | HTMLTextAreaElement;

const TEXT_TYPES = new Set(["text", "email", "tel", "url", "search", "number", "textarea"]);

/**
 * Tells a form what the visitor typed into it before React started.
 *
 * A form that is part of the server HTML can be typed into while the page's JS is
 * still loading. React leaves that text on screen, but the form's state starts
 * empty: the field counts as empty (a submit button that waits for a valid value
 * stays disabled) and the next re-render clears it.
 *
 * Right after React has taken over the form, `adopt` is called with the fields
 * that already have text, in document order. It is not called when there are
 * none, which is always the case for a form that was created in the browser.
 */
export function useTextTypedBeforeHydration(
  formRef: RefObject<HTMLFormElement | null>,
  adopt: (fields: TextField[]) => void,
): void {
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const fields = Array.from(form.querySelectorAll<TextField>("input, textarea")).filter(
      (field) => TEXT_TYPES.has(field.type) && field.value !== "",
    );
    if (fields.length > 0) adopt(fields);
    // Once, when the form appears: from then on React and the fields stay in step.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
