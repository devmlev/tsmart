import { useState } from "react";
import { controlRelay } from "../services/shellyApi";
import styles from "./DeviceCard.module.css";

/**
 * Renders a single Shelly device with toggle switches for each relay channel.
 */
export default function DeviceCard({ device, deviceId, serverUri, authKey }) {
  const relays = device.relays ?? [];
  const [channelStates, setChannelStates] = useState(
    relays.map((r) => r.ison)
  );
  const [loadingChannels, setLoadingChannels] = useState(
    relays.map(() => false)
  );
  const [errors, setErrors] = useState(relays.map(() => null));

  async function handleToggle(channel) {
    const newState = !channelStates[channel];
    setLoadingChannels((prev) => prev.map((v, i) => (i === channel ? true : v)));
    setErrors((prev) => prev.map((v, i) => (i === channel ? null : v)));

    try {
      await controlRelay(serverUri, authKey, deviceId, channel, newState ? "on" : "off");
      setChannelStates((prev) => prev.map((v, i) => (i === channel ? newState : v)));
    } catch (err) {
      setErrors((prev) => prev.map((v, i) => (i === channel ? err.message : v)));
    } finally {
      setLoadingChannels((prev) => prev.map((v, i) => (i === channel ? false : v)));
    }
  }

  const online = device.online ?? false;

  return (
    <div className={`${styles.card} ${online ? styles.online : styles.offline}`}>
      <div className={styles.header}>
        <span className={styles.indicator} title={online ? "Online" : "Offline"} />
        <span className={styles.deviceId}>{deviceId}</span>
        <span className={styles.badge}>{online ? "Online" : "Offline"}</span>
      </div>

      {relays.length === 0 && (
        <p className={styles.noRelays}>No relay channels detected</p>
      )}

      <ul className={styles.relayList}>
        {relays.map((_, idx) => (
          <li key={idx} className={styles.relayRow}>
            <span className={styles.channelLabel}>Channel {idx}</span>

            {errors[idx] && <span className={styles.error}>{errors[idx]}</span>}

            <button
              className={`${styles.toggle} ${channelStates[idx] ? styles.on : styles.off}`}
              onClick={() => handleToggle(idx)}
              disabled={!online || loadingChannels[idx]}
              aria-label={`Turn channel ${idx} ${channelStates[idx] ? "off" : "on"}`}
            >
              {loadingChannels[idx] ? (
                <span className={styles.spinner} />
              ) : (
                channelStates[idx] ? "ON" : "OFF"
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
