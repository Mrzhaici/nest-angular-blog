import { CryptoService } from "@common/crypto.service.js";
import { Global, Module } from "@nestjs/common";

@Global()
@Module({
  providers: [
    CryptoService,
  ],
  exports: [
    CryptoService,
  ]
})
export class ShareModule {}