# Nexa Labs

[Nexa Labs](https://labs.nexa.education/) brings together 35 interactive maths tools and a game that takes you inside 30 schools around the world.

## Cool Schools

[Play Cool Schools](https://labs.nexa.education/cool-schools#world) or open [cool-schools/index.html](cool-schools/index.html) in a browser after downloading the repository. The game runs offline with illustrated cards. The live version shows photographs on the back of each card. Those photos have their own terms and are excluded from the download and the repository licences. Follow the links to visit the schools when you’re online.

The [source register](cool-schools/SOURCES.md) links each school card and its eight classroom ideas to the material we used. We chose the schools for the different ways they approach education. The order in the game is not a ranking.

## Maths you can move

[Browse the 35 tools](https://labs.nexa.education/maths). Explore fractions, move counters, mark a number line and draw on any diagram.

### Try the tools

[Download the library](https://github.com/Nexa-Education/nexa-labs/archive/refs/heads/main.zip), unzip it and open **index.html** in your browser. Open **guide.html** for the Hundred Square quiz, examples and research. Both work offline. You don’t need an account or a local server.

In the library, choose **Save SVG** to keep an editable diagram. Use **Open SVG** in the library to bring it back. The quiz saves a picture of the square and your annotations.

### Use a diagram in your own project

The 35 ready-made diagrams are in [svg](svg). To change the numbers, load [nexa-maths.js](nexa-maths.js) in a browser or use it with Node.js.

```html
<div id="bar"></div>
<script src="nexa-maths.js"></script>
<script>
  document.getElementById('bar').innerHTML = NexaMaths.render('bar-model', [4, 1]);
</script>
```

```js
const { models, render } = require('./nexa-maths.js');
console.log(models.map(({id, fields}) => ({id, fields})));
const quarter = render('hundred-square', [25]);
```

Run `node test.cjs` to check the library and its SVGs. Each HTML file contains its own copy of the code so it can run on its own. After changing the renderer, run `node sync.cjs` to update the library page and SVGs.

## Reuse and credit

Copyright © 2026 Nexa Education Ltd.

- The software, including the JavaScript, CSS and HTML code, is under the [MIT licence](LICENSE). Keep the copyright and permission notice with copies or substantial parts of the software.
- Nexa’s original diagrams, guide, quiz, Cool Schools artwork and writing (including our source notes) are under [Creative Commons Attribution-ShareAlike 4.0](LICENSES/CC-BY-SA-4.0.txt). Give credit, link to the licence and say what you changed. Share adaptations of this material under the same or a compatible licence.
- Nexa’s name and logos are excluded from these licences. The linked research and school websites belong to their respective authors and publishers.
- Cool Schools includes public domain map data from Natural Earth. The D3 libraries and the DM Sans and Press Start 2P fonts retain their own licences. You’ll find the notices in [the game file](cool-schools/index.html).

Example credit for an adapted diagram

> Adapted from [Nexa Labs](https://github.com/Nexa-Education/nexa-labs) by Nexa Education Ltd, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Colours changed.
