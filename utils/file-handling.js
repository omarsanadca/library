import fs from "fs/promises";
import path from "path";

export const readData = async (table) => { // books.json | authors.json
  const data = await fs.readFile(path.join("data", `${table}.json`), "utf-8");

  const records = JSON.parse(data);

  return records;
};

export const addData = async (table, record) => {
  const data = await readData(table);
  data.push(record);

  await fs.writeFile(
    path.join("data", `${table}.json`),
    JSON.stringify(data, null, 2)
  );
};

export const writeRecords = async (table, records) => {
  await fs.writeFile(
    path.join("data", `${table}.json`),
    JSON.stringify(records, null, 2)
  );
};
