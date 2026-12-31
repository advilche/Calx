# Sophomore Calc

Use Node 22.12+ or Node 24. In this folder run npm ci, then npm run dev and open the local URL printed by Vite. Run npm run build and npm run preview to test the production build. Publish only dist/ on a static host. No API keys or paid services are required.

## How a page gets built

1. index.html loads src/main.jsx. React mounts App inside the root element.
2. App reads the URL fragment. A link like #limits changes the fragment, and the hashchange listener updates route state. Browser Back works without server redirects. All pages share one HTML entry. Consider generating separate HTML pages for search discovery before a large public launch.
3. Index filters chapters from src/course.js. A topic becomes clickable when its exact title appears in lessons. Lesson displays the matching object. Equation uses KaTeX to turn trusted LaTeX strings into HTML and MathML. Keep contributions reviewed and never insert arbitrary HTML.
4. Solutions reads the same problems. Only problem 1 has a solution in this template. The check link opens its entry. All content is public in the bundle, including collapsed solutions.
5. Plan keeps an ordered list in React state and writes titles to localStorage under study. Clearing browser data clears the plan. Renaming a lesson can invalidate saved titles. Switch to stable IDs before frequent renames. Time estimates are editable in Plan.
6. src/style.css controls layout, color and mobile rules. Graph is an inline SVG. Change the course title and byline in main.jsx and index.html.

## Publish your first lesson

Replace the sample for The concept of a limit in src/course.js. Keep its id for existing links. For another lesson, copy the entire object with its title, match a title from chapters exactly and assign a unique lowercase id without spaces. Avoid notes, plan and solutions. Use tex followed by backticks for equations. Leave out solution to skip the answer. For longer lessons, replace the fixed fields with an ordered array of paragraph, equation and scan blocks when the material demands it.

For handwriting, export a cropped image into public/notes/ and add this property inside a lesson object before practice.

    scan: {
      src: "./notes/limits.png",
      alt: "The line y = x + 2 has an open circle at (2, 4).",
      caption: "The missing point does not change the limit."
    },

Include the mathematical reasoning in the adjacent text as well. Keep original documents outside public/. Before publishing, check authorship, remove personal details and use original or cleared exercises. For contributions, ask for a small pull request with the problem, explanation, source and permission information. Review before merging.

Solutions can be plain text or an ordered list of text and display-equation blocks:

    solution: [
      { type: "text", content: "The limit is:" },
      { type: "equation", value: tex`\lim_{x\to0} x^2 = 0` },
      { type: "text", content: "This is the value approached by x² as x approaches 0." },
    ],

Use `type: "equation"` for a KaTeX display block and `type: "text"` for prose. Existing string-valued solutions continue to work.

## Check changes

Search for a topic on mobile and desktop. Open a lesson, check equations and image descriptions, solve both exercises independently, open the first solution and return. Pick two lessons in Study plan, reload and clear the plan. Build again before publishing.
