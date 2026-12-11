import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                inicio: resolve(import.meta.dirname, 'index.html'),
                cursos: resolve(import.meta.dirname, 'src/views/es/consulta-cursos.html'),
                detalle: resolve(import.meta.dirname, 'src/views/es/detalle-curso.html'),
                asignacion: resolve(import.meta.dirname, 'src/views/es/asignacion.html'),
                municipios: resolve(import.meta.dirname, 'src/views/es/Municipios.html'),
                disponibilidad: resolve(import.meta.dirname, 'src/views/es/Disponibilidad.html'),
                login: resolve(import.meta.dirname, 'src/views/es/login.html'),
            },
        },
    },
    
});