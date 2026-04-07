const getSubtleCrypto = (): SubtleCrypto => {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error(
      "Web Crypto is unavailable in this context. Use HTTPS/localhost or provide a plaintext model fallback."
    );
  }
  return subtle;
};

async function generateAESKey(password: string): Promise<CryptoKey> {
  const subtle = getSubtleCrypto();
  const passwordBuffer = new TextEncoder().encode(password);
  const hashedPassword = await subtle.digest("SHA-256", passwordBuffer);
  return subtle.importKey(
    "raw",
    hashedPassword.slice(0, 32),
    { name: "AES-CBC" },
    false,
    ["encrypt", "decrypt"]
  );
}

export const decryptFile = async (
  url: string,
  password: string
): Promise<ArrayBuffer> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch encrypted model (${response.status} ${response.statusText})`
    );
  }

  const encryptedData = await response.arrayBuffer();
  if (encryptedData.byteLength <= 16) {
    throw new Error("Encrypted model payload is invalid.");
  }

  const subtle = getSubtleCrypto();
  const iv = new Uint8Array(encryptedData.slice(0, 16));
  const data = encryptedData.slice(16);
  const key = await generateAESKey(password);
  return subtle.decrypt({ name: "AES-CBC", iv }, key, data);
};
