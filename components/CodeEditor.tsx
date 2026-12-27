"use client";
import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorView, keymap } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { indentUnit } from "@codemirror/language";
import { indentWithTab } from "@codemirror/commands";
import { oneDark } from "@codemirror/theme-one-dark";

export default function CodeEditor({
  initial,
  change,
  isPython = false,
}: {
  initial: string;
  change: (s: string) => void;
  isPython?: boolean;
}) {
  const slot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const view = new EditorView({
      parent: slot.current!,
      state: EditorState.create({
        doc: initial,
        extensions: [
          basicSetup,
          isPython
            ? [python(), indentUnit.of("    "), keymap.of([indentWithTab])]
            : javascript(),
          oneDark,
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({
            "aria-label": isPython ? "Python solution" : "JavaScript solution",
            "aria-multiline": "true",
            autocapitalize: "off",
          }),
          keymap.of([
            {
              key: "Mod-Enter",
              run: () => {
                slot.current
                  ?.closest("section")
                  ?.querySelector<HTMLButtonElement>("[data-run]")
                  ?.click();
                return true;
              },
            },
          ]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) change(update.state.doc.toString());
          }),
        ],
      }),
    });
    return () => view.destroy();
  }, [initial, change, isPython]);
  return <div ref={slot} className="codeMirror" />;
}
