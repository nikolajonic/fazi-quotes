export const ACCESS_TOKEN = "accessToken";
export const USERNAME = "username";

export function getSession() {
  return {
    token: localStorage.getItem(ACCESS_TOKEN),
    username: localStorage.getItem(USERNAME),
  };
}

export function setSession(data?: { token?: string; username?: string }) {
  if (data?.token) localStorage.setItem(ACCESS_TOKEN, data.token);
  else localStorage.removeItem(ACCESS_TOKEN);

  if (data?.username) localStorage.setItem(USERNAME, data.username);
  else localStorage.removeItem(USERNAME);
}

export function clearSession() {
  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(USERNAME);
}
