import * as SecureStore from 'expo-secure-store';

const USER_KEY = 'little_lemon_user';
const LOGGED_IN_KEY = 'little_lemon_logged_in';

export async function saveUser(user) {
  await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
}

export async function getUser() {
  const json = await SecureStore.getItemAsync(USER_KEY);
  return json ? JSON.parse(json) : null;
}

export async function setLoggedIn(isLoggedIn) {
  if (isLoggedIn) {
    await SecureStore.setItemAsync(LOGGED_IN_KEY, 'true');
  } else {
    await SecureStore.deleteItemAsync(LOGGED_IN_KEY);
  }
}

export async function getLoggedIn() {
  const value = await SecureStore.getItemAsync(LOGGED_IN_KEY);
  return value === 'true';
}
