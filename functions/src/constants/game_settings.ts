/** Mirrors Flutter `GameSettings` values used when creating a room. */
export const ALTERNATIVE_VOTE_THRESHOLD = 3;
export const DEFAULT_TURN_DURATION_SECONDS = 40;
export const ALLOWED_TURN_DURATIONS = [20, 30, 40] as const;

/** Seconds after RTDB offline before the user is removed from their room. */
export const OFFLINE_THRESHOLD_SECONDS = 20;

/**
 * Active GCP/Firebase project id for RTDB naming.
 * @return {string} Project id from the runtime env, or the development default.
 */
function resolveProjectId(): string {
  return (
    process.env.GCLOUD_PROJECT ||
    process.env.GCP_PROJECT ||
    "password-challenge-55651"
  );
}

/** Default RTDB instance for the active Firebase project. */
export const RTDB_INSTANCE = `${resolveProjectId()}-default-rtdb`;

export const RTDB_URL =
  `https://${RTDB_INSTANCE}.europe-west1.firebasedatabase.app`;
