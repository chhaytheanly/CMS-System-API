import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email must be valid' })
  login: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}

export class RefreshDto {
  @IsString()
  @IsNotEmpty({ message: 'Refresh Token is required' })
  refreshToken: string;
}

export class LogoutDto {
  @IsOptional()
  @IsString()
  jti?: string; // If not provided, logout all sessions
}