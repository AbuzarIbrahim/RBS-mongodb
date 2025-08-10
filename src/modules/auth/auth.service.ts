import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
// import { UpdateAuthDto } from './dto/update-auth.dto';
import { SessionService } from '../session/session.service';
import { UserService } from '../user/user.service';
import { compare } from 'bcrypt';
// type loginMethods = 'local';

@Injectable()
export class AuthService {
  constructor(
    private readonly sessionsService: SessionService,
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    // private readonly eventEmitter: EventEmitter2,
    // private readonly abilityService: AbilityService,
  ) {}

  private async createSession(
    userId: string,
    // method: loginMethods = 'local',
    loginDto: LoginDto,
  ) {
    return this.sessionsService.create({
      userId,
      ip: loginDto.ip,
      userAgent: loginDto.userAgent,
    });
  }

  async getSessions(userId: string, page = 1, limit = 10) {
    const sessions = await this.sessionsService.getValidSessions(
      userId,
      page,
      limit,
    );
    return sessions;
  }

  checkSession(id: string) {
    return this.sessionsService.validateSession(id);
  }

  async signIn(loginDto: LoginDto) {
    const { login, password } = loginDto;
    // update user service
    const user = await this.userService.findByEmail(login);
    if (!user) {
      throw new BadRequestException('Email or Password is incorrect');
    }

    const isValid = await compare(password, user.password);
    if (!isValid) {
      // this.eventEmitter.emit('auth.signIn.failed', user, loginDto);
      throw new BadRequestException('Email or Password is incorrect');
    }

    const session = await this.createSession(user.id, loginDto);
    const { id } = user;

    // instead of user Object
    const payload = { sub: session.id, user: { id, login } };

    // this.eventEmitter.emit('auth.signIn.success', session, user);

    if (user.isVerified === false && user.type !== 'admin') {
      throw new BadRequestException('Email is not verified');
    }
    return {
      token: await this.jwtService.signAsync(payload),
      user,
    };
  }

  async deleteSession(sessionId: string, user: Express.User) {
    const session = await this.sessionsService.validateSession(sessionId);
    if (!session) {
      throw new NotFoundException('Session not found');
    }
    // await this.abilityService.throwUnlessCan(user, 'delete', session);
    const result = await this.sessionsService.invalidateSession(sessionId);
    return result;
  }
}
