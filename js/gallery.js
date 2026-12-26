function upDate(previewPic) {
  const image = document.getElementById("image");

  console.log("Preview changed:", previewPic.alt);
  image.textContent = previewPic.alt;
  image.style.backgroundImage = `url('${previewPic.src}')`;
  image.style.color = "transparent";
  image.style.textShadow = "none";
}

function unDo() {
  const image = document.getElementById("image");

  image.style.backgroundImage = "none";
  image.textContent = "Hover over or focus on an image.";
  image.style.color = "";
  image.style.textShadow = "";
}

function addTabFocus() {
  const images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }

  console.log("Tabindex added to", images.length, "gallery images.");
}
