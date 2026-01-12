const htmlCode = document.getElementById("html");
const cssCode = document.getElementById("css");
const jsCode = document.getElementById("js");
const preview = document.getElementById("preview");

function runCode() {
  preview.srcdoc = `
    <html>
      <head>
        <style>${cssCode.value}</style>
      </head>
      <body>
        ${htmlCode.value}
        <script>${jsCode.value}<\/script>
      </body>
    </html>
  `;
}

htmlCode.addEventListener("input", runCode);
cssCode.addEventListener("input", runCode);
jsCode.addEventListener("input", runCode);
