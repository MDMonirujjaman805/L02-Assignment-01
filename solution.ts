type ValueType = string | number | boolean;
const formatValue = (value: ValueType): ValueType => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  } else {
    return value;
  }
};
type Value1 = string | unknown[];
const getLength = (value: Value1): number => {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  } else {
    return 0;
  }
};
class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}
type Item = { title: string; rating: number };
const filterByRating = (items: Item[]): Item[] => {
  return items.filter((item) => item.rating >= 4);
};
type User = { id: number; name: string; email: string; isActive: boolean };
const filterActiveUsers = (users: User[]): User[] => {
  return users.filter((user) => user.isActive === true);
};
interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book): void => {
  const availableBook = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availableBook}`
  );
};
type Value2 = number | string;
const getUniqueValues = (arr1: Value2[], arr2: Value2[]): Value2[] => {
  const uniqueValue: Value2[] = [];
  const availableValue = (value: Value2): boolean => {
    for (let i = 0; i < uniqueValue.length; i++) {
      if (uniqueValue[i] === value) {
        return true;
      }
    }
    return false;
  };
  for (let i = 0; i < arr1.length; i++) {
    if (!availableValue(arr1[i])) {
      uniqueValue[uniqueValue.length] = arr1[i];
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    if (!availableValue(arr2[i])) {
      uniqueValue[uniqueValue.length] = arr2[i];
    }
  }
  return uniqueValue;
};
type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};
const calculateTotalPrice = (products: Product[]): number => {
  if (products.length === 0) return 0;

  return products
    .map((product) => {
      const total = product.price * product.quantity;
      if (product.discount !== undefined) {
        const discountAmount = (total * product.discount) / 100;
        return total - discountAmount;
      }
      return total;
    })
    .reduce((sum, current) => sum + current, 0);
};
