import { Client, Account, TablesDB } from "react-native-appwrite";

export const APPWRITE_ENDPOINT = "https://nyc.cloud.appwrite.io/v1";
export const APPWRITE_PROJECT_ID = "6b1aae58003e3f98611e";
export const APPWRITE_DATABASE_ID = "gistme_core";

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const tables = new TablesDB(client);

// Keep privileged API keys and all payment/AI provider secrets on a trusted server.
