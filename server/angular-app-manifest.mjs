
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/surprise/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/surprise"
  },
  {
    "renderMode": 2,
    "route": "/surprise/letter"
  },
  {
    "renderMode": 2,
    "route": "/surprise/love"
  },
  {
    "renderMode": 2,
    "route": "/surprise/promises"
  },
  {
    "renderMode": 2,
    "route": "/surprise/future"
  },
  {
    "renderMode": 2,
    "route": "/surprise/heart"
  },
  {
    "renderMode": 2,
    "route": "/surprise/birthday"
  },
  {
    "renderMode": 2,
    "redirectTo": "/surprise",
    "route": "/surprise/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 3843, hash: '6edb94680f01f3827b12974991c412a3b714884b8604b96a10532a21fbcbab91', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 959, hash: '0a830c7618ed048252ef5984d3db883beb7cbf61a47fdcd8ddb4d7f3342167a4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 18579, hash: '2ca2bfad089234a0cd51351dc47313e3d8d40f10790b692fb4c01a9f633ec72f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'promises/index.html': {size: 18006, hash: 'e95f6d013f6f9e0ec2f08e0695008dcd8368c0b84743a04f8ef468556f66f68f', text: () => import('./assets-chunks/promises_index_html.mjs').then(m => m.default)},
    'letter/index.html': {size: 27136, hash: '13883840ff1efe6e2f0d831f3d5e7c9d759715bb8b70a0ce046c209e127f021b', text: () => import('./assets-chunks/letter_index_html.mjs').then(m => m.default)},
    'love/index.html': {size: 17720, hash: '7469ffa43349e2097e6ff796f245e36056c5433658395093030efc8e50592027', text: () => import('./assets-chunks/love_index_html.mjs').then(m => m.default)},
    'birthday/index.html': {size: 17666, hash: '4c5737e11b6f4cb5c16cc19dda3e9656a9732141ee2f59761e04407904ae808c', text: () => import('./assets-chunks/birthday_index_html.mjs').then(m => m.default)},
    'future/index.html': {size: 17861, hash: 'c67d221c94d2a959d69b52b3bb56def6ea00eac2a0eb1c57dd2452b473733c9c', text: () => import('./assets-chunks/future_index_html.mjs').then(m => m.default)},
    'heart/index.html': {size: 33945, hash: 'b00b3301b07e102f920a4ef3edff446daa8318eac8884ba3f8e10286184cd7a7', text: () => import('./assets-chunks/heart_index_html.mjs').then(m => m.default)},
    'styles-MLMVLDXS.css': {size: 10087, hash: 'PEhVUvWE/zU', text: () => import('./assets-chunks/styles-MLMVLDXS_css.mjs').then(m => m.default)}
  },
};
