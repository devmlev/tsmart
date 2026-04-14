/**
 * Shelly Cloud API service
 * Docs: https://shelly-api-docs.shelly.cloud/cloud-control-api
 */

/**
 * Fetch all devices registered in the Shelly Cloud account.
 * @param {string} serverUri  e.g. "shelly-12-eu.shelly.cloud"
 * @param {string} authKey    Shelly Cloud auth key
 */
export async function listDevices(serverUri, authKey) {
  const url = `https://${serverUri}/interface/device/list`;
  const body = new URLSearchParams({ auth_key: authKey });

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

  const data = await res.json();
  if (!data.isok) throw new Error(data.errors?.wrong_auth ? "Invalid auth key" : JSON.stringify(data.errors));
      console.log('Control response:', data.data);
      const deviceKey = Object.keys(data.data.devices)[0];

      // Acessa o ID usando a chave dinâmica
      console.log(data.data.devices[deviceKey].id);
  return data.data ?? {};
}

/**
 * Turn a relay channel on or off.
 * @param {string} serverUri  e.g. "shelly-12-eu.shelly.cloud"
 * @param {string} authKey    Shelly Cloud auth key
 * @param {string} deviceId   Device ID
 * @param {number} channel    Relay channel (0-based)
 * @param {"on"|"off"} turn
 */
export async function controlRelay(serverUri, authKey, deviceId, channel, turn) {
  const url = `https://${serverUri}/device/relay/control`;
  const body = new URLSearchParams({
    auth_key: authKey,
    id: deviceId,
    channel: String(channel),
    turn,
  });

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

  const data = await res.json();

  if (!data.isok) throw new Error(JSON.stringify(data.errors));
      console.log('Control response:', data);
  return data;
}
