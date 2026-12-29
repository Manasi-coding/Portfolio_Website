// Entry, image, depth layer, aspect ratio, vertical offset in row units.
export const rows = [
  [
    ['vjti-intern', '/df-vision/arm.jpg', 0, .77, .12],
    ['svkm-educonnect', '/educonnect/backend.png', 2, 1.777, .31],
    ['edusign', '/edusign/tracking.png', 1, 1.777, .02],
    ['cross-lender', '/cross-lender/cross3.jpg', 0, 1.53, .1],
    ['svkm-aic', '/svkm-aic/application.png', 1, 1.874, -.09],
    ['divroute-fl', '/divroute-fl/dv3.jpg', 2, 1.792, .01],
  ],
  [
    ['stack', '/stack/logos.png', 1, 2.000, -.14],
    ['divroute-fl', '/divroute-fl/dashboard.png', 0, 1.777, .03],
    ['cross-lender', '/cross-lender/cross1.jpg', 2, 1.358, .05],
  ],
  [
    ['svkm-educonnect', '/educonnect/messaging.png', 0, 1.5, -.16],
    ['vjti-intern', '/df-vision/perception.png', 2, 1.5, .08],
    ['svkm-aic', '/svkm-aic/innovation.png', 1, 1.256, -.12],
    ['divroute-fl', '/divroute-fl/dv2.jpg', 1, 1.568, .08],
  ],
  [
    ['cross-lender', '/cross-lender/cross2.jpg', 1, 1.24, .03],
    ['vjti-intern', '/df-vision/grasp.png', 0, 1.777, -.1],
    ['svkm-educonnect', '/educonnect/notifications.png', 2, 1.777, .1],
    ['edusign', '/edusign/alphabet.png', 0, 1.448, -.08],
  ],
];

export function imagePath(art) {
  return art.startsWith('/') ? art : '/placeholders/' + art + '.webp';
}

export function thumbnail(art) {
  if (art.startsWith('/cross-lender/')) return art.replace('.jpg', '-small.webp');
  return (art.startsWith('/df-vision/') || art.startsWith('/edusign/') || art.startsWith('/educonnect/') || art.startsWith('/svkm-aic/') || art.startsWith('/stack/')) ? art.replace('.png', '-small.webp') : imagePath(art);
}

export const artwork = {};
for (const [id, art] of rows.flat()) {
  artwork[id] ??= imagePath(art);
}
