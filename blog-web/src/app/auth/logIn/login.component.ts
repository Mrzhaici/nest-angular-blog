import { Component, signal, WritableSignal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { email, form, FormField, FormRoot, maxLength, minLength, pattern, required, SchemaPath, submit } from '@angular/forms/signals';
import { LoginUserModel } from "@constant/user.constant";
import { REGEX_PATTERNS } from "@constant/regex.pattern";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
  selector: "blog-auth-login",
  templateUrl: "./login.component.html",
  imports: [
    RouterLink,
    FormField,
    TranslocoPipe,
    FormRoot
  ]
})
export class LoginComponent {

  /**
   * input_ui显示和隐藏密码
   */
  showPassword: WritableSignal<boolean> = signal<boolean>(false);

  private loginModel: WritableSignal<LoginUserModel> = signal<LoginUserModel>({
    email: '',
    password: ''
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    this.emailValidators(schemaPath.email);
    this.passwordValidators(schemaPath.password);
  });

  onSubmit(event: Event) {
    event.preventDefault();
    console.log(this.loginModel());


    // submit 会先执行表单校验；校验不通过时不会执行 action
    // const submit(this.loginForm, async () => {
    //   const value = this.loginModel();

    // });
  }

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