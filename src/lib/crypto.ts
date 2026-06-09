
/**
 * Simple client-side encryption utility for sensitive 201 file data.
 * In a real-world production app, keys should be derived from user passwords 
 * or managed via a secure KMS with proper rotation policies.
 */

const ENCRYPTION_KEY = process.env.NEXT_PUBLIC_CLIENT_CRYPTO_KEY || "temporary-fallback-key-32-chars-long-!!";

async function getKey(password: string) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: enc.encode("dilg-ghrmis-salt"),
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptData(data: string): Promise<{ encrypted: string; iv: string }> {
  const key = await getKey(ENCRYPTION_KEY);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(data);
  const encrypted = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded
  );
  
  return {
    encrypted: btoa(String.fromCharCode(...new Uint8Array(encrypted))),
    iv: btoa(String.fromCharCode(...iv)),
  };
}

export async function decryptData(encryptedBase64: string, ivBase64: string): Promise<string> {
  const key = await getKey(ENCRYPTION_KEY);
  const iv = new Uint8Array(atob(ivBase64).split("").map(c => c.charCodeAt(0)));
  const encrypted = new Uint8Array(atob(encryptedBase64).split("").map(c => c.charCodeAt(0)));
  
  const decrypted = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    encrypted
  );
  
  return new TextDecoder().decode(decrypted);
}
