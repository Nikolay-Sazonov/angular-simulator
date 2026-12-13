//let state: 'loading' | 'success' | 'error';

//let textFormat: 'uppercase' | 'lowercase' | 'capitalize';

// interface IUser {
//   name: string;
//   surname: string;
//   age: number;
//   city?: string;
// }

// interface ICarUser extends IUser {
//   model: string;
//   power: number;
// }

// function sumNumbers(one: number, two: number): number {
//   return one + two;
// }

// function formatText(a: string, b: 'uppercase' | 'lowercase' | 'capitalize') {
//   if (b === 'uppercase') {
//     return a.toUpperCase();
//   } else if (b === 'lowercase') {
//     return a.toLowerCase();
//   } else if (b === 'capitalize') {
//     return a[0].toUpperCase() + a.slice(1);
//   }
//   return a;
// }

// function removeCharacter(text: string, charToRemove: string): string {
//   return text.replaceAll(charToRemove, '');
// }

// const users: IUser[] = [
//   {
//     name: 'Николай',
//     surname: 'Сазонов',
//     age: 27,
//     city: 'Иркутск',
//   },
//   {
//     name: 'Иван',
//     surname: 'Иванов',
//     age: 30,
//     city: 'Москва',
//   },
//   {
//     name: 'Сергей',
//     surname: 'Мушкин',
//     age: 16,
//     city: 'Йошкар-Ола',
//   },
// ];

// const newUser = users.filter((user) => {
//   return user.age < 28;
// });
