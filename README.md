# TypeScript Blogs

## Interface vs Type Difference

TypeScript এ interface আর type দুইটাই object structure বা data shape
define করার জন্য ইউজ করা হয়, কিন্তু এদের মধ্যে সামান্য পার্থক্য আছে।

### Syntax এর মধ্যে পার্থক্য :-

**Interface:**

```ts
interface User {
  name: string;
  age: number;
}
```

**Type Alias:**

```ts
type User = {
  name: string;
  age: number;
};
```

### Extending / Merging এর মধ্যে পার্থক্য :-

- যদি একই নামের একাধিক Interface থাকে তাহলে সেগুলো একে অপরের মাঝে
  মার্জ করা যায়।

- Interface কে extends দিয়ে inheritance করা যায়।

- Interface শুধু object-like structure বা callable types এর জন্য ভালো।

- যদি একই নামের একাধিক Type ডিক্লেয়ার করা হয় তাহলে সেগুলো একে অপরের
  মাঝে মার্জ হয় না বরং error দেয়।

- Type কে extends নেই, কিন্তু union & intersection দিয়ে এক্সটেনশন করা
  যায়।

- Type অনেক ফ্লেক্সিবল, Type Union, Tuple, Primitive Data Type এর সাথে
  ভালোভাবে ব্যবহার করা যায়।

---

## Union Type (\|)

একটি union type ব্যবহার করা হয় যখন একটি ভেরিয়েবল একাধিক ধরনের মধ্যে
যেকোনো একটি ধরনের হতে পারে। এটি (\|) চিহ্ন দিয়ে প্রকাশ করা হয়।

```ts
// একটি union type যা string অথবা number হতে পারে
let myValue: string | number;

// এটি একটি string গ্রহণ করে
myValue = "Hello, TypeScript!";
// console.log(myValue);

// এটি একটি number গ্রহণ করে
myValue = 12345;
// console.log(myValue);

// এটি অন্য কোনো type গ্রহণ করবে না (যেমন boolean)
// myValue = true; // Error: Type 'boolean' is not assignable to type 'string | number'.
```

---

## Intersection Type (&)

একটি intersection type একাধিক type-কে একত্রিত করে একটি নতুন type তৈরি
করে, যেখানে নতুন type-টির মধ্যে সব ধরনের বৈশিষ্ট্য বিদ্যমান থাকে। এটি &
(অ্যাম্পারস্যান্ড) চিহ্ন দিয়ে প্রকাশ করা হয়।

```ts
// দুটি পৃথক type
type Person = {
  name: string;
};

type Contact = {
  email: string;
  phone: string;
};

// intersection type: Person এবং Contact এর সব বৈশিষ্ট্য একত্রিত করা হয়েছে
type ContactPerson = Person & Contact;

// user অবজেক্টে অবশ্যই name, email এবং phone—সবগুলো বৈশিষ্ট্য থাকতে হবে
const user: ContactPerson = {
  name: "Alex",
  email: "alex@example.com",
  phone: "123-456-7890",
};
```
