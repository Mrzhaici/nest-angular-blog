import { User } from "@constant/user.constant.js";
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this);
  }

  protected validate(claims: JwtClaims): User | Promise<User | null | undefined> | null | undefined {
    console.log("JwtAuth:", claims);
    throw new Error("Method not implemented.");
  }

}
