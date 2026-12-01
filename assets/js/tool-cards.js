// Both the homepage and the catalogue use the same tool records.
const toolGrid = document.querySelector('[data-tools]');
if (toolGrid) {
  const tiles = TOOLS.map(tool => {
    const tile = document.createElement('a');
    tile.className = 'tile';
    tile.dataset.kind = 'Play tool';
    tile.href = tool.link;
    const media = document.createElement('div');
    media.className = tool.mediaClass || '';
    const image = document.createElement('img');
    image.src = tool.image;
    image.alt = tool.alt || tool.title;
    media.append(image);
    const category = document.createElement('span');
    category.className = 'meta';
    category.textContent = tool.category;
    const title = document.createElement('h3');
    title.textContent = tool.title;
    const description = document.createElement('p');
    description.textContent = tool.body;
    tile.append(media, category, title, description);
    return tile;
  });
  toolGrid.replaceChildren(...tiles);
}
