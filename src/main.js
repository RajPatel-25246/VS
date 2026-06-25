import * as monaco from "monaco-editor";

monaco.editor.create(
  document.getElementById("editor"),
  {
    value: `<h`,
    language: "html",
    theme: "vs-dark",
    automaticLayout: true
  }
);