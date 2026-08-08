import { createContext } from "react";

interface UserContextType {
  loggedInUser: string;
  setLoggedInUser: React.Dispatch<React.SetStateAction<string>>;
}

const UserContext = createContext<UserContextType>({
  loggedInUser: "User",
  setLoggedInUser: () => {},
});

export default UserContext;
