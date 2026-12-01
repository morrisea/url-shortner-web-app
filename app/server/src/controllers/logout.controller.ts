import { Request, Response } from 'express';

export const logout = (req: Request, res: Response) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'prod',
    sameSite: process.env.NODE_ENV === 'prod' ? 'none' : 'strict',
  });

  return res.status(200).json({
    message: 'User logged out',
  });
};
