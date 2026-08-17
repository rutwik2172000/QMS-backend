import { randomInt } from "node:crypto";

export const generateTicketId = () => {
  const timestamp = Date.now().toString().slice(-6);
  const random = randomInt(1000, 10000);

  return `QMS-${timestamp}${random}`;
};