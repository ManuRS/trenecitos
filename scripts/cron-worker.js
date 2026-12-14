// Worker de Cloudflare «trenecitos-cron»: redespliega la web cada día para renovar los horarios.
// Copia de referencia; se pega a mano en el panel de Cloudflare.
// Secreto CF_DEPLOY_HOOK: URL del Deploy hook del proyecto de Pages.
// Cron Trigger: 17 3 * * * (UTC).
export default {
  async scheduled(event, env) {
    const r = await fetch(env.CF_DEPLOY_HOOK, { method: 'POST' });
    if (!r.ok) throw new Error(`Hook: ${r.status}`);
  },
};
