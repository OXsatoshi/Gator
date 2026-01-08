import fs from "fs";
import os, { homedir } from "os";
import path from "path";
export type Config = {
  currentUserName: string;
  dbUrl: string;
};

export function setUser(userName: string) {
  const config = readConfig();
  config.currentUserName = userName;
  writeConfig(config);
}
export function readConfig(): Config {
  const filePath = getConfigFilePath();
  try {
    const jsonData = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(jsonData);
    const configObj = validateConfig(data);
    return configObj;
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
    throw new Error("Couldn't read configuration file");
  }
}
function getConfigFilePath(): string {
  const userHomeDirectory = os.homedir();
  return path.join(userHomeDirectory, "/.gatorconfig.json");
}
function writeConfig(cfg: Config) {
  const configFilePath = getConfigFilePath();
  const content = JSON.stringify(
    {
      current_user_name: cfg.currentUserName,
      db_url: cfg.dbUrl,
    },
    null,
    2,
  );
  try {
    fs.writeFileSync(configFilePath, content, "utf-8");
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
    }
  }
}
function validateConfig(rawConfig: any): Config {
  if (
    !rawConfig.current_user_name ||
    typeof rawConfig.current_user_name != "string"
  )
    throw new Error("current_user_name is required");
  if (!rawConfig.db_url || typeof rawConfig.db_url != "string")
    throw new Error("db_url is required");
  return {
    currentUserName: rawConfig.current_user_name,
    dbUrl: rawConfig.db_url,
  };
}
