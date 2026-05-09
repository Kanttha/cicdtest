let token = null;
let tokenCounter = 0;

function getToken() {
  return token;
}

function login(username, password) {
  tokenCounter++;
  token = `${username}-${password}-${tokenCounter}-${Date.now()}`;
  return token;
}

function logout() {
  token = null;
  tokenCounter = 0;
}

function refreshToken() {
  if (token) {
    tokenCounter++;
    const parts = token.split('-');
    token = `${parts[0]}-${parts[1]}-${tokenCounter}-${Date.now()}`;
  }
  return token;
}

module.exports = {
  getToken,
  login,
  logout,
  refreshToken,
};
