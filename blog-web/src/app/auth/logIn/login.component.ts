import { Component, signal, WritableSignal } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { email, form, FormField, FormRoot, maxLength, minLength, pattern, required, SchemaPath, submit } from '@angular/forms/signals';
import { LoginUserModel } from "@constant/user.constant";
import { REGEX_PATTERNS } from "@constant/regex.pattern";
import { TranslocoPipe } from "@jsverse/transloco";
import { AuthApiClientService } from "@core/api/auth.api.service";
import { UserService } from "@common/user.service";

@Component({
  selector: "blog-auth-login",
  templateUrl: "./login.component.html",
  imports: [
    RouterLink,
    FormField,
    TranslocoPipe,
    FormRoot
  ],
})
export class LoginComponent {

  constructor(
    private authApiClientService: AuthApiClientService,
    private userService: UserService,
    private router: Router
  ) { }

  /**
   * input_ui显示和隐藏密码
   */
  showPassword: WritableSignal<boolean> = signal<boolean>(false);

  private loginModel: WritableSignal<LoginUserModel> = signal<LoginUserModel>({
    email: '',
    password: ''
  });

  loginForm = form(
    this.loginModel,
    (schemaPath) => {
      this.emailValidators(schemaPath.email);
      this.passwordValidators(schemaPath.password);
    },
    {
      submission: {
        action: async () => {
          this.authApiClientService.authLogin(this.loginModel())
            .subscribe({
              next: (user) => {
                if (user) {
                  this.userService.user.set(user);
                  this.router.navigate(['management']);
                }
              },
              error: (error) => {
                // 登录失败处理
                throw new Error('登陆失败');
              },
            });
        },
      },
    },
  );

  private emailValidators(path: SchemaPath<string>) {
    required(path, { message: 'blog.required' });
    maxLength(path, 125, { message: "blog.exceed.maximum" });
    email(path, { message: "blog.pattern.email" });
  }

  private passwordValidators(path: SchemaPath<string>) {
    required(path, { message: 'blog.required' });
    minLength(path, 8, { message: "blog.exceed.minimum" });
    maxLength(path, 30, { message: "blog.exceed.maximum" });
    pattern(path, REGEX_PATTERNS.PASSWORD, { message: "blog.pattern.password" });
  }

}