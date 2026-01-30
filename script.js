const markdownInput = document.getElementById('markdown-input');
const markdownOutput = document.getElementById('markdown-output');

const defaultMarkdown = `# Welcome to Markdown Compiler

Type your markdown in the left panel and see it rendered on the right!

## Features

- **Bold text** and *italic text*
- Lists (ordered and unordered)
- [Links](https://example.com)
- Code blocks and \`inline code\`
- And much more!

## Example Code

\`\`\`javascript
function greet(name) {
    return \`Hello, \${name}!\`;
}
\`\`\`

## Lists

1. First item
2. Second item
3. Third item

- Bullet point
- Another bullet
  - Nested bullet

> This is a blockquote. You can use it for important notes or quotes.

---

Try editing the markdown on the left!
`;

markdownInput.value = defaultMarkdown;

function compileMarkdown() {
    const markdown = markdownInput.value;
    const html = marked.parse(markdown);
    markdownOutput.innerHTML = html;
}

markdownInput.addEventListener('input', compileMarkdown);

compileMarkdown();
