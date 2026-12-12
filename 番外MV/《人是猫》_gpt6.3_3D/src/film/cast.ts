// Project artwork for the embroidered patch and the in-story phone decals.
function artwork(file: string) {
  const image = new Image()
  image.src = `/cast/${file}.png`
  return image
}

export const cast = { apron: artwork('apron'), whale: artwork('whale'), benyu: artwork('benyu') }