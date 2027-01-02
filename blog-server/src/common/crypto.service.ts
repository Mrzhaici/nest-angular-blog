import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createCipheriv, createDecipheriv, createHmac, randomBytes } from "crypto";

/**
 * 加密_解密关键数据
 */
@Injectable()
export class CryptoService {

  private readonly encryptionKey: Buffer;
  private readonly hmacKey: Buffer;

  constructor(
    private readonly configService: ConfigService
  ) {
    this.encryptionKey =
      Buffer.from(this.configService.get<string>('DATA_ENCRYPTION_KEY')!, 'base64');

    this.hmacKey =  Buffer.from(this.configService.get<string>('DATA_HMAC_KEY')!, 'base64');
  }

  /**
   * AES-256-GCM 加密
   * @param plaintext 
   * @returns 
   */
  public encrypt(plaintext: string): string {
    if (!plaintext) {
      throw new Error('需要加密数据不能为空');
    };

    const iv = randomBytes(12);
    const cipher = createCipheriv(
      'aes-256-gcm',
      this.encryptionKey,
      iv
    )
    const encrypted = Buffer.concat([
      cipher.update(plaintext, 'utf8'),
      cipher.final(),
    ])
    const authTag = cipher.getAuthTag();

    return [
      'v1',
      iv.toString('base64'),
      authTag.toString('base64'),
      encrypted.toString('base64'),
    ].join(':');
  }


  /**
   * AES-256-GCM 解密
   * @param encryptedText 
   */
  public decrypt(encryptedText: string): string {
    try {
      const [version, ivText, tagText, dataText] =
        encryptedText.split(':');

      if (
        version !== 'v1' ||
        !ivText ||
        !tagText ||
        !dataText
      ) {
        throw new Error('无效加密数据');
      }

      const iv = Buffer.from(ivText, 'base64');
      const authTag = Buffer.from(tagText, 'base64');
      const encrypted = Buffer.from(dataText, 'base64');

      if (iv.length !== 12 || authTag.length !== 16) {
        throw new Error('无效的加密参数')
      }

      const decipher = createDecipheriv('aes-256-gcm', this.encryptionKey, iv);
      decipher.setAuthTag(authTag);
      const decrypted = Buffer.concat([
        decipher.update(encrypted),
        decipher.final(),
      ]).toString('utf8');

      return decrypted;
    } catch {
      throw new InternalServerErrorException(
        '无法解密敏感数据'
      )
    }
  }

  /**
   * HMAC-SHA256 确定性索引
   * @param value 
   * @returns 
   */
  createLookupHash(value: string): string {
    return createHmac('sha256', this.hmacKey)
      .update(value, 'utf8')
      .digest('hex');
  }
}