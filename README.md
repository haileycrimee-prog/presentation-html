# Strictness as Practice

This is a dependency-free scrolling presentation built with HTML, CSS and JavaScript.
Open `index.html` in a current version of Chrome or Edge, or serve this folder with a
local web server.

## Editing the presentation

All presentation copy is stored in `content.js`. It contains:

- page title and top navigation labels
- hero title, accent line and keywords
- introductory statement
- Hofstede chart title, data note and six dimension scores
- five chapter titles, statements, quotes, keywords and image assignments
- reflection copy
- the exact in-text citation passages and final reference order
- image paths and alternative text

Edit the text inside quotation marks, then refresh the page. The HTML and JavaScript
read these values automatically, so no layout code needs to be changed for normal
copy edits.

The in-text citation passages are in the `citations` object. Each card displays the
exact sentence from the manuscript rather than bibliographic source metadata.

## Recording

A 1920 by 1080 browser window is recommended. The layout also supports smaller
desktop windows and mobile widths.

The Hofstede columns grow upward when the chart first enters the viewport. Section
text and photographs reveal as the page is scrolled. Reduced-motion preferences
disable these transitions.

## Files

- `index.html` contains the page shell, navigation and accessibility structure.
- `content.js` contains all editable presentation copy, citations and chart data.
- `styles.css` contains the visual system, responsive layout and animation states.
- `app.js` renders the content and handles scroll reveals, counters and navigation.
- `assets/` contains the supplied photographs and Hofstede chart reference.
