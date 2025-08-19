const { createCanvas, Image } = require('canvas');

function bufferToImage(buffer, width = 1200, height = 1200) {
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = buffer;
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toBuffer('image/svg+xml');
}

module.exports = {
    bufferToImage
};