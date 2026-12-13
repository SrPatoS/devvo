import { v7 as uuidv7 } from "uuid";
export const uuid = () => {
  return () => uuidv7();
};
