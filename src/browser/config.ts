import { BrowserVectorDB } from "lime-db-js";

const db = new BrowserVectorDB({
  dbName: "chat-llm-wasm",   // IndexedDB database name
  model: "Xenova/all-MiniLM-L6-v2", // optional — this is the default
});

await db.init((progress: any) => {
  console.log(`Loading model: ${progress.status}`);
});

//teting adding documents to the database
await db.addDocument(
  "React is a JavaScript library for building user interfaces.",
  { source: "docs", tags: ["react", "frontend"] },
  "articles",
);

await db.addDocument(
  "Vue.js is the progressive JavaScript framework.",
  { source: "docs" },
  "articles",
);

await db.addDocument(
  "Giovani is a developer.",
  { source: "docs" },
  "articles",
);