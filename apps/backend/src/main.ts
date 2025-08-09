import { NestFactory } from '@nestjs/core'
import {
  FastifyAdapter,
  NestFastifyApplication
} from '@nestjs/platform-fastify'
import { AppModule } from './app.module'
import { ConfigService } from '@nestjs/config'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  )
  app.useGlobalPipes(new ValidationPipe())
  app.setGlobalPrefix('api')
  app.enableCors({
    origin: '*'
  })
  const configService = app.get<ConfigService>(ConfigService)
  const port = configService.get<string>('port')

  await app
    .listen(port, '0.0.0.0')
    .then(() => console.log(`[server]: Server is running on port = ${port}`))
}
bootstrap()
