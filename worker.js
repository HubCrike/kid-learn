// Cloudflare Worker —— 通过 Static Assets 托管整个静态学习站点
// 路由采用 hash（#/xxx），所有请求回落到 index.html 即可，无需服务端逻辑
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 静态资源（js/css/字体/图片等）直接由 ASSETS 提供
    const asset = await env.ASSETS.fetch(request);
    if (asset && asset.status !== 404) {
      return asset;
    }

    // SPA / hash 路由回退：一律返回首页
    return env.ASSETS.fetch(new URL('/index.html', url));
  }
};
