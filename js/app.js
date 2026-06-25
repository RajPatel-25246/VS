let htmlCode = `<h1>Hello World</h1>`;

let cssCode = `h1{
color:red;
}`;

let jsCode = `console.log("Hello");`;

let currentFile = "html";

function loadFile(type){

    if(!window.editor) return;

    // Save current file

    if(currentFile === "html"){
        htmlCode = window.editor.getValue();
    }

    if(currentFile === "css"){
        cssCode = window.editor.getValue();
    }

    if(currentFile === "js"){
        jsCode = window.editor.getValue();
    }

    currentFile = type;

    // Load selected file

    if(type === "html"){

        monaco.editor.setModelLanguage(
            window.editor.getModel(),
            "html"
        );

        window.editor.setValue(htmlCode);
    }

    if(type === "css"){

        monaco.editor.setModelLanguage(
            window.editor.getModel(),
            "css"
        );

        window.editor.setValue(cssCode);
    }

    if(type === "js"){

        monaco.editor.setModelLanguage(
            window.editor.getModel(),
            "javascript"
        );

        window.editor.setValue(jsCode);
    }
}

function runCode(){

    if(!window.editor) return;

    if(currentFile === "html"){
        htmlCode = window.editor.getValue();
    }

    if(currentFile === "css"){
        cssCode = window.editor.getValue();
    }

    if(currentFile === "js"){
        jsCode = window.editor.getValue();
    }

    document.getElementById("preview").srcdoc = `
<!DOCTYPE html>
<html>
<head>
<style>
${cssCode}
</style>
</head>
<body>

${htmlCode}

<script>
${jsCode}
<\/script>

</body>
</html>
`;
}