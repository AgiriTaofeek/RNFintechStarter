export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  userId: string;
};

let activeSession: AuthSession | null = null;

export function setAuthSession(session: AuthSession | null) {
  activeSession = session;
}

export function getAuthSession() {
  return activeSession;
}
