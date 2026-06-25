require.config({
    paths: {
        vs: "https://cdn.jsdelivr.net/npm/monaco-editor@latest/min/vs"
    }
});

window.editor = null;

require(["vs/editor/editor.main"], function () {

    window.editor = monaco.editor.create(
        document.getElementById("editor"),
        {
            value: `<h1>Hello World</h1>`,
            language: "html",
            theme: "vs-dark",
            automaticLayout: true,

            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: "on",

            minimap: {
                enabled: true
            },

            fontSize: 15,
            lineNumbers: "on",
            scrollBeyondLastLine: false
        }
    );

    // =========================
    // HTML Boilerplate
    // =========================

    monaco.languages.registerCompletionItemProvider("html", {

        provideCompletionItems: () => ({
            suggestions: [
                {
                    label: "!",
                    kind: monaco.languages.CompletionItemKind.Snippet,

                    insertText:
`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Document</title>
</head>
<body>

</body>
</html>`,

                    documentation: "HTML Boilerplate"
                }
            ]
        })

    });

    // =========================
    // HTML TAGS
    // =========================

    const htmlTags = [

        {
            label: "h1",
            detail: "Heading Level 1",
            insert: "<h1></h1>"
        },

        {
            label: "h2",
            detail: "Heading Level 2",
            insert: "<h2></h2>"
        },

        {
            label: "h3",
            detail: "Heading Level 3",
            insert: "<h3></h3>"
        },

        {
            label: "h4",
            detail: "Heading Level 4",
            insert: "<h4></h4>"
        },

        {
            label: "h5",
            detail: "Heading Level 5",
            insert: "<h5></h5>"
        },

        {
            label: "h6",
            detail: "Heading Level 6",
            insert: "<h6></h6>"
        },

        {
            label: "p",
            detail: "Paragraph",
            insert: "<p></p>"
        },

        {
            label: "div",
            detail: "Container Element",
            insert: "<div></div>"
        },

        {
            label: "span",
            detail: "Inline Container",
            insert: "<span></span>"
        },

        {
            label: "a",
            detail: "Hyperlink",
            insert: '<a href=""></a>'
        },

        {
            label: "img",
            detail: "Image Element",
            insert: '<img src="" alt="">'
        },

        {
            label: "form",
            detail: "HTML Form",
            insert: "<form></form>"
        },

        {
            label: "input",
            detail: "Input Field",
            insert: '<input type="text">'
        },

        {
            label: "button",
            detail: "Button Element",
            insert: "<button></button>"
        },

        {
            label: "table",
            detail: "Table Element",
            insert: "<table></table>"
        },

        {
            label: "tr",
            detail: "Table Row",
            insert: "<tr></tr>"
        },

        {
            label: "td",
            detail: "Table Data Cell",
            insert: "<td></td>"
        },

        {
            label: "header",
            detail: "Header Section",
            insert: "<header></header>"
        },

        {
            label: "footer",
            detail: "Footer Section",
            insert: "<footer></footer>"
        },

        {
            label: "section",
            detail: "Section Element",
            insert: "<section></section>"
        }
    ];

    // =========================
    // HTML AUTOCOMPLETE
    // =========================

    monaco.languages.registerCompletionItemProvider("html", {

        triggerCharacters: ["<"],

        provideCompletionItems: () => {

            return {
                suggestions: htmlTags.map(item => ({

                    label: item.label,

                    detail: item.detail,

                    documentation: item.detail,

                    kind:
                    monaco.languages
                    .CompletionItemKind.Keyword,

                    insertText: item.insert

                }))
            };

        }

    });

});