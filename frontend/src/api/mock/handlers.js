import { http, HttpResponse } from 'msw';

// Helper to load JSON files from public folder
const loadJSON = async (file) => {
  const response = await fetch(`/mock/json/${file}`);
  return response.json();
};

export const handlers = [
  // GET /restful/products
  http.get('/restful/products', async () => {
    const json = await loadJSON('products.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // GET /restful/advertisements
  http.get('/restful/advertisements', async () => {
    const json = await loadJSON('advertisements.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // POST /restful/products
  http.post('/restful/products', () =>
    HttpResponse.json({ code: 1, message: '远程调用已正确发出，但静态Mock运行模式并没有服务端支持，此操作未产生效果' }, { status: 200 })
  ),

  // PUT /restful/products
  http.put('/restful/products', () =>
    HttpResponse.json({ code: 1, message: '远程调用已正确发出，但静态Mock运行模式并没有服务端支持，此操作未产生效果' }, { status: 200 })
  ),

  // GET /restful/products/stockpile/*
  http.get(/\/restful\/products\/stockpile\/.*/, async () => {
    const json = await loadJSON('stockpile.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // PATCH /restful/products/stockpile/*
  http.patch(/\/restful\/products\/stockpile\/.*/, () =>
    HttpResponse.json({ code: 1, message: '远程调用已正确发出，但静态Mock运行模式并没有服务端支持，此操作未产生效果' }, { status: 200 })
  ),

  // GET /restful/products/*
  http.get(/\/restful\/products\/.*/, async ({ request }) => {
    const json = await loadJSON('products.json');
    const id = request.url.pathname.split('/').pop();
    const book = json.find(book => id === book.id.toString());
    return HttpResponse.json(book, { status: 200 });
  }),

  // GET /oauth/token*
  http.get(/\/oauth\/token.*/, async () => {
    const json = await loadJSON('authorization.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // GET /restful/accounts/*
  http.get(/\/restful\/accounts\/.*/, async () => {
    const json = await loadJSON('accounts.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // POST /restful/accounts
  http.post('/restful/accounts', () =>
    HttpResponse.json({ code: 0 }, { status: 200 })
  ),

  // PUT /restful/accounts
  http.put('/restful/accounts', () =>
    HttpResponse.json({ code: 0 }, { status: 200 })
  ),

  // POST /restful/settlements
  http.post('/restful/settlements', async () => {
    const json = await loadJSON('settlements.json');
    return HttpResponse.json(json, { status: 200 });
  }),

  // PATCH /restful/pay/*
  http.patch(/\/restful\/pay\/.*/, () =>
    HttpResponse.json({ code: 1, message: '远程调用已正确发出，但静态Mock运行模式并没有服务端支持，此操作未产生效果' }, { status: 200 })
  ),

  // DELETE /restful/products/*
  http.delete(/\/restful\/products\/.*/, () =>
    HttpResponse.json({ code: 1, message: '远程调用已正确发出，但静态Mock运行模式并没有服务端支持，此操作未产生效果' }, { status: 200 })
  ),
];