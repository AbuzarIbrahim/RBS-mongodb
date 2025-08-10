export interface ConfigInterface {
  server: {
    port: number;
  };
  database: {
    connectionString: string;
    masterDBName: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
}

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Required environment variable ${name} is not set`);
  }
  return value;
}

const config = (): ConfigInterface => {
  return {
    server: {
      port: parseInt(process.env.PORT || '3001', 10),
    },
    database: {
      connectionString: getEnv('DATABASE_URI'),
      masterDBName: getEnv('MASTER_DB_NAME'),
    },
    jwt: {
      secret: getEnv('JWT_SECRET'),
      expiresIn: getEnv('JWT_EXPIRES_IN'),
    },
  };
};

export default config;
