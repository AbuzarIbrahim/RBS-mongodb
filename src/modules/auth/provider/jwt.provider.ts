import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

const JwtProvider = JwtModule.registerAsync({
  global: true,
  imports: [],
  useFactory: (config: ConfigService) => {
    const secret: string = config.getOrThrow<string>('jwt.secret');
    const expiresIn: string = config.getOrThrow<string>('jwt.expiresIn');
    return {
      secret,
      signOptions: { expiresIn },
    };
  },
  inject: [ConfigService],
});

export default JwtProvider;
