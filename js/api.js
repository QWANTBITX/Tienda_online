const SUPABASE_URL = 'https://feardtrnvickwbhqxelr.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZlYXJkdHJudmlja3diaHF4ZWxyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyMDI1NTQsImV4cCI6MjA4Nzc3ODU1NH0.U2YJlrAnmZEfTr8TIZjhZ6lBXlODQbP0PAgdFzAkNEY';

const api = {
    async getProducts() {
        try {
            const response = await fetch(`${SUPABASE_URL}/rest/v1/productos?select=*`, {
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                }
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al obtener productos');
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    },

    async registerUser(userData) {
        try {
            const response = await fetch(`${SUPABASE_URL}/rest/v1/usuarios`, {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify(userData)
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al registrar usuario');
            }
            return await response.json();
        } catch (error) {
            console.error('Register Error:', error);
            throw error;
        }
    }
};

export default api;
