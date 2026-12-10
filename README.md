# EduPDF Library

A responsive, no-login educational PDF library starter built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For best results, run it through a local static server (for example VS Code Live Server).

## Add your own PDF files
1. Copy a PDF you own or are authorized to distribute into the `pdfs/` folder.
2. Open `script.js`.
3. Add an entry to the `pdfs` array, using the exact path:

```js
{
  title: "My Biology Notes",
  category: "School",
  description: "Chapter-wise biology notes.",
  file: "pdfs/my-biology-notes.pdf"
}
```

Supported categories in the starter filters: `School`, `Competitive Exams`, `College`, `Notes`.
Use one of these exact category names, or add a matching filter in `index.html`.

## Publish online
Upload the project folder to a static hosting provider such as GitHub Pages, Netlify or Cloudflare Pages. Keep the `pdfs/` folder and its files in the published project.

## Important
- The six starter entries are examples; their PDF files are not included. Add real PDFs with matching filenames.
- The PDF preview depends on the browser's built-in PDF viewer.
- This static version has no admin panel or cloud upload system. Adding/updating PDFs requires editing `script.js` and uploading the files.
- Do not upload copyrighted books or private documents unless you have permission to share them.
- Public files in a static site can be downloaded by anyone. Do not store confidential documents here.
