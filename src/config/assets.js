const proxy = (url, w) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=85`;

export const ASSETS = {
  dunes: proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261124_025933_fa37857a-0e54-406c-ae1a-9983cf44beaa.png', 2048),
  flowers: proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261124_025937_de627bd0-51ca-4cd2-bb18-42078b8b6ae8.png', 2048),
  ingr: proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261124_030133_951f1e52-743a-4384-8e3b-b48d09875864.png', 2048),
  tins: proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261124_030106_c6bd583e-b8e6-415e-97de-f03e46986ba5.png', 2048),
  funnel: proxy('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261124_025837_8a2d9b71-23b2-4369-b282-6a9fc7da56df.png', 1440),
};

export const INGR_IDS = ['rose', 'tea', 'peel', 'cassia', 'amber', 'card'];

export const SPRITES = {
  i_tea:    { sheet: 'ingr', W: 2048, H: 1152, x: 57,   y: 144,  w: 437, h: 343 },
  i_card:   { sheet: 'ingr', W: 2048, H: 1152, x: 563,  y: 158,  w: 420, h: 290 },
  i_cassia: { sheet: 'ingr', W: 2048, H: 1152, x: 1054, y: 173,  w: 435, h: 275 },
  i_peel:   { sheet: 'ingr', W: 2048, H: 1152, x: 1561, y: 187,  w: 410, h: 295 },
  i_rose:   { sheet: 'ingr', W: 2048, H: 1152, x: 61,   y: 655,  w: 409, h: 346 },
  i_amber:  { sheet: 'ingr', W: 2048, H: 1152, x: 616,  y: 650,  w: 338, h: 323 },
  drop:     { sheet: 'ingr', W: 2048, H: 1152, x: 1151, y: 633,  w: 219, h: 355 },
  tin_l:    { sheet: 'tins', W: 2048, H: 2048, x: 64,   y: 252,  w: 582, h: 463 },
  tin_m:    { sheet: 'tins', W: 2048, H: 2048, x: 734,  y: 252,  w: 582, h: 463 },
  tin_r:    { sheet: 'tins', W: 2048, H: 2048, x: 1403, y: 251,  w: 580, h: 463 },
  lid_l:    { sheet: 'tins', W: 2048, H: 2048, x: 188,  y: 902,  w: 334, h: 329 },
  lid_m:    { sheet: 'tins', W: 2048, H: 2048, x: 855,  y: 903,  w: 333, h: 328 },
  lid_r:    { sheet: 'tins', W: 2048, H: 2048, x: 1528, y: 903,  w: 333, h: 328 },
  p_m:      { sheet: 'tins', W: 2048, H: 2048, x: 87,   y: 1556, w: 537, h: 280 },
  p_l:      { sheet: 'tins', W: 2048, H: 2048, x: 1449, y: 1355, w: 502, h: 480 },
  p_r:      { sheet: 'tins', W: 2048, H: 2048, x: 1449, y: 1355, w: 502, h: 480, mirror: true },
};
