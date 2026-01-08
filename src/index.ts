import { setUser, readConfig, Config } from "./config";
function main() {
  setUser("nabil");
  const savedUser = readConfig();
  console.log(savedUser);
}

main();
