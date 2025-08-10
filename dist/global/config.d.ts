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
declare const config: () => ConfigInterface;
export default config;
