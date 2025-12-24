import { useState } from "react";

const AUTH_STATE = {
  LOGIN: "LOGIN",
  VERIFY: "VERIFY",
  AUTHENTICATED: "AUTHENTICATED",
};

function App() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [error, setError] = useState("");
  const [authState, setAuthState] = useState(AUTH_STATE.LOGIN);
  const user = {
    id: 1,
    email: "krithik@gmail.com",
    user_name: "krithik1909",
    name: "Krithik",
  };

  const verifyUserIdentity = () => {
    if (user.email === userEmail) {
      setAuthState(AUTH_STATE.AUTHENTICATED);
      setError("");
      setUserEmail("");
    } else {
      setError("Verification failed! Please enter the correct email");
    }
  };

  const signIn = () => {
    if (user.email === userName) {
      setAuthState(AUTH_STATE.AUTHENTICATED);
      setError("");
      setUserName("");
    } else if (user.user_name === userName) {
      setAuthState(AUTH_STATE.VERIFY);
      setUserName("");
    } else {
      setError("Invalid User");
    }
  };

  const signOut = () => {
    setAuthState(AUTH_STATE.LOGIN);
  };
  return (
    <div className="flex bg-yellow-500 h-screen items-center justify-center overflow-hidden">
      {authState === AUTH_STATE.AUTHENTICATED && (
        <div className="max-w-lg bg-fuchsia-500 w-full flex flex-col gap-2 items-center justify-center h-60 rounded-xl">
          <h1 className="font-bold text-white text-xl">WELCOME {user.name}</h1>
          <button
            className="bg-yellow-500 p-2 text-white hover:text-black cursor-pointer rounded-lg font-bold"
            onClick={signOut}
          >
            Sign Out
          </button>
        </div>
      )}
      {authState === AUTH_STATE.LOGIN && (
        <div className="flex flex-col gap-2 max-w-72 mx-auto">
          {error && <p className="text-sm font-medium text-red-500">{error}</p>}
          <div className="flex gap-2">
            <input
              className="border-2 border-gray-200 bg-white rounded-lg flex-1 px-2 py-1"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Email or Username"
            />
            <button
              className="bg-yellow-500 border-amber-50 cursor-pointer border-2 text-white text-sm font-bold px-2 rounded-lg hover:bg-white hover:text-black"
              onClick={signIn}
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
      {authState === AUTH_STATE.VERIFY && (
        <div className="flex flex-col gap-2 max-w-72 mx-auto">
          {error && <p className="text-sm font-medium text-red-500">{error}</p>}
          <div className="flex gap-2 max-w-72 mx-auto">
            <input
              className="border-2 border-gray-200 bg-white rounded-lg flex-1 px-2 py-1"
              type="text"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Verify Email"
            />
            <button
              className="bg-yellow-500 border-amber-50 cursor-pointer border-2 text-white text-sm font-bold px-2 rounded-lg hover:bg-white hover:text-black"
              onClick={verifyUserIdentity}
            >
              Verify
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
