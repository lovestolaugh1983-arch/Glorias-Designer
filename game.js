const stage = document.querySelector("#stage");
const placedLayer = document.querySelector("#placedLayer");
const statusText = document.querySelector("#status");
const welcome = document.querySelector("#welcome");
const finishScreen = document.querySelector("#finishScreen");
const tools = [...document.querySelectorAll(".tool[data-item]")];

const items = {
  couch: {
    label: "Couch",
    image: "assets/couch.png",
    width: 500,
    height: 325,
  },
  plant: {
    label: "Plant",
    image: "assets/plant.png",
    width: 140,
    height: 180,
  },
  table: {
    label: "Coffee table",
    image: "assets/coffeetable.png",
    width: 250,
    height: 180,
  },
  clock: {
    label: "Clock",
    image: "assets/clock.png",
    width: 110,
    height: 110,
  },
  desk: {
    label: "Desk",
    image: "assets/desk.png",
    width: 420,
    height: 280,
  },
  lamp: {
    label: "Lamp",
    image: "assets/lamp.png",
    width: 90,
    height: 600,
  },
  shelf: {
    label: "Bookshelf",
    image: "assets/bookshelf.png",
    width: 200,
    height: 600,
  },
};

let selectedItem = null;
const placedItems = [];

function setStatus(message) {
  statusText.textContent = message;
}

function selectItem(name) {
  selectedItem = name;
  tools.forEach((tool) => {
    tool.classList.toggle("selected", tool.dataset.item === name);
  });
  setStatus(`Tap the room to place ${items[name].label}`);
}

function clearSelection() {
  selectedItem = null;
  tools.forEach((tool) => tool.classList.remove("selected"));
  setStatus("Choose furniture");
}

function stagePoint(event) {
  const rect = stage.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
    stageWidth: rect.width,
    stageHeight: rect.height,
  };
}

function scaledWidth(item, stageWidth, stageHeight) {
  const baseScale = Math.min(stageWidth / 1536, stageHeight / 1024);
  const touchScale = stageWidth < 620 ? 1.32 : 1.08;
  const maxWidth = stageWidth * 0.6;
  return Math.min(item.width * baseScale * touchScale, maxWidth);
}

function placeItem(event) {
  if (!selectedItem || welcome.classList.contains("active") || finishScreen.classList.contains("active")) {
    return;
  }

  const point = stagePoint(event);
  const item = items[selectedItem];
  const img = document.createElement("img");
  const width = scaledWidth(item, point.stageWidth, point.stageHeight);

  img.className = "placed-item";
  img.src = item.image;
  img.alt = item.label;
  img.style.width = `${width}px`;
  img.style.left = `${clamp(point.x, width * 0.18, point.stageWidth - width * 0.18)}px`;
  img.style.top = `${clamp(point.y, 74, point.stageHeight - 90)}px`;

  placedLayer.appendChild(img);
  placedItems.push(img);
  clearSelection();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function undoLast() {
  const item = placedItems.pop();
  if (item) {
    item.remove();
    setStatus("Last item removed");
  }
}

function clearRoom() {
  placedItems.splice(0).forEach((item) => item.remove());
  clearSelection();
}

tools.forEach((tool) => {
  tool.addEventListener("click", () => selectItem(tool.dataset.item));
});

stage.addEventListener("pointerdown", placeItem);

document.querySelector("#startButton").addEventListener("click", () => {
  welcome.classList.remove("active");
  setStatus("Choose furniture");
});

document.querySelector("#finishButton").addEventListener("click", () => {
  finishScreen.classList.add("active");
});

document.querySelector("#playAgainButton").addEventListener("click", () => {
  finishScreen.classList.remove("active");
  clearRoom();
});

document.querySelector("#undoButton").addEventListener("click", undoLast);
document.querySelector("#clearButton").addEventListener("click", clearRoom);
