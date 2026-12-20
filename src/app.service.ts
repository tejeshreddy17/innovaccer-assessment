import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

@Injectable()
export class AppService {
  async getHealth(): Promise<{ msg: string }> {
    return { msg: 'Server is running' };
  }

  async getStatus(): Promise<{ msg: string }> {
    return { msg: 'Server is healthy and ready to ingest' };
  }
}
