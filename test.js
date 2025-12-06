class SingleToneExample {
    static existingObject = null;
    
    constructor(nameVal) {
        if (SingleToneExample.existingObject === null) {
            SingleToneExample.existingObject = { name: nameVal };
        }
        // Конструктор не может возвращать значение
        // Нужно использовать статический метод для получения экземпляра
    }
    
    static getInstance(nameVal) {
        if (SingleToneExample.existingObject === null) {
            SingleToneExample.existingObject = new SingleToneExample(nameVal);
        }
        return SingleToneExample.existingObject;
    }
}

// Использование:
const obj1 = new SingleToneExample('test1');
// const obj1 = SingleToneExample.getInstance('test1');
const obj2 = SingleToneExample.getInstance('test2');
console.log(obj1 === obj2); // true - один и тот же объект