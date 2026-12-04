import { z } from "zod";

//valid email format, required fields, password rules
export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email must not be left empty")
    .email("Enter a valid email."),

  password: z
    .string()
    .min(6, "Password must be 6 characters or more")
    .max(32, "Password must be at most 32 characters"),
});

export type SignInForm = z.infer<typeof signInSchema>;

/*
Use for sign up strong password
    //strong password code reference: https://stackoverflow.com/questions/76886215/how-use-react-password-checklist-with-zod
    //strong password requirements reference: https://daveodden.github.io/zod-password-validation-schema/
    //in ?=.*  exists?
    //[] is allowed
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&*-])[A-Za-z\d!@#$%&*-]{8,}$/, "Passwords must include 1 uppercase character, 1 lowercase character, 1 number, and 1 special character"),
    
*/

export const signUpSchema = z
  .object({
    fullName: z.string().trim().min(1, "Name must not be left empty"),
    email: z
      .string()
      .trim()
      .min(1, "Email must not be left empty")
      .email("Enter a valid email."),
    password: z
      .string()
      .min(8, "Password must be 8 characters or more")
      .max(32, "Password must be at most 32 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&*-])[A-Za-z\d!@#$%&*-]{8,}$/,
        "Passwords must include 1 uppercase character, 1 lowercase character, 1 number, and 1 special character",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.confirmPassword === data.password, {
    error: "Confirm password doesn't match password",
    path: ["confirmPassword"],
  });

export type SignUpForm = z.infer<typeof signUpSchema>;
