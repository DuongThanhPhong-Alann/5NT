import { createHash } from 'node:crypto';
import { MongoClient } from 'mongodb';
import { validSave } from '../src/progress/schema.js';

export function progressApi(env) {
  const uri = env.MONGODB_URI || (env.MONGODB_PASSWORD &&
    'mongodb+srv://kismetloveinvitation_db_user:' + encodeURIComponent(env.MONGODB_PASSWORD) +
    '@5nt.hcamvx5.mongodb.net/?retryWrites=true&w=majority');
  let client;
  function collection() {
    client ??= new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 4000, timeoutMS: 6000 });
    return client.db(env.MONGODB_DB || 'ngu_hanh').collection('progress');
  }
  async function handle(req, res, next) {
    if (req.url.split('?')[0] !== '/api/progress') return next();
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(body));
    };
    if (req.method !== 'GET' && req.method !== 'PUT') return send(405, {});
    const token = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
    if (!token) return send(401, {});
    if (!uri) return send(503, { error: 'not_configured' });
    const _id = createHash('sha256').update(token[1]).digest('hex');
    try {
      if (req.method === 'GET') {
        const row = await collection().findOne({ _id }, { projection: { _id: 0, revision: 1, save: 1 } });
        return send(200, row || { revision: 0, save: null });
      }
      if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(415, {});
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 8192) return send(413, {});
      }
      let parsed;
      try { parsed = JSON.parse(body); } catch { return send(400, {}); }
      const { save, revision } = parsed || {};
      if (!Number.isSafeInteger(revision) || revision < 0 || !validSave(save)) return send(400, {});
      // Match the previous revision to avoid a stale browser tab overwriting another save.
      const result = await collection().updateOne({ _id, revision }, {
        $set: { save, updatedAt: new Date() }, $inc: { revision: 1 }
      }, { upsert: revision === 0 });
      if (!result.matchedCount && !result.upsertedCount) return send(409, {});
      return send(200, { revision: revision + 1 });
    } catch (error) {
      if (error.code === 11000) return send(409, {});
      // Never send driver errors (which can include connection details) to the browser.
      return send(503, { error: 'unavailable' });
    }
  }
  return { handle, close: () => client?.close() };
}

export function progressPlugin(env) {
  function mount(server) {
    const api = progressApi(env);
    server.middlewares.use(api.handle);
    server.httpServer?.once('close', () => api.close());
  }
  return { name: 'game-progress', configureServer: mount, configurePreviewServer: mount };
}
