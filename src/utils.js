export function createMessage(role, text) {
  return {
    role,
    text
  };
}

export function getReplyFromApi(data) {
  return data?.reply || null;
}

export function isValidMessage(text) {
  return typeof text === "string" && text.trim().length > 0;
}

