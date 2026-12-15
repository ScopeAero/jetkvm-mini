// WireGuard helpers: settings, status, and a real server on this machine.
import { NO_CONFIG, connected, serverRefusal, startServer, useConfig } from '../../combined_load/runner/wireguard.mjs';
import { until } from './mini.mjs';

export { NO_CONFIG, connected, startServer };
export const settings = mini => mini.rpc('getWireguardSettings');
export const status = mini => mini.rpc('getWireguardStatus');
export const store = (mini, values) => mini.rpc('setWireguardSettings', { settings: values });
export const importConfig = (mini, conf) => useConfig(mini.rpc, conf);
export const whenConnected = (mini, seconds) => until(() => status(mini), connected, seconds);

/** Skips the test and returns true when this machine cannot run the server. */
export function skipWithoutServer(t) {
  const reason = serverRefusal();
  if (reason) t.skip(reason);
  return Boolean(reason);
}

export async function cleanState(mini) {
  await store(mini, NO_CONFIG);
  await until(() => status(mini), now => !now.enabled && !now.up, 20);
}
