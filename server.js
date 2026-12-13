const http = require('http');
const os = require('os');
const start = Date.now();
async function egress() {
  try {
    const r = await fetch('https://api.ipify.org?format=json', {signal: AbortSignal.timeout(5000)});
    return await r.json();
  } catch (e) { return {error: String(e)}; }
}
const server = http.createServer(async (req, res) => {
  const ip = await egress();
  const body = {
    ok: true, service: 'nexa-probe', time: new Date().toISOString(),
    uptime_s: Math.round((Date.now()-start)/1000),
    hostname: os.hostname(), platform: os.platform(), arch: os.arch(),
    cpus: os.cpus().length, cpu_model: os.cpus()[0]?.model,
    total_mem_mb: Math.round(os.totalmem()/1048576),
    free_mem_mb: Math.round(os.freemem()/1048576),
    node: process.version, egress_ip: ip.ip || null, egress_error: ip.error || null,
    env_keys: Object.keys(process.env).filter(k => !/key|token|secret|password/i.test(k)).sort()
  };
  res.writeHead(200, {'content-type':'application/json'});
  res.end(JSON.stringify(body, null, 2));
});
server.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('nexa-probe listening'));
