import { MongoClient } from "mongodb";
import { MONGODB_URI } from '$app/env/private';

if (!MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
}

const uri = MONGODB_URI
const options = {}

const client = new MongoClient(uri, options);
export const clientPromise: Promise<MongoClient> = client.connect();