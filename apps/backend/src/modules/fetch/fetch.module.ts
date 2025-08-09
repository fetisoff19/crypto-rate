import { Module } from '@nestjs/common'
import { FetchService } from './fetch.service'
import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [HttpModule],
  providers: [FetchService],
  exports: [FetchService]
})
export class FetchModule {}
