import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Role } from '../../generated/prisma/enums.js';
import { ConfigService } from '@nestjs/config';
import { EnvVars } from '../../config/env.validation.js';

export interface JwtPayload {
  sub: number;
  email: string;
  role: Role;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService<EnvVars, true>) {
  super({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    ignoreExpiration: false,
    secretOrKey: configService.get('JWT_SECRET', { infer: true }),
  });
}

  validate(payload: JwtPayload): JwtPayload {
    return payload;
  }
}
