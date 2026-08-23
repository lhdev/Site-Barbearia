const api = {
	async getServices() {
		const response = await fetch('/api/servicos');
		if (!response.ok) throw new Error('Não foi possível carregar os serviços.');
		return response.json();
	},

	async createBooking(data) {
		const response = await fetch('/api/agendamentos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		});

		const result = await response.json();
		if (!response.ok) throw new Error(result.error || 'Não foi possível fazer o agendamento.');
		return result;
	},
};
