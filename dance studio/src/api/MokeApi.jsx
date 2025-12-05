// Fake API with localStorage to simulate server
export const getUser = async (email) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find(u => u.email === email) || null;
};

export const createUser = async (user) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  return user;
};
