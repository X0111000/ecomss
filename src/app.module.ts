import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CartModule } from './cart/cart.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from './products/products.module';
import { MediaModule } from './multermedia/media.module';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [CartModule, UsersModule, AuthModule,
    MongooseModule.forRoot('mongodb://localhost:27017/my-nest-ecom-app'),
    ProductsModule, MediaModule,
    ConfigModule.forRoot(),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
