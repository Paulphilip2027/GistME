import { Client, Account } from "react-native-appwrite";

export const APPWRITE_ENDPOINT = "https://nyc.cloud.appwrite.io/v1";
export const APPWRITE_PROJECT_ID = "6b1aae58003e3f98611e";
export const APPWRITE_DATABASE_ID = "gistme_core";

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);

// Privileged API keys and wallet/payment writes must remain on trusted servers.
// TablesDB access will be added through a compatible SDK/server function.
