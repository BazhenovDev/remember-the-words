export default class HttpService {
    API = 'http://localhost:8080/api';

    async getWords() {
        const response = await fetch(`${this.API}/random-words`);
        if (!response.ok) {
            throw new Error('Не удалось получить данные с сервера! Попробуйте позже.');
        }
        return response.json();
    }
}