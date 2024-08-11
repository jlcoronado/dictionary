import { EnvironmentVariables } from './env.validation';

export interface Config {
  appEnv: string;
  port: string;
  db_name: string;
  db_host: string;
  db_port: number;
  db_username: string;
  db_password: string;
}

export default (): Config => {
  const processEnv = process.env as unknown as EnvironmentVariables;
  return {
    appEnv: processEnv.NODE_ENV,
    port: processEnv.PORT || '3000',
    db_name: processEnv.DB_NAME,
    db_host: processEnv.DB_HOST,
    db_password: processEnv.DB_PASSWORD,
    db_username: processEnv.DB_USERNAME,
    db_port: processEnv.DB_PORT,
  };
};
