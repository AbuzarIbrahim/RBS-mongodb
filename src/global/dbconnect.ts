import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { softDeletePlugin } from './plugins/soft-delete.plugin';
import { Connection } from 'mongoose';

const dbconnect = MongooseModule.forRootAsync({
  imports: [],
  useFactory: (config: ConfigService) => {
    const connectionString = config.get<string>('database.connectionString');
    const masterDBName = config.get<string>('database.masterDBName');

    return {
      uri: connectionString,
      dbName: masterDBName,
      connectionFactory: (connection: Connection) => {
        connection.plugin(softDeletePlugin);
        return connection;
      },
    };
  },
  inject: [ConfigService],
});

export default dbconnect;
