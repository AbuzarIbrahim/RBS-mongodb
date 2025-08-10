import { ConfigModule } from '@nestjs/config';
import config from '../config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
export const ConfigProvider = ConfigModule.forRoot({
  isGlobal: true,
  cache: true,
  envFilePath: ['.env.local', '.env'],
  load: [config],
});
