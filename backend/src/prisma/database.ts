function databaseConfig() {
  const connectionString = process.env.DATABASE_URL;

  if (connectionString) {
    const url = new URL(connectionString);
    const host = url.hostname;
    const local = host === "localhost" || host === "127.0.0.1" || host === "::1";

    return {
      host,
      port: url.port ? Number(url.port) : 3306,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: decodeURIComponent(url.pathname.replace(/^\//, "")),
      connectionLimit: 5,
      connectTimeout: 30_000,
      ...(local ? {} : { ssl: { rejectUnauthorized: true } }),
    };
  }

  const host = process.env.DATABASE_HOST ?? "localhost";
  const local = host === "localhost" || host === "127.0.0.1" || host === "::1";

  return {
    host,
    port: Number(process.env.DATABASE_PORT ?? 3306),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 5,
    connectTimeout: 30_000,
    ...(local ? {} : { ssl: { rejectUnauthorized: true } }),
  };
}

export { databaseConfig };
