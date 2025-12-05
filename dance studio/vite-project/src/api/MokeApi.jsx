export const loginApi = async ({ id, password, dob }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const savedUser = JSON.parse(localStorage.getItem("registeredUser"));
      if (!savedUser) return reject({ message: "User not found" });

      if (
        savedUser.id === id &&
        savedUser.password === password &&
        savedUser.dob === dob
      ) {
        resolve({ user: savedUser, token: "mock-token-123" });
      } else {
        reject({ message: "Invalid details" });
      }
    }, 500);
  });
};

export const signupApi = async ({ id, password, dob }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.setItem(
        "registeredUser",
        JSON.stringify({ id, password, dob })
      );
      resolve({ message: "User registered" });
    }, 500);
  });
};
