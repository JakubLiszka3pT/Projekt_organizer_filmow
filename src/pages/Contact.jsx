function Contact() {

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.target;

        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === '') {
            alert('Podaj imię i nazwisko.');
            return;
        }
        if (emailRegex.test(email) === false) {
            alert('Podaj poprawny adres e-mail.');
            return;
        }
        if (message === '') {
            alert('Wpisz treść wiadomości.');
            return;
        }
        alert('Formularz został poprawnie wypełniony.');
        form.reset();
    }

    return (
        <div className="container py-4">
            <h1>Kontakt</h1>

            <form onSubmit={handleSubmit} noValidate>
                <p>Imię i nazwisko</p>
                <input type="text" name="name" className="form-control mb-3" />
                <p>Adres e-mail</p>
                <input type="email" name="email" className="form-control mb-3" />
                <p>Wiadomość</p>
                <textarea name="message" className="form-control mb-3" rows="5" />
                <button type="submit" className="btn btn-danger">Wyślij</button>
            </form>

            <p className="mt-3">
                formularz nic nie wysyła
            </p>
        </div>
    );
}

export default Contact;