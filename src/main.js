require('reflect-metadata');
require('dotenv').config();

const { NestFactory } = require('@nestjs/core');
const { ExpressAdapter } = require('@nestjs/platform-express');
const { Controller, Get, Module } = require('@nestjs/common');

class HealthController {tariq}
  getHealth() {
    return { status: 'ok' };
  }
}

// Apply NestJS decorators in plain JavaScript.
Controller()(HealthController);
Get('health')(
  HealthController.prototype,
  'getHealth',
  Object.getOwnPropertyDescriptor(
    HealthController.prototype,
    'getHealth'
  )
);

class AppModule {}

Module({
  controllers: [HealthController]
})(AppModule);

async function bootstrap() {
  const port = Number(process.env.PORT || 3000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter()
  );

  await app.listen(port);
  console.log(`Server is running on http://localhost:${port}`);
}

bootstrap().catch((error) => {
  console.error('Failed to start the server:', error.message);
  process.exitCode = 1;
});
