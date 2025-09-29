"use client";

export default function DebugFirebase() {
  const cfg = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  return (
    <pre style={{padding:16}}>
      {JSON.stringify(
        {
          ...cfg,
          // замаскуємо ключ
          apiKeyMasked: (cfg.apiKey || "").slice(0,6) + "..." + (cfg.apiKey || "").slice(-4),
        },
        null,
        2
      )}
    </pre>
  );
}
