const fun = (a: number, b: number) => a + b + fun1();

const fun1 = () => 10;
console.log(fun(1, 2));
