import {faker} from '@faker-js/faker';

export class TestDataGenerator{
    static getRandomEmail(): string {
        const timestramp = Date.now();
        return `testuser.${timestramp}@example.com`;
    }

    static getRandomFirstName(): string {
        return faker.person.firstName();
    }

    static getRandomLastName(): string{
        return faker.person.lastName();
    }

    static getRandomPassword(): string{
        return `Password${Date.now()}$`;
    }
}
